"""Freeze one local source/APK/evidence delivery; refuse to overwrite it."""
from pathlib import Path
from datetime import datetime, timezone
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parents[2]
delivery = root / 'deliveries/stage7_v1.0'
target = delivery / 'AI-Tooth-Elf-stage7_v1.0-source-and-evidence.zip'
if target.exists():
    raise SystemExit('Frozen ZIP exists; never overwrite a delivered version')
skip = {'.git', '.gradle', '.dart_tool', '.cxx', 'build', 'node_modules', '__pycache__', '.idea'}
files = []
for folder in ['lib', 'test', 'assets', 'android', 'web', 'design_preview', 'docs', 'tools', 'third_party_licenses', 'output/stage7_v1.0', 'output/playwright/stage7_v1.0']:
    for source in (root / folder).rglob('*'):
        relative = source.relative_to(root)
        if source.is_file() and not any(p in skip for p in relative.parts) and relative.as_posix() != 'android/local.properties':
            files.append(source)
for name in ['README.md', 'PROJECT_CONTEXT.md', 'CHANGELOG.md', 'AGENTS.md', 'pubspec.yaml', 'pubspec.lock', 'analysis_options.yaml', 'l10n.yaml', '.metadata', '.gitignore']:
    files.append(root / name)
for name in ['output/stage6_v1.1/verify-typography.js', 'output/stage5_v2.3/verify-browser.js', 'output/stage3C_v1.4/browser.config.json']:
    # Small read-only checker inputs used by prepare-checks.cjs, not old caches.
    files.append(root / name)
files.append(delivery / 'AI-Tooth-Elf-stage7_v1.0-debug.apk')
files.append(delivery / 'AI-Tooth-Elf-stage7_v1.0-debug.apk.sha256')
files = sorted(set(files), key=lambda p: p.relative_to(root).as_posix())
manifest = []
with zipfile.ZipFile(target, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
    for source in files:
        relative = source.relative_to(root).as_posix()
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        archive.write(source, 'ai_tooth_protection_elf/' + relative)
        manifest.append({'file': relative, 'bytes': source.stat().st_size, 'sha256': digest})
    archive.writestr('ai_tooth_protection_elf/DELIVERY_MANIFEST.json', json.dumps({'stage': 'stage7_v1.0', 'files': manifest}, ensure_ascii=False, indent=2))
    archive.writestr('ai_tooth_protection_elf/SHA256SUMS.txt', ''.join(item['sha256'] + '  ' + item['file'] + '\n' for item in manifest))
with zipfile.ZipFile(target) as archive:
    bad = archive.testzip()
    if bad:
        raise RuntimeError('ZIP CRC failed: ' + bad)
    for item in manifest:
        data = archive.read('ai_tooth_protection_elf/' + item['file'])
        if len(data) != item['bytes'] or hashlib.sha256(data).hexdigest() != item['sha256']:
            raise RuntimeError('ZIP SHA mismatch: ' + item['file'])
digest = hashlib.sha256(target.read_bytes()).hexdigest()
(delivery / (target.name + '.sha256')).write_text(digest + '  ' + target.name + '\n', encoding='utf-8')
result = {'executedAt': datetime.now(timezone.utc).isoformat(), 'stage': 'stage7_v1.0', 'zip': str(target), 'bytes': target.stat().st_size, 'sha256': digest, 'files': len(manifest), 'allEntriesReadBackAndShaVerified': True, 'excludes': ['SDK/Pub/Gradle/build caches', 'machine local.properties', 'historical archives/deliveries'], 'passed': True}
(delivery / 'PACKAGE_VERIFICATION.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(result, ensure_ascii=False))
