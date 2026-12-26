"""SQLite persistence for detection records and brushing sessions.

Database lives at server/data/teeth_live.db and is excluded from Git via
server/data/.gitignore. All public functions are thread-safe for FastAPI.
"""
import json
import sqlite3
import threading
from datetime import datetime, timezone
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / "data" / "teeth_live.db"
_lock = threading.Lock()

RECORD_FIELDS = (
    "id", "recordId", "memberId", "deviceId", "dentition", "time", "detectionTime",
    "mode", "isDemo", "demo", "coverageRate", "severity", "observedStatus", "teeth",
)


def _connect():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    return conn


def init_db():
    with _lock, _connect() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS records (
                id TEXT PRIMARY KEY,
                member_id TEXT NOT NULL,
                device_id TEXT NOT NULL,
                dentition TEXT NOT NULL,
                time TEXT NOT NULL,
                detection_time TEXT NOT NULL,
                mode TEXT NOT NULL,
                is_demo INTEGER NOT NULL,
                coverage_rate REAL,
                severity TEXT NOT NULL,
                observed_status TEXT NOT NULL,
                teeth_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        conn.execute("""
            CREATE INDEX IF NOT EXISTS idx_records_scope
            ON records (member_id, device_id, dentition, detection_time DESC)
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS brush_sessions (
                session_id TEXT PRIMARY KEY,
                member_id TEXT NOT NULL,
                device_id TEXT NOT NULL,
                mode TEXT NOT NULL,
                started_at TEXT NOT NULL,
                ended_at TEXT,
                duration_sec INTEGER,
                created_at TEXT NOT NULL
            )
        """)
        conn.execute("""
            CREATE INDEX IF NOT EXISTS idx_brush_scope
            ON brush_sessions (member_id, device_id, started_at DESC)
        """)


def _row_to_record(row):
    return {
        "id": row["id"], "recordId": row["id"], "memberId": row["member_id"],
        "deviceId": row["device_id"], "dentition": row["dentition"],
        "time": row["time"], "detectionTime": row["detection_time"],
        "mode": row["mode"], "isDemo": bool(row["is_demo"]), "demo": bool(row["is_demo"]),
        "coverageRate": row["coverage_rate"], "severity": row["severity"],
        "observedStatus": row["observed_status"], "teeth": json.loads(row["teeth_json"]),
    }


def save_record(record):
    with _lock, _connect() as conn:
        conn.execute("""
            INSERT OR REPLACE INTO records
            (id, member_id, device_id, dentition, time, detection_time, mode,
             is_demo, coverage_rate, severity, observed_status, teeth_json, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            record["id"], record["memberId"], record["deviceId"], record["dentition"],
            record["time"], record["detectionTime"], record.get("mode", "日常清洁"),
            int(bool(record["isDemo"])), record["coverageRate"], record["severity"],
            record["observedStatus"], json.dumps(record["teeth"], ensure_ascii=False),
            datetime.now(timezone.utc).isoformat(timespec="milliseconds"),
        ))
    return record


def get_latest(member_id, device_id, dentition):
    with _lock, _connect() as conn:
        row = conn.execute("""
            SELECT * FROM records
            WHERE member_id=? AND device_id=? AND dentition=?
            ORDER BY detection_time DESC, created_at DESC LIMIT 1
        """, (member_id, device_id, dentition)).fetchone()
    return _row_to_record(row) if row else None


def list_records(member_id, dentition=None, limit=100):
    sql = "SELECT * FROM records WHERE member_id=?"
    params = [member_id]
    if dentition:
        sql += " AND dentition=?"
        params.append(dentition)
    sql += " ORDER BY detection_time DESC, created_at DESC LIMIT ?"
    params.append(limit)
    with _lock, _connect() as conn:
        rows = conn.execute(sql, params).fetchall()
    return [_row_to_record(row) for row in rows]


MIN_BRUSH_SECONDS = 30


def brush_state(member_id, device_id):
    with _lock, _connect() as conn:
        row = conn.execute("""
            SELECT session_id, started_at, ended_at, duration_sec,
                (SELECT session_id FROM brush_sessions
                 WHERE member_id=? AND device_id=? AND ended_at IS NOT NULL AND duration_sec>=?
                 ORDER BY rowid DESC LIMIT 1) AS last_counted_id
            FROM brush_sessions WHERE member_id=? AND device_id=?
            ORDER BY rowid DESC LIMIT 1
        """, (member_id, device_id, MIN_BRUSH_SECONDS, member_id, device_id)).fetchone()
    state = dict(member_id=member_id, device_id=device_id, session_id=None, running=False,
                 elapsed_ms=0, idle_ms=None, last_counted_id=None)
    if row:
        now = datetime.now(timezone.utc)
        running = row["ended_at"] is None
        def age_ms(stamp):
            return max(0, int((now - datetime.fromisoformat(stamp.replace("Z", "+00:00"))).total_seconds() * 1000))
        state.update(session_id=row["session_id"], running=running, last_counted_id=row["last_counted_id"],
                     elapsed_ms=age_ms(row["started_at"]) if running else row["duration_sec"] * 1000,
                     idle_ms=None if running else age_ms(row["ended_at"]))
    return state


def start_brush(member_id, device_id, mode="日常清洁"):
    from uuid import uuid4
    session_id = uuid4().hex
    now = datetime.now(timezone.utc).isoformat()
    with _lock, _connect() as conn:
        conn.execute("BEGIN IMMEDIATE")
        current = conn.execute("""
            SELECT * FROM brush_sessions WHERE member_id=? AND device_id=? AND ended_at IS NULL
            ORDER BY rowid DESC LIMIT 1
        """, (member_id, device_id)).fetchone()
        if current:
            return dict(current)
        conn.execute("""
            INSERT INTO brush_sessions
            (session_id, member_id, device_id, mode, started_at, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (session_id, member_id, device_id, mode, now, now))
        row = conn.execute("SELECT * FROM brush_sessions WHERE session_id=?", (session_id,)).fetchone()
    return dict(row)


def end_brush(member_id, device_id, session_id=None, duration_sec=None):
    now_dt = datetime.now(timezone.utc)
    now = now_dt.isoformat(timespec="milliseconds")
    with _lock, _connect() as conn:
        conn.execute("BEGIN IMMEDIATE")
        if session_id:
            row = conn.execute("""
                SELECT * FROM brush_sessions
                WHERE session_id=? AND member_id=? AND device_id=? AND ended_at IS NULL
            """, (session_id, member_id, device_id)).fetchone()
        else:
            row = conn.execute("""
                SELECT * FROM brush_sessions
                WHERE member_id=? AND device_id=? AND ended_at IS NULL
                ORDER BY started_at DESC LIMIT 1
            """, (member_id, device_id)).fetchone()
        if row is None:
            return None
        started = datetime.fromisoformat(row["started_at"].replace("Z", "+00:00"))
        seconds = int(duration_sec) if duration_sec is not None else max(0, int((now_dt - started).total_seconds()))
        conn.execute("UPDATE brush_sessions SET ended_at=?, duration_sec=? WHERE session_id=?",
                     (now, seconds, row["session_id"]))
        updated = conn.execute("SELECT * FROM brush_sessions WHERE session_id=?",
                               (row["session_id"],)).fetchone()
    return dict(updated)


def calendar_days(member_id, device_id=None):
    sql = "SELECT * FROM brush_sessions WHERE member_id=? AND ended_at IS NOT NULL AND duration_sec>=?"
    params = [member_id, MIN_BRUSH_SECONDS]
    if device_id:
        sql += " AND device_id=?"
        params.append(device_id)
    sql += " ORDER BY started_at"
    with _lock, _connect() as conn:
        rows = conn.execute(sql, params).fetchall()
    days = {}
    for row in rows:
        started = datetime.fromisoformat(row["started_at"].replace("Z", "+00:00")).astimezone()
        key = started.strftime("%Y-%m-%d")
        slot = 0 if started.hour < 12 else 1
        entry = days.setdefault(key, {"date": key, "slots": [None, None], "count": 0,
                                      "total_seconds": 0, "sessions": []})
        time_str = started.strftime("%H:%M")
        if entry["slots"][slot] is None or time_str < entry["slots"][slot]:
            entry["slots"][slot] = time_str
        entry["count"] += 1
        entry["total_seconds"] += int(row["duration_sec"] or 0)
        entry["sessions"].append({"session_id": row["session_id"], "start": time_str,
                                  "duration_sec": row["duration_sec"], "mode": row["mode"]})
    return list(days.values())


init_db()
