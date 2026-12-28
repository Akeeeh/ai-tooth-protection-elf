// Health-page projection uses the same live camera, meshes and motion as design_preview/dental-viewer.js.
(() => {
 function healthFocus(stage,m,teeth){
  // Keep each dentition's initial full-mouth pivot, even without markers.
  const v=m.viewer,controls=v.controls,center=controls.target.clone();
  controls.enablePan=false;
  controls.zoomToCursor=false;
  const ranked=teeth.filter(t=>Number.isFinite(t.coverage)).sort((a,b)=>b.coverage-a.coverage);
  if(!ranked.length)return;
  const selected=ranked.slice(0,3);
  const entries=selected.map(t=>m.model.teeth.find(x=>x.fdi===t.fdi)).filter(Boolean);
  const viewport=document.body;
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
   button.setAttribute('aria-label','FDI '+fdi);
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
   viewport.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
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
 window.__careShowPins=teeth=>{
  window.__careStopPins?.();
  const focus=healthFocus(document.body,window.__lite,teeth);
  if(!focus)return;
  const style=document.createElement('style');
  style.textContent=`.tooth-pins {
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: hidden;
  pointer-events: none;
}
.tooth-pins .tooth-pin {
  position: absolute;
  transform: translate(-50%,-50%);
  width: 18px;
  height: 18px;
  min-width: 0;
  min-height: 0;
  padding: 0;
  border-radius: 50%;
  border: 1px solid #e2f4ff;
  background: radial-gradient(circle, #fff 0 2px, #0078eacc 3px, #1688ffc9 100%);
  box-shadow: 0 0 0 2px #258cff38, 0 0 6px #127dff66;
  pointer-events: auto;
  touch-action: manipulation;
}
.dental-legend .focus-legend.pin-light::before,
.tooth-pins .tooth-pin.pin-light {
  background: radial-gradient(circle, #fff 18%, #60baff 30%, #409eef 100%);
  opacity: .58;
  box-shadow: 0 0 0 2px #63bcff38, 0 0 5px #409eef55;
}
.tooth-pins .tooth-pin.pin-light.located {
  background: transparent;
  border-color: #409eef;
}
.tooth-pins .tooth-pin:is(:hover,:focus-visible) {
  box-shadow: 0 0 0 2px #167aff60, 0 0 7px #127dff99;
}
.tooth-pins .tooth-pin.located {
  pointer-events: none;
  background: transparent;
  border-color: #1875e8;
  box-shadow: 0 0 0 1px #258cff36;
}
`;
  document.head.append(style);
  let raf;
  function loop(){focus.project();raf=requestAnimationFrame(loop)}
  loop();
  const reset=window.__careReset;
  window.__careReset=()=>{focus.cancel();reset()};
  window.__careStopPins=()=>{cancelAnimationFrame(raf);focus.dispose();style.remove();window.__careReset=reset};
 };
})();
