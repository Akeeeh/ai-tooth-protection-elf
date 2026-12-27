"""Run a private LAN service. Only the authenticated API listens on Wi-Fi."""
from pathlib import Path
import datetime as dt
import ipaddress
import os
import secrets
import socket
import subprocess
import sys
import time
import threading
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
RUNTIME = ROOT / "output/lan-runtime"
DATA = ROOT / "server/data/household"
sys.path.insert(0, str(RUNTIME / "python"))


def certificate():
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.x509.oid import NameOID
    DATA.mkdir(parents=True, exist_ok=True)
    key, cert = DATA / "private.pem", DATA / "public.pem"
    if not key.exists() and not cert.exists():
        private = ec.generate_private_key(ec.SECP256R1())
        name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "tooth-elf.lan")])
        now = dt.datetime.now(dt.timezone.utc)
        public = (x509.CertificateBuilder().subject_name(name).issuer_name(name)
                  .public_key(private.public_key()).serial_number(x509.random_serial_number())
                  .not_valid_before(now-dt.timedelta(days=1)).not_valid_after(now+dt.timedelta(days=730))
                  .add_extension(x509.SubjectAlternativeName([x509.DNSName("tooth-elf.lan")]), False)
                  .sign(private, hashes.SHA256()))
        key.write_bytes(private.private_bytes(serialization.Encoding.PEM,
                        serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
        cert.write_bytes(public.public_bytes(serialization.Encoding.PEM))
    public = x509.load_pem_x509_certificate(cert.read_bytes())
    (RUNTIME / "pin.der").write_bytes(public.public_bytes(serialization.Encoding.DER))
    return key, cert


def main():
    key, cert = certificate()
    if "--prepare" in sys.argv:
        return
    ip = ipaddress.ip_address(sys.argv[1])
    if ip.version != 4 or not ip.is_private or ip.is_unspecified or ip.is_multicast:
        raise ValueError("Choose the private Wi-Fi address")
    with socket.socket() as sock:
        sock.bind((str(ip), 8743))
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    os.environ.update(TOOTH_LLM_PORT=str(port), TOOTH_PAIR_CODE=secrets.token_hex(5),
                      TOOTH_LLM_KEY=secrets.token_urlsafe(32),
                      TOOTH_LAN_DB=str(DATA / "care.sqlite"))
    import uvicorn
    import lan_api
    if lan_api.infer.predictor is None:
        raise RuntimeError("U-Net unavailable")
    url = f"https://{ip}:8743"
    info = DATA / "connection.txt"
    with open(RUNTIME / "llama.log", "w", encoding="utf8") as log:
        proc = subprocess.Popen([RUNTIME / "llama/llama-server.exe", "-m", RUNTIME / "qwen.gguf",
            "--host", "127.0.0.1", "--port", str(port), "-c", "4096", "-t", "4", "-np", "1",
            "--api-key", os.environ["TOOTH_LLM_KEY"], "--no-webui", "--no-warmup"],
            stdout=log, stderr=log, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        try:
            opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
            for _ in range(90):
                if proc.poll() is not None:
                    raise RuntimeError("Check output/lan-runtime/llama.log")
                try:
                    with opener.open(f"http://127.0.0.1:{port}/health", timeout=2) as response:
                        if response.status == 200:
                            break
                except OSError:
                    pass
                time.sleep(1)
            else:
                raise RuntimeError("Qwen startup timeout")
            stop = DATA / "stop.request"
            stop.unlink(missing_ok=True)
            info.write_text(url+"\n"+os.environ["TOOTH_PAIR_CODE"]+"\n", encoding="utf8")
            print(url, "Pairing code in", info, flush=True)
            if "--display" in sys.argv:
                print("Pairing code:", os.environ["TOOTH_PAIR_CODE"], flush=True)
            service = uvicorn.Server(uvicorn.Config(lan_api.api, host=str(ip), port=8743,
                        ssl_keyfile=str(key), ssl_certfile=str(cert), access_log=False, log_level="warning"))
            def watch_stop():
                while not service.should_exit:
                    if stop.exists():
                        service.should_exit = True
                        break
                    time.sleep(0.5)
            threading.Thread(target=watch_stop,daemon=True).start()
            service.run()
        finally:
            info.unlink(missing_ok=True)
            proc.terminate()
            proc.wait(timeout=10)


if __name__ == "__main__":
    main()
