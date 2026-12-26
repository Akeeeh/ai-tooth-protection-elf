// Loaded only by the static Pages build. The workbench writes once for both frames.
window.PreviewBrushLog=(()=>{
 const prefix='tooth_elf_pages_brush_v1:';
 const memory=new Map();
 const key=id=>prefix+id;
 function sessions(id){
  if(memory.has(id))return memory.get(id);
  try{
   const rows=JSON.parse(localStorage.getItem(key(id))||'[]');
   if(Array.isArray(rows))return rows.filter(r=>Number.isSafeInteger(r?.started)&&
    Number.isFinite(+new Date(r.started))&&Number.isSafeInteger(r.duration)&&r.duration>=30);
  }catch{}
  return [];
 }
 function record(id,started,stopped){
  const duration=Math.floor((stopped-started)/1000);
  if(duration<30)return 'orbSimShort';
  const rows=sessions(id);
  rows.push({started,duration});
  try{
   localStorage.setItem(key(id),JSON.stringify(rows));
   memory.delete(id);
   return 'orbSimSaved';
  }catch{
   memory.set(id,rows);
   return 'orbSimTemporary';
  }
 }
 function days(id){
  const log=new Map();
  for(const {started} of sessions(id)){
   const d=new Date(started);
   const slot=d.getHours()<12?0:1;
   const time=[d.getHours(),d.getMinutes()].map(v=>String(v).padStart(2,'0')).join(':');
   const date=d.setHours(0,0,0,0);
   const day=log.get(date)||[undefined,undefined,0];
   if(!day[slot]||time<day[slot])day[slot]=time;
   day[2]++;
   log.set(date,day);
  }
  return log;
 }
 return {record,days,key};
})();
