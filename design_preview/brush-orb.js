// Read-only hardware indicator. Navigation can replace the shell at any time.
window.BrushOrb = (() => {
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
 function start(apiReady, member, onCalendar, translate, onStatus){
  let scope, version=0, snapshot, received, counted, day, pending=false, offline=false;
  function paint(){
   const orb=document.querySelector('.brush-orb');
   if(!orb)return;
   const delta=performance.now()-received;
   const running=!!snapshot?.running;
   const elapsed=(snapshot?.elapsed_ms||0)+(running&&!offline?delta:0);
   const seconds=Math.floor(elapsed/1000);
   const time=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
   const docked=snapshot?.idle_ms!=null && snapshot.idle_ms+delta>=dockAfter;
   const label=translate(offline?'orbOffline':running?'orbRunning':snapshot?.session_id?'orbEnded':'orbIdle');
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
  async function poll(){
   if(document.hidden||pending||location.hostname.endsWith('.github.io'))return;
   const id=scope, ticket=version;
   pending=true;
   let synced=false;
   try{
    const api=await apiReady;
    const data=await api.brushState(id);
    if(ticket!==version||data.member_id!==id)return;
    synced=true;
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
    }
   }catch{
    if(ticket===version&&!synced){offline=true;paint();}
   }finally{if(ticket===version)pending=false;}
  }
  function mount(){
   if(scope!==member()){
    scope=member();
    version++;
    pending=false;
    snapshot=counted=day=undefined;
    offline=false;
    poll();
   }
   paint();
  }
  setInterval(poll,1000);
  setInterval(()=>{if(!document.hidden&&snapshot&&(snapshot.running||snapshot.idle_ms!=null))paint();},250);
  document.addEventListener('visibilitychange',poll);
  window.addEventListener('online',poll);
  return mount;
 }
 return {markup,start};
})();
