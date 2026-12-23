import json
import time
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path

import requests
from PIL import Image

ROOT = Path("F:/GPTworkplace/smart_toothbrash/multi_tooth_training/data/dental-plaque-v6/v6_a358c6ee1bef/images")
URL = "http://127.0.0.1:8000/api/frame"


def samples():
    for path in sorted(ROOT.rglob("*")):
        if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        with Image.open(path) as image:
            image.thumbnail((320, 240))
            buffer = BytesIO()
            image.convert("RGB").save(buffer, "JPEG", quality=85)
            yield buffer.getvalue()


def main():
    stream = samples()
    frames = [next(stream, None) for _ in range(3)]
    if None in frames:
        raise SystemExit(f"Need three images in {ROOT}")
    with requests.Session() as session:
        session.trust_env = False
        start = time.monotonic()
        for i, data in enumerate(frames, 1):
            time.sleep(max(0, start + i - 1 - time.monotonic()))
            fields = dict(frame_id=str(i), device_id="v6-demo", zone="Q1",
                          timestamp=datetime.now(timezone.utc).isoformat())
            response = session.post(URL, data=fields, files={"image": ("frame.jpg", data, "image/jpeg")}, timeout=5)
            response.raise_for_status()
            result = response.json()
            if result["frame_id"] != fields["frame_id"]:
                raise RuntimeError("Frame ID mismatch")
            print(json.dumps(result), flush=True)


if __name__ == "__main__":
    main()
