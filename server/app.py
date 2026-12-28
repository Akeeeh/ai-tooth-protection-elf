import asyncio
import logging
from time import perf_counter
from fastapi.responses import FileResponse, Response
from fastapi.concurrency import run_in_threadpool
from infer import FDI, QUADS, TOOTH_SOURCE, infer
import store

from bisect import bisect_right
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path
from typing import Literal
from uuid import uuid4

from fastapi import FastAPI, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from PIL import Image

REPO = Path(__file__).resolve().parent.parent
PREVIEW = REPO / "design_preview"

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

inference_lock = asyncio.Lock()
last_frame = None
PRIMARY_FDI = [f"{q}{i}" for q in (5, 6, 7, 8) for i in range(1, 6)]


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
    global last_frame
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
    record = dict(
        id=uid, recordId=uid, memberId=member_id, deviceId=device_id, dentition="permanent",
        time=now, detectionTime=now, mode="日常清洁", isDemo=demo, demo=demo, teeth=teeth,
        coverageRate=mean, severity=severity, observedStatus=status)
    store.save_record(record)
    note_activity(device_id)
    last_frame = dict(result=result, image=data, mask=png, inference_ms=elapsed, timestamp=timestamp, device_id=device_id,
                      member_id=member_id, zone=zone)
    logging.getLogger("uvicorn.error").info(
        "Frame: frame_id=%r vibration_level=%d isDemo=%s inference_ms=%.1f",
        frame_id, result["vibration_level"], demo, elapsed)
    return result


@app.post("/api/records")
async def save_record(payload: dict):
    member_id = payload.get("memberId")
    device_id = payload.get("deviceId")
    dentition = payload.get("dentition")
    if member_id not in ("lin", "you", "chen") or dentition not in ("permanent", "primary"):
        raise HTTPException(422, "Invalid memberId or dentition")
    if not isinstance(device_id, str) or not device_id:
        raise HTTPException(422, "Invalid deviceId")
    expected = set(FDI if dentition == "permanent" else PRIMARY_FDI)
    teeth = payload.get("teeth")
    if not isinstance(teeth, dict) or set(teeth) != expected:
        raise HTTPException(422, "teeth must contain all FDI keys for the dentition")
    if any(v is not None and (not isinstance(v, (int, float)) or isinstance(v, bool) or not 0 <= v <= 100)
           for v in teeth.values()):
        raise HTTPException(422, "teeth values must be 0-100 or null")
    uid = payload.get("id")
    if not isinstance(uid, str) or not uid or uid != payload.get("recordId"):
        raise HTTPException(422, "id and recordId must match")
    is_demo = payload.get("isDemo")
    if not isinstance(is_demo, bool) or payload.get("demo", is_demo) != is_demo:
        raise HTTPException(422, "isDemo and demo must be boolean and equal")
    now = datetime.now(timezone.utc).isoformat(timespec="milliseconds")
    time_iso = payload.get("detectionTime") or payload.get("time") or now
    mean, severity, status = summarize(teeth)
    record = dict(id=uid, recordId=uid, memberId=member_id, deviceId=device_id,
                  dentition=dentition, time=time_iso, detectionTime=time_iso,
                  mode=payload.get("mode", "日常清洁"), isDemo=is_demo, demo=is_demo,
                  teeth=teeth, coverageRate=mean, severity=severity, observedStatus=status)
    store.save_record(record)
    return record


@app.get("/api/records")
async def list_saved_records(member_id: str = "lin", dentition: str | None = None, limit: int = 100):
    return {"records": store.list_records(member_id, dentition, max(1, min(limit, 500)))}


@app.post("/api/brush/start")
async def brush_start(payload: dict):
    member_id, device_id = payload.get("member_id"), payload.get("device_id")
    if member_id not in ("lin", "you", "chen") or not isinstance(device_id, str) or not device_id:
        raise HTTPException(422, "Invalid member_id or device_id")
    session = store.start_brush(member_id, device_id, str(payload.get("mode") or "日常清洁"))
    note_activity(device_id)
    return {"session_id": session["session_id"], "member_id": member_id, "device_id": device_id,
            "started_at": session["started_at"], "mode": session["mode"],
            "remaining_ms": session["remaining_ms"]}


@app.post("/api/brush/end")
async def brush_end(payload: dict):
    member_id, device_id = payload.get("member_id"), payload.get("device_id")
    if member_id not in ("lin", "you", "chen") or not isinstance(device_id, str) or not device_id:
        raise HTTPException(422, "Invalid member_id or device_id")
    duration_sec = payload.get("duration_sec")
    if "session_id" in payload and (not isinstance(payload["session_id"], str) or not payload["session_id"]):
        raise HTTPException(422, "Invalid session_id")
    if duration_sec is not None and (type(duration_sec) is not int or not 0 <= duration_sec < 2**63):
        raise HTTPException(422, "duration_sec must be a nonnegative integer")
    duration_ms = payload.get("duration_ms")
    if duration_ms is not None and (duration_sec is not None or type(duration_ms) is not int or duration_ms < 0):
        raise HTTPException(422, "Provide only one nonnegative duration")
    if duration_sec is not None:
        duration_ms = duration_sec * 1000
    session = store.end_brush(member_id, device_id, payload.get("session_id"), duration_ms)
    if session is None:
        raise HTTPException(404, "No open brushing session")
    note_activity(device_id)
    return {"session_id": session["session_id"], "member_id": member_id, "device_id": device_id,
            "started_at": session["started_at"], "ended_at": session["ended_at"],
            "duration_sec": session["duration_sec"], "mode": session["mode"],
            "pending": session["pending"], "counted": not session["pending"]}


@app.get("/api/brush/state")
async def brush_state(member_id: str = "lin", device_id: str = "v6-demo"):
    return store.brush_state(member_id, device_id)


@app.get("/api/brush/calendar")
async def brush_calendar(member_id: str = "lin", device_id: str | None = None):
    return {"member_id": member_id, "days": store.calendar_days(member_id, device_id)}


DEVICE_TTL = 10
device_reports = {}


def note_activity(device_id, *, report=None):
    previous = device_reports.get(device_id)
    # A queued image or stop event cannot override a phone disconnect.
    if report is None and previous and previous["explicit"]:
        return
    now = perf_counter()
    online = report is None or report["connected"]
    since = None
    if online:
        if previous and now - previous["seen"] < DEVICE_TTL:
            since = previous["since"]
        since = since or datetime.now(timezone.utc).isoformat(timespec="milliseconds")
    device_reports[device_id] = dict(seen=now, since=since, explicit=report is not None,
                                     power=report or {})


@app.post("/api/device/status")
async def report_status(payload: dict):
    device = payload.get("device_id")
    percent = payload.get("battery_percent")
    charging = payload.get("charging")
    if (not isinstance(device, str) or not device.strip() or type(payload.get("connected")) is not bool
            or percent is not None and (type(percent) is not int or not 0 <= percent <= 100)
            or charging is not None and type(charging) is not bool):
        raise HTTPException(422, "Invalid device status")
    note_activity(device, report={key: payload.get(key) for key in ("connected", "battery_percent", "charging")})
    return await status(device)


@app.get("/api/status")
async def status(device_id: str = "v6-demo"):
    return current_status(device_id)


def current_status(device_id):
    info = device_reports.get(device_id)
    online = bool(info and info["since"] and perf_counter() - info["seen"] < DEVICE_TTL)
    power = info["power"] if online else {}
    frame = last_frame if last_frame and last_frame["device_id"] == device_id else None
    result = frame["result"] if frame else {}
    return dict(device_id=device_id, connected=online, connected_at=info["since"] if online else None,
                battery_percent=power.get("battery_percent"), charging=power.get("charging"),
                inference_ms=frame["inference_ms"] if frame else None, isDemo=result.get("isDemo"),
                last_frame_id=result.get("frame_id"), last_observed_at=result.get("observed_at"),
                last_vibration_level=result.get("vibration_level"), tooth_source=TOOTH_SOURCE)


@app.get("/api/latest")
async def latest(member_id: str = "lin", device_id: str = "v6-demo", dentition: str = "permanent"):
    record = store.get_latest(member_id, device_id, dentition)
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


# Serve the web prototype from the same origin so phones avoid CORS / Mixed Content.
app.mount("/assets", StaticFiles(directory=REPO / "assets"), name="assets")
app.mount("/design_preview", StaticFiles(directory=PREVIEW, html=True), name="design_preview")


@app.get("/")
async def index():
    return FileResponse(PREVIEW / "index.html")
