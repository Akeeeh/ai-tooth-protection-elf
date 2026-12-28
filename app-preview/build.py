"""Build a standalone offline preview from the Pages pipeline. No Flutter outputs touched."""
from pathlib import Path
import os, shutil, subprocess, tempfile, hashlib, zipfile

src = Path(__file__).resolve().parent
root = src.parent
out = root / 'output/android-preview'
out.mkdir(parents=True, exist_ok=True)
sdk = Path(os.getenv('ANDROID_HOME', 'D:/AndroidStudio/SDK'))
jdk = Path(os.getenv('JAVA_HOME', 'D:/AndroidStudio/AndroidStudio/jbr'))
os.environ['JAVA_HOME'] = str(jdk)
tools = sdk / 'build-tools/36.0.0'
jar = sdk / 'platforms/android-34/android.jar'
key = Path.home()/'.android/debug.keystore'
assert key.exists(), 'Android debug key missing'
stage = Path(tempfile.mkdtemp(dir=out))
print(stage, flush=True)

def run(*args):
    subprocess.run(list(map(str,args)), cwd=stage, check=True)

for d in ('design_preview','assets','tools'):
    (stage/d).mkdir()
for f in ('build-pages.cjs','pages-entry.html'):
    shutil.copy2(root/'tools'/f,stage/'tools'/f)
for d in ('design_preview','assets'):
    shutil.copytree(root/d,stage/d,dirs_exist_ok=True,ignore=shutil.ignore_patterns('assembled.glb'))
run('node','tools/build-pages.cjs')
site = stage/'output/github-pages-site'
web = site/'design_preview'
app = web/'app.js'
code = app.read_text('utf8')
anchor = "if (!params.has('app')) { initWorkbench(); return; }"
assert code.count(anchor)==1 and 'function initBrushPreview()' in code
app.write_text(code.replace(anchor,(src/'phone.js').read_text('utf8')+'\n'+anchor),encoding='utf8')
shutil.copy2(src/'phone.css',web)
index = web/'index.html'
index.write_text(index.read_text('utf8').replace('</head>','<link rel="stylesheet" href="phone.css"></head>'),encoding='utf8')
run('node','--check',app)
drawable = stage/'res/drawable'
drawable.mkdir(parents=True)
shutil.copy2(src/'tooth.xml',drawable)
aapt = tools/'aapt2.exe'
run(aapt,'compile','--dir','res','-o','res.zip')
run(aapt,'link','-I',jar,'--manifest',src/'AndroidManifest.xml','-o','base.apk','res.zip')
run(jdk/'bin/javac.exe','-encoding','UTF-8','--release','8','-cp',jar,'-d','classes',src/'Preview.java')
run(jdk/'bin/jar.exe','cf','classes.jar','-C','classes','.')
run(tools/'d8.bat','--lib',jar,'--min-api','26','--output','dex.zip','classes.jar')
with zipfile.ZipFile(stage/'base.apk','a',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
    z.writestr('classes.dex',zipfile.ZipFile(stage/'dex.zip').read('classes.dex'))
    for p in sorted(site.rglob('*')):
        if p.is_file():
            z.write(p,'assets/'+p.relative_to(site).as_posix(),
                    zipfile.ZIP_STORED if p.suffix=='.glb' else zipfile.ZIP_DEFLATED)
run(tools/'zipalign.exe','-f','4','base.apk','aligned.apk')
apk = stage/'Tooth-Elf-Preview-1.0.apk'
sign = tools/'apksigner.bat'
run(sign,'sign','--ks',key,'--ks-key-alias','androiddebugkey','--ks-pass','pass:android','--key-pass','pass:android','--out',apk,'aligned.apk')
run(sign,'verify','--verbose',apk)
run(tools/'zipalign.exe','-c','4',apk)
with zipfile.ZipFile(apk) as z:
    assert z.testzip() is None
    for p in site.rglob('*'):
        if p.is_file():
            assert z.read('assets/'+p.relative_to(site).as_posix())==p.read_bytes()
    z.extractall(stage/'verified',members=[n for n in z.namelist() if n.startswith('assets/')])
digest=hashlib.sha256(apk.read_bytes()).hexdigest()
shutil.copyfile(apk,out/apk.name)
(out/(apk.name+'.sha256')).write_text(digest+'  '+apk.name+'\n')
print(apk.name,apk.stat().st_size,digest)
