"""Whole-frame inference bridge.

JPEG frame -> clean HUD/UI -> sliding-window tooth patches (F:/teeth_train/tools/crop_teeth.py)
-> E0 U-Net (public_full_ft) -> mean positive-pixel ratio over patches -> zone FDI coverage.
"""
import hashlib
import logging
import os
import sys
from io import BytesIO
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
BUNDLED_CHECKPOINT = REPO_ROOT / "server/weights/public_full_ft_best.pt"
ROOT = next(REPO_ROOT.parent.parent.glob("02_*/fluorescence"), Path("F:/teeth_train/fluorescence")).parent
CHECKPOINT = BUNDLED_CHECKPOINT if BUNDLED_CHECKPOINT.is_file() else ROOT / "outputs/public_full_ft/best.pt"
CHECKPOINT_SHA256 = "491da7cc52acdcfafcecdb55c05eb0f50d905c2cfdb37833a7f9f4d544539111"
INIT_SHA256 = "22637c2697995f5e4864aa843812cb5e71a745ca93676d66479c53948226f6e2"
THRESHOLD = 0.10
TOP_K = 12
TOOTH_SOURCE = os.environ.get("TOOTH_SOURCE", "window_crop_v1")
# Plugin seam for the classmate's tooth instance segmentation model.
# Expected signature: fn(clean_rgb) -> list[{"box": (x0,y0,x1,y1),
#                                           "mask": bool ndarray in clean-frame coords or None,
#                                           "tooth_id": str or None}]
# When "mask" is given, coverage = plaque pixels inside tooth mask / tooth mask pixels.
EXTERNAL_SEGMENTER = None
QUADS = {f"Q{q}": [f"{q}{i}" for i in range(1, 9)] for q in range(1, 5)}
FDI = [key for group in QUADS.values() for key in group]


def register_tooth_segmenter(fn, label):
    global EXTERNAL_SEGMENTER, TOOTH_SOURCE
    EXTERNAL_SEGMENTER = fn
    TOOTH_SOURCE = label


def _sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


class Predictor:
    def __init__(self):
        sys.path.insert(0, str(ROOT))
        sys.path.insert(0, str(ROOT / "tools"))
        try:
            import torch
            from fluorescence.inference import predict_rgb
            from fluorescence.runtime import get_device, load_model
            import crop_teeth
        finally:
            sys.path.pop(0)
            sys.path.pop(0)

        digest = _sha256(CHECKPOINT)
        device = get_device("auto")
        model, ckpt = load_model(CHECKPOINT, device)
        init = ckpt.get("initialization") or {}
        config = ckpt["config"]
        if (digest != CHECKPOINT_SHA256 or init.get("sha256") != INIT_SHA256
                or init.get("mode") != "full" or config.get("input_size") != 256
                or config.get("cpu_threads") != 4):
            raise ValueError("Unexpected checkpoint or configuration")

        torch.set_num_threads(config["cpu_threads"])
        self.torch = torch
        self.crop = crop_teeth
        self.predict_rgb = predict_rgb
        self.model = model
        self.device = device
        self.size = config["input_size"]
        self.threshold = THRESHOLD
        logging.getLogger("uvicorn.error").info(
            "U-Net loaded: %s, size=%s, threshold=%s, tooth_source=%s",
            CHECKPOINT.name, self.size, self.threshold, TOOTH_SOURCE)

    def _default_rois(self, clean):
        score = self.crop.tooth_score(clean)
        boxes, _ = self.crop.candidate_windows(clean, score, top_k=TOP_K)
        return [{"box": box, "mask": None, "tooth_id": None} for box in boxes]

    def mask(self, data):
        rgb = np.asarray(Image.open(BytesIO(data)).convert("RGB"))
        clean, _ = self.crop.clean_frame(rgb)
        rois = EXTERNAL_SEGMENTER(clean) if EXTERNAL_SEGMENTER else self._default_rois(clean)
        if not rois:
            raise ValueError("No tooth candidate windows")

        ch, cw = clean.shape[:2]
        prob_map = np.zeros((ch, cw), np.float32)
        tooth_map = np.zeros((ch, cw), bool)
        rates = []
        for roi in rois:
            x0, y0, x1, y1 = roi["box"]
            patch = self.crop.make_patch(clean, (x0, y0, x1, y1), size=self.size)
            prob, _ = self.predict_rgb(self.model, patch, self.size, self.device)
            if not np.isfinite(prob).all():
                raise ValueError("Non-finite U-Net output")
            positive = prob >= self.threshold
            tooth_mask = roi.get("mask")
            if tooth_mask is not None:
                tooth_mask = np.asarray(tooth_mask, bool)
                if tooth_mask.shape != (ch, cw):
                    raise ValueError("Tooth mask must match clean frame shape")
                tooth_map |= tooth_mask
                denom = int(tooth_mask.sum())
                rates.append(float((positive & tooth_mask).sum()) / denom * 100.0 if denom else 0.0)
            else:
                rates.append(float(positive.mean()) * 100.0)

            # Map patch probabilities back onto the clean frame for the mask preview.
            cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            side = max(int(max(x1 - x0, y1 - y0) * 1.2), 16)
            sx0, sy0 = cx - side // 2, cy - side // 2
            scaled = cv2.resize(prob.astype(np.float32), (side, side), interpolation=cv2.INTER_LINEAR)
            ix0, iy0 = max(0, sx0), max(0, sy0)
            ix1, iy1 = min(cw, sx0 + side), min(ch, sy0 + side)
            if ix1 > ix0 and iy1 > iy0:
                region = prob_map[iy0:iy1, ix0:ix1]
                np.maximum(region, scaled[iy0 - sy0:iy1 - sy0, ix0 - sx0:ix1 - sx0], out=region)

        rate = round(float(np.mean(rates)), 1)
        binary = prob_map >= self.threshold
        if tooth_map.any():
            binary &= tooth_map
        buf = BytesIO()
        Image.fromarray(binary.astype(np.uint8) * 255).save(buf, "PNG")
        return rate, buf.getvalue()


try:
    predictor = Predictor()
except Exception:
    logging.getLogger("uvicorn.error").exception("U-Net unavailable, using P1 fallback (isDemo=true)")
    predictor = None


def infer(data, zone, frame_id):
    if predictor is None:
        number = frame_id.rsplit("-", 1)[-1]
        rate = (0.0, 18.5, 32.0)[int(number) % 3] if number.isdecimal() and len(number) < 20 else 0.0
        png = None
    else:
        rate, png = predictor.mask(data)
    teeth = dict.fromkeys(FDI)
    if zone:
        targets = QUADS.get(zone, [zone] if zone in FDI else [])
        teeth.update(dict.fromkeys(targets, rate))
    return teeth, rate, png
