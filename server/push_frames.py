"""Push three self-collected whole-frame samples to the local FastAPI server."""
import json
import time
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path

import requests
from PIL import Image

ROOT = Path("F:/teeth_train/source_frames")
SAMPLES = ("src01.png", "src05.png", "src06.png")
ZONES = ("Q1", "Q2", "Q3", "Q4")
URL = "http://127.0.0.1:8000/api/frame"
INTERVAL = 3.0  # CPU inference needs ~2-3s per whole frame


def samples():
    for name in SAMPLES:
        path = ROOT / name
        with Image.open(path) as image:
            image.thumbnail((320, 240))
            buffer = BytesIO()
            image.convert("RGB").save(buffer, "JPEG", quality=85)
            yield buffer.getvalue()


def main():
    frames = list(samples())
    with requests.Session() as session:
        session.trust_env = False
        start = time.monotonic()
        for i, data in enumerate(frames, 1):
            time.sleep(max(0, start + INTERVAL * (i - 1) - time.monotonic()))
            fields = dict(frame_id=str(i), device_id="v6-demo", zone=ZONES[(i - 1) % len(ZONES)],
                          timestamp=datetime.now(timezone.utc).isoformat())
            response = session.post(URL, data=fields,
                                    files={"image": ("frame.jpg", data, "image/jpeg")}, timeout=30)
            response.raise_for_status()
            result = response.json()
            if result["frame_id"] != fields["frame_id"]:
                raise RuntimeError("Frame ID mismatch")
            print(json.dumps(dict(frame_id=result["frame_id"], zone=fields["zone"],
                                  isDemo=result["isDemo"], vibration_level=result["vibration_level"],
                                  observed={k: v for k, v in result["teeth"].items() if v is not None})),
                  flush=True)


if __name__ == "__main__":
    main()
