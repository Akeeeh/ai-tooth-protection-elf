/* Full-platform adapter for the same offline __lite model used by Flutter. */
(() => {
 const assets=new Map(),captures=new Map();
 async function loadAssets(frame) {
  if(window.__offlineDentalHtmls) return [window.__offlineDentalHtmls[frame.dataset.dentalSrc.includes('牙齿乳牙')?'primary':'permanent'],window.__offlineDentalBridge];
  if(window.__offlineDentalHtml) return [window.__offlineDentalHtml,window.__offlineDentalBridge];
  const key=frame.dataset.dentalSrc;
  if(!assets.has(key))assets.set(key,Promise.all([key,'../assets/web/dental/care-bridge.js?v=white-1'].map(async path=>{
   const response=await fetch(path);if(!response.ok)throw Error('Local dental asset unavailable');return response.text();
  })));
  try{return await assets.get(key);}catch(e){assets.delete(key);throw e;}
 }
 // Only the health page opts in. Keep the original plaque shader and percentages.
 function healthFocus(stage,m,teeth){
  // Keep each dentition's initial full-mouth pivot, even without markers.
  const v=m.viewer,controls=v.controls,center=controls.target.clone();
  controls.enablePan=false;
  controls.zoomToCursor=false;
  const ranked=teeth.filter(t=>Number.isFinite(t.coverage)).sort((a,b)=>b.coverage-a.coverage);
  if(!ranked.length)return;
  const selected=ranked.slice(0,3);
  const high=selected.filter(t=>t.coverage>60).length;
  const entries=selected.map(t=>m.model.teeth.find(x=>x.fdi===t.fdi)).filter(Boolean);
  const legend=stage.parentElement.querySelector('.dental-legend');
  function addLegend(key,style){
   if(!legend)return;
   const label=document.createElement('span');
   label.className='focus-legend '+style;
   label.textContent=window.Stage6I18n.t(key);
   legend.appendChild(label);
  }
  if(high)addLegend('pinAbove','');
  if(high<selected.length)addLegend('pinBelow','pin-light');
  const viewport=stage.querySelector('.dental-viewport');
  const layer=document.createElement('div');
  layer.className='tooth-pins';
  // Reuse the camera and the enamel mesh transform after each model frame.
  let activeId=null;
  const pins=entries.map(({fdi,meshes})=>{
   const mesh=meshes[0];
   if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere();
   const button=document.createElement('button');
   button.type='button';
   button.hidden=true;
   button.className='tooth-pin';
   button.classList.toggle('pin-light',selected.find(t=>t.fdi===fdi).coverage<=60);
   button.dataset.locate=fdi;
   button.setAttribute('aria-label',window.Stage6I18n.t('pinTooth',{id:fdi}));
   button.addEventListener('click',()=>focus(fdi));
   layer.append(button);
   return {mesh,button,fdi,point:center.clone()};
  });
  viewport.append(layer);
  function project(){
   const w=viewport.clientWidth,h=viewport.clientHeight;
   if(!w||!h)return;
   let changed=false;
   for(const pin of pins){
    const {mesh,point}=pin;
    point.copy(mesh.geometry.boundingSphere.center).applyMatrix4(mesh.matrixWorld).project(v.camera);
    let visible=Math.max(Math.abs(point.x),Math.abs(point.y),Math.abs(point.z))<=1;
    for(let node=mesh;visible&&node;node=node.parent)visible=node.visible;
    const x=Math.round((point.x+1)*w/2),y=Math.round((1-point.y)*h/2);
    if(pin.x===x&&pin.y===y&&pin.visible===visible&&pin.active===activeId)continue;
    Object.assign(pin,{x,y,visible,active:activeId});
    changed=true;
   }
   if(!changed)return;
   const active=pins.find(p=>p.fdi===activeId&&p.visible);
   const placed=[];
   // Keep the top-ranked marker anchored when back teeth overlap in projection.
   function position(x,y){
    const clear=(a,b)=>placed.every(p=>Math.hypot(a-p.x,b-p.y)>=18);
    if(!active&&!clear(x,y)){
     for(let r=4;r<=24;r+=4){
      for(let i=0;i<12;i++){
       const angle=i*Math.PI/6;
       const a=Math.round(x+r*Math.cos(angle)),b=Math.round(y+r*Math.sin(angle));
       if(a>=9&&a<=w-9&&b>=9&&b<=h-9&&clear(a,b))return {x:a,y:b};
      }
     }
    }
    return {x,y};
   }
   for(const pin of pins){
    const {button,x,y}=pin;
    // Leave the focused tooth accessible to the model's own ray picker.
    button.hidden=!pin.visible||!!(active&&pin!==active&&Math.hypot(x-active.x,y-active.y)<15);
    if(button.hidden)continue;
    button.classList.toggle('located',pin===active);
    const pos=position(x,y);
    placed.push(pos);
    button.style.left=pos.x+'px';
    button.style.top=pos.y+'px';
   }
  }
  let frameId;
  function cancel(){
   cancelAnimationFrame(frameId);
   activeId=null;
  }
  function focus(id){
   cancel();
   const tooth=entries.find(t=>t.fdi===id);
   if(!tooth)return false;
   const region=stage.querySelector('[data-dental-region]');
   if(region.value!=='all'&&(!tooth.node.visible||!tooth.meshes.some(x=>x.visible))){
    region.value='all';
    region.dispatchEvent(new Event('input',{bubbles:true}));
    region.dispatchEvent(new Event('change',{bubbles:true}));
   }
   activeId=id;
   const mesh=tooth.meshes[0];
   if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere();
   const point=mesh.localToWorld(mesh.geometry.boundingSphere.center.clone());
   const offset=v.camera.position.clone().sub(controls.target);
   const start=Math.atan2(offset.x,offset.z);
   // Use the actual arch orientation and avoid looking from behind the molars.
   const end=Math.atan2(point.x-center.x,Math.max(2,point.z-center.z));
   const delta=Math.atan2(Math.sin(end-start),Math.cos(end-start));
   const radius=offset.length();
   const elevation=Math.atan2(offset.y,Math.hypot(offset.x,offset.z));
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const began=performance.now();
   stage.querySelector('.dental-viewport').scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
   function turn(now){
    const t=reduced?1:Math.min(1,Math.max(0,(now-began)/480));
    const k=t*t*(3-2*t),angle=start+delta*k,pitch=elevation*(1-k)+.1*k;
    controls.target.copy(center);
    offset.set(Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),Math.cos(angle)*Math.cos(pitch));
    v.camera.position.copy(controls.target).addScaledVector(offset,radius);
    controls.update();
    if(t<1)frameId=requestAnimationFrame(turn);
   }
   turn(began);
   return true;
  }
  controls.addEventListener('start',cancel);
  return {cancel,project,dispose(){
   cancel();
   controls.removeEventListener('start',cancel);
   layer.remove();
  }};
 }
 window.DentalViewer={mount(stage,snapshot,onSelect,onCapture,enableFocus=false){
  let focus;
  const captureKey=JSON.stringify([snapshot.memberId,snapshot.dentition,snapshot.recordId??'unknown']);
  const frame=stage.querySelector('iframe'),status=stage.querySelector('.dental-status');
  const controls=[...stage.querySelectorAll('button:not([data-action]),input,select')];
  let disposed=false,child=null,poll=null,observer=null;
  const started=performance.now();
  const timeout=setTimeout(fail,35000);
  controls.forEach(c=>c.disabled=true);
  function fail(){if(disposed)return;clearTimeout(timeout);clearInterval(poll);stage.dataset.dentalState='error';status.hidden=false;status.textContent='牙齿 3D 暂未加载。请确认浏览器支持 WebGL2；下方仍可查看牙位记录。';const retry=document.createElement('button');retry.className='btn';retry.dataset.action='dental-retry';retry.textContent='重新加载模型';status.appendChild(retry);}
  function selected(event){const data=event.detail;if(data.memberId!==snapshot.memberId||data.dentition!==snapshot.dentition||data.snapshotId!==child.__careSnapshot?.id)return;if(data.type==='select'&&snapshot.teeth.some(t=>t.fdi===Number(data.fdi)))onSelect(Number(data.fdi),data);}
  function apply(){
   const m=child.__lite,teeth={};
   const allowed=snapshot.dentition==='primary'?[51,52,53,54,55,61,62,63,64,65,71,72,73,74,75,81,82,83,84,85]:[11,12,13,14,15,16,17,18,21,22,23,24,25,26,27,28,31,32,33,34,35,36,37,38,41,42,43,44,45,46,47,48];
   if(snapshot.teeth.some(t=>!allowed.includes(t.fdi)))throw Error('Invalid FDI');
   for(const tooth of snapshot.teeth){if(tooth.coverage!==null&&(!Number.isFinite(tooth.coverage)||tooth.coverage<0||tooth.coverage>100))throw Error('Invalid percentage');teeth[tooth.fdi]=tooth.coverage===null?null:tooth.coverage/100;}
   m.plaque.clearAll();for(const [fdi,value]of Object.entries(teeth))if(value!==null)m.plaque.setFDI(Number(fdi),value);
   child.__careSnapshot={id:`${snapshot.memberId}/${snapshot.dentition}/${snapshot.recordId??'unknown'}`,memberId:snapshot.memberId,dentition:snapshot.dentition,teeth,unsupported:[]};
   child.document.documentElement.dataset.integrationRevision=document.querySelector('meta[name="preview-revision"]').content;
  }
  loadAssets(frame).then(([raw,adapter])=>{
   if(disposed)return;
   const script='window.__careDentalConfig='+JSON.stringify({dentition:snapshot.dentition,memberId:snapshot.memberId})+';'+adapter+"\nwindow.__careInstallDentalBridge(message=>{message.memberId=window.__careDentalConfig.memberId;message.dentition=window.__careDentalConfig.dentition;message.snapshotId=window.__careSnapshot?.id;if(message.type==='error')window.__careBridgeError=message.message;dispatchEvent(new CustomEvent('care-model-message',{detail:message}));});";
   frame.srcdoc=raw.replace('</body>','<script>'+script.replace(/<\/script/gi,'<\\/script')+'<\/script></body>');
   poll=setInterval(()=>{if(disposed)return;try{
    const win=frame.contentWindow;if(win?.__careBridgeError)throw Error(win.__careBridgeError);
    if(win?.__lite?.ready===true&&typeof win.__careReset==='function'){
     clearInterval(poll);clearTimeout(timeout);child=win;child.addEventListener('care-model-message',selected);apply();
     if(enableFocus)focus=healthFocus(stage,child.__lite,snapshot.teeth);
     stage.dataset.dentalState='ready';status.hidden=true;controls.forEach(c=>c.disabled=false);
     observer=new IntersectionObserver(entries=>{if(!disposed)child.__lite.viewer.renderer.setAnimationLoop(entries.some(e=>e.isIntersecting)?()=>{child.__lite.viewer.step();focus?.project();}:null);});observer.observe(stage);
    } else if(performance.now()-started>30000){clearInterval(poll);fail();}
   }catch(error){clearInterval(poll);fail();}},40);
  }).catch(fail);
  const click=event=>{
   const button=event.target.closest('[data-dental-control],[data-dental-capture]');if(!button||!child)return;
   const m=child.__lite;
   if(button.hasAttribute('data-dental-capture')){const png=m.viewer.capture();captures.delete(captureKey);captures.set(captureKey,png);while(captures.size>12)captures.delete(captures.keys().next().value);onCapture?.(png);return;}
   switch(button.dataset.dentalControl){
    case 'left':case 'right': {
     const v=m.viewer.camera.position.clone().sub(m.viewer.controls.target),axis=v.clone().set(0,1,0);
     v.applyAxisAngle(axis,button.dataset.dentalControl==='left'?-.22:.22);
     m.viewer.camera.position.copy(m.viewer.controls.target).add(v);m.viewer.controls.update();break;
    }
    case 'fit':m.viewer.resize();break;case 'view':onCapture?.(captures.get(captureKey)??null);break;
    case 'clear':m.plaque.clearAll();break;case 'restore':apply();break;
    case 'in':m.zoom(.82);break;case 'out':m.zoom(1.22);break;
    case 'reset':focus?.cancel();child.__careReset();m.setRegion('all');m.model.setJawOpen(.25);stage.querySelector('[data-dental-jaw]').value='25';stage.querySelector('[data-dental-region]').value='all';break;
   }
  };
  const change=event=>{if(!child)return;const m=child.__lite;if(event.target.matches('[data-dental-region]')){focus?.cancel();m.setRegion(event.target.value);}if(event.target.matches('[data-dental-jaw]'))m.model.setJawOpen(Number(event.target.value)/100);};
  stage.addEventListener('click',click);stage.addEventListener('input',change);
  return ()=>{disposed=true;focus?.dispose();clearTimeout(timeout);clearInterval(poll);observer?.disconnect();stage.removeEventListener('click',click);stage.removeEventListener('input',change);if(child){child.removeEventListener('care-model-message',selected);child.__careDispose?.();}};
 }};
})();
