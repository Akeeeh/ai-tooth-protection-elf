"""Run from repo root with python -I -B tools/verify-brush-events.py. Uses a disposable database."""
import shutil
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from tempfile import TemporaryDirectory

from fastapi.testclient import TestClient


def verify_device_status(client, app):
    from unittest.mock import patch

    def report(**fields):
        data = dict(device_id="v6-demo", connected=True, battery_percent=9, charging=False)
        return client.post("/api/device/status", json={**data, **fields})

    def read(device="v6-demo"):
        return client.get("/api/status", params={"device_id": device}).json()

    with patch.object(app, "perf_counter", return_value=10) as clock:
        assert not read()["connected"]
        app.note_activity("legacy")
        assert read("legacy")["connected"] and read("legacy")["battery_percent"] is None
        for bad in (-1, 101, True, "9", 3.5):
            assert report(battery_percent=bad).status_code == 422
        assert report(charging=1).status_code == report(connected="true").status_code == 422
        assert report().json()["battery_percent"] == 9
        assert not read("other")["connected"]
        clock.return_value = 19.999
        assert read()["connected"]
        clock.return_value = 20
        assert not read()["connected"] and read()["battery_percent"] is None
        assert not read("legacy")["connected"]
        assert report(charging=True, battery_percent=0).json()["charging"]
        assert not report(connected=False).json()["connected"]
        app.note_activity("v6-demo")
        assert not read()["connected"] and read()["charging"] is None
        assert report(battery_percent=100).json()["connected"]
    app.device_reports.clear()
    print("PASS: device status, validation, expiry, disconnect and recovery")


def verify():
    server = Path(__file__).resolve().parents[1] / "server"
    with TemporaryDirectory() as folder:
        shutil.copyfile(server / "store.py", Path(folder) / "store.py")
        sys.path[:0] = [folder, str(server)]
        import store
        assert store.DB_PATH.resolve().is_relative_to(Path(folder).resolve())
        import app
        assert app.store is store
        with TestClient(app.app) as client:
            verify_device_status(client, app)
            user = dict(member_id="lin", device_id="v6-demo")

            def event(name, status=200, **data):
                response = client.post("/api/brush/" + name, json={**user, **data})
                assert response.status_code == status, response.text
                return response.json()

            def read(name, **scope):
                response = client.get("/api/brush/" + name, params={**user, **scope})
                assert response.status_code == 200
                return response.json()

            assert read("state")["session_id"] is None
            now = datetime(2026, 12, 26, 8, tzinfo=timezone.utc)
            store._brush_now = lambda: now
            # Two segments total 9.999 s. A short pause resumes, a full pause resets.
            for gap in (2500, 2501):
                event("start")
                event("end", duration_ms=6000)
                now += timedelta(milliseconds=2499)
                resumed = event("start")
                assert resumed["remaining_ms"] == 114000
                event("end", duration_ms=3999)
                assert read("state")["elapsed_ms"] == 9999
                now += timedelta(milliseconds=gap)
                fresh = event("start")
                assert fresh["session_id"] != resumed["session_id"]
                assert fresh["remaining_ms"] == 120000
                assert read("state")["elapsed_ms"] == 0
                assert not read("calendar")["days"]
                event("end", duration_ms=0)
                now += timedelta(milliseconds=2500)
            for seconds in (0, 29, 30, 120, 121):
                sid = event("start")["session_id"]
                assert event("start")["session_id"] == sid
                assert read("state")["running"]
                assert not read("state", member_id="you")["running"]
                assert not read("state", device_id="other")["running"]
                event("end", 404, member_id="you", session_id=sid)
                event("end", 422, session_id=sid, duration_sec=-1)
                event("end", 422, session_id=sid, duration_sec=True)
                result = event("end", session_id=sid, duration_sec=seconds)
                assert not result["counted"] and result["pending"]
                now += timedelta(milliseconds=2499)
                assert read("state")["pending"] and read("state")["last_counted_id"] != sid
                assert all(s["session_id"] != sid for d in read("calendar")["days"] for s in d["sessions"])
                now += timedelta(milliseconds=1)
                assert not read("state")["pending"]
                if seconds >= 120:
                    assert event("end", session_id=sid)["counted"]
                else:
                    event("end", 404, session_id=sid)
                state = read("state")
                assert not state["running"] and state["elapsed_ms"] == min(seconds, 120) * 1000
                assert state["idle_ms"] >= 0
                if seconds < 30:
                    assert not read("calendar")["days"] and not state["last_counted_id"]
                else:
                    assert state["last_counted_id"] == sid

            before = read("calendar")["days"]
            assert sum(d["count"] for d in before) == 3
            assert sum(d["total_seconds"] for d in before) == 270
            assert not read("calendar", member_id="you")["days"]
            assert not read("calendar", device_id="other")["days"]
            # Old clients may omit duration. Never round a partial second up to 30.
            last = event("start")["session_id"]
            now += timedelta(milliseconds=29550)
            assert not event("end", session_id=last)["counted"]
            now += timedelta(milliseconds=2500)
            assert read("state")["last_counted_id"] == sid
            assert read("calendar")["days"] == before
            first = event("start")["session_id"]
            now += timedelta(milliseconds=15500)
            event("end", session_id=first)
            now += timedelta(milliseconds=2499)
            second = event("start")["session_id"]
            event("end", 404, session_id=first)
            assert read("state")["elapsed_ms"] == 15500
            now += timedelta(milliseconds=14500)
            assert event("end", session_id=second)["duration_sec"] == 30
            now += timedelta(seconds=2)
            third = event("start")["session_id"]
            assert read("calendar")["days"] == before
            assert event("end", session_id=third, duration_sec=2)["duration_sec"] == 32
            now += timedelta(milliseconds=2500)
            assert read("state")["last_counted_id"] == third
            assert sum(d["count"] for d in read("calendar")["days"]) == 4
            assert sum(d["total_seconds"] for d in read("calendar")["days"]) == 302
            cycle = event("start")
            assert cycle["remaining_ms"] == 120000
            event("end", 422, duration_ms=10, duration_sec=1)
            event("end", duration_ms=70555)
            now += timedelta(milliseconds=2499)
            resumed = event("start")
            assert resumed["remaining_ms"] == 49445
            now += timedelta(milliseconds=49444)
            assert read("state")["running"] and read("state")["elapsed_ms"] == 119999
            now += timedelta(milliseconds=1)
            state = read("state")
            assert not state["running"] and state["stop_required"] and state["pending"]
            fresh = event("start")
            assert fresh["remaining_ms"] == 120000
            now += timedelta(milliseconds=2499)
            assert read("state")["last_counted_id"] == third
            now += timedelta(milliseconds=1)
            assert read("state")["last_counted_id"] == resumed["session_id"]
            assert event("end", session_id=resumed["session_id"])["counted"]
            assert read("state")["running"]
            now += timedelta(seconds=120)
            assert sum(d["total_seconds"] for d in read("calendar")["days"]) == 542
            print("PASS: 2499/2500ms, 120s cap, missing/late end, restart and isolation")


if __name__ == "__main__":
    verify()
