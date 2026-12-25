// App adapter. Both licensed standalone HTML files remain byte-identical.
window.__careInstallDentalBridge = function (post) {
  window.__careDispose?.();
  const config = window.__careDentalConfig ?? {dentition: 'permanent'};
  const primary = [51,52,53,54,55,61,62,63,64,65,71,72,73,74,75,81,82,83,84,85];
  const permanent = [11,12,13,14,15,16,17,18,21,22,23,24,25,26,27,28,31,32,33,34,35,36,37,38,41,42,43,44,45,46,47,48];
  const allowed = config.dentition === 'primary' ? primary : permanent;
  let disposed = false, observer, m, selected, style;
  const started = Date.now();
  const fail = message => { clearInterval(timer); if (!disposed) post({type:'error', message}); };
  const timer = setInterval(() => {
    if (disposed) return;
    if (window.__lite?.ready !== true) {
      if (Date.now() - started > 30000) fail('本地牙齿模型初始化超时，请重试');
      return;
    }
    clearInterval(timer);
    try {
      m = window.__lite;
      if (!['primary','permanent'].includes(config.dentition)) throw Error('未知牙列');
      if (config.dentition === 'primary' && (m.dentition !== 'primary' || m.age !== 3 ||
          !Array.isArray(m.primaryFDI) || m.primaryFDI.length !== 20 ||
          new Set(m.primaryFDI).size !== 20 || !primary.every(fdi=>m.primaryFDI.includes(fdi)))) {
        throw Error('乳牙资源接口不匹配');
      }
      if (config.dentition === 'permanent' && m.dentition === 'primary') throw Error('恒牙资源不匹配');
      const set = m.plaque.setFDI.bind(m.plaque), get = m.plaque.getFDI.bind(m.plaque);
      m.plaque.setFDI = (fdi, coverage) => {
        if (!allowed.includes(Number(fdi)) || typeof coverage !== 'number' ||
            !Number.isFinite(coverage) || coverage < 0 || coverage > 1) throw Error('非法牙位或覆盖参数');
        if (get(fdi) === null) throw Error('模型不支持该牙位');
        set(fdi, coverage);
        if (Math.abs(get(fdi)-coverage)>1e-8) throw Error('菌斑参数写入失败');
      };
      style = document.createElement('style');
      style.textContent = 'body{background:#fafcfd!important}.topbar,.panel,.toolbar,#toast{display:none!important}canvas{touch-action:none}';
      document.head.appendChild(style);
      m.model.setJawOpen(.25);m.setRegion('all');m.viewer.resize();
      const camera = m.viewer.camera.position.clone(), target = m.viewer.controls.target.clone();
      window.__careReset = () => {
        const controls = m.viewer.controls, damping = controls.enableDamping;
        controls.enableDamping = false;controls.update();
        m.viewer.camera.position.copy(camera);controls.target.copy(target);
        controls.update();controls.enableDamping = damping;
      };
      selected = ev => {
        const e = ev.detail.entry;
        if (e?.type === 'tooth' && allowed.includes(e.fdi)) post({type:'select',fdi:e.fdi,
          nameZh:e.name.zh,nameEn:e.name.en,universal:String(e.universal),palmer:String(e.palmer)});
      };
      m.interact.addEventListener('select',selected);
      observer = new ResizeObserver(()=>{if(!disposed)m.viewer.resize();});
      observer.observe(document.body);
      window.__careDentalInstalled = true;
      window.__careDentalConfig = config;
      post({type:'ready',dentition:config.dentition,webgl:!!m.viewer.renderer.getContext(),
        pointer:typeof PointerEvent === 'function',module:true});
    } catch(e) { fail('牙齿模型初始化失败：'+e.message); }
  },80);
  window.__careDispose = () => {
    if (disposed) return;disposed=true;clearInterval(timer);observer?.disconnect();
    if(m){m.interact.removeEventListener('select',selected);m.viewer.renderer.setAnimationLoop(null);
      m.viewer.controls.dispose();m.viewer.scene.traverse(node=>{node.geometry?.dispose();
        for(const mat of (Array.isArray(node.material)?node.material:[node.material]))mat?.dispose();});
      m.viewer.renderer.dispose();m.viewer.renderer.forceContextLoss();}
    style?.remove();window.__careDentalInstalled=false;
    removeEventListener('pagehide',window.__careDispose);
  };
  addEventListener('pagehide',window.__careDispose,{once:true});
};
