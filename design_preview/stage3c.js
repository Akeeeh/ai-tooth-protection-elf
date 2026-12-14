(async () => {
  if (!new URLSearchParams(location.search).has('app')) {
    document.body.dataset.view = innerWidth > 1900 ? 'both' : 'mobile';
    document.querySelectorAll('#workbench>iframe').forEach(frame => frame.src = frame.dataset.src);
    document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => document.body.dataset.view = b.dataset.view);
    return;
  }
  document.body.replaceChildren(document.querySelector('#app').content.cloneNode(true));
  const frame = document.querySelector('#model'), status = document.querySelector('#status');
  const raw = await (await fetch('../assets/web/dental/牙齿牙龈_精简交互预览.html')).text();
  const adapter = await (await fetch('../assets/web/dental/care-bridge.js')).text();
  const record = JSON.parse(localStorage.getItem('stage3c-preview-record') || '{"11":0,"26":45}');
  localStorage.setItem('stage3c-preview-record', JSON.stringify(record));
  const controls = [...document.querySelectorAll('button,input')];
  function enable(ready) { controls.forEach(b => b.disabled = !ready); }
  function restore() {
    const m = frame.contentWindow.__lite;
    m.plaque.clearAll();
    for (const [fdi, percent] of Object.entries(record)) if (percent !== null) m.plaque.setFDI(Number(fdi), percent / 100);
    status.textContent = 'Demo / 演示数据 · 本地模型已就绪，记录已恢复';
  }
  function load() {
    enable(false);
    frame.srcdoc = raw.replace('</body>', `<script>${adapter}\nwindow.__careInstallDentalBridge(data=>parent.postMessage(JSON.stringify(data),${JSON.stringify(location.origin)}));<\/script></body>`);
  }
  addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.origin !== location.origin || typeof event.data !== 'string') return;
    const msg = JSON.parse(event.data);
    if (msg.type === 'ready') { enable(true); restore(); }
    if (msg.type === 'select') document.querySelector('#selection').textContent = `FDI ${msg.fdi} · ${msg.nameZh} · Universal ${msg.universal} · Palmer ${msg.palmer} · ${record[msg.fdi] == null ? '未检测' : record[msg.fdi] + '%'}`;
    if (msg.type === 'error') status.textContent = msg.message;
  });
  for (const [value, label] of [['all','全口'],['upper','上颌'],['lower','下颌'],['anterior','前牙'],['posterior','后牙']]) {
    const b = document.createElement('button'); b.textContent = label;
    b.onclick = () => frame.contentWindow.__lite.setRegion(value);
    document.querySelector('#regions').append(b); controls.push(b);
  }
  document.querySelector('#jaw').oninput = e => frame.contentWindow.__lite.model.setJawOpen(Number(e.target.value));
  for (const [id, factor] of [['zoomIn',.82],['zoomOut',1.22]]) document.querySelector('#'+id).onclick = () => frame.contentWindow.__lite.zoom(factor);
  document.querySelector('#reset').onclick = () => frame.contentWindow.__careReset();
  document.querySelector('#clear').onclick = () => {frame.contentWindow.__lite.plaque.clearAll(); status.textContent = '已清除当前显示；保存的记录仍保留';};
  document.querySelector('#restore').onclick = restore;
  document.querySelector('#reload').onclick = load;
  document.querySelector('#capture').onclick = () => {
    const png = frame.contentWindow.__lite.viewer.capture();
    try {localStorage.setItem('stage3c-preview-capture', png); showCapture(png);status.textContent='截图已保存到此浏览器 · Demo';}
    catch {status.textContent='截图保存失败，存储空间可能不足';}
  };
  function showCapture(png) { const img = document.querySelector('#saved'); img.src = png; img.hidden = false; }
  const saved = localStorage.getItem('stage3c-preview-capture'); if (saved) showCapture(saved);
  load();
})();
