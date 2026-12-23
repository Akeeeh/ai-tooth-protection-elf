/* Stage4 repository. Shared validation and local fallback. */
(() => {
'use strict';
const key='tooth_elf_stage4_demo_records_v1';
const inventory={permanent:[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28,48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],primary:[55,54,53,52,51,61,62,63,64,65,85,84,83,82,81,71,72,73,74,75]};
const observed=v=>Number.isFinite(v)&&v>=0&&v<=100;
const band=v=>!observed(v)?'unknown':v===0?'none':v<=12?'mild':v<=24?'moderate':'severe';
function metrics(values){const known=values.filter(observed),avg=known.length?Number((known.reduce((a,b)=>a+b,0)/known.length).toFixed(1)):null;return {coverageRate:avg,severity:band(avg),observedStatus:!known.length?'unobserved':known.length===values.length?'observed':'partial'};}
function create({memberId,age,mode},now=new Date()){
 const dentition=age<12?'primary':'permanent',ids=inventory[dentition],pattern=[null,0,8,18,36,0,12,24];
 const values=ids.map((_,i)=>pattern[i%pattern.length]),recordId='demo-'+crypto.randomUUID();
 const detectionTime=now.toISOString();
 return {id:recordId,recordId,memberId,deviceId:'v6-demo',detectionTime,date:now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0'),time:String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),dentition,inventory:[...ids],values,...metrics(values),mode,isDemo:true,demo:true,toothStates:ids.map((fdi,i)=>({fdi,coverageRate:values[i],observedStatus:observed(values[i])?'observed':'unobserved',severity:band(values[i])}))};
}
function valid(r){
 const ids=inventory[r?.dentition],safe=v=>typeof v==='string'&&/^[a-z0-9_.:-]{1,128}$/i.test(v);
 if(!Array.isArray(ids)||typeof r.isDemo!=='boolean'||r.demo!==r.isDemo||r.id!==r.recordId)return false;
 if(r.isDemo && !r.teeth){
  if(!/^demo-[a-f0-9-]+$/i.test(r.recordId)||r.deviceId!=='v6-demo')return false;
 }else if(!safe(r.recordId)||!safe(r.deviceId))return false;
 return ['lin','you','chen'].includes(r.memberId)&&typeof r.detectionTime==='string'&&Number.isFinite(Date.parse(r.detectionTime))
  &&Array.isArray(r.values)&&r.values.length===ids.length&&JSON.stringify(r.inventory)===JSON.stringify(ids)
  &&r.values.every(v=>v===null||observed(v))&&Object.entries(metrics(r.values)).every(([k,v])=>r[k]===v)
  &&Array.isArray(r.toothStates)&&r.toothStates.length===ids.length&&ids.every((fdi,i)=>{
   const t=r.toothStates[i],v=r.values[i];
   return (!r.teeth||r.teeth[fdi]===v)&&t?.fdi===fdi&&t.coverageRate===v&&t.severity===band(v)
    &&t.observedStatus===(observed(v)?'observed':'unobserved');
  })&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&/^\d{2}:\d{2}$/.test(r.time);
}
function load(){const raw=localStorage.getItem(key);if(!raw)return [];const data=JSON.parse(raw);if(data.schema!==1||!Array.isArray(data.records)||data.records.some(r=>!valid(r)))throw Error('本地记录格式异常，未覆盖原数据');return data.records;}
function save(record){if(!valid(record))throw Error('记录校验失败');const records=load();if(!records.some(r=>r.recordId===record.recordId)){records.unshift(record);localStorage.setItem(key,JSON.stringify({schema:1,records}));}return records;}
window.Stage4Demo={inventory,valid,key,create,load,save,metrics,band};
})();