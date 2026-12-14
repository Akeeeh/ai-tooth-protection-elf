/* Short, interruptible UI transitions. Model canvases and business data are untouched. */
(() => {
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),running=new Set(),disclosures=new WeakMap();
 const easing='cubic-bezier(.2,.75,.25,1)';
 const enabled=()=>!reduced.matches&&typeof Element.prototype.animate==='function';
 function animate(element,frames,duration=200,done=()=>{}){
  if(!element||!enabled()){done();return null;}
  const animation=element.animate(frames,{duration,easing});running.add(animation);
  animation.finished.then(()=>{running.delete(animation);done();},()=>running.delete(animation));
  return animation;
 }
 function finishAll(){for(const animation of running)animation.finish();}
 reduced.addEventListener('change',()=>{if(reduced.matches)finishAll();});
 window.addEventListener('beforeprint',finishAll);
 function page(direction){
  const content=document.querySelector('.page-content');if(!content||!direction)return;
  const from=direction==='refresh'?'translateY(8px)':`translateX(${direction==='back'?-100:100}%)`;
  content.dataset.transition='opaque-slide';
  animate(content,[{transform:from},{transform:'none'}],220);
 }
 function dialog(layer){
  animate(layer,[{opacity:0},{opacity:1}],160);
  animate(layer.querySelector('.modal'),[{transform:'translateY(14px) scale(.985)'},{transform:'none'}],200);
 }
 function closeDialog(layer,done){
  animate(layer,[{opacity:1},{opacity:0}],130,done);
 }
 // Preserve native <details>/<summary> keyboard semantics, including reversed clicks mid-animation.
 document.addEventListener('click',event=>{
  const summary=event.target.closest('summary');if(!summary||!enabled())return;
  const details=summary.parentElement;if(details.tagName!=='DETAILS'||event.target.closest('a,button,input,select,textarea'))return;
  event.preventDefault();
  const previous=disclosures.get(details),opening=previous?!previous.opening:!details.open;
  const start=details.getBoundingClientRect().height;previous?.animation?.cancel();
  details.open=opening;const end=details.getBoundingClientRect().height;details.open=true;
  details.dataset.expanding='true';
  const entry={opening,animation:null};disclosures.set(details,entry);
  entry.animation=animate(details,[{height:start+'px'},{height:end+'px'}],200,()=>{
   if(disclosures.get(details)!==entry)return;
   details.open=opening;delete details.dataset.expanding;disclosures.delete(details);
  });
 });
 function bindSwipe(currentRoute,navigate,routes){
  let start=null;
  const excluded='button,a,input,textarea,select,summary,[contenteditable],.model-stage,.dental-embed,.dentition,.chat-box,.range-tabs';
  document.addEventListener('touchstart',event=>{
   start=null;const touch=event.touches[0],target=event.target;
   if(event.touches.length!==1||document.querySelector('.modal-layer')||!target.closest('.content-scroll')||target.closest(excluded))return;
   if(!routes.includes(currentRoute())||getComputedStyle(document.querySelector('.bottom-nav')).display==='none'||touch.clientX<24||touch.clientX>innerWidth-24)return;
   start={x:touch.clientX,y:touch.clientY,id:touch.identifier,time:performance.now(),route:currentRoute()};
  },{passive:true});
  document.addEventListener('touchcancel',()=>{start=null;},{passive:true});
  document.addEventListener('touchend',event=>{
   const origin=start;start=null;if(!origin||event.touches.length||origin.route!==currentRoute())return;
   const touch=[...event.changedTouches].find(t=>t.identifier===origin.id);if(!touch)return;
   const dx=touch.clientX-origin.x,dy=touch.clientY-origin.y,index=routes.indexOf(origin.route);
   if(performance.now()-origin.time>650||Math.abs(dx)<72||Math.abs(dx)<Math.abs(dy)*1.6)return;
   const next=routes[index+(dx<0?1:-1)];if(next)navigate(next);
  },{passive:true});
 }
 window.PreviewMotion={page,dialog,closeDialog,bindSwipe};
})();
