"""Private household API. Separate from the unauthenticated development server."""
import base64
import contextlib
import json
import os
import secrets
import threading
import time
from collections import defaultdict, deque
from datetime import datetime, timezone
from io import BytesIO
from typing import Literal
from uuid import uuid4

import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse
from PIL import Image
from pydantic import BaseModel, Field

if not os.getenv("TOOTH_LAN_DB"):
    raise RuntimeError("Use lan_start.py")
import store
import infer
import app as device_api

api = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
Member = Literal["lin", "you", "chen"]
DEVICE = "manual-phone"
DEFAULTS = {"lin": ("我", 22), "you": ("孩子", 6), "chen": ("家人", 28)}
tokens = {}
attempts = defaultdict(deque)
lock = threading.Lock()
chat_locks = {k: threading.Lock() for k in DEFAULTS}

with contextlib.closing(store._connect()) as db, db:
    db.executescript("""
    CREATE TABLE IF NOT EXISTS household(id TEXT PRIMARY KEY, name TEXT, age INTEGER);
    CREATE TABLE IF NOT EXISTS turns(id INTEGER PRIMARY KEY, member TEXT, question TEXT, answer TEXT, created TEXT);
    CREATE INDEX IF NOT EXISTS chat_member ON turns(member,id);
    """)
    db.executemany("INSERT OR IGNORE INTO household VALUES(?,?,?)",
                   [(m,*v) for m,v in DEFAULTS.items()])


@api.middleware("http")
async def authenticate(request: Request, call_next):
    def reject(status):
        return JSONResponse({"detail":"Request refused"}, status_code=status)
    if request.method in ("POST","PUT"):
        size = request.headers.get("content-length","")
        limit = 5500000 if request.url.path.endswith("/scan") else 4096
        if not size.isdecimal() or len(size)>8 or int(size)>limit:
            return reject(413)
    if request.url.path != "/pair":
        auth = request.headers.get("authorization","")
        if not auth.startswith("Bearer ") or tokens.get(auth[7:],0) < time.monotonic():
            return reject(401)
    response = await call_next(request)
    response.headers["Cache-Control"]="no-store"
    return response


class Pair(BaseModel):
    code: str


@api.post("/pair")
async def pair(req: Request, data: Pair):
    now=time.monotonic()
    queue=attempts[req.client.host]
    while queue and queue[0]<now-60:
        queue.popleft()
    if len(queue)>=5:
        raise HTTPException(429)
    if not secrets.compare_digest(data.code.strip().lower().encode(), os.environ["TOOTH_PAIR_CODE"].encode()):
        queue.append(now)
        raise HTTPException(403)
    for expired in [key for key,end in tokens.items() if end<=now]:
        del tokens[expired]
    token=secrets.token_urlsafe(32)
    tokens[token]=now+86400
    return {"token":token}


def profiles():
    with contextlib.closing(store._connect()) as db, db:
        return {r["id"]:dict(r) for r in db.execute("SELECT * FROM household")}


class Profile(BaseModel):
    name: str = Field(min_length=1,max_length=24)
    age: int = Field(ge=1,le=120)


@api.put("/member/{member}")
def change(member:Member, profile:Profile):
    name=profile.name.strip()
    if not name or not name.isprintable():
        raise HTTPException(422)
    with contextlib.closing(store._connect()) as db, db:
        db.execute("UPDATE household SET name=?, age=? WHERE id=?",(name,profile.age,member))
    return profiles()


def history(member,limit=40):
    with contextlib.closing(store._connect()) as db, db:
        return [dict(r) for r in db.execute("SELECT question,answer,created FROM turns WHERE member=? ORDER BY id DESC LIMIT ?",(member,limit))][::-1]


@api.post("/api/device/status")
async def device_report(payload:dict):
    if payload.get("device_id")!="v6-demo":
        raise HTTPException(422)
    return await device_api.report_status(payload)


@api.get("/family")
def family():
    return {"profiles":profiles(),"records":[r for m in DEFAULTS for r in store.list_records(m,limit=1000) if not r["isDemo"]]}


@api.get("/member/{member}")
def detail(member:Member):
    return {"device":device_api.current_status("v6-demo"),"turns":history(member),"days":store.calendar_days(member,DEVICE),
            "timer":store.brush_state(member,DEVICE)}


@api.post("/member/{member}/brush/{action}")
def brush(member:Member,action:Literal["start","pause"]):
    if action=="start":
        store.start_brush(member,DEVICE,"手动计时")
    else:
        store.end_brush(member,DEVICE)
    return detail(member)


# The previous LAN client still uses the immediate-save endpoint.
drafts = {m: deque(maxlen=4) for m in DEFAULTS}
draft_lock = threading.Lock()


@api.post("/member/{member}/draft/scan")
@api.post("/member/{member}/scan")
async def scan(member:Member, fdi:int, request:Request):
    from fastapi.concurrency import run_in_threadpool
    if profiles()[member]["age"]<12 or str(fdi) not in infer.FDI:
        raise HTTPException(422,"Only permanent FDI is currently supported")
    raw=await request.body()
    if len(raw)>5242880:
        raise HTTPException(413)
    return await run_in_threadpool(scan_image,member,fdi,raw,"/draft/" in request.url.path)


def scan_image(member,fdi,raw,draft=False):
    if infer.predictor is None or not lock.acquire(blocking=False):
        raise HTTPException(503)
    try:
        with Image.open(BytesIO(raw),formats=["JPEG"]) as img:
            if img.width*img.height>16000000 or min(img.size)<128:
                raise HTTPException(422)
            img.verify()
        uid=uuid4().hex
        teeth,rate,png=infer.infer(raw,str(fdi),uid)
        if not png or not 0<=rate<=100:
            raise HTTPException(503)
    except (OSError, ValueError, Image.DecompressionBombError):
        raise HTTPException(422,"No usable frame")
    finally:
        lock.release()
    now=datetime.now(timezone.utc).isoformat(timespec="milliseconds")
    record=dict(id=uid,recordId=uid,memberId=member,deviceId="phone-image",dentition="permanent",
        time=now,detectionTime=now,mode="手选牙位 · 图像估算",isDemo=False,demo=False,teeth=teeth,
        coverageRate=rate,severity="unknown",observedStatus="partial")
    if draft:
        with draft_lock:
            drafts[member].append((time.monotonic()+900, record))
    else:
        store.save_record(record)
    return {"record":record,"mask":base64.b64encode(png).decode(),"saved":not draft}


@api.post("/member/{member}/draft/{uid}/save")
def save_draft(member:Member, uid:str):
    with draft_lock:
        for expires, record in drafts[member]:
            if record["id"] == uid and expires > time.monotonic():
                if profiles()[member]["age"] < 12:
                    raise HTTPException(422)
                # Only persist server inference. Retries reuse the original ID.
                store.save_record(record)
                return {"saved":True}
    raise HTTPException(410, "Expired or unknown draft")


class Question(BaseModel):
    text:str=Field(min_length=1,max_length=300)
    lang:Literal["zh","en"]="zh"


@api.delete("/member/{member}/chat")
def clear(member:Member):
    with chat_locks[member],contextlib.closing(store._connect()) as db, db:
        db.execute("DELETE FROM turns WHERE member=?",(member,))
    return {"turns":[]}


@api.post("/member/{member}/chat")
def reply(member:Member, data:Question):
    if not data.text.strip():
        raise HTTPException(422)
    if not chat_locks[member].acquire(blocking=False):
        raise HTTPException(409)
    try:
        profile=profiles()[member]
        rows=store.list_records(member,"permanent" if profile["age"]>=12 else "primary",5)
        images=[{"date":r["time"][:10],"region":{k:v for k,v in r["teeth"].items() if v is not None}}
                for r in rows if not r["isDemo"]]
        days=store.calendar_days(member,DEVICE)[-7:]
        facts={"today":str(datetime.now().date()),"age":profile["age"],"images":images,
               "brushing":[[d["date"],d["count"],d["total_seconds"]] for d in days]}
        system=("你是家庭口腔护理记录助手。只讨论当前成员。用两三句话简洁回答。"
                "只按下列实际记录回答统计问题，空数组表示没有记录，不能推测。brushing 每项为日期、次数、合计秒数。"
                "images 为手选牙位的图像区域估算百分比，不能推算全口。不诊断、不开药、不判断疾病风险，有症状请找牙医。"
                "不得编造数据或声称执行操作。"+json.dumps(facts,ensure_ascii=False)+
                (" Answer in English." if data.lang=="en" else "只用简体中文。"))
        messages=[dict(role="system",content=system)]
        for t in history(member,4):
            messages.extend([dict(role="user",content=t["question"][:160]),dict(role="assistant",content=t["answer"][:180])])
        messages.append(dict(role="user",content=data.text))
        try:
            with httpx.Client(trust_env=False,timeout=120) as client:
                r=client.post("http://127.0.0.1:"+os.environ["TOOTH_LLM_PORT"]+"/v1/chat/completions",
                    headers={"Authorization":"Bearer "+os.environ["TOOTH_LLM_KEY"]},
                    json=dict(model="qwen",messages=messages,max_tokens=240,temperature=0.15))
                r.raise_for_status()
                answer=r.json()["choices"][0]["message"]["content"].strip()
                if not answer:
                    raise ValueError()
        except (httpx.HTTPError,KeyError,IndexError,ValueError):
            raise HTTPException(503,"Qwen unavailable")
        with contextlib.closing(store._connect()) as db, db:
            db.execute("INSERT INTO turns(member,question,answer,created) VALUES(?,?,?,?)",
                       (member,data.text,answer,datetime.now(timezone.utc).isoformat()))
        return {"answer":answer,"evidence":facts,"turns":history(member)}
    finally:
        chat_locks[member].release()
