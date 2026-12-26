/* Build the public HTML prototype without SDKs, archives or local outputs. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'output', 'github-pages-site');
if (fs.existsSync(out)) throw new Error('Output already exists; preserve it and use a fresh checkout.');
fs.mkdirSync(out, {recursive: true});
for (const name of ['design_preview', 'assets']) {
  fs.cpSync(path.join(root, name), path.join(out, name), {
    recursive: true,
    filter: src => !/^(verify-.*|serve\.cjs|start-preview\.cmd|\.gitkeep)$/.test(path.basename(src))
  });
}
// Only this static build may simulate a brush. API outages never enable it.
const index = path.join(out, 'design_preview', 'index.html');
const html = fs.readFileSync(index, 'utf8');
if (!html.includes('<head>')) throw new Error('Missing preview head');
fs.writeFileSync(index, html.replace('<head>', '<head><meta name="brush-preview" content="simulate"><script src="preview-brush-log.js?v=1" defer></script>'));
// Online visitors download the existing release rather than a local delivery path.
const app = path.join(out, 'design_preview', 'app.js');
const localApk = '../deliveries/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk';
const releaseApk = 'https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk';
const code = fs.readFileSync(app, 'utf8');
if (!code.includes(localApk)) throw new Error('APK link changed; review the online download target.');
fs.writeFileSync(app, code.replaceAll(localApk, releaseApk));
fs.copyFileSync(path.join(root, 'tools', 'pages-entry.html'), path.join(out, 'index.html'));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('Pages site: ' + out);

