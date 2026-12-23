"""One U-Net per server process. The uploaded crop represents the supplied zone."""
import json
import logging
import sys
from io import BytesIO
from pathlib import Path

ROOT = Path("F:/GPTworkplace/smart_toothbrash/multi_tooth_training")
RUN = ROOT / "outputs/plaque_v6_shift_v1"
QUADS = {f"Q{q}": [f"{q}{i}" for i in range(1, 9)] for q in range(1, 5)}
FDI = [key for group in QUADS.values() for key in group]


class Predictor:
    def __init__(self):
        sys.path.insert(0, str(ROOT))
        try:
            import predict
        finally:
            sys.path.pop(0)
        self.p = predict
        path = RUN / "full/best.pt"
        settings = json.loads((RUN / "settings.json").read_text(encoding="utf-8"))
        digest = predict.file_sha256(path)
        if (digest != "ff4799f4da42510a947ba95b848d6d88dfa6d038d978e5607071e09bb1684e8a"
                or settings["checkpoint_sha256"] != digest or settings["source_split"] != "val"
                or settings["threshold"] != 0.3 or type(settings["opening3"]) is not bool):
            raise ValueError("Unexpected checkpoint or validation settings")
        self.threshold = settings["threshold"]
        self.opening = settings["opening3"]
        self.device = predict.get_device("auto")
        self.model, checkpoint = predict.load_model(path, self.device)
        self.model.eval()
        config = checkpoint["config"]
        self.size = config["input_size"]
        predict.torch.set_num_threads(config["cpu_threads"])
        logging.getLogger("uvicorn.error").info("U-Net loaded: %s, size=%s", self.device, self.size)

    def mask(self, data):
        p = self.p
        rgb = p.load_rgb(BytesIO(data))
        with p.torch.inference_mode():
            prob, _ = p.predict_rgb(self.model, rgb, self.size, self.device)
        if not p.np.isfinite(prob).all():
            raise ValueError("Non-finite U-Net output")
        mask = prob >= self.threshold
        if self.opening:
            mask = p.opening3(mask)
        buf = BytesIO()
        p.Image.fromarray(mask.astype(p.np.uint8) * 255).save(buf, "PNG")
        return round(float(mask.mean()) * 100, 1), buf.getvalue()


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
        teeth.update(dict.fromkeys(QUADS.get(zone, [zone]), rate))
    return teeth, rate, png
