/* HTML preview with local detection fixtures and read-only hardware brushing status. */
(async () => {
'use strict';
const I=window.Stage6I18n, tr=(key,args)=>I.t(key,args);
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
 gear:'M10 3h4l1 3 3-1 2 3-2 3 3 1v3l-3 1 1 3-3 2-3-2-2 2-3-2 1-3-4-1v-4l3-1-2-3 3-2 2 1ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 home:'M3 10 12 3l9 7v10H15v-6H9v6H3Z', tooth:'M5 4c3-2 5 0 7 0s4-2 7 0c5 4-1 16-4 16-2 0-1-8-3-8s-1 8-3 8C6 20 0 8 5 4Z',
 archive:'M5 5h14v16H5ZM9 5V2h6v3M8 10h8M8 14h8M8 18h5', user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 8 0 0 1 16 0v2',
 device:'M9 2h6v5H9ZM10 7h4v4h-4ZM8 11h8v10H8ZM11 15h2', chat:'M4 4h16v12H9l-5 5ZM8 8h8M8 12h5',
 trend:'M3 3v18h18M6 15l4-5 4 3 6-8', arrow:'m9 5 7 7-7 7', down:'m6 9 6 6 6-6', back:'m15 5-7 7 7 7',
 battery:'M2 7h18v10H2ZM22 10v4M5 10h10v4H5Z', bluetooth:'M12 2v20l6-6-12-8 12-6-6 6M6 16l6-4',
 sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
 moon:'M20 14A9 9 0 0 1 10 4a9 9 0 1 0 10 10Z', shield:'M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6ZM8 12l3 3 5-6',
 spark:'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM20 2v4M18 4h4', close:'m6 6 12 12M18 6 6 18', plus:'M12 4v16M4 12h16', check:'m5 12 4 4L19 6',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c5 6 5 12 0 18-5-6-5-12 0-18',
 bell:'M6 9a6 6 0 0 1 12 0v7l2 2H4l2-2ZM10 21h4', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
 report:'M5 2h10l4 4v16H5ZM14 2v5h5M8 11h8M8 15h8M8 19h5', scan:'M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5M6 12h12',
 settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M10 2h4l1 3 3 1 3 3-2 3 2 3-3 3-3 1-1 3h-4l-1-3-3-1-3-3 2-3-2-3 3-3 3-1Z'
};
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n] || paths.tooth}"/></svg>`;
// User-provided dental toolbar vectors; all three paths match the supplied SVG sources.
const dentalActionIcons={"capture":"<svg class=\"dental-action-icon\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0.000030518 21.341461182 1024 1024\" fill=\"currentColor\"><path d=\"M511.701333 614.698667l-66.218666 66.218666a170.666667 170.666667 0 1 1-60.501334-60.16l66.346667-66.389333-133.290667-133.333333a64 64 0 0 1 0-90.496l15.104-15.104 178.56 178.56 178.730667-178.730667 15.061333 15.104a64 64 0 0 1 0 90.453333l-133.461333 133.546667 66.602667 66.56a170.666667 170.666667 0 1 1-60.330667 60.330667l-66.602667-66.56zM810.666667 554.666667V213.333333H213.333333v341.333334H128V170.666667a42.666667 42.666667 0 0 1 42.666667-42.666667h682.666666a42.666667 42.666667 0 0 1 42.666667 42.666667v384h-85.333333zM298.666667 853.333333a85.333333 85.333333 0 1 0 0-170.666666 85.333333 85.333333 0 0 0 0 170.666666z m426.666666 0a85.333333 85.333333 0 1 0 0-170.666666 85.333333 85.333333 0 0 0 0 170.666666z\"/></svg>","clear":"<svg class=\"dental-action-icon\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0.025009155 0.024963379 1024 1024\" fill=\"currentColor\"><path d=\"M953.2 374.9l-253-253c-39.8-39.8-104.8-39.8-144.6 0L447.2 230.3 302.6 85.7c-59.6-59.6-157.2-59.6-216.9 0-59.6 59.6-59.6 157.2 0 216.9l144.6 144.6-108.5 108.4c-39.8 39.8-39.8 104.8 0 144.6l253 253c39.8 39.8 104.8 39.8 144.6 0l433.8-433.8c39.8-39.7 39.8-104.8 0-144.5z m-758.8 224l93.8-93.8 29-29c16-16 16-41.9 0-57.9l-29-29-144.6-144.6c-27.9-27.9-27.9-73.2 0-101 27.9-27.9 73.2-27.9 101 0l144.6 144.6 29 29c16 16 41.9 16 57.9 0l29-29 93.8-93.8c15.9-15.9 42-15.9 57.9 0l42.3 42.3-462.4 462.5-42.3-42.3c-16-16-16-42 0-58z m686.3-122.8L778.8 578l-80.1-80.1c-15.9-15.9-42-15.9-57.9 0-15.9 15.9-15.9 42 0 57.9l80.1 80.1-86.9 87-80.1-80.1c-15.9-15.9-42-15.9-57.9 0-15.9 15.9-15.9 42 0 57.9l80.1 80.1-99.9 99.9c-15.9 15.9-42 15.9-57.9 0L294.6 757.1l462.5-462.5 123.6 123.6c15.9 15.9 15.9 42 0 57.9z\"/></svg>","restore":"<svg class=\"dental-action-icon\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-17.105987549 5.118614197 1024 1024\" fill=\"currentColor\"><path d=\"M217.778 361.976c1.437-3.465 1.794-13.21 1.794-13.21v-75.091h376.156c50.058 0 90.782 40.725 90.782 90.781 0 23.416-8.913 44.79-23.523 60.909a258.321 258.321 0 0 1 79.674 22.043c13.893-24.512 21.838-52.819 21.838-82.951 0-93.06-75.71-168.77-168.771-168.77H219.572v-71.249s0.011-10.906-1.794-15.259c-5.37-12.965-24.219-13.51-34.143-3.586l-111.12 111.12c-9.924 9.923-9.924 26.013-0.001 35.935l111.12 111.122c9.924 9.923 28.773 11.171 34.144-1.794z m36.761 352.817c-50.058 0-90.782-40.725-90.782-90.782s40.725-90.782 90.782-90.782h167.744c22.877-32.141 52.922-58.95 87.969-77.991H254.54c-93.061 0-168.771 75.71-168.771 168.771S161.48 792.78 254.54 792.78h143.443c-11.129-24.145-18.677-50.354-21.956-77.986H254.539z\"/><path d=\"M911.736 868.728l-88.329-69.515c21.922-36.913 33.437-80.542 30.756-126.621C846.93 549.76 741.54 456.006 618.676 463.204c-122.838 7.213-216.587 112.624-209.374 235.461 7.213 122.838 112.624 216.587 235.42 209.385 48.452-2.839 92.365-20.962 127.354-49.396L858 926.228c8.142 6.896 18.509 9.88 28.673 9.176a41.365 41.365 0 0 0 27.66-13.071c14.781-15.877 13.662-39.912-2.597-53.605zM640.271 832.15c-80.912 4.724-150.361-57.006-155.089-137.936-4.728-80.929 57.024-150.365 137.931-155.106 80.93-4.728 150.361 57.007 155.106 137.931 4.729 80.93-57.005 150.361-137.948 155.111z\"/></svg>","fit":"<svg class=\"dental-action-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 1024 1024\" fill=\"currentColor\"><path d=\"M128 704l-0.064 172.8 0.512 4.416a19.2 19.2 0 0 0 18.688 14.784H320v64H128a64 64 0 0 1-64-64v-192h64z m832 0v192a64 64 0 0 1-64 64h-192v-64h172.864a19.2 19.2 0 0 0 19.2-19.2L896 704h64z m-256-448a64 64 0 0 1 64 64v384a64 64 0 0 1-64 64H320a64 64 0 0 1-64-64V320a64 64 0 0 1 64-64h384z m0 64H320v384h384V320zM320 64v64H147.136a19.2 19.2 0 0 0-18.688 14.784l-0.512 4.416L128 320H64V128a64 64 0 0 1 64-64h192z m576 0a64 64 0 0 1 64 64v192h-64l0.064-172.8a19.2 19.2 0 0 0-19.2-19.2H704V64z\"/></svg>"};
const brand = () => `<div class="brand"><img src="assets/mark.svg" alt=""><div><strong>AI 护牙精灵</strong><small>让每一次微笑，都被好好照顾</small></div></div>`;
const pages = {welcome:'欢迎页',login:'登录',home:'首页',calendar:'刷牙日历',health:'牙齿健康',coverage:'覆盖率变化',archive:'健康档案',record:'单次检测详情',trends:'趋势分析',devices:'设备管理',device:'牙刷详情',scan:'检测过程',result:'检测结果',assistant:'AI 口腔助手',profile:'我的',editProfile:'编辑资料',settings:'设置',family:'家庭成员',language:'语言设置',report:'PDF 健康报告预览'};
const primaryNav = [['home','home','首页'],['health','tooth','牙齿健康'],['profile','user','我的']];
const button = (text, action, cls = '', ico = '') => `<button type="button" class="btn ${cls}" data-action="${action}">${ico ? icon(ico) : ''}${text}</button>`;
const link = (text, route) => `<button type="button" class="text-btn" data-route="${route}">${text}${icon('arrow')}</button>`;
const heading = (title, sub, actions = '') => `<div class="page-heading"><div><h1 tabindex="-1">${title}</h1><p>${sub}</p></div><div class="heading-actions">${actions}</div></div>`;
const stat = (value, label) => `<div class="stat-block"><strong>${value}</strong><small>${label}</small></div>`;
const tile = (ico, title, sub, route) => `<button class="quick-link" data-route="${route}"><span class="tile-icon">${icon(ico)}</span><span><strong>${title}</strong><small>${sub}</small></span>${icon('arrow')}</button>`;
const list = (ico, title, sub, route) => `<button class="list-row" data-route="${route}"><span class="tile-icon">${icon(ico)}</span><span class="grow">${title}${sub ? `<br><small class="muted">${sub}</small>` : ''}</span>${icon('arrow')}</button>`;
const previewRevision=document.querySelector('meta[name="preview-revision"]').content;
document.documentElement.dataset.previewRevision=previewRevision;
const params = new URLSearchParams(location.search);
// Reset only on document load. In-page navigation still uses hashchange.
if(location.hash!=='#home')history.replaceState(null,'','#home');
const languageKey='tooth_elf_language_v1';
let chosen;
try{chosen=localStorage.getItem(languageKey);}catch{/* Session-only choice. */}
// The workbench owns the first choice for both frames.
if(window===window.top && !['zh','en'].includes(chosen)){
 document.body.className='product';
 document.body.innerHTML=`<main class="modal-layer"><section class="modal stack" aria-labelledby="choose-language" data-i18n-skip>
  <img src="assets/mark.svg" width="52" height="52" alt="">
  <h1 id="choose-language">选择语言<br><span lang="en">Choose your language</span></h1>
  <button class="btn primary wide" data-first-language="zh" lang="zh-CN">简体中文</button>
  <button class="btn soft wide" data-first-language="en" lang="en">English</button>
  <p class="muted small">稍后可在「我的 → 设置」中更改。<br><span lang="en">Change this later in Profile → Settings.</span></p>
 </section></main>`;
 const buttons=$$('[data-first-language]');
 buttons[0].focus();
 const selected=await new Promise(resolve=>{
  buttons.forEach(b=>b.onclick=()=>resolve(b.dataset.firstLanguage));
 });
 I.setLanguage(selected);
}
if (!params.has('app')) { initWorkbench(); return; }
// Keep scroll content and sheets within the visible viewport when mobile keyboards resize it.
function syncViewport(){document.documentElement.style.setProperty('--available-height',`${Math.round(window.visualViewport?.height||window.innerHeight)}px`);}
syncViewport();
window.visualViewport?.addEventListener('resize',syncViewport);
window.addEventListener('resize',syncViewport);

const permanent = [18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28,48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38];
const primary = [55,54,53,52,51,61,62,63,64,65,85,84,83,82,81,71,72,73,74,75];
// Preview assumption: every position in each available demo record is observed.
const adultValues = [0,0,12,24,36,12,0,0,24,36,12,0,24,36,24,12,0,0,24,36,24,12,0,24,0,0,0,0,0,0,0,0];
const members = [
 {id:'lin',name:'林沐',role:'我',age:22,initial:'沐',dentition:'恒牙',inventory:permanent,values:adultValues,done:1,weekly:[2,2,2,1,null,null,null]},
 {id:'you',name:'悠悠',role:'孩子',age:6,initial:'悠',dentition:'乳牙',inventory:primary,values:[0,12,24,0,12,36,0,24,12,0,24,12,0,36,12,0,0,0,0,0],done:0,weekly:[2,1,2,0,null,null,null]},
 {id:'chen',name:'陈宇',role:'家人',age:28,initial:'宇',dentition:'恒牙',inventory:permanent,values:[],done:0,weekly:[null,null,null,null,null,null,null]}
];
const displayDentition=()=>member().age<12?'primary':'permanent';
const modelInventory=()=>displayDentition()==='primary'?primary:permanent;
const recordForModel=r=>r?.dentition===displayDentition()?r:null;
const modelValue=(r,fdi)=>toothValue(r?.values,r?.inventory.indexOf(fdi)??-1);
const fixtures = members.flatMap(m => m.values.length ? [0,1,3,9,25,55].map((days,i) => {
 const date=new Date(Date.UTC(2026,11,3-days));
 return {id:`${m.id}-${i}`,memberId:m.id,dentition:m.dentition==='乳牙'?'primary':'permanent',date:date.toISOString().slice(0,10),time:i===0?'07:28':'21:10',values:m.values.map(v=>Math.min(100,Math.round(v*(1+i*.08)))),inventory:m.inventory,demo:true};
}) : []);
let storageWarning='';
const liveReady=window.BrushOrb.simulated?Promise.resolve(null):import(new URL('live-api.js?v=power1',document.currentScript?.src || location.href).href)
 .then(()=>window.LiveApi).catch(()=>null);
let liveRow=null, syncVersion=0, loadedLocal=false, syncScope='';
async function refreshLiveData(){
 const api=await liveReady;
 if(!api)return;
 const id=state.memberId;
 try{
  const rows=await api.listRecords(id);
  if(id!==state.memberId)return;
  const real=[];
  for(const raw of rows?.records||[]){
   try{real.push(window.LiveApi.toHtmlRecord(raw));}catch{}
  }
  if(real.length){
   const kept=fixtures.filter(r=>!r.demo);
   fixtures.splice(0,fixtures.length,...real,...kept);
  }
 }catch{}
 if(id===state.memberId&&['coverage','health'].includes(state.route))render(false,'refresh');
 else if(id===state.memberId&&state.route==='home'&&$('.focus-card'))$('.focus-card').innerHTML=careFocus();
}
function loadLocal(){
 if(loadedLocal)return;
 loadedLocal=true;
 try{fixtures.unshift(...window.Stage4Demo.load().filter(r=>!fixtures.some(x=>x.id===r.id && x.memberId===r.memberId && x.dentition===r.dentition)));}catch(e){storageWarning=e.message;}
}
function simulatedDevice(power,connected){
 return {connected,battery_percent:connected?({good:86,charging:42,low:6})[power]:null,
         charging:connected?power==='charging':null};
}
let mockDevice=window.BrushOrb.simulated?simulatedDevice('good',true):null;
let frameStatus=mockDevice;
function batteryText(){
 const value=frameStatus?.battery_percent;
 return frameStatus?.connected && Number.isInteger(value) && value>=0 && value<=100?value+'%':'—';
}
function showStatus(status){
 frameStatus=mockDevice || (navigator.onLine && status?.device_id==='v6-demo'?status:null);
 state.connected=frameStatus?.connected===true;
 updateHome();
}
async function refreshBrushStatus(){
 let delay=1500;
 try{
  if(!document.hidden && state.route==='home'){
   const api=await liveReady;
   showStatus(await api?.status().catch(()=>null));
   if(frameStatus && !mockDevice)delay=350;
  }
 }finally{setTimeout(refreshBrushStatus,delay);}
}
window.addEventListener('offline',()=>showStatus(null));
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){showStatus(null);void syncLive();}
});
queueMicrotask(refreshBrushStatus);
queueMicrotask(()=>{void refreshLiveData();});
function renderBrushStatus(pill){
 const connected=frameStatus?.connected===true;
 const text=tr(connected?'brushOnline':'brushOffline');
 if(pill.textContent!==text)pill.textContent=text;
 pill.classList.toggle('online',connected);
 const power=pill.parentElement.querySelector('.brush-power');
 const value=batteryText(), known=value!=='—';
 const charging=connected && frameStatus.charging===true;
 const low=known && frameStatus.charging===false && frameStatus.battery_percent<10;
 const key=charging?'powerCharging':low?'powerLow':!known?'powerUnknown':frameStatus.charging===false?'powerGood':'powerLabel';
 const powerLabel=tr(key);
 const caption=power.querySelector('span');
 if(caption.textContent!==powerLabel)caption.textContent=powerLabel;
 power.classList.toggle('low',low);
 power.classList.toggle('charging',charging);
 power.style.setProperty('--charge',known?value:'0%');
}
function updateHome(){
 const card=document.querySelector('.focus-card');
 if(!card || state.route!=='home')return;
 const pill=document.querySelector('.brush-meta .brush-link');
 if(pill)renderBrushStatus(pill);
 const row=liveRow;
 if(!row || row.memberId!==state.memberId || row.dentition!==displayDentition())return;
 const title=card.querySelector('.focus-today strong');
 const label=I.language==='en'?(row.isDemo?'Demo':'Live')+' · Average coverage '+(row.coverageRate===null?'Unobserved':row.coverageRate+'%'):(row.isDemo?'演示数据':'实时检测')+' · 平均覆盖率 '+(row.coverageRate===null?'未观测':row.coverageRate+'%');
 if(title && title.textContent!==label)title.textContent=label;
 const note=card.querySelector('.focus-body')?.nextElementSibling;
 if(note && !row.isDemo && note.textContent.includes('演示菌斑覆盖率'))note.textContent='检测覆盖率 · 各区最高值';
}
async function syncLive(){
 const version=++syncVersion, id=state.memberId, dentition=displayDentition();
 syncScope=id+':'+dentition;
 const api=await liveReady;
 const status=await api?.status().catch(()=>null);
 if(version!==syncVersion)return;
 const previous=state.connected, previousPower=batteryText();
 showStatus(status);
 const row=status?.last_frame_id!=null ? await api.fetchLatest(id,dentition).catch(()=>null) : null;
 if(version!==syncVersion || id!==state.memberId || dentition!==displayDentition())return;
 const changed=(state.route!=='home' && (previous!==state.connected || previousPower!==batteryText())) ||
  row?.id!==liveRow?.id || !!row!==!!liveRow;
 if(liveRow && fixtures.includes(liveRow))fixtures.splice(fixtures.indexOf(liveRow),1);
 liveRow=row;
 loadLocal();
 if(row){
  if(!fixtures.some(x=>x.id===row.id && x.memberId===id && x.dentition===dentition))fixtures.unshift(row);
 }
 if(changed && ['home','device','devices','health','archive'].includes(state.route))render();
 updateHome();
}
queueMicrotask(()=>{
 const observer=new MutationObserver(()=>{
  if(syncScope!==state.memberId+':'+displayDentition())void syncLive();
  updateHome();
 });
 observer.observe(document.body,{childList:true,subtree:true});
 void syncLive();
 setInterval(()=>{if(!document.hidden)void syncLive();},5000);
 window.addEventListener('online',syncLive);
 window.addEventListener('focus',syncLive);
});
// Fill only missing local dates. Keep dated samples and saved observations intact.
function fillDemoMonth(now){
 const D=window.Stage5Data;
 for(const m of members){
  const dentition=m.age<12?'primary':'permanent';
  const existing=D.analyze(fixtures.filter(r=>r.dentition===dentition),m.id,30,now);
  for(const day of existing.daily){
   if(day.coverage!==null)continue;
   const stamp=Date.parse(day.date+'T00:00:00Z')/86400000;
   const phase=stamp+(m.age<12?3:m.id==='chen'?6:0);
   const mean=19+8*Math.sin(phase*.87)+4*Math.cos(phase*.33);
   const values=m.inventory.map((_,i)=>i%5===0?0:Math.round(mean*(.65+(i*7+phase)%13/10)));
   fixtures.push({id:'daily-'+m.id+'-'+dentition+'-'+day.date,memberId:m.id,dentition,date:day.date,
    time:day.date===D.dayKey(now)&&now.getHours()<8?'00:00':'07:'+String(10+phase%45),inventory:m.inventory,values,demo:true});
  }
 }
}
// Profiles are scoped to a demo member. V6 is shared by the family.
const profileKey=id=>'tooth_elf_profile_v1_'+id;
const deviceKey='tooth_elf_device_v6_name';
const validName=s=>typeof s==='string' && /^[\p{L}\p{N}\p{M} ._·-]{1,24}$/u.test(s) && s.trim();
function readLocal(key){
 try{return localStorage.getItem(key);}catch{return null;}
}
function storeLocal(key,value){
 try{localStorage.setItem(key,value);return true;}
 catch{toast(tr('profileStorageError'));return false;}
}
function deviceName(){
 const name=readLocal(deviceKey);
 return validName(name)?name:'AI 护牙精灵 V6';
}
function applyProfile(m,data){
 if(!validName(data?.name)||!Number.isInteger(data.age)||data.age<1||data.age>120)return;
 m.name=data.name.trim();m.initial=Array.from(m.name).pop();m.age=data.age;
 m.gender=['female','male'].includes(data.gender)?data.gender:'unspecified';
 m.photo=/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(data.photo)?data.photo:'';
 m.inventory=m.age<12?primary:permanent;
 m.dentition=m.age<12?'乳牙':'恒牙';
}
function avatar(m){
 return `<span class="avatar ${m.age<18?'child':''}" data-avatar-id="${m.id}" data-i18n-skip>${m.photo?'<img src="'+m.photo+'" alt="">':esc(m.initial)}</span>`;
}
function profile(){
 const m=member();
 return heading('我的','个人与家庭设置')+`<div class="account-grid">
 <section class="card account-hero">
 <button class="account-identity" data-route="editProfile">${avatar(m)}
 <span><strong data-i18n-skip>${esc(m.name)}</strong><small>${m.age} 岁 · ${tr(m.gender||'unspecified')}</small><small class="account-link">${tr('editProfile')} ${icon('arrow')}</small></span></button>
 ${button('切换成员','route:family','soft')}</section>
 ${[['archive','archive','健康档案','archiveHint'],['devices','device','设备管理','deviceHint'],['settings','gear',tr('settings'),'settingsHint']].map(([route,ico,title,hint])=>
 `<button class="card account-tile" data-route="${route}"><span class="tile-icon">${icon(ico)}</span><span><strong>${title}</strong><small>${tr(hint)}</small></span>${icon('arrow')}</button>`).join('')}</div>`;
}
function editProfile(){
 const m=member();
 return heading(tr('editProfile'),tr('profileLocal'),button('我的','route:profile','soft','back'))+
 `<form class="card account-form stack" id="profile-form" data-id="${m.id}">
 <div class="row">${avatar(m)}<label class="btn soft">${tr('choosePhoto')}<input class="account-upload" type="file" accept="image/png,image/jpeg,image/webp" id="photo"></label>
 ${button(tr('resetPhoto'),'reset-photo','soft')}</div>
 <label class="field">${tr('userName')}<input name="nickname" required maxlength="24" value="${esc(m.name)}"></label>
 <label class="field">${tr('ageLabel')}<input type="number" name="age" min="1" max="120" required value="${m.age}"></label>
 <label class="field">${tr('genderLabel')}<select name="gender" id="profile-gender">${['unspecified','female','male'].map(g=>`<option value="${g}" ${m.gender===g?'selected':''}>${tr(g)}</option>`).join('')}</select></label>
 <small class="muted">${tr('ageHint')}</small><button class="btn primary" type="submit">${tr('saveProfile')}</button></form>`;
}
function previewPhoto(form,photo){
 if(!form.isConnected || form.dataset.id!==state.memberId)return;
 const draft={...member(),photo};
 form.dataset.photoEdited='true';
 for(const el of $$('.member-btn .avatar, #profile-form .avatar'))el.outerHTML=avatar(draft);
}
async function loadPhoto(input){
 const form=input.form,file=input.files[0];
 if(!file)return;
 const save=form.querySelector('[type=submit]');
 save.disabled=true;
 try{
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024)throw Error();
  const bitmap=await createImageBitmap(file);
  try{
   if(!form.isConnected||input.files[0]!==file)return;
   const canvas=document.createElement('canvas'),side=Math.min(bitmap.width,bitmap.height);
   canvas.width=canvas.height=192;
   const ctx=canvas.getContext('2d');
   ctx.fillStyle='#fafcfd';ctx.fillRect(0,0,192,192);
   ctx.drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,192,192);
   previewPhoto(form,canvas.toDataURL('image/jpeg',.85));
  }finally{bitmap.close();}
 }catch{if(form.isConnected&&input.files[0]===file)toast(tr('photoError'));}
 finally{if(input.files[0]===file){save.disabled=false;input.value='';}}
}
function saveProfile(form){
 const m=member(),fields=form.elements;
 if(m.id!==form.dataset.id||form.querySelector('[type=submit]').disabled)return;
 const data={name:fields.nickname.value.trim(),age:fields.age.valueAsNumber,gender:fields.gender.value,photo:$('.avatar img',form)?.src||''};
 if(!validName(data.name))return toast(tr('invalidName'));
 if(!storeLocal(profileKey(m.id),JSON.stringify(data)))return;
 if(m.age!==data.age){state.recordId=null;state.session=null;state.draft=null;}
 applyProfile(m,data);fillDemoMonth(new Date());go('profile');
}
function settings(){
 return heading(tr('settings'),tr('mockBindings'),button('我的','route:profile','soft','back'))+
 `<div class="account-form stack"><section class="card">
 <div class="account-line"><span>${tr('mobileBinding')}</span><strong>138 **** 0628</strong></div>
 <div class="account-line"><span>${tr('wechatBinding')}</span><strong>elf_****28</strong></div>
 ${list('globe','语言设置',state.language==='zh'?'简体中文':'English','language')}
 <button class="list-row" data-action="about"><span class="tile-icon">${icon('shield')}</span><span class="grow">${tr('prototypeVersion')}<br><small class="muted">${esc(previewRevision)}</small></span>${icon('arrow')}</button>
 </section>${button(tr('signOut'),'logout','soft wide','back')}</div>`;
}
function deviceList(){
 return heading('设备管理',tr('sharedBrush'),button('我的','route:profile','soft','back'))+
 `<section class="card account-device">
 <button class="brush-thumb" data-route="device" aria-label="查看牙刷详情"><span inert>${model()}</span></button>
 <div><button class="account-name" data-route="device" data-i18n-skip>${esc(deviceName())}</button>
 <button class="account-link" data-action="rename-device">${tr('renameDevice')}</button></div>
 <span>V6</span><span data-i18n-skip>${esc(member().name)}</span> <span class="pill ${state.connected?'dot':''}">${state.connected?'已连接':'未连接'}</span>
 <button data-route="device" aria-label="查看牙刷详情">${icon('arrow')}</button></section>
 ${button(tr('searchDevice'),'pair','wide soft space','plus')}`;
}

for(const m of members){
 try{applyProfile(m,JSON.parse(readLocal(profileKey(m.id))));}catch{/* Keep demo defaults. */}
}
function visibleRecords(){
 return fixtures.filter(r=>{
  const m=members.find(m=>m.id===r.memberId);
  return m && (!['primary','permanent'].includes(r.dentition)||r.dentition===(m.age<12?'primary':'permanent'));
 });
}
fillDemoMonth(new Date());
const state = {session:null,draft:null,scanBusy:false,memberId:'lin',language:I.language,route:validRoute(location.hash.slice(1)),range:7,recordId:null,archiveRange:30,brushMode:'日常清洁',connected:false,scanStep:0,reportMember:'lin',reportRange:30,reportLanguage:I.language};
let scanTimer=null, cleanReportSnapshots=null;
let toastTimer = null, cleanModel = null, cleanDental = null, lastFocus = null;
const member = () => members.find(m=>m.id===state.memberId);
const currentRecord = () => visibleRecords().find(r=>r.id===state.recordId && r.memberId===state.memberId) || latestRecord();
const latestRecord = () => (liveRow?.memberId===state.memberId && liveRow.dentition===displayDentition()?liveRow:null) || visibleRecords().filter(r=>r.memberId===state.memberId).sort((a,b)=>recordTime(b)-recordTime(a))[0];
const recordTime=r=>Date.parse(r.detectionTime||r.date+'T'+r.time+':00');
const activeRecord=()=>state.route==='result'?state.draft:state.route==='record'?currentRecord():latestRecord();
// A missing tooth is unknown; only finite coverage percentages are observed.
const isObserved = v => Number.isFinite(v) && v>=0 && v<=100;
const toothValue = (values=[],i) => isObserved(values[i]) ? values[i] : null;
const summary = (values=[]) => {
 const observed=values.filter(isObserved);
 return {known:observed.length,avg:observed.length?(observed.reduce((a,b)=>a+b,0)/observed.length).toFixed(1):null,positive:observed.filter(v=>v>0).length};
};
function assistantContext(){const m=member(),rows=visibleRecords().filter(r=>r.memberId===m.id).sort((a,b)=>recordTime(b)-recordTime(a)),r=rows[0],s=summary(r?.values);return {memberId:m.id,name:m.name,age:m.age,count:rows.length,latest:r?r.date+' '+r.time:'—',observed:s.known,total:r?.inventory.length||m.inventory.length,coverage:s.avg===null?'—':s.avg+'%'};}
const assistantChat=window.Stage6AssistantView.create({member,context:assistantContext,language:()=>state.language,icon});
assistantChat.activate(state.memberId);
function setLanguage(lang,feedback=true){const saved=I.setLanguage(lang);state.language=I.language;state.reportLanguage=I.language;render();if(feedback)toast(tr(saved?'languageSaved':'languageStorageFailed'));}
const percent = v => v===null ? '—' : `${v}%`;
function validRoute(r){ return Object.hasOwn(pages,r)?r:'home'; }
function filteredRecords(id,days){const end=new Date(),start=new Date(end.getFullYear(),end.getMonth(),end.getDate()-days+1);return visibleRecords().filter(r=>r.memberId===id&&recordTime(r)>=+start&&recordTime(r)<=+end).sort((a,b)=>recordTime(b)-recordTime(a));}
function model(swipeOnly=false){
 const label=swipeOnly?'牙刷三维模型，左右滑动或拖动旋转':'牙刷三维模型，拖动旋转，滚轮或双指缩放，双击或双点复位，方向键旋转、加减号缩放、Home复位';
 return `<div class="model-stage"${swipeOnly?' data-swipe-only':''}><canvas class="model-canvas" aria-label="${label}"${swipeOnly?'':' tabindex="0"'}></canvas><div class="model-status" role="status">正在加载牙刷模型…<br><small>首次加载约 77 MB</small></div></div>`; }
function chart(values,labels,large=false,color='green'){
 const w=large?640:310,h=large?220:90,pad=large?35:12,max=Math.max(2,...values.filter(x=>x!==null))*1.2;
 const points=values.map((v,i)=>v===null?null:[pad+i*(w-2*pad)/Math.max(1,values.length-1),h-22-(v/max)*(h-40)]);
 const lines=[];for(const point of points){if(point){if(!lines.length||lines[lines.length-1]===null)lines.push([]);lines[lines.length-1].push(point.join(','));}else if(lines[lines.length-1]!==null)lines.push(null);}const ink=color==='pink'?'#a34e7b':'#639274';
 return `<svg class="chart ${large?'trend-chart':''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="趋势：${labels.map((l,i)=>`${l} ${values[i]===null?'无数据':values[i]}`).join('，')}">${[.25,.6,1].map(t=>`<line class="grid" x1="${pad}" x2="${w-pad}" y1="${(h-24)*t}" y2="${(h-24)*t}"/>`).join('')}${lines.filter(Boolean).map(line=>`<polyline points="${line.join(' ')}" fill="none" stroke="${ink}" stroke-width="${large?2.5:2}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${points.map((p,i)=>p?`<circle cx="${p[0]}" cy="${p[1]}" r="${large?4:3}" fill="white" stroke="${ink}" stroke-width="1.5"/>`:'').join('')}${labels.map((label,i)=>`<text x="${pad+i*(w-2*pad)/Math.max(1,labels.length-1)}" y="${h-2}" text-anchor="middle">${esc(label)}</text>`).join('')}</svg>`;
}
function focusAreaKey(fdi){
 // FDI 1–4 and 5–8 use the same quadrant order for permanent and primary teeth.
 const side=['homeUR','homeUL','homeLL','homeLR'][(Math.floor(fdi/10)-1)%4];
 return side+(fdi%10<=3?'Front':'Back');
}
function focusAreas(teeth){
 const peaks=new Map();
 for(const tooth of teeth){
   if(!(tooth.value>0))continue;
   const area=focusAreaKey(tooth.fdi);
   const peak=peaks.get(area);
   if(!peak||tooth.value>peak.value||(tooth.value===peak.value&&tooth.fdi<peak.fdi)){
     peaks.set(area,{...tooth,area});
   }
 }
 return [...peaks.values()].sort((a,b)=>b.value-a.value||a.fdi-b.fdi).slice(0,3);
}
// Crown centres and rotation along one half of each arch, starting at the midline.
const permanentArch=[[9,11,8],[25,16,28],[38,26,50],[47,39,65],[53,54,75],[57,72,82],[59,93,88],[59,114,92]];
const primaryArch=[[10,12,10],[28,19,35],[41,33,60],[49,53,76],[53,77,85]];
const crownShapes={
 incisor:'M-8 -2 Q-9 -6 -5 -6 Q0 -7 5 -6 Q9 -6 8 -2 L6 4 Q0 9 -6 4Z',
 canine:'M-7 -3 Q-6 -7 0 -8 Q6 -7 7 -3 Q8 3 2 8 Q0 10 -2 8 Q-8 3 -7 -3Z',
 premolar:'M-7 -3 Q-7 -10 0 -9 Q7 -10 7 -3 L6 5 Q5 10 0 9 Q-6 10 -7 4Z',
 molar:'M-9 -4 Q-9 -11 0 -9 Q10 -11 9 -2 L9 4 Q9 10 1 9 Q-8 11 -9 4Z'
};
function focusArches(teeth,focus){
 const primary=displayDentition()==='primary',slots=primary?primaryArch:permanentArch;
 const height=primary?94:128;
 const drawJaw=upper=>{
   const crowns=teeth.map(({fdi,value})=>{
     const quadrant=(Math.floor(fdi/10)-1)%4;
     if((quadrant<2)!==upper)return '';
     const pos=fdi%10,[x,y,angle]=slots[pos-1];
     // Mirror view: the member's left is on the left of the card.
     const side=quadrant===1||quadrant===2?-1:1;
     const type=pos<=2?'incisor':pos===3?'canine':primary||pos>=6?'molar':'premolar';
     const peak=focus.find(t=>t.area===focusAreaKey(fdi));
     const state=peak?.fdi===fdi?'peak':peak?'zone':'';
     const fissure=type==='molar'?'M-5 -3 Q0 0 5 -3 M0 -2V3 M-4 5 Q0 1 4 5':type==='premolar'?'M-3 -1 Q0 2 3 -1':'M-4 -2 Q0 -3 4 -2';
     return `<g class="crown ${state}${value===null?' unseen':''}" transform="translate(${side*x} ${y}) rotate(${side*angle})">
       <path d="${crownShapes[type]}"/><path class="groove" d="${fissure}"/></g>`;
   }).join('');
   return `<div class="focus-jaw"><svg viewBox="-72 0 144 ${height}" aria-hidden="true">
     <g transform="${upper?'translate(0 0)':'translate(0 '+height+') scale(1 -1)'}">${crowns}</g>
    </svg><span>${tr(upper?'homeUpper':'homeLower')}</span></div>`;
 };
 return `<div class="focus-arches" role="img" aria-label="${tr('homeArchLabel')}">${drawJaw(true)}${drawJaw(false)}</div>`;
}
function brushingFocus(focus){
 const names=focus.filter(t=>t.value===focus[0].value).map(t=>tr(t.area).replace(/区$/,''));
 const areas=new Intl.ListFormat(state.language,{type:'conjunction'}).format(names);
 return `<p class="focus-today"><strong>${areas}</strong></p>`;
}
function careFocus(){
 const record=recordForModel(latestRecord());
 const {known=0,teeth=[]}=record?window.Stage5Data.summarize(record):{};
 const focus=focusAreas(teeth);
 const title=`<div class="brush-line"><h2>${tr('homeFocus')}</h2>${link('详情','health')}</div>`;
 if(!focus.length)return title+`<p class="muted">${tr(known?'homeZero':'homeUnseen')}</p>`;
 const labels=focus.map(({fdi,value,area})=>{
   return `<button data-tooth="${fdi}"><span>${tr(area)}</span><strong>${value}%</strong></button>`;
 }).join('');
 return title+brushingFocus(focus)+`<div class="focus-body">${focusArches(teeth,focus)}<div class="focus-list">${labels}</div></div><p class="focus-note">${tr('homeFocusNote')}</p>`;
}
function todayCard(){
 const day=calendarState.log?.get(new Date().setHours(0,0,0,0));
 const count=day?.[2]||0,percent=Math.min(count,2)*50;
 return `   <button class="calendar-link" data-route="calendar" aria-label="${tr('calTitle')}"></button>
   <div class="brush-ring" style="--done:${percent}%"><span>${calendarState.log?percent+'%':'—'}</span></div>
   <div><h2>${tr('todayBrush')}</h2><div class="metric">${calendarState.log?count:'—'}<small> ${tr('brushTarget')}</small></div></div>
   <div class="brush-times">${['sun','moon'].map((name,i)=>`<span class="${day?.[i]?'done':''}">${icon(name)}${tr(i?'homeEvening':'homeMorning')}${day?.[i]?icon('check'):''}</span>`).join('')}</div>
`;
}
function home(){
 return `<div class="home-board">
  <section class="home-hero brush-main">
   <div class="brush-line"><h1 tabindex="-1">我的 AI 智能牙刷</h1></div>
   <div class="brush-meta" role="status" data-i18n-skip>
    <span class="brush-link">${tr('brushOffline')}</span>
    <div class="brush-power"><span>${tr('powerUnknown')}</span></div>
   </div>
   ${mockDevice?'<div class="section-caption" data-i18n-skip>'+tr('powerPreview')+' · '+tr('orbSimHint')+'</div>':''}
   ${model(true)}
  </section>
  <section class="card brush-today">
   ${todayCard()}
  </section>
  <section class="card brush-mode">
   <h2><button class="brush-line" data-action="mode-picker">${icon('spark')}<span>${tr('homeMode')}</span>${icon('arrow')}</button></h2>
   <strong>${state.brushMode}</strong><span class="muted">${icon('clock')} ${tr('homeDuration')}</span>
  </section>
  <section class="card brush-head">
   <h2><button class="brush-line" data-route="device">${icon('device')}<span>${tr('homeHead')}</span>${icon('arrow')}</button></h2>
   <strong>${tr('homeLeft')}</strong><div class="head-life"><span></span></div>
  </section>
  <section class="card focus-card">${careFocus()}</section>
 </div>`;
}
function dental(record=latestRecord()){return dental3D(recordForModel(record));}
function dentalSnapshot(record){record=recordForModel(record);return {memberId:state.memberId,recordId:record?.id||null,dentition:displayDentition(),mode:'plaque',teeth:modelInventory().map(fdi=>({fdi,coverage:modelValue(recordForModel(record),fdi)}))};}
function dental3D(record,compact=false){
 return `<div class="dental-embed" data-dental-state="loading"><div class="dental-tools"><label>显示范围<select data-dental-region aria-label="三维模型显示范围"><option value="all">全口</option><option value="upper">上颌</option><option value="lower">下颌</option><option value="anterior">前牙</option><option value="posterior">后牙</option></select></label></div><div class="dental-viewport"><iframe class="dental-frame" title="${displayDentition()==='primary'?'乳牙':'恒牙'}模型" data-dental-src="../assets/web/dental/${displayDentition()==='primary'?'牙齿乳牙':'牙齿牙龈'}_精简交互预览.html?v=${encodeURIComponent(previewRevision)}"></iframe><div class="dental-status" role="status">正在载入牙齿与牙龈模型…</div><button type="button" class="dental-reset" data-dental-control="reset" aria-label="复位视角" title="复位视角"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="currentColor" d="M349.137455 363.287273h-58.554182q14.033455-20.852364 31.976727-39.098182 37.166545-37.771636 85.248-58.437818Q457.541818 244.363636 512 244.363636q54.458182 0 104.192 21.387637 48.081455 20.666182 85.248 58.437818 37.189818 37.841455 57.6 86.900364l64.465455-26.810182q-25.6-61.556364-72.308364-109.032728-46.731636-47.546182-107.426909-73.634909Q580.864 174.545455 512 174.545455t-131.770182 27.066181q-60.695273 26.088727-107.426909 73.634909-15.36 15.592727-28.416 32.721455L244.363636 256h-69.818181l0.069818 177.152 174.545454-0.046545-0.023272-69.818182zM512 581.818182a69.818182 69.818182 0 1 0 0-139.636364 69.818182 69.818182 0 0 0 0 139.636364z m157.090909 13.940363l174.452364-6.004363 5.888 177.035636-69.771637 2.420364-1.349818-40.192q-12.520727 16.197818-27.112727 31.022545-46.731636 47.546182-107.426909 73.634909-62.906182 27.066182-131.770182 27.066182t-131.770182-27.066182q-60.695273-26.088727-107.426909-73.634909-46.708364-47.476364-72.308364-109.032727l64.465455-26.810182q20.410182 49.058909 57.623273 86.877091 37.143273 37.771636 85.224727 58.461091 49.710545 21.387636 104.192 21.387636 54.458182 0 104.192-21.387636 48.081455-20.689455 85.248-58.461091 21.643636-22.016 37.632-47.872l-67.653818 2.327273-2.327273-69.771637z"/></svg></button></div><label class="dental-jaw">张口幅度<input data-dental-jaw type="range" min="0" max="100" value="25" aria-label="张口程度"></label><div class="dental-capture-row"><button type="button" class="btn dental-action-button" data-dental-capture aria-label="截图预览" title="截图预览">${dentalActionIcons.capture}</button>${compact?'':`<button type="button" class="btn dental-action-button" data-dental-control="clear" aria-label="清除当前显示" title="清除当前显示">${dentalActionIcons.clear}</button><button type="button" class="btn dental-action-button" data-dental-control="restore" aria-label="恢复记录" title="恢复记录">${dentalActionIcons.restore}</button><button type="button" class="btn dental-action-button" data-dental-control="fit" aria-label="适应尺寸" title="适应尺寸">${dentalActionIcons.fit}</button>`}<button type="button" class="btn dental-view-captures" data-dental-control="view">查看截图</button></div>${displayDentition()==='primary'?'<p class="section-caption dental-actions-caption">乳牙 20 颗</p>':''}</div><div class="dental-legend"><span><i class="legend-dot"></i>紫红 / 有菌斑</span><span><i class="legend-dot zero"></i>已检测 0%</span></div><label class="field tooth-picker-label" for="tooth-picker"><span class="visually-hidden">选择牙位查看详情</span><select id="tooth-picker"><option value="">选择牙位查看详情</option>${modelInventory().map((id,i)=>`<option value="${id}">${id} · ${modelValue(record,id)===null?'未检测':modelValue(record,id)===0?'已检测 0%':modelValue(record,id)+'% 菌斑'}</option>`).join('')}</select></label>`;
}
// Companion reads the same record; severity thresholds are illustrative only.
function childCompanion(record){
 const values=record?.values||[],observed=values.filter(isObserved),highest=observed.length?Math.max(...observed):null;
 const i=highest===null?-1:values.indexOf(highest),fdi=i<0?null:record.inventory[i];
 const level=highest===null?'unknown':highest===0?'clear':highest<=12?'mild':highest<=24?'moderate':'attention';
 const message=highest===null?'还没有记录，我们先认识每颗牙吧。':highest===0?'这份记录没有发现菌斑，继续保持小习惯吧。':'一起看看 '+fdi+' 牙位吧！菌斑 '+highest+'%，'+(level==='attention'?'有较多小斑块':level==='moderate'?'有一些小斑块':'有少量小斑块')+'。';
 return '<aside class="child-companion" data-level="'+level+'"><svg class="friendly-monster" viewBox="0 0 100 100" role="img" aria-label="友善的紫红菌斑提示伙伴"><path fill="#a32178" d="M23 32Q13 12 28 17L39 25Q52 19 64 26Q85 12 80 35Q97 51 83 76Q70 92 50 84Q24 93 17 72Q4 50 23 32Z"/><ellipse cx="37" cy="49" rx="10" ry="12" fill="white"/><ellipse cx="65" cy="49" rx="10" ry="12" fill="white"/><circle cx="40" cy="50" r="4" fill="#342238"/><circle cx="62" cy="50" r="4" fill="#342238"/><path d="M39 69Q51 80 64 67" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/><path d="M17 57 7 51M84 56 94 49" stroke="#a32178" stroke-width="7" stroke-linecap="round"/></svg><div class="companion-bubble"><strong>护牙小伙伴</strong><p>'+message+'</p></div></aside>';
}
function healthSummary(record){
 const teeth=modelInventory().map(fdi=>({fdi,value:modelValue(record,fdi)})).filter(t=>isObserved(t.value));
 const values=teeth.map(t=>t.value),s=summary(values);
 // Rate the unrounded mean, including observed zeroes.
 const mean=s.known?values.reduce((total,v)=>total+v,0)/s.known:null;
 const grade=mean===null?'careUnrated':mean<=20?'careExcellent':mean<=40?'careGood':mean<=60?'carePass':'careVisit';
 const areas=new Map();
 for(const {fdi,value} of teeth){
  if(value<=60)continue;
  const quadrant=['careUR','careUL','careLL','careLR'][(Math.floor(fdi/10)-1)%4];
  const region=tr(quadrant)+(I.language==='en'?' ':'')+tr(fdi%10<=3?'careFront':'careBack');
  if(!areas.has(region))areas.set(region,[]);
  areas.get(region).push('<button class="btn" data-tooth="'+fdi+'">FDI '+fdi+' · '+value+'%</button>');
 }
 const focus=Array.from(areas,([region,buttons])=>'<h4 class="space">'+region+'</h4><div class="flow-actions">'+buttons.join('')+'</div>').join('');
 return '<div class="card-head space"><strong>'+tr('careRating')+'</strong><span class="pill">'+tr(grade)+'</span></div>'+
  '<div class="health-stats">'+stat(percent(s.avg),tr('careMean'))+stat(s.known?s.positive:'—',tr('careCount'))+'</div>'+
  '<h3 class="space">'+tr('careRegions')+'</h3><p class="section-caption">'+tr('careLimit')+'</p>'+
  (focus||'<p class="notice">'+tr(s.known?'careNone':'careUnknown')+'</p>');
}
function historyOptions(){return {records:visibleRecords(),memberId:state.memberId,name:member().name,dentition:displayDentition(),tr,icon,language:state.language};}
function healthEntries(){return window.HealthHistory.cards(historyOptions());}
function coverage(){return window.HealthHistory.page(historyOptions())+(storageWarning?'<p class="notice warning">'+esc(storageWarning)+'</p>':'');}
function detectionStamp(record){
 if(!record)return '';
 const instant=new Date(recordTime(record));
 if(!Number.isFinite(instant.getTime()))return '';
 const date=window.Stage5Data.dayKey(instant);
 const time=instant.toTimeString().slice(0,record.detectionTime?8:5);
 return `<p class="section-caption"><span>检测时间</span> <time datetime="${date}T${time}" data-i18n-skip>${date} ${time}</time></p>`;
}
function health(record=latestRecord(),detail=false){
 record=recordForModel(record);
 const m=member(),s=summary(record?.values),unknown=modelInventory().length-s.known;
 return heading(detail?'单次检测详情':'每一颗牙，都值得关心',`${m.name} · ${displayDentition()==='primary'?'乳牙':'恒牙'} · ${record?record.date+' '+record.time:'暂无记录'}`,detail?button('返回档案','route:archive','','back'):'')+
 `<div class="health-grid"><section class="card dental-card"><div class="card-head"><h2>牙菌斑分布</h2>${detail?`<span class="pill">${record?(unknown?'部分牙位':'全部牙位'):'牙齿模型'}</span>`:''}</div>${displayDentition()==='primary'?'<span class="pill">乳牙 · 按年龄自动展示</span>':''}${detail?`${dental(record)}${button('模型来源与许可','model-source')} `:dental3D(record,true)}${m.role==='孩子'?childCompanion(record):''}${detail?`<p class="section-caption" style="text-align:center">拖动旋转 · 缩放与张口 · 点选牙齿查看详情</p>`:''}</section>
 <div class="stack"><section class="card"><div class="card-head"><div><h2>护理摘要</h2>${detectionStamp(record)}</div></div>${detail?`<div class="health-stats">${stat(percent(s.avg),'已检测牙位均值')}${stat(`${s.known} / ${modelInventory().length}`,'已检测 / 模板牙位')}${stat(s.positive,'发现菌斑牙位')}${stat(unknown,record?'未检测牙位':'暂无记录牙位')}</div><p class="section-caption">均值 = 已检测牙位覆盖率算术平均；未检测项不计入分母。</p>`:healthSummary(record)}</section>${detail?`<section class="card"><h2>下一步，轻松一点</h2><p class="section-caption">${s.known?'查看紫红色牙位的覆盖率。':'暂无记录'}</p>${list('chat','咨询口腔助手','了解刷牙与口腔护理','assistant')}${list('trend','查看变化趋势','只比较已记录的样本','trends')}</section>`:healthEntries()}${detail?'':button("模型来源与许可","model-source")}</div></div>`;
}
function archive(){return window.Stage5View.archive({records:visibleRecords(),members,memberId:state.memberId,days:state.archiveRange})+(storageWarning?'<p class="notice warning">'+esc(storageWarning)+'</p>':'');}
function trends(){return window.Stage5View.trends({records:visibleRecords(),members,memberId:state.memberId,days:state.range});}
function deviceDetail(){return heading('我的 AI 智能牙刷','设备状态与刷头管理',button('返回设备','route:devices','','back'))+`<section class="card device-card">${model()}<div class="device-info"><div class="row between"><h2 data-i18n-skip>${esc(deviceName())}</h2><span class="pill ${state.connected?'dot':''}">${state.connected?'已连接':'未连接'}</span></div><p class="muted small">U 形刷头 / 深色手柄 · 家庭共用 · 型号 V6</p><div class="device-stats">${stat(batteryText(),'电量')}${stat('32 天','刷头已用')}${stat('58 天','剩余周期')}</div>${button(state.connected?'断开连接':'连接','connect','soft','bluetooth')}</div></section><div class="split space"><section class="card"><h2>设备设置</h2><button class="list-row" data-action="mode-picker"><span class="tile-icon">${icon('spark')}</span><span class="grow">刷牙模式<br><small class="muted">${state.brushMode}</small></span>${icon('arrow')}</button>${list('user','家庭成员','共用设备，记录按成员区分','family')}<button class="list-row" data-action="head-reset"><span class="tile-icon">${icon('device')}</span><span class="grow">刷头更换记录<br><small class="muted">查看刷头使用周期</small></span>${icon('arrow')}</button></section><div class="stack">${button('搜索新设备','pair','soft','plus')}</div></div>`;}

const scanSteps=[['设备状态','查看连接状态和电量。'],['采集顺序','先上牙，再下牙。'],['有效帧筛选','查看筛选步骤。'],['分析进度','等待进度完成。'],['加载检测结果','查看当前成员的牙位数据。'],['展示检测结果','在结果页点击保存，写入档案。']];
function beginScan(){clearTimeout(scanTimer);state.session={memberId:state.memberId,age:member().age,mode:state.brushMode};state.draft=null;state.scanBusy=false;state.scanStep=0;if(state.route==='scan')render();else go('scan');}
function scan(){const i=state.scanStep,step=scanSteps[i];return heading('检测流程',member().name+' · '+deviceName()+' · '+(state.session?.mode||state.brushMode))+`<div class="flow-layout stage4-scan"><section class="card flow-card" aria-busy="${state.scanBusy}"><span class="step-count">第 ${i+1} / 6 步</span><div class="scan-visual" data-step="${i}">${icon(i===3?'spark':'scan')}<span class="scan-line"></span></div><h2 class="flow-title" aria-live="polite">${step[0]}</h2><p class="muted">${step[1]}</p>${i===0?'<p class="notice">'+(state.connected?tr('brushOnline')+' · '+batteryText():'未连接，请先连接后继续')+'</p>':''}<div class="flow-steps">${scanSteps.map((s,n)=>'<div class="flow-step '+(n<=i?'active':'')+'"><b>'+(n+1)+'. '+s[0]+'</b>'+(n<i?'已完成':n===i?'当前步骤':'待开始')+'</div>').join('')}</div><div class="flow-actions">${i===0&&!state.connected?button('连接','scan-connect','primary'):state.scanBusy?'<button class="btn primary" disabled>正在分析…</button>':button(i===5?'查看检测结果':i===3?'开始分析':'继续','scan-next','primary')}${button('重新开始','scan-reset')}${button('取消检测','scan-cancel')}</div></section><div class="notice warning space">重新开始或切换成员会丢弃未保存草稿。</div></div>`;}
async function advanceScan(){
 if(state.scanBusy)return;
 if(!state.session){beginScan();return;}
 if(state.scanStep===3){
  const session=state.session;
  state.scanBusy=true;render();
  const api=await liveReady;
  const status=await api?.status().catch(()=>null);
  const draft=status?.connected===true ? await api.fetchLatest(session.memberId,session.age<12?'primary':'permanent').catch(()=>null) : null;
  if(state.session!==session || state.route!=='scan' || state.memberId!==session.memberId)return;
  state.connected=status?.connected===true;
  state.draft=draft || window.Stage4Demo.create(session);
  state.draft.mode=session.mode;
  state.scanBusy=false;storageWarning='';
 }
 if(state.scanStep<5){state.scanStep++;render(false,'forward');}else go('result');
}
function result(){const r=state.draft;if(!r)return heading('暂无待保存的检测结果','请先完成检测流程')+button('首页','route:home','primary');const m=window.Stage4Demo.metrics(r.values),counts={none:0,mild:0,moderate:0,severe:0,unknown:0};r.values.forEach(v=>counts[window.Stage4Demo.band(v)]++);const saved=fixtures.some(x=>x.id===r.id),highest=r.toothStates.filter(t=>t.coverageRate>0).sort((a,b)=>b.coverageRate-a.coverageRate).slice(0,3);return heading('这一刻的牙齿护理摘要',member().name+' · '+r.date+' '+r.time)+`<div class="health-grid stage4-result"><section class="card dental-card"><h2>牙菌斑分布</h2><p class="section-caption">${r.dentition==='primary'?'乳牙 20 颗':'成人恒牙 32 颗'}</p>${dental(r)}</section><div class="stack"><section class="card"><span class="pill">${saved?'已保存到本地档案':'尚未保存'}</span><p class="section-caption">牙菌斑覆盖率 · 已观测牙位算术平均</p><div class="metric plaque-ink">${percent(m.coverageRate)}</div><div class="health-stats">${stat(r.values.length-counts.unknown,'有效观测牙位数')}${stat(counts.unknown,'未观测牙位')}${stat(counts.none,'已观测 0%')}${stat(m.severity,'整体覆盖率分档')}</div><p>mild：${counts.mild} · moderate：${counts.moderate} · severe：${counts.severe}</p><p class="section-caption">覆盖率分档：0% 为 none；(0,12] mild；(12,24] moderate；(24,100] severe。未观测不分档、不参与均值。</p><p class="section-caption">设备：V6 · 观测状态：${r.observedStatus}</p><div class="flow-actions">${saved?'<button class="btn primary" disabled>已保存</button>':button('保存记录','save-result','primary')}${button('查看健康档案','route:archive')}</div><p class="notice" id="save-status" role="status">${storageWarning?esc(storageWarning):saved?'本地保存成功，刷新后可在档案查看。':'保存前仅为本次页面草稿；离开或刷新不会自动写入档案。'}</p></section><section class="card"><h2>重点清洁建议</h2><p>可以在日常护理中留意 ${highest.map(t=>t.fdi).join('、')||'各个'} 牙位周围的清洁习惯，保持轻柔并遵循设备说明。未观测牙位不能据此判断是否清洁。</p></section></div></div><section class="card space stage4-result"><h2>牙位级数据 · 点击查看</h2><div class="stage4-teeth">${r.toothStates.map(t=>'<button class="stage4-tooth" data-tooth="'+t.fdi+'" data-band="'+t.severity+'">FDI '+t.fdi+'<small>'+(t.coverageRate===null?'未观测':t.coverageRate+'% · '+t.severity)+'</small></button>').join('')}</div></section>`;}
let savingDraft=null;
async function saveResult(){
 const draft=state.draft;
 if(!draft || savingDraft || draft.memberId!==state.memberId || draft.dentition!==displayDentition())return;
 savingDraft=draft;
 try{
  let row;
  try{
   const api=await liveReady;
   if(!api)throw Error('接口不可用');
   row=await api.saveRecord(draft);
   row.savedTo='server';
  }catch(error){
   if(!draft.isDemo)throw error;
   window.Stage4Demo.save(draft);
   row={...draft,savedTo:'local'};
  }
  const index=fixtures.findIndex(x=>x.id===row.id && x.memberId===row.memberId && x.dentition===row.dentition);
  if(index>=0)fixtures.splice(index,1);
  fixtures.unshift(row);
  void refreshLiveData();
  if(state.draft!==draft || state.memberId!==row.memberId)return;
  state.draft=row;state.recordId=row.id;storageWarning='';render();
  toast(row.savedTo==='server'?'已保存到服务器':'服务不可用，演示记录已保存到此浏览器');
 }catch(error){
  if(state.draft!==draft)return;
  storageWarning='保存失败，草稿已保留，请重试（'+error.message+'）';render();toast('未保存，请重试');
 }finally{savingDraft=null;}
}
function assistant(){return heading(esc(tr('assistantTitle')),esc(tr('assistantSubtitle',{name:member().name})))+'<div class="assistant-root" data-i18n-skip>'+assistantChat.view()+'</div>';}
function family(){return heading('一起照顾，全家的微笑','选择成员，独立查看记录')+`<div class="member-grid">${members.map(m=>`<section class="card member-card ${m.id===state.memberId?'selected':''}">${m.id===state.memberId?'<span class="pill">当前成员</span>':''}${avatar(m)}<h2>${m.name}</h2><small class="muted">${m.role} · ${m.age} 岁 · ${m.dentition}</small><button class="btn ${m.id===state.memberId?'soft':''}" data-member="${m.id}" ${m.id===state.memberId?'disabled':''}>${m.id===state.memberId?'正在查看':'切换到此成员'}</button></section>`).join('')}</div><div class="notice space">${tr('familyHint')}</div>${button('添加成员','add-member','soft space','plus')}`;}function languages(welcome=false){return '<div class="'+(welcome?'welcome-lang':'stack settings-list')+'">'+[['zh','简体中文','languageChinese'],['en','English','languageEnglish']].map(([id,name,key])=>'<button class="language-option '+(state.language===id?'selected':'')+'" data-language="'+id+'" aria-pressed="'+(state.language===id)+'"><span><strong data-i18n-skip>'+name+'</strong><br><small class="muted">'+esc(tr(key))+'</small></span><span class="check">'+(state.language===id?'✓':'')+'</span></button>').join('')+'</div>';}
function language(){return heading(esc(tr('languageTitle')),esc(tr('languageSubtitle')),button(tr('settings'),'route:settings','soft','back'))+languages()+'<div class="notice space settings-list">'+esc(tr('languageNote'))+'</div>'+button('保存选择','language-save','primary space');}
function auth(login=false){return `<div class="auth-layout ${login?'login':''}"><section class="auth-art"><img class="large-mark" src="assets/mark.svg" alt="AI 护牙精灵"><h2>照顾牙齿，<br>也照顾每一个微笑。</h2><p>把日常刷牙、牙齿观察与家庭关怀，轻轻放在一起。</p></section><section class="auth-form"><h1>${login?'欢迎，开始今天的护理':'你好，欢迎来到护牙精灵'}</h1><p>${login?'输入昵称继续':'开始一段轻松的护理旅程。'}</p>${login?`<form id="login-form" class="stack"><label class="field" for="demo-name">昵称<input id="demo-name" value="${esc(member().name)}" maxlength="24" autocomplete="off" placeholder="填写任意昵称" required></label><button class="btn primary wide" type="submit">登录</button></form><button class="text-btn" data-route="welcome">返回欢迎页</button>`:`${button('开始使用','route:login','primary wide')}`}</section></div>`;}
function memberSelect(id,value){return `<select id="${id}">${members.map(m=>`<option value="${m.id}" ${m.id===value?'selected':''}>${m.name} · ${m.role}</option>`).join('')}</select>`;}
function report(){return window.Stage5View.report({records:visibleRecords(),members,memberId:state.reportMember,days:state.reportRange,language:state.reportLanguage})+(storageWarning?'<p class="notice warning report-hint">'+esc(storageWarning)+'</p>':'');}
function sectionRoute(){if(['health','coverage','scan','result'].includes(state.route))return 'health';if(['archive','record','trends','report','settings','editProfile','profile','family','language','devices','device','assistant'].includes(state.route))return 'profile';return 'home';}
function navItems(bottom=false){return primaryNav.map(([r,ico,name])=>`<button class="${bottom?'':'nav-item '}${sectionRoute()===r?'active':''}" data-route="${r}" ${sectionRoute()===r?'aria-current="page"':''}>${icon(ico)}<span>${name}</span></button>`).join('');}
const calendarState={week:false,cursor:null,log:null,simulated:window.BrushOrb.simulated};
function showCalendarLog(log){
 calendarState.log=log;
 if(state.route==='home'){
  const card=$('.brush-today');
  const previous=parseInt(card.querySelector('.brush-ring span')?.textContent,10);
  card.innerHTML=todayCard();
  const ring=card.querySelector('.brush-ring'),value=ring.querySelector('span');
  const target=parseInt(value.textContent,10);
  if(previous<target&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const start=performance.now();
   function animate(now){
    if(!ring.isConnected)return;
    const t=Math.min(1,Math.max(0,(now-start)/700));
    const percent=target-(target-previous)*(1-t)**3;
    ring.style.setProperty('--done',percent+'%');
    value.textContent=Math.round(percent)+'%';
    if(t<1)requestAnimationFrame(animate);
   }
   animate(start);
  }
 }
 if(state.route==='calendar')$('.page-content').innerHTML=calendar();
}
if(calendarState.simulated){
 // Share the parent's in-memory fallback when storage is disabled.
 const preview=window.PreviewBrushLog;
 if(window!==parent&&document.referrer&&new URL(document.referrer).origin===location.origin){
  try{window.PreviewBrushLog=parent.PreviewBrushLog||preview;}catch{}
 }
 const refresh=()=>showCalendarLog(window.PreviewBrushLog.days(state.memberId));
 calendarState.log=window.PreviewBrushLog.days(state.memberId);
 window.addEventListener('message',e=>{
  if(e.source===parent&&e.origin===location.origin&&e.data?.type==='preview-log'&&e.data.memberId===state.memberId)refresh();
 });
 window.addEventListener('storage',e=>{
  if(e.key===null||e.key===preview.key(state.memberId))refresh();
 });
 let today=new Date().toDateString();
 setInterval(()=>{
  if(today!==new Date().toDateString()){today=new Date().toDateString();refresh();}
 },10000);
}
const mountBrush=window.BrushOrb.start(liveReady,()=>state.memberId,days=>{
 const log=new Map();
 for(const {date,slots,count} of days){
  const [y,m,d]=date.split('-').map(Number);
  log.set(+new Date(y,m-1,d),[slots[0]||undefined,slots[1]||undefined,count]);
 }
 showCalendarLog(log);
},tr,updateHome);
function calendar(){
 calendarState.language=state.language;
 return window.BrushCalendar.render(member(),calendarState,tr,icon);
}
const renderers={home,calendar,health,coverage,archive,record:()=>health(currentRecord(),true),trends,devices:deviceList,device:deviceDetail,scan,result,assistant,profile,editProfile,settings,family,language,report,welcome:()=>auth(),login:()=>auth(true)};
function render(focus=false,motion=null){
 cleanReportSnapshots?.();cleanReportSnapshots=null;cleanModel?.();cleanModel=null;cleanDental?.();cleanDental=null;closeModal(false);
 const m=member();document.body.className='product';document.title=`${pages[state.route]} · AI 护牙精灵`;
 document.body.innerHTML=`<div class="app-shell"><aside class="sidebar">${brand()}<nav class="side-nav" aria-label="主导航">${navItems()}</nav></aside><div class="app-main"><div class="mobile-status"><span>9:41</span><span>▮▮▮ ◔ ▰</span></div><header class="topbar"><div class="breadcrumb">我的护理空间 ${icon('arrow')}<strong>${pages[state.route]}</strong></div><div class="topbar-right"><button class="icon-btn" data-action="notifications" aria-label="查看护理提醒">${icon('bell')}</button><button class="member-btn" data-action="member-picker" aria-label="切换家庭成员，当前${m.name}">${avatar(m)}<strong data-i18n-skip>${esc(m.name)}</strong>${icon('down')}</button></div></header><main class="content-scroll"><div class="page-content" data-page="${state.route}">${renderers[state.route]()}</div></main><nav class="bottom-nav" aria-label="手机主导航">${navItems(true)}</nav></div></div>${['welcome','login','report'].includes(state.route)?'':window.BrushOrb.markup}<div class="toast" role="status" hidden></div>`;
 I.apply();mountBrush();document.title=I.text(document.title);
 const stage=$('.model-stage');if(stage)cleanModel=window.ToothbrushViewer.mount(stage);
 const dentalStage=$('.dental-embed');if(dentalStage)cleanDental=window.DentalViewer.mount(dentalStage,dentalSnapshot(activeRecord()),toothDetail,showDentalCapture,state.route==='health');
 const reportSnapshots=$('[data-report-snapshots][data-snapshot-state="pending"]');if(reportSnapshots)cleanReportSnapshots=window.ReportDentalSnapshots.mount(reportSnapshots);
 window.PreviewMotion?.page(motion);
 if(focus)$('h1')?.focus({preventScroll:true});
 if(parent!==window)parent.postMessage({type:'preview-route',route:state.route},location.protocol==='file:'?'*':location.origin);
}
function go(route){
 route=validRoute(route);if(route===state.route)return;
 const previous=state.route,from=primaryNav.findIndex(([id])=>id===sectionRoute());
 if(previous==='scan'){clearTimeout(scanTimer);state.scanBusy=false;}state.route=route;
 const to=primaryNav.findIndex(([id])=>id===sectionRoute()),back=to<from||(to===from&&primaryNav.some(([id])=>id===route));
 history.replaceState(null,'',`#${route}`);render(true,back?'back':'forward');
}
function toast(message){const t=$('.toast');if(!t)return;t.textContent=I.text(message);t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{if(t.isConnected)t.hidden=true;},3200);}
function changeMember(id){if(id===state.memberId){closeModal();return;}if(!members.some(m=>m.id===id))return;clearTimeout(scanTimer);state.scanBusy=false;state.session=null;state.draft=null;state.memberId=id;state.recordId=null;state.reportMember=id;assistantChat.activate(id);state.scanStep=0;calendarState.log=calendarState.simulated?window.PreviewBrushLog.days(id):null;
 if(calendarState.simulated&&window!==parent)parent.postMessage({type:'preview-member'},location.origin);
 calendarState.cursor=null;render(false,'refresh');void refreshLiveData();toast(tr('memberChanged',{name:member().name}));}
function closeModal(restore=true){
 const layer=$('.modal-layer');if(!layer)return;
 $('.app-shell')?.removeAttribute('inert');if(restore&&lastFocus?.isConnected)lastFocus.focus();
 if(restore&&window.PreviewMotion){layer.setAttribute('aria-hidden','true');layer.setAttribute('inert','');window.PreviewMotion.closeDialog(layer,()=>layer.remove());}else layer.remove();
}
function modal(title,body){closeModal(false);lastFocus=document.activeElement;$('.app-shell')?.setAttribute('inert','');document.body.insertAdjacentHTML('beforeend',`<div class="modal-layer"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="card-head"><h2 id="modal-title">${title}</h2><button class="modal-close" data-action="close-modal" aria-label="关闭弹层">${icon('close')}</button></div>${body}</section></div>`);I.apply($('.modal-layer'));
 const dialog=$('.modal-layer .modal');
 if(dialog.querySelector('.tooth-detail-body')){
  dialog.classList.add('tooth-dialog');
  dialog.tabIndex=-1;
  dialog.focus();
 }else $('.modal-close').focus();
 window.PreviewMotion?.dialog($('.modal-layer'));
}
function showDentalCapture(png){if(!png){modal('查看截图','<p class="notice">当前成员和记录暂无截图，请先点击截图预览。网页截图在本次会话内保留，刷新后清除。</p>');return;}if(!png?.startsWith('data:image/png;base64,'))return;modal('模型当前截图',`<img src="${esc(png)}" alt="当前成员牙齿模型截图" style="width:100%;border-radius:16px"><p class="notice">网页按成员、牙列和记录在本次会话内保留截图，刷新后清除；可下载PNG。</p><a class="btn primary" download="dental.png" href="${esc(png)}">保存 PNG</a>`);}
function toothDetail(id,metadata=null){try{const entry=$('.dental-frame')?.contentWindow?.__lite?.model.teeth.find(e=>e.fdi===Number(id));if(entry)metadata={...metadata,nameZh:entry.name.zh,nameEn:entry.name.en,universal:String(entry.universal),palmer:String(entry.palmer)};}catch{}const r=recordForModel(activeRecord()),v=modelValue(r,Number(id));modal(`牙位 ${id} · 详情`,`<div class="tooth-detail-body">${metadata?`<p class="notice">FDI ${id} · ${esc(state.language==='en'?(metadata.nameEn||'FDI '+id):metadata.nameZh)}<br>Universal ${esc(metadata.universal)} · Palmer ${esc(metadata.palmer)}</p>`:''}<div class="tooth-detail-visual ${v>0?'plaque':''}" aria-hidden="true"></div><div class="metric-line"><span>检测状态</span><strong>${v===null?'未检测':v===0?'已检测 · 未发现菌斑':'已检测 · 有菌斑'}</strong></div><div class="metric-line"><span>覆盖率</span><strong class="plaque-ink">${v===null?'未知 / 不计算':v+'%'}</strong></div><div class="metric-line"><span>所属成员</span><strong>${member().name}</strong></div><div class="metric-line"><span>观察范围</span><strong>${v===null?'尚无记录':'预置可见表面'}</strong></div>${v===null?'<p class="notice space">未检测牙位不计入均值。</p>':''}<div class="modal-actions">${button('知道了','close-modal','primary')}</div></div>`);}
function sendChat(q){return assistantChat.send(q);}

function showModelSource(){modal('模型来源与许可',`<p>牙齿模型基于 DentalVista，来源：FreedomAI 自由动脉 / FreedomIntelligence。本 APP 使用经过本地适配的精简交互版本。</p><a href="https://github.com/FreedomIntelligence/DentalVista" target="_blank" rel="noopener">来源仓库</a><p>Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence</p><p>儿童版调用 setAge(3)，具有乳牙筛选、牙龈适配及菌斑可视化等本地修改。本 APP 增加牙列切换、状态隔离与交互桥接。</p><p class="notice">来源署名不表示 FreedomAI / DentalVista 对本 APP 的背书。</p>${button('完整许可（离线）','model-license')}`);}
async function showModelLicense(){const id=++licenseRequest;modal('完整许可（离线）','<p>正在读取本地许可…</p>');try{const texts=await Promise.all(['DentalVista-LICENSE.txt','Threejs-LICENSE.txt'].map(async f=>{const r=await fetch('../assets/licenses/'+f);if(!r.ok)throw Error();return r.text();}));if(id===licenseRequest&&document.querySelector('.modal'))modal('完整许可（离线）','<pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(texts.join('\n\n—— Three.js ——\n\n'))+'</pre>');}catch{if(id===licenseRequest&&document.querySelector('.modal'))modal('许可读取失败','<p>请通过本地预览服务重试。</p>');}}
let licenseRequest=0;

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b){if(e.target.classList.contains('modal-layer'))closeModal();return;}
 if(b.dataset.calendar){
   if(b.dataset.calendar==='back'){go('home');return;}
   window.BrushCalendar.update(calendarState,b);
   const top=$('.content-scroll').scrollTop;
   render();
   $('.content-scroll').scrollTop=top;
   return;
 }
 if(b.dataset.route==='calendar'){calendarState.week=false;calendarState.cursor=null;}
 if(b.dataset.route){go(b.dataset.route);return;}
 if(b.dataset.tooth){toothDetail(b.dataset.tooth);return;}
 if(b.dataset.member){changeMember(b.dataset.member);return;}
 if(b.dataset.record){state.recordId=b.dataset.record;go('record');return;}
 if(b.dataset.range){state.range=Number(b.dataset.range);render(false,'refresh');return;}
 if(b.dataset.language){setLanguage(b.dataset.language);return;}
 if(b.dataset.brushMode){state.brushMode=b.dataset.brushMode;closeModal();render();toast('已切换刷牙模式');return;}
 if(b.dataset.question){sendChat(b.dataset.question);return;}
 const a=b.dataset.action;if(!a)return;if(a.startsWith('route:')){go(a.slice(6));return;}
 switch(a){
 case 'close-modal':closeModal();break;
 case 'member-picker':modal('选择家庭成员',`${members.map(m=>`<button class="list-row" data-member="${m.id}">${avatar(m)}<span class="grow">${m.name}<br><small class="muted">${m.role} · ${m.dentition}</small></span>${m.id===state.memberId?'<span class="pill">当前</span>':icon('arrow')}</button>`).join('')}${link('管理家庭成员','family')}`);break;
 case 'mode-picker':modal('选择刷牙模式',`${['日常清洁','轻柔呵护','牙龈护理'].map(mode=>`<button class="list-row" data-brush-mode="${mode}"><span class="tile-icon">${icon('spark')}</span><span class="grow">${mode}</span>${state.brushMode===mode?icon('check'):icon('arrow')}</button>`).join('')}`);break;
 case 'scan-next':advanceScan();break;
 case 'scan-connect':void syncLive();break;
 case 'scan-cancel':clearTimeout(scanTimer);state.scanBusy=false;state.session=null;state.draft=null;go('home');break;
 case 'save-result':saveResult();break;
 case 'scan-reset':beginScan();break;
 case 'connect':void syncLive();break; case 'reset-photo':{
  const form=b.form;
  $('#photo',form).value='';$('button[type=submit]',form).disabled=false;
  previewPhoto(form,'');break;
 }
 case 'rename-device':modal(tr('renameDevice'),`<form id="rename-form" class="stack"><label class="field">V6<input name="nickname" maxlength="24" required value="${esc(deviceName())}"></label><button class="btn primary" type="submit">${tr('saveProfile')}</button></form>`);break;
 case 'pair':modal('发现设备',`<div class="list-row"><span class="tile-icon">${icon('device')}</span><span class="grow">${esc(deviceName())}<br><small class="muted">V6</small></span></div>${button('连接此设备','pair-confirm','primary wide')}`);break;
 case 'pair-confirm':go('device');void syncLive();toast('未改变服务连接状态');break;
 case 'head-reset':modal('刷头更换提醒',`<p class="notice">已使用 32 天，剩余 58 天。</p><div class="modal-actions">${button('取消','close-modal')}${button('记录已更换','head-confirm','primary')}</div>`);break;
 case 'head-confirm':closeModal();toast('刷头周期未改变');break;
 case 'add-member':modal('添加家庭成员',`<p class="notice">当前表单不保存信息。</p><form id="member-form" class="stack space"><label class="field" for="new-name">称呼<input id="new-name" maxlength="20" placeholder="例如：家人" required></label><label class="field" for="new-type">牙列模板<select id="new-type"><option>乳牙</option><option>混合牙列</option><option>恒牙</option></select></label><button class="btn primary" type="submit">预览表单</button></form>`);break;
 case 'notifications':modal('你的护理提醒',`<p class="notice space">今晚记得留一点时间照顾牙齿。</p>${link('查看刷头提醒','device')}`);break; case 'dental-retry':render();break;
 case 'model-source':showModelSource();break;
 case 'model-license':showModelLicense();break;
 case 'about':modal('关于护牙精灵',`<p class="section-caption">当前版本 ${esc(previewRevision)}。${button('模型来源与许可','model-source')}</p>`);break;
 case 'logout':go('login');toast('已退出登录');break;
 case 'language-save':go('settings');toast(tr('languageSaved'));break;
 case 'assistant-retry':assistantChat.retry();break;
 case 'assistant-clear':modal(esc(tr('assistantClearTitle')),'<p class="notice">'+esc(tr('assistantClearBody'))+'</p><div class="modal-actions">'+button(esc(tr('cancel')),'close-modal')+button(esc(tr('clear')),'assistant-clear-confirm','primary')+'</div>');break;
 case 'assistant-clear-confirm':closeModal(false);assistantChat.clear();break;
 case 's5-report':state.reportMember=state.memberId;state.reportRange=state.route==='trends'?state.range:state.archiveRange;go('report');break;
 case 'print':if($('[data-report-snapshots][data-snapshot-state=error]')){toast('请先重试生成三张模型截图');break;}window.print();break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='chat-input')assistantChat.input(e.target.value);});
document.addEventListener('change',e=>{switch(e.target.id){case 'tooth-picker':if(e.target.value)toothDetail(e.target.value);break;case 'archive-member':changeMember(e.target.value);break;case 'archive-range':state.archiveRange=Number(e.target.value);render();break;case 'report-member':state.reportMember=e.target.value;render();break;case 'report-range':state.reportRange=Number(e.target.value);render();break;case 'report-language':state.reportLanguage=e.target.value;render();break;}});
document.addEventListener('change',e=>{if(e.target.id==='photo')loadPhoto(e.target);});
document.addEventListener('submit',e=>{
 e.preventDefault();
 if(e.target.id==='profile-form')return saveProfile(e.target);
 if(e.target.id==='rename-form'){
  const name=e.target.elements.nickname.value.trim();
  if(!validName(name))return toast(tr('invalidName'));
  if(storeLocal(deviceKey,name))render();
 }
 if(e.target.id==='chat-form')sendChat($('#chat-input').value);if(e.target.id==='login-form'){go('home');toast('欢迎回来');}if(e.target.id==='member-form'){closeModal();toast('未保存新成员');}});
document.addEventListener('keydown',e=>{if(e.target.id==='chat-input'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendChat(e.target.value);return;}if(e.key==='Escape')closeModal();if(e.key==='Tab'&&$('.modal')){const els=$$('button,input,select,textarea,a[href]',$('.modal')).filter(el=>!el.disabled&&el.tabIndex>=0&&el.getClientRects().length&&!el.closest('[aria-hidden="true"]')),first=els[0],last=els.at(-1);if(e.shiftKey&&(document.activeElement===first||document.activeElement===$('.tooth-dialog'))){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
window.addEventListener('hashchange',()=>{const r=validRoute(location.hash.slice(1));if(r!==state.route)go(r);});
window.addEventListener('message',e=>{if(e.source!==parent || (location.protocol!=='file:'&&e.origin!==location.origin))return;if(e.data?.type==='preview-navigate'&&Object.hasOwn(pages,e.data.route))go(e.data.route);});
window.addEventListener('storage',e=>{
 if(e.key===languageKey && ['zh','en'].includes(e.newValue) && I.language!==e.newValue)setLanguage(e.newValue,false);
 // Keep other tabs and the paired preview current without resetting active forms.
 const m=members.find(item=>e.key===profileKey(item.id));
 if(!m || e.storageArea!==localStorage)return;
 let data;
 try{data=JSON.parse(e.newValue);}catch{return;}
 const updated={...m,photo:''};
 applyProfile(updated,data);
 m.photo=updated.photo;
 const editing=$('#profile-form[data-photo-edited]')?.dataset.id===m.id;
 for(const el of $$('[data-avatar-id="'+m.id+'"]')){
  if(editing && el.closest('#profile-form,.member-btn'))continue;
  el.outerHTML=avatar(m);
 }
});
if(mockDevice && parent!==window){
 window.addEventListener('message',event=>{
  if(event.source!==parent || event.origin!==location.origin || event.data?.type!=='preview-device')return;
  const {power,connected}=event.data;
  if(!['good','charging','low'].includes(power) || typeof connected!=='boolean')return;
  mockDevice=simulatedDevice(power,connected);
  showStatus(null);
  if(['device','devices','scan'].includes(state.route))render();
 });
 parent.postMessage({type:'preview-device-ready'},location.origin);
}
window.addEventListener('pagehide',()=>{assistantChat.dispose();clearTimeout(scanTimer);cleanReportSnapshots?.();cleanModel?.();cleanDental?.();});
window.PreviewMotion?.bindSwipe(()=>state.route,go,primaryNav.map(([id])=>id));
render();

function initBrushPreview(){
 const frames=$$('.preview-grid iframe');
 const toggle=document.createElement('button');
 toggle.type='button';
 toggle.className='btn primary brush-demo-toggle';
 toggle.id='brush-demo-toggle';
 const controls=document.createElement('div');
 controls.className='brush-demo-controls';
 controls.dataset.i18nSkip='';
 controls.append(toggle);
 $('.toolbar .control-label').before(controls);
 // Device display presets are independent of the brushing clock and calendar.
 let power='good',connected=true;
 function sendDevice(frame){
  frame.contentWindow.postMessage({type:'preview-device',power,connected},location.origin);
 }
 function choices(id,title,options,select){
  const group=document.createElement('div');
  group.className='segmented demo-choices';
  group.setAttribute('role','group');
  group.setAttribute('aria-labelledby',id);
  const caption=document.createElement('span');
  caption.id=id;
  caption.className='visually-hidden';
  caption.dataset.i18nKey=title;
  caption.textContent=tr(title);
  group.append(caption);
  const buttons=options.map(([value,key],index)=>{
   const button=document.createElement('button');
   button.type='button';
   button.dataset.preset=value;
   button.dataset.i18nKey=key;
   button.textContent=tr(key);
   button.setAttribute('aria-pressed',String(index===0));
   button.addEventListener('click',()=>{
    select(value);
    for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
    frames.forEach(sendDevice);
   });
   group.append(button);
   return button;
  });
  controls.append(group);
  return buttons;
 }
 const powerButtons=choices('demo-power','demoPower',[['good','powerGood'],['charging','powerCharging'],['low','powerLow']],value=>{power=value;});
 choices('demo-link','demoLink',[['online','brushOnline'],['offline','brushOffline']],value=>{
  connected=value==='online';
  for(const button of powerButtons)button.disabled=!connected;
 });
 const note=$('.bench-note span');
 note.dataset.i18nKey='orbSimShared';
 note.textContent=tr('orbSimShared');
 const grace=2500,cycle=120000;
 let deadline=null;
 let pausedMs=0,timer=null,recorded=false;
 let started=null,stopped=null,owner,selectedFrame=frames[0];
 function previewMember(){
  const frame=selectedFrame.offsetWidth?selectedFrame:frames.find(f=>f.offsetWidth);
  return frame?.contentDocument?.querySelector('.member-btn [data-avatar-id]')?.dataset.avatarId||'lin';
 }
 note.setAttribute('role','status');
 function label(){
  const running=started!==null&&stopped===null;
  toggle.setAttribute('aria-pressed',String(running));
  toggle.dataset.i18nKey=running?'orbSimStop':timer!==null?'orbSimResume':'orbSimStart';
  toggle.textContent=tr(toggle.dataset.i18nKey);
 }
 function send(frame){
  if(started!==null)frame.contentWindow.postMessage({type:'preview-brush',started:started+pausedMs,stopped,recorded},location.origin);
 }
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin)return;
  const frame=frames.find(f=>f.contentWindow===event.source);
  if(!frame)return;
  if(event.data?.type==='preview-device-ready')sendDevice(frame);
  if(event.data?.type==='preview-member')selectedFrame=frame;
  if(event.data?.type==='preview-brush-ready')send(frame);
 });
 function save(member,start,end){
  const result=window.PreviewBrushLog.record(member,start,end);
  if(started===start){
   recorded=result==='orbSimSaved'||result==='orbSimTemporary';
   note.dataset.i18nKey=result;
   note.textContent=tr(result);
  }
  if(result==='orbSimTemporary'){
   frames.forEach(f=>f.contentWindow.postMessage({type:'preview-log',memberId:member},location.origin));
  }
  if(started===start&&recorded)frames.forEach(send);
  label();
 }
 function finish(){
  clearTimeout(timer);
  timer=null;
  save(owner,started,stopped-pausedMs);
 }
 function complete(){
  clearTimeout(deadline);
  deadline=null;
  stopped=started+pausedMs+cycle;
  note.dataset.i18nKey='orbSimComplete';
  note.textContent=tr('orbSimComplete');
  label();
  frames.forEach(send);
  // A new cycle can start while the completed one awaits its own sync.
  setTimeout(save,Math.max(0,stopped+grace-Date.now()),owner,started,started+cycle);
 }
 toggle.addEventListener('click',()=>{
  const now=Date.now();
  if(deadline!==null&&now>=started+pausedMs+cycle){complete();return;}
  // Background tabs may deliver the timeout after the next click.
  if(timer!==null&&now-stopped>=grace)finish();
  if(started===null||stopped!==null){
   if(timer!==null){
    clearTimeout(timer);
    timer=null;
    pausedMs+=now-stopped;
   }else{
    owner=previewMember();
    started=now;
    pausedMs=0;
   }
   stopped=null;
   recorded=false;
   deadline=setTimeout(complete,started+pausedMs+cycle-now);
   note.dataset.i18nKey='orbSimShared';
  }else{
   clearTimeout(deadline);
   deadline=null;
   stopped=now;
   timer=setTimeout(finish,grace);
   note.dataset.i18nKey='orbSimPaused';
  }
  note.textContent=tr(note.dataset.i18nKey);
  label();
  frames.forEach(send);
 });
 label();
}
function initWorkbench(){
 const initialRoute='home';
 document.body.className='workbench';document.body.innerHTML=`<header class="toolbar">${brand()}<nav class="segmented" aria-label="预览尺寸"><button data-view="desktop" aria-pressed="false">电脑预览</button><button data-view="mobile" aria-pressed="false">手机预览</button><button data-view="both" aria-pressed="true">并排展示</button></nav><label class="control-label" for="page-picker">页面<select id="page-picker">${Object.entries(pages).filter(([id])=>id!=='language').map(([id,name])=>`<option value="${id}" ${id===initialRoute?'selected':''}>${name}</option>`).join('')}</select></label></header><div class="bench-note"><span>各预览状态独立 · 可在视图内滚动</span><a href="desktop.html" target="_blank" rel="noopener">独立电脑预览 ↗</a><a href="mobile.html" target="_blank" rel="noopener">独立手机预览 ↗</a><a data-i18n-key="oldApk" class="apk-download" href="../deliveries/stage6_v2.0/AI-Tooth-Elf-stage6_v2.0-release.apk" download="AI-Tooth-Elf-stage6_v2.0-release.apk">${esc(tr('oldApk'))}</a></div><main class="preview-grid" data-mode="both"><section class="preview-panel desktop-panel"><div class="preview-label"><strong>电脑网页 · 1440 × 900</strong><button class="scale-btn" id="fit-toggle" aria-pressed="true">适合窗口 · 点击切换 1:1</button></div><div class="frame-wrap desktop-wrap"><iframe class="desktop-frame" title="1440 × 900 电脑预览" src="index.html?app=1&rev=${encodeURIComponent(previewRevision)}#${initialRoute}"></iframe></div></section><section class="preview-panel mobile-panel"><div class="preview-label"><strong>手机 App · <span id="mobile-size">390</span> × <span id="mobile-height">844</span></strong><label class="control-label"><span class="visually-hidden">手机宽度</span><select id="width-picker"><option>360</option><option selected>390</option><option>430</option></select></label><label class="control-label"><span class="visually-hidden">手机高度</span><select id="height-picker"><option>740</option><option selected>844</option><option>932</option></select></label><button id="rotate-phone" class="phone-orientation" aria-pressed="false" aria-label="切换手机横屏预览">横屏</button></div><div class="frame-wrap"><iframe class="mobile-frame" title="手机预览" src="index.html?app=1&rev=${encodeURIComponent(previewRevision)}#${initialRoute}"></iframe></div></section></main><details class="workbench-map"><summary>展开完整页面目录 · 19 个页面 + 牙位详情弹层 + 统一菌斑显示</summary><div class="map-links">${Object.entries(pages).filter(([id])=>id!=='language').map(([r,n])=>`<button data-bench-route="${r}">${n}</button>`).join('')}<button data-bench-route="health">牙位详情：进入健康页后点任意牙齿</button></div></details>`;
 I.apply();
 if(window.BrushOrb.simulated)initBrushPreview();
 window.addEventListener('storage',e=>{
  if(e.key===languageKey && ['zh','en'].includes(e.newValue) && I.language!==e.newValue){
   I.setLanguage(e.newValue);I.apply();
  }
 });
 let fit=true,phoneLandscape=false;
 const targetOrigin=location.protocol==='file:'?'*':location.origin;
 function navigate(route){$('#page-picker').value=route;$$('iframe').forEach(f=>f.contentWindow.postMessage({type:'preview-navigate',route},targetOrigin));}
 function resize(){
  const f=$('.desktop-frame'),wrap=$('.desktop-wrap');
  if(f&&wrap.clientWidth){const scale=fit?Math.min(1,wrap.clientWidth/1440):1;f.style.transform='scale('+scale+')';f.style.transformOrigin='top left';wrap.style.height=(900*scale+2)+'px';wrap.style.overflow=fit?'hidden':'auto';f.style.marginBottom=(-900*(1-scale))+'px';}
  const phone=$('.mobile-frame'),panel=$('.mobile-panel'),phoneWrap=$('.mobile-panel .frame-wrap');
  if(phone&&panel.clientWidth){const w=phone.clientWidth,h=phone.clientHeight,available=Math.max(1,panel.clientWidth-(innerWidth<=760?18:2)),scale=Math.min(1,available/w);phone.style.transform='scale('+scale+')';phone.style.transformOrigin='top left';phoneWrap.style.width=(w*scale+2)+'px';phoneWrap.style.height=(h*scale+2)+'px';phoneWrap.style.overflow='hidden';$('#mobile-size').textContent=w;$('#mobile-height').textContent=h;}
 }
 function applyPhoneSize(){let w=Number($('#width-picker').value),h=Number($('#height-picker').value);if(phoneLandscape)[w,h]=[h,w];$('.mobile-frame').style.width=w+'px';$('.mobile-frame').style.height=h+'px';$('.mobile-panel').style.width=(w+24)+'px';$('.preview-grid').style.setProperty('grid-template-columns','minmax(0,1fr) '+(w+24)+'px');resize();}
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.view){$('.preview-grid').dataset.mode=b.dataset.view;$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));resize();}if(b.dataset.benchRoute)navigate(b.dataset.benchRoute);if(b.id==='fit-toggle'){fit=!fit;b.textContent=fit?'适合窗口 · 点击切换 1:1':'1:1 原尺寸 · 点击适合窗口';b.setAttribute('aria-pressed',String(fit));resize();}});
 $('#page-picker').addEventListener('change',e=>navigate(e.target.value));
 $('#width-picker').addEventListener('change',e=>{$('#height-picker').value=({360:740,390:844,430:932})[e.target.value];applyPhoneSize();});
 $('#height-picker').addEventListener('change',applyPhoneSize);
 $('#rotate-phone').addEventListener('click',e=>{phoneLandscape=!phoneLandscape;e.currentTarget.setAttribute('aria-pressed',String(phoneLandscape));e.currentTarget.textContent=phoneLandscape?'竖屏':'横屏';e.currentTarget.setAttribute('aria-label',phoneLandscape?'切换手机竖屏预览':'切换手机横屏预览');applyPhoneSize();});
 const frameObserver=new ResizeObserver(resize);frameObserver.observe($('.desktop-wrap'));frameObserver.observe($('.mobile-panel'));window.addEventListener('resize',resize);resize();
 const view=params.get('view');
 if(view==='desktop'||view==='mobile')document.querySelector('[data-view="'+view+'"]').click();
 const mobileSizeObserver=new ResizeObserver(()=>{const frame=$('.mobile-frame');if(frame.clientWidth)$('#mobile-size').textContent=frame.clientWidth;});
 mobileSizeObserver.observe($('.mobile-frame'));
 if(location.protocol==='file:')$('.bench-note').insertAdjacentHTML('beforeend','<span class="notice warning">直接打开可看页面；3D 需本地 HTTP。请运行 start-preview.cmd。</span>');
}
})();

