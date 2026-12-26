// The source preview is hardware-only. Pages injects its own build marker.
window.BrushOrb = (() => {
 const simulated=!!document.querySelector('meta[name="brush-preview"][content="simulate"]');
 const target = 120000, dockAfter = 60000;
 const wave = '<svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7 Q25 -4 50 7 T100 7 T150 7 T200 7 V120 H0Z"/></svg>';
 const markup = `<div class="brush-orb" role="timer" data-i18n-skip>
   <div class="orb-glass">
    <div class="orb-water">${wave}${wave}</div>
    <svg class="orb-tooth" viewBox="0 0 40 42" aria-hidden="true">
     <path d="M20 6C15 6 13 2 7 5C1 8 3 17 5 22C7 28 7 37 12 38C17 39 15 23 20 23S23 39 28 38C33 37 33 28 35 22C37 17 39 8 33 5C27 2 25 6 20 6Z"/>
    </svg>
    <span>00:00</span>
   </div>
  </div>`;
 // Keep the resting position separate from the slide-to-edge animation.
 function placement(){
  let position, drag, glide, revealUntil=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function cancelGlide(){
   glide?.cancel();
   glide=null;
  }
  reduced.addEventListener('change',cancelGlide);
  function place(orb,x,y,snap=false){
   const size=orb.offsetWidth;
   const top=(document.querySelector('.topbar')?.getBoundingClientRect().bottom||0)+8;
   const nav=document.querySelector('.bottom-nav')?.getBoundingClientRect();
   const bottom=(nav?.height?nav.top:innerHeight)-size-8;
   const right=innerWidth-size-12;
   const left=snap?(x+size/2<innerWidth/2?12:right):Math.max(8,Math.min(x,innerWidth-size-8));
   const upper=Math.max(8,Math.min(top,bottom));
   const above=Math.max(upper,Math.min(y,bottom));
   position={x:left,y:above};
   Object.assign(orb.style,{left:left+'px',top:above+'px',right:'auto',bottom:'auto'});
   const dockX=left+size/2<innerWidth/2?12-size:innerWidth-12;
   orb.style.setProperty('--dock-offset',(dockX-left)+'px');
  }
  function restore(){
   cancelGlide();
   const orb=document.querySelector('.brush-orb');
   if(orb&&position)place(orb,position.x,position.y,true);
  }
  window.addEventListener('resize',restore);
  function bind(orb){
   drag=null;
   if(!orb)return;
   restore();
   const moved=e=>Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>=6;
   orb.addEventListener('pointerdown',e=>{
    if(drag)return;
    if(!e.isPrimary||e.button!==0)return;
    const rect=orb.getBoundingClientRect();
    const tucked=orb.classList.contains('docked');
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:tucked?rect.width/2:e.clientX-rect.left,dy:e.clientY-rect.top};
    if(tucked)revealUntil=performance.now()+dockAfter;
    orb.setPointerCapture(e.pointerId);
    orb.classList.remove('docked');
   });
   orb.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    if(!drag.moved&&!moved(e))return;
    if(!drag.moved){
     cancelGlide();
     orb.classList.add('dragging');
     drag.moved=true;
    }
    place(orb,e.clientX-drag.dx,e.clientY-drag.dy);
   });
   function finish(e){
    if(drag?.id!==e.pointerId)return;
    const snap=drag.moved&&position;
    drag=null;
    orb.classList.remove('dragging');
    if(!snap)return;
    // Commit the edge once, then animate the visual offset without relayout per frame.
    const from=position.x;
    place(orb,from,position.y,true);
    const dx=from-position.x;
    if(reduced.matches||Math.abs(dx)<1||!orb.animate)return;
    glide=orb.animate([{translate:dx+'px 0'},{translate:'0px 0'}],{
     duration:Math.min(560,320+Math.abs(dx)*.5),
     easing:'cubic-bezier(.19,.76,.22,1)'
    });
   }
   for(const event of ['pointerup','pointercancel','lostpointercapture'])orb.addEventListener(event,finish);
  }
  return {
   bind,
   canDock:()=>!drag&&performance.now()>=revealUntil,
   resetDock:()=>{revealUntil=0;}
  };
 }
 function start(apiReady, member, onCalendar, translate, onStatus){
  const floating=placement();
  let scope, version=0, snapshot, received, counted, day, pending=false, offline=false;
  function paint(){
   const orb=document.querySelector('.brush-orb');
   if(!orb)return;
   const delta=performance.now()-received;
   const ticking=!!snapshot?.running;
   const elapsed=Math.min(target,(snapshot?.elapsed_ms||0)+(ticking&&!offline?delta:0));
   const running=ticking&&elapsed<target;
   const seconds=Math.floor(elapsed/1000);
   const time=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
   const recorded=simulated?snapshot?.recorded:counted!=null&&snapshot?.session_id===counted;
   const docked=floating.canDock()&&snapshot?.idle_ms!=null&&(recorded||snapshot.idle_ms+delta>=dockAfter);
   const label=translate(simulated?(running?'orbSimActive':'orbSimIdle'):offline?'orbOffline':running?'orbRunning':snapshot?.session_id?'orbEnded':'orbIdle');
   const text=offline?'--:--':time;
   const active=running&&!offline;
   if(orb.classList.contains('running')!==active){
    orb.classList.toggle('running',active);
    onStatus();
   }
   orb.classList.toggle('docked',docked);
   orb.style.setProperty('--water',Math.min(100,elapsed/target*100)+'%');
   const display=orb.querySelector('span');
   if(display.textContent!==text)display.textContent=text;
   if(orb.title!==label)orb.title=label;
   const accessible=label+' '+text;
   if(orb.getAttribute('aria-label')!==accessible)orb.setAttribute('aria-label',accessible);
  }
  // Only the Pages workbench owns the clock. Both frames receive the same timestamps.
  if(simulated&&window!==parent){
   window.addEventListener('message',event=>{
    if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='preview-brush')return;
    const {started,stopped}=event.data;
    if(!Number.isFinite(started)||(stopped!==null&&!Number.isFinite(stopped)))return;
    const now=Date.now();
    snapshot={recorded:event.data.recorded===true,running:stopped===null,elapsed_ms:Math.max(0,(stopped??now)-started),
              idle_ms:stopped===null?null:Math.max(0,now-stopped)};
    received=performance.now();
    floating.resetDock();
    paint();
   });
   parent.postMessage({type:'preview-brush-ready'},location.origin);
  }
  let syncTimer;
  async function poll(){
   if(simulated||document.hidden||pending)return;
   const id=scope, ticket=version;
   pending=true;
   let synced=false;
   try{
    const api=await apiReady;
    const data=await api.brushState(id);
    if(ticket!==version||data.member_id!==id)return;
    synced=true;
    if(snapshot?.session_id!==data.session_id)floating.resetDock();
    clearTimeout(syncTimer);
    if(data.pending)syncTimer=setTimeout(poll,Math.max(1,2500-data.idle_ms));
    snapshot=data;
    received=performance.now();
    offline=false;
    paint();
    // A short press changes the orb but never invalidates today's totals.
    const today=new Date().toDateString();
    if(counted!==data.last_counted_id||day!==today){
     const calendar=await api.brushCalendar(id);
     if(ticket!==version||calendar.member_id!==id)return;
     onCalendar(calendar.days);
     counted=data.last_counted_id;
     day=today;
     paint();
    }
   }catch{
    if(ticket===version&&!synced){offline=true;paint();}
   }finally{if(ticket===version)pending=false;}
  }
  function mount(){
   floating.bind(document.querySelector(".brush-orb"));
   if(!simulated&&scope!==member()){
    scope=member();
    version++;
    pending=false;
    snapshot=counted=day=undefined;
    offline=false;
    poll();
   }
   paint();
  }
  if(!simulated)setInterval(poll,1000);
  setInterval(()=>{if(!document.hidden&&snapshot&&(snapshot.running||snapshot.idle_ms!=null))paint();},250);
  document.addEventListener('visibilitychange',poll);
  window.addEventListener('online',poll);
  return mount;
 }
 return {markup,start,simulated};
})();
