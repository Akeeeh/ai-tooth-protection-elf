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
    filter: src => !/^(verify-.*|serve\.cjs|start-preview\.cmd|\.gitkeep)$/.test(path.basename(src)) && !/\.(apk|aab)(?:\.sha256)?$/i.test(path.basename(src))
  });
}
// Only this static build may simulate a brush. API outages never enable it.
const index = path.join(out, 'design_preview', 'index.html');
const html = fs.readFileSync(index, 'utf8');
if (!html.includes('<head>')) throw new Error('Missing preview head');
fs.writeFileSync(index, html.replace('<head>', '<head><meta name="brush-preview" content="simulate"><script src="preview-brush-log.js?v=1" defer></script>'));
// APKs are local-only; never publish a download entry or package.
const app = fs.readFileSync(path.join(out, 'design_preview', 'app.js'), 'utf8');
if (/class="apk-download"|releases\/download\/[^"']*\.apk/i.test(app)) throw new Error('Public preview must not expose an APK download.');
fs.copyFileSync(path.join(root, 'tools', 'pages-entry.html'), path.join(out, 'index.html'));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('Pages site: ' + out);

