import asyncio
import logging
from time import perf_counter
from fastapi.responses import Response
from fastapi.concurrency import run_in_threadpool
from infer import FDI, QUADS, infer

from bisect import bisect_right
from datetime import datetime, timezone
from io import BytesIO
from typing import Literal
from uuid import uuid4

from fastapi import FastAPI, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

inference_lock = asyncio.Lock()
records = {}
last_frame = None
connected_at = None


def vibration_level(teeth):
    peak = max((v for v in teeth.values() if v is not None), default=0)
    return bisect_right((10, 20, 30, 45), peak)


def summarize(teeth):
    values = [v for v in teeth.values() if v is not None]
    if not values:
        return None, "unknown", "unobserved"
    mean = round(sum(values) / len(values), 1)
    severity = "none" if mean == 0 else "mild" if mean <= 12 else "moderate" if mean <= 24 else "severe"
    return mean, severity, "observed" if len(values) == len(teeth) else "partial"


@app.post("/api/frame")
async def frame(image: UploadFile, frame_id: str = Form(...), device_id: str = Form(...),
                timestamp: datetime = Form(...), zone: str | None = Form(None),
                member_id: Literal["lin", "you", "chen"] = Form("lin")):
    global last_frame, connected_at
    if zone and zone not in QUADS and zone not in FDI:
        raise HTTPException(422, "Expected Q1-Q4 or permanent FDI")
    data = await image.read(5 * 1024 * 1024 + 1)
    if len(data) > 5 * 1024 * 1024:
        raise HTTPException(413, "JPEG exceeds 5 MiB")
    try:
        with Image.open(BytesIO(data), formats=["JPEG"]) as jpeg:
            jpeg.verify()
    except (OSError, Image.DecompressionBombError) as exc:
        raise HTTPException(422, "Expected JPEG") from exc

    async with inference_lock:
        start = perf_counter()
        try:
            teeth, rate, png = await run_in_threadpool(infer, data, zone, frame_id)
        except OSError as exc:
            raise HTTPException(422, "Cannot decode JPEG") from exc
        elapsed = round((perf_counter() - start) * 1000, 2)
    demo = png is None
    now = datetime.now(timezone.utc).isoformat(timespec="milliseconds")
    result = dict(frame_id=frame_id, teeth=teeth, observed_at=now, isDemo=demo,
                  vibration_level=vibration_level(teeth))
    if zone:
        result["distribution"] = {zone: rate}
    mean, severity, status = summarize(teeth)
    uid = uuid4().hex
    records[member_id, device_id, "permanent"] = dict(
        id=uid, recordId=uid, memberId=member_id, deviceId=device_id, dentition="permanent",
        time=now, detectionTime=now, isDemo=demo, demo=demo, teeth=teeth,
        coverageRate=mean, severity=severity, observedStatus=status)
    connected_at = connected_at or now
    last_frame = dict(result=result, image=data, mask=png, inference_ms=elapsed, timestamp=timestamp, device_id=device_id,
                      member_id=member_id, zone=zone)
    logging.getLogger("uvicorn.error").info(
        "Board demo: frame_id=%r vibration_level=%d", frame_id, result["vibration_level"])
    return result


@app.get("/api/status")
async def status():
    result = last_frame["result"] if last_frame else {}
    return dict(inference_ms=last_frame["inference_ms"] if last_frame else None,
                isDemo=result.get("isDemo"), connected=last_frame is not None, connected_at=connected_at,
                last_frame_id=result.get("frame_id"), last_observed_at=result.get("observed_at"),
                last_vibration_level=result.get("vibration_level"))


@app.get("/api/latest")
async def latest(member_id: str = "lin", device_id: str = "v6-demo", dentition: str = "permanent"):
    record = records.get((member_id, device_id, dentition))
    if record is None:
        raise HTTPException(404, "No frame for this member, device and dentition")
    return record


@app.get("/api/latest/mask.png")
async def latest_mask(member_id: str = "lin", device_id: str = "v6-demo", dentition: str = "permanent"):
    if (not last_frame or last_frame["mask"] is None or dentition != "permanent"
            or (member_id, device_id) != (last_frame["member_id"], last_frame["device_id"])):
        raise HTTPException(404, "No matching mask for the latest frame")
    return Response(last_frame["mask"], media_type="image/png",
                    headers={"Cache-Control": "no-store"})
