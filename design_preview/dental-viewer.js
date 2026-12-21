/* Full-platform adapter for the same offline __lite model used by Flutter. */
(() => {
 const assets=new Map(),captures=new Map();
 async function loadAssets(frame) {
  if(window.__offlineDentalHtmls) return [window.__offlineDentalHtmls[frame.dataset.dentalSrc.includes('牙齿乳牙')?'primary':'permanent'],window.__offlineDentalBridge];
  if(window.__offlineDentalHtml) return [window.__offlineDentalHtml,window.__offlineDentalBridge];
  const key=frame.dataset.dentalSrc;
  if(!assets.has(key))assets.set(key,Promise.all([key,'../assets/web/dental/care-bridge.js'].map(async path=>{
   const response=await fetch(path);if(!response.ok)throw Error('Local dental asset unavailable');return response.text();
  })));
  try{return await assets.get(key);}catch(e){assets.delete(key);throw e;}
 }
 // Only the health page opts in. Keep the original plaque shader and percentages.
 function healthFocus(stage,m,teeth){
  const peak=Math.max(0,...teeth.map(t=>t.coverage??0));
  const ids=new Set(teeth.filter(({coverage:v})=>peak>60?v>60:peak>0&&v===peak).map(t=>t.fdi));
  if(!ids.size)return;
  const legend=stage.parentElement.querySelector('.dental-legend');
  if(legend){
   const label=document.createElement('span');
   label.className='focus-legend';
   label.textContent=window.Stage6I18n.t(peak>60?'pinAbove':'pinPeak');
   legend.appendChild(label);
  }
  const entries=m.model.teeth.filter(t=>ids.has(t.fdi));
  const v=m.viewer,controls=v.controls,center=controls.target.clone();
  const viewport=stage.querySelector('.dental-viewport');
  const layer=document.createElement('div');
  layer.className='tooth-pins';
  const ns='http://www.w3.org/2000/svg';
  const guides=document.createElementNS(ns,'svg');
  guides.setAttribute('aria-hidden','true');
  layer.append(guides);
  const pins=entries.map(tooth=>{
   const mesh=tooth.meshes[0],id=tooth.fdi;
   if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere();
   const button=document.createElement('button');
   button.type='button';
   button.hidden=true;
   button.className='tooth-pin';
   button.dataset.tooth=id;
   button.textContent=id;
   button.setAttribute('aria-label',window.Stage6I18n.t('pinTooth',{id}));
   const line=document.createElementNS(ns,'line'),dot=document.createElementNS(ns,'circle');
   dot.setAttribute('r',3);
   guides.append(line,dot);
   layer.append(button);
   return {mesh,button,line,dot,point:center.clone(),upper:[1,2,5,6].includes(Math.floor(id/10))};
  });
  viewport.append(layer);
  // Project after the model step so jaw motion, gestures and camera moves share one frame.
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
    if(pin.x===x&&pin.y===y&&pin.visible===visible&&pin.w===w&&pin.h===h)continue;
    Object.assign(pin,{x,y,visible,w,h});
    changed=true;
    pin.button.hidden=!visible;
    pin.line.style.display=pin.dot.style.display=visible?'':'none';
   }
   if(!changed)return;
   for(const upper of [true,false]){
    const group=pins.filter(p=>p.visible&&p.upper===upper).sort((a,b)=>a.x-b.x);
    if(!group.length)continue;
    // Reserve the top right for reset. Pack dense clusters into additional rows.
    const width=w-(upper?64:0);
    const size=Math.min(44,Math.floor(width/Math.ceil(group.length/Math.max(1,Math.floor(h/88)))));
    const columns=Math.max(1,Math.floor(width/size));
    const rows=Math.ceil(group.length/columns);
    for(let i=0;i<rows;i++){
     const row=group.filter((_,j)=>j%rows===i);
     let prev=-size/2;
     for(const [j,pin] of row.entries()){
      const {x,y,button,line,dot}=pin;
      const px=Math.min(width-(row.length-j-.5)*size,Math.max(prev+size,x));
      prev=px;
      const margin=size*(.5+i);
      const py=rows>1 ? (upper?margin:h-margin)
       : upper ? Math.max(margin,Math.min(h/2-size/2,y-59))
       : Math.min(h-margin,Math.max(h/2+size/2,y+59));
      line.style.opacity=group.length>6 ? .35 : 1;
      button.style.setProperty('--pin-size',size+'px');
      button.style.left=px+'px';
      button.style.top=py+'px';
      button.classList.toggle('below',py>y);
      line.setAttribute('x1',px);line.setAttribute('y1',py);
      line.setAttribute('x2',x);line.setAttribute('y2',y);
      dot.setAttribute('cx',x);dot.setAttribute('cy',y);
     }
    }
   }
  }
  let frameId,detailTimer;
  function cancel(){
   cancelAnimationFrame(frameId);
   clearTimeout(detailTimer);
  }
  function focus(id,showDetail){
   cancel();
   const tooth=entries.find(t=>t.fdi===id);
   if(!tooth)return false;
   const region=stage.querySelector('[data-dental-region]');
   if(region.value!=='all'&&(!tooth.node.visible||!tooth.meshes.some(x=>x.visible))){
    region.value='all';
    region.dispatchEvent(new Event('input',{bubbles:true}));
    region.dispatchEvent(new Event('change',{bubbles:true}));
   }
   const mesh=tooth.meshes[0];
   if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere();
   const point=mesh.localToWorld(mesh.geometry.boundingSphere.center.clone());
   const offset=v.camera.position.clone().sub(controls.target);
   const start=Math.atan2(offset.x,offset.z);
   // Use the actual arch orientation and avoid looking from behind the molars.
   const end=Math.atan2(point.x-center.x,Math.max(2,point.z-center.z));
   const delta=Math.atan2(Math.sin(end-start),Math.cos(end-start));
   const radius=offset.length(),from=controls.target.clone();
   const elevation=Math.atan2(offset.y,Math.hypot(offset.x,offset.z));
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const began=performance.now();
   stage.querySelector('.dental-viewport').scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
   function turn(now){
    const t=reduced?1:Math.min(1,Math.max(0,(now-began)/480));
    const k=t*t*(3-2*t),angle=start+delta*k,pitch=elevation*(1-k)+.1*k;
    controls.target.copy(from).lerp(point,k);
    offset.set(Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),Math.cos(angle)*Math.cos(pitch));
    v.camera.position.copy(controls.target).addScaledVector(offset,radius);
    controls.update();
    if(t<1)frameId=requestAnimationFrame(turn);
    else detailTimer=setTimeout(()=>{if(stage.isConnected&&!document.querySelector('.modal'))showDetail()},450);
   }
   turn(began);
   return true;
  }
  controls.addEventListener('start',cancel);
  stage.focusTooth=focus;
  return {cancel,project,dispose(){
   cancel();
   delete stage.focusTooth;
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
