/* Stage 5: shared, deterministic archive/report calculations. No persistence or network. */
((root) => {
  'use strict';
  const observed = v => Number.isFinite(v) && v >= 0 && v <= 100;
  const bands = ['none', 'mild', 'moderate', 'severe', 'unknown'];
  const band = v => !observed(v) ? 'unknown' : v === 0 ? 'none' : v <= 12 ? 'mild' : v <= 24 ? 'moderate' : 'severe';
  const dayKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const time = r => Date.parse(r.detectionTime || `${r.date}T${r.time}:00`);
  const mean = xs => xs.length ? Number((xs.reduce((a,b)=>a+b,0)/xs.length).toFixed(1)) : null;
  function summarize(r) {
    const teeth = r.inventory.map((fdi,i) => ({fdi, value:observed(r.values[i]) ? r.values[i] : null}));
    const values = teeth.map(t=>t.value).filter(observed), coverage = mean(values);
    const counts = Object.fromEntries(bands.map(b=>[b,0]));
    teeth.forEach(t=>counts[band(t.value)]++);
    return {teeth, coverage, known:values.length, total:teeth.length, counts, severity:band(coverage),
      focus:teeth.filter(t=>t.value>0).sort((a,b)=>b.value-a.value||a.fdi-b.fdi).slice(0,3)};
  }
  function range(days, now=new Date()) {
    if (![7,30,90].includes(days)) throw Error('Unsupported report range');
    const end = new Date(now), start = new Date(end.getFullYear(),end.getMonth(),end.getDate()-days+1);
    return {start,end,startLabel:dayKey(start),endLabel:dayKey(end)};
  }
  function select(records, memberId, days, now=new Date()) {
    const period=range(days,now);
    return records.filter(r=>r.memberId===memberId && time(r)>=+period.start && time(r)<=+period.end)
      .sort((a,b)=>time(b)-time(a)||String(a.id).localeCompare(String(b.id)));
  }
  function analyze(records, memberId, days, now=new Date()) {
    const period=range(days,now), rows=select(records,memberId,days,now);
    const items=rows.map(record=>({record,...summarize(record)}));
    const daily=Array.from({length:days},(_,i)=>{
      const date=dayKey(new Date(period.start.getFullYear(),period.start.getMonth(),period.start.getDate()+i));
      const samples=items.filter(i=>dayKey(new Date(time(i.record)))===date);
      const counts=Object.fromEntries(bands.map(b=>[b,samples.reduce((n,s)=>n+s.counts[b],0)]));
      return {date, count:samples.length, coverage:mean(samples.map(s=>s.coverage).filter(observed)), counts};
    });
    const positions=new Map();
    for(const item of items) for(const t of item.teeth) {
      const key=`${item.record.dentition}:${t.fdi}`;
      if(!positions.has(key))positions.set(key,{fdi:t.fdi,dentition:item.record.dentition,observed:0,positive:0,values:[]});
      const p=positions.get(key);
      if(observed(t.value)){p.observed++;p.positive+=Number(t.value>0);p.values.push(t.value);}
    }
    const distribution=[...positions.values()].map(p=>({...p,coverage:mean(p.values),frequency:p.observed?p.positive/p.observed:null}));
    const ranking=distribution.filter(p=>p.positive>0).sort((a,b)=>b.frequency-a.frequency||b.positive-a.positive||a.fdi-b.fdi);
    return {period,rows,items,daily,distribution,ranking,coverage:mean(items.map(i=>i.coverage).filter(observed)),validRecords:items.filter(i=>i.known>0).length,
      chartReady:daily.filter(d=>observed(d.coverage)).length>=2, devices:[...new Set(rows.map(r=>r.deviceId||'legacy-unrecorded'))]};
  }
  const api={observed,bands,band,dayKey,time,mean,summarize,range,select,analyze};
  if(typeof module==='object'&&module.exports)module.exports=api;
  root.Stage5Data=api;
})(typeof window==='object'?window:globalThis);
