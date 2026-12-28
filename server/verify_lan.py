"""Isolated acceptance test using real U-Net, Qwen and a disposable SQLite file."""
import os
from pathlib import Path
import subprocess
import time
import sys
import tempfile
import secrets
import socket
from fastapi.testclient import TestClient

def verify():
    import lan_api
    import push_frames
    import store
    assert lan_api.infer.predictor is not None
    with TestClient(lan_api.api) as c:
        assert c.get("/family").status_code==401
        token=c.post("/pair",json={"code":os.environ["TOOTH_PAIR_CODE"]}).json()["token"]
        c.headers["Authorization"]="Bearer "+token
        assert not c.get("/family").json()["records"]
        for online, charging in [(True,True),(True,False),(False,False)]:
            data=dict(device_id="v6-demo",connected=online,charging=charging,battery_percent=5)
            assert c.post("/api/device/status",json=data).status_code==200
            live=c.get("/member/lin").json()["device"]
            assert live["connected"]==online and live["battery_percent"]==(5 if online else None)
        assert c.put("/member/lin",json=dict(name="Test",age=31)).status_code==200
        img=next(iter(push_frames.samples()))
        assert c.post("/member/you/scan?fdi=11",content=img).status_code==422
        r=c.post("/member/lin/draft/scan?fdi=11",content=img).json()
        assert not r["saved"] and not c.get("/family").json()["records"]
        uid=r["record"]["id"]
        assert c.post(f"/member/chen/draft/{uid}/save",json={}).status_code==410
        for _ in range(2):
            assert c.post(f"/member/lin/draft/{uid}/save",json={}).json()["saved"]
        assert len(c.get("/family").json()["records"])==1
        assert c.post("/member/chen/scan?fdi=11",content=img).json()["saved"]
        print("PASS: draft isolation, explicit save, retry and legacy client", flush=True)
        assert r["mask"] and not r["record"]["isDemo"]
        assert sum(v is not None for v in r["record"]["teeth"].values())==1
        print("U-Net",r["record"]["coverageRate"],flush=True)
        assert c.post("/member/lin/brush/start").json()["timer"]["running"]
        time.sleep(31)
        c.post("/member/lin/brush/pause")
        time.sleep(2.7)
        assert c.get("/member/lin").json()["days"][0]["count"]==1
        for q in ["我今天刷牙几次？请只说次数。","刚才提到的次数是多少？"]:
            r=c.post("/member/lin/chat",json=dict(text=q))
            assert r.status_code==200,r.text[:100]
            print("Qwen:",r.json()["answer"][:160],flush=True)
            assert r.json()["evidence"]["brushing"][0][1]==1
        assert not c.get("/member/chen").json()["turns"]
        assert len(c.get("/member/lin").json()["turns"])==2
        subprocess.run([sys.executable,"-B","-c",
            "import store,sqlite3; c=sqlite3.connect(store.DB_PATH); assert len(store.list_records('lin'))==1 and len(store.calendar_days('lin'))==1 and c.execute('select count(*) from turns').fetchone()[0]==2"],cwd=Path(__file__).parent,check=True)
        assert c.delete("/member/lin/chat").status_code==200
        assert not c.get("/member/lin").json()["turns"]
        print("PASS: independent DB reopen, family separation, chat clear")

if __name__=="__main__":
    rt=Path(__file__).resolve().parents[1]/"output/lan-runtime"
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        with socket.socket() as s:
            s.bind(("127.0.0.1",0))
            port=s.getsockname()[1]
        os.environ.update(TOOTH_LAN_DB=str(Path(folder)/"test.db"),TOOTH_LLM_PORT=str(port),
            TOOTH_PAIR_CODE=secrets.token_hex(5),TOOTH_LLM_KEY=secrets.token_hex(16))
        p=subprocess.Popen([rt/"llama/llama-server.exe","-m",rt/"qwen.gguf","--host","127.0.0.1","--port",str(port),"-t","4","-np","1","-c","4096","--api-key",os.environ["TOOTH_LLM_KEY"],"--no-webui"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        try:
            time.sleep(4)
            verify()
        finally:
            p.terminate()
            p.wait()
