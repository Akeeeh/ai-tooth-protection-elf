/* Dates use local calendar days. Times are illustrative, never scan timestamps. */
window.BrushCalendar = (() => {
 const shift = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate()+n);
 const monday = date => shift(date, -(date.getDay()+6)%7);
 const first = date => new Date(date.getFullYear(),date.getMonth(),1);
 const step = (date,week,n) => week ? shift(monday(date),7*n)
   : new Date(date.getFullYear(),date.getMonth()+n,1);
 function sample(member,today) {
   const log = new Map(), start=monday(today);
   // A separate prior week gives the demo a period to compare.
   const previous={lin:[2,1,2,0,2,1,2],you:[1,2,0,2,1,2,0]};
   function add(day,count,i) {
     if(count==null || day>today)return;
     const am=['07:25','07:12','07:36','07:18','07:30','08:12','08:05'][i];
     const pm=['21:10','22:15','21:40','21:28','22:05','21:32','21:50'][i];
     const missing=+day===+today ? undefined : null;
     log.set(+day,[count>0?am:missing,count>1?pm:missing]);
   }
   previous[member.id]?.forEach((v,i)=>add(shift(start,i-7),v,i));
   member.weekly.forEach((v,i)=>add(shift(start,i),v,i));
   if(member.weekly.some(v=>v!=null)||member.done) add(today,member.done,0);
   return log;
 }
 function stats(log,start,end) {
   let total=0, goal=0, known=0, earliest, latest;
   for(const [day,[am,pm]] of log) {
     if(day<start || day>=end)continue;
     known++;
     total+=Number(!!am)+Number(!!pm);
     if(am&&pm)goal++;
     if(am && (!earliest || am<earliest.time))earliest={day,time:am};
     if(pm && (!latest || pm>latest.time))latest={day,time:pm};
   }
   return {total,goal,known,earliest,latest};
 }
 function render(member,state,t,icon) {
   const now=new Date(), today=shift(now,0), week=state.week;
   const cursor=state.cursor||today, start=week?monday(cursor):first(cursor);
   const next=step(start,week,1), log=sample(member,today);
   const data=stats(log,start,next), prev=stats(log,step(start,week,-1),start);
   const locale=state.language==='en'?'en-US':'zh-CN';
   const fmt=(d,options={month:'short',day:'numeric'})=>new Date(d).toLocaleDateString(locale,options);
   const label=week?fmt(start,{year:'numeric',month:'short',day:'numeric'})+' – '+fmt(shift(next,-1))
     :fmt(start,{year:'numeric',month:'long'});
   const action=(id,body,name,attrs='')=>`<button type="button" data-calendar="${id}" aria-label="${name}" ${attrs}>${body}</button>`;
   const status=(v,i)=>v ? (i?'night':'morning') : v===null?'miss':'unknown';
   function cell(d) {
     const slots=log.get(+d)||[undefined,undefined];
     const detail=slots.map((v,i)=>t(i?'homeEvening':'homeMorning')+' '+(v||t(v===null?'calMiss':'calUnknown'))).join(' · ');
     const marks=slots.map((v,i)=>`<i class="${status(v,i)}">${icon(v===null?'close':i?'moon':'sun')}</i>`).join('');
     return `<div class="bc-day" role="img" title="${detail}" aria-label="${fmt(d)} · ${detail}" ${+d===+today?'aria-current="date"':''}>${marks}<b>${d.getDate()}</b></div>`;
   }
   const cells=[];
   for(let d=start;d<next;d=shift(d,1))cells.push(cell(d));
   const times=(key,entry)=>`<div><span>${t(key)}</span><strong>${entry?.time||'--:--'}</strong><small>${entry?fmt(entry.day):'—'}</small></div>`;
   const delta=data.total-prev.total;
   const comparison=data.known&&prev.known?t(week?'calVsWeek':'calVsMonth',{n:(delta>0?'+':'')+delta}):t('calNoCompare');
   return `<div class="bc" data-i18n-skip>
    <section class="card bc-sheet">
     <header>${action('back',icon('back'),t('calBack'))}<h1 tabindex="-1">${t('calTitle')}</h1><span class="pill demo">Demo</span></header>
     <div class="bc-tabs">${['week','month'].map((v,i)=>{const name=t(i?'calMonth':'calWeek');return action(v,name,name,'aria-pressed="'+(week===(i===0))+'"')}).join('')}</div>
     <div class="bc-period">${action('prev',icon('back'),t('calPrev'))}
       <details><summary>${label} ▾</summary><div>${action('today',t('calToday'),t('calToday'))}
       ${Array.from({length:12},(_,i)=>{const date=step(today,false,-i),name=fmt(date,{year:'numeric',month:'long'});return action('pick',name,name,'data-month="'+i+'"')}).join('')}</div></details>
       ${action('next',icon('arrow'),t('calNext'),next>today?'disabled':'')}</div>
     <div class="bc-total">${t('calTotal')} <strong>${data.known?data.total:'—'}</strong> ${t('calUnit')}</div>
     <p aria-live="polite">${data.known?t('calGoal',{n:data.goal}):t('calEmpty')}</p>
     <div class="bc-grid" style="--offset:${(start.getDay()+6)%7+1}">
       ${Array.from({length:7},(_,i)=>'<small>'+fmt(shift(monday(start),i),{weekday:'short'})+'</small>').join('')}
       ${cells.join('')}
     </div>
     <div class="bc-key">${['homeMorning','homeEvening','calMiss','calUnknown'].map((k,i)=>`<span><i class="${['morning','night','miss','unknown'][i]}"></i>${t(k)}</span>`).join('')}</div>
    </section>
    <aside><section class="card bc-times">${times('calEarly',data.earliest)}${times('calLate',data.latest)}</section>
     <section class="card bc-compare"><strong>${t(week?'calWeekCount':'calMonthCount')}</strong><p>${comparison}</p>
      <div>${t('calAccum')} <b>${data.known?data.total:'—'}</b> ${t('calUnit')}</div></section>
     <small>${t('calDemo')}</small></aside></div>`;
 }
 function update(state,button) {
   const id=button.dataset.calendar, today=shift(new Date(),0);
   if(id==='week'||id==='month')state.week=id==='week';
   if(id==='today')state.cursor=null;
   if(id==='pick'){
     state.week=false;
     state.cursor=step(today,false,-Number(button.dataset.month));
   }
   if(id==='prev'||id==='next'){
     const date=step(state.cursor||today,state.week,id==='prev'?-1:1);
     if(date<=today)state.cursor=date;
   }
 }
 return {render,update};
})();
