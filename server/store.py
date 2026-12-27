"""SQLite persistence for detection records and brushing sessions.

Database lives at server/data/teeth_live.db and is excluded from Git via
server/data/.gitignore. All public functions are thread-safe for FastAPI.
"""
import os
import json
import sqlite3
import threading
from datetime import datetime, timedelta, timezone
from pathlib import Path

DB_PATH = Path(os.environ.get("TOOTH_LAN_DB") or Path(__file__).resolve().parent / "data" / "teeth_live.db")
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
        columns = {r["name"] for r in conn.execute("PRAGMA table_info(brush_sessions)")}
        if "segment_start" not in columns:
            conn.execute("ALTER TABLE brush_sessions ADD COLUMN segment_start TEXT")
        if "remainder_ms" not in columns:
            conn.execute("ALTER TABLE brush_sessions ADD COLUMN remainder_ms INTEGER DEFAULT 0")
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
PAUSE = timedelta(milliseconds=2500)
CYCLE_MS = 120000


def _brush_now():
    return datetime.now(timezone.utc)


def _cutoff(now):
    return (now - PAUSE).isoformat(timespec="microseconds")


def _active_ms(row, now, duration_ms=None):
    total = (row["duration_sec"] or 0) * 1000 + row["remainder_ms"]
    if row["ended_at"]:
        return total
    if duration_ms is not None:
        return total + duration_ms
    start = datetime.fromisoformat((row["segment_start"] or row["started_at"]).replace("Z", "+00:00"))
    return total + max(0, (now - start) // timedelta(milliseconds=1))


def _deadline(row):
    start = datetime.fromisoformat((row["segment_start"] or row["started_at"]).replace("Z", "+00:00"))
    previous = (row["duration_sec"] or 0) * 1000 + row["remainder_ms"]
    return start + timedelta(milliseconds=CYCLE_MS - previous)


def _close_due(conn, member_id, device_id, now):
    # Materialize the exact deadline even when no browser was polling.
    rows = conn.execute("""SELECT * FROM brush_sessions WHERE member_id=? AND ended_at IS NULL
                           AND (? IS NULL OR device_id=?)""", (member_id, device_id, device_id)).fetchall()
    for row in rows:
        deadline = _deadline(row)
        if now >= deadline:
            conn.execute("""UPDATE brush_sessions SET ended_at=?, duration_sec=?, remainder_ms=0
                            WHERE session_id=? AND ended_at IS NULL""",
                         (deadline.isoformat(timespec="microseconds"), CYCLE_MS // 1000, row["session_id"]))


def brush_state(member_id, device_id):
    with _lock, _connect() as conn:
        now = _brush_now()
        _close_due(conn, member_id, device_id, now)
        row = conn.execute("""
            SELECT *,
                (SELECT session_id FROM brush_sessions
                 WHERE member_id=? AND device_id=? AND ended_at<=? AND duration_sec>=?
                 ORDER BY rowid DESC LIMIT 1) AS last_counted_id
            FROM brush_sessions WHERE member_id=? AND device_id=?
            ORDER BY rowid DESC LIMIT 1
        """, (member_id, device_id, _cutoff(now), MIN_BRUSH_SECONDS, member_id, device_id)).fetchone()
    state = dict(member_id=member_id, device_id=device_id, session_id=None, running=False, pending=False,
                 elapsed_ms=0, stop_required=False, idle_ms=None, last_counted_id=None)
    if row:
        running = row["ended_at"] is None
        idle = None if running else now - datetime.fromisoformat(row["ended_at"].replace("Z", "+00:00"))
        state.update(session_id=row["session_id"], running=running, last_counted_id=row["last_counted_id"],
                     stop_required=_active_ms(row, now) >= CYCLE_MS,
                     elapsed_ms=_active_ms(row, now), pending=idle is not None and idle < PAUSE,
                     idle_ms=None if running else max(0, idle // timedelta(milliseconds=1)))
    return state


def start_brush(member_id, device_id, mode="日常清洁"):
    from uuid import uuid4
    session_id = uuid4().hex
    with _lock, _connect() as conn:
        conn.execute("BEGIN IMMEDIATE")
        now = _brush_now()
        _close_due(conn, member_id, device_id, now)
        stamp = now.isoformat(timespec="microseconds")
        current = conn.execute("""
            SELECT * FROM brush_sessions WHERE member_id=? AND device_id=?
            AND (ended_at IS NULL OR (ended_at>? AND duration_sec<?))
            ORDER BY ended_at IS NULL DESC, rowid DESC LIMIT 1
        """, (member_id, device_id, _cutoff(now), CYCLE_MS // 1000)).fetchone()
        if current and current["ended_at"] is None:
            return dict(current, remaining_ms=CYCLE_MS - _active_ms(current, now))
        if current:
            # Rotate the segment ID so a delayed end cannot stop the resumed motor.
            conn.execute("""UPDATE brush_sessions SET session_id=?, segment_start=?, ended_at=NULL
                            WHERE session_id=?""", (session_id, stamp, current["session_id"]))
        else:
            conn.execute("""
                INSERT INTO brush_sessions
                (session_id, member_id, device_id, mode, started_at, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (session_id, member_id, device_id, mode, stamp, stamp))
        row = conn.execute("SELECT * FROM brush_sessions WHERE session_id=?", (session_id,)).fetchone()
    return dict(row, remaining_ms=CYCLE_MS - _active_ms(row, now))


def end_brush(member_id, device_id, session_id=None, duration_ms=None):
    with _lock, _connect() as conn:
        conn.execute("BEGIN IMMEDIATE")
        if session_id:
            row = conn.execute("""
                SELECT * FROM brush_sessions
                WHERE session_id=? AND member_id=? AND device_id=? AND (ended_at IS NULL OR duration_sec=?)
            """, (session_id, member_id, device_id, CYCLE_MS // 1000)).fetchone()
        else:
            row = conn.execute("""
                SELECT * FROM brush_sessions
                WHERE member_id=? AND device_id=? AND ended_at IS NULL
                ORDER BY started_at DESC LIMIT 1
            """, (member_id, device_id)).fetchone()
        if row is None:
            return None
        now = _brush_now()
        if row["ended_at"]:
            return dict(row, pending=row["ended_at"] > _cutoff(now))
        ended = min(now, _deadline(row))
        total = CYCLE_MS if now >= _deadline(row) else min(CYCLE_MS, _active_ms(row, now, duration_ms))
        seconds, remainder = divmod(total, 1000)
        conn.execute("UPDATE brush_sessions SET ended_at=?, duration_sec=?, remainder_ms=? WHERE session_id=?",
                     (ended.isoformat(timespec="microseconds"), seconds, remainder, row["session_id"]))
        updated = conn.execute("SELECT * FROM brush_sessions WHERE session_id=?",
                               (row["session_id"],)).fetchone()
    return dict(updated, pending=now - ended < PAUSE)


def calendar_days(member_id, device_id=None):
    sql = "SELECT * FROM brush_sessions WHERE member_id=? AND ended_at<=? AND duration_sec>=?"
    now = _brush_now()
    params = [member_id, _cutoff(now), MIN_BRUSH_SECONDS]
    if device_id:
        sql += " AND device_id=?"
        params.append(device_id)
    sql += " ORDER BY started_at"
    with _lock, _connect() as conn:
        _close_due(conn, member_id, device_id, now)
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
