// Injected into the staged app.js scope before the standard workbench is selected.
if (params.has('phoneFrame')) document.documentElement.classList.add('in-phone');
if (params.has('phone')) {
 document.body.className='offline-phone';
 document.body.innerHTML=`
 <div id="strip" data-i18n-skip>
  <button id="expand" aria-expanded="false"></button>
 </div>
 <aside id="drawer" hidden>
  <div class="toolbar"><label class="control-label"><select id="routes"></select></label></div>
  <div class="bench-note"><span></span></div>
  <a id="bench" href="index.html?view=mobile"></a>
 </aside>
 <main class="preview-grid"><iframe title="App" src="index.html?app=1&phoneFrame=1#home"></iframe></main>`;
 const frame=$('iframe'), drawer=$('#drawer'), toggle=$('#expand'), picker=$('#routes');
 for (const [id,name] of Object.entries(pages)) picker.add(new Option(name,id));
 picker.value='home';
 initBrushPreview();
 $('#strip').prepend($('#brush-demo-toggle'));
 function labels(){
  const en=I.language==='en';
  toggle.textContent=(en?'Preview':'模拟设置')+(drawer.hidden?' ▾':' ▴');
  $('#bench').textContent=en?'Open full workbench ↗':'打开完整双端预览 ↗';
  toggle.setAttribute('aria-expanded',String(!drawer.hidden));
 }
 function show(open){ drawer.hidden=!open; labels(); }
 toggle.onclick=()=>show(drawer.hidden);
 function navigate(route){
  frame.contentWindow.postMessage({type:'preview-navigate',route},location.origin);
  show(false);
 }
 picker.onchange=()=>navigate(picker.value);
 const stack=[];
 let current='home',goingBack=false;
 window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.type!=='preview-route')return;
  const route=e.data.route;
  if(route!==current){
   if(!goingBack && route!=='home') stack.push(current);
   if(route==='home') stack.length=0;
   current=route;
   goingBack=false;
   picker.value=route;
  }
 });
 window.addEventListener('storage',e=>{
  if(e.key===languageKey && ['zh','en'].includes(e.newValue)){
   I.setLanguage(e.newValue);I.apply();labels();
  }
 });
 window.previewBack=()=>{
  if(!drawer.hidden){show(false);return true;}
  const close=frame.contentDocument?.querySelector('.modal-close');
  if(close){close.click();return true;}
  if(current==='home')return false;
  goingBack=true;
  navigate(stack.pop()||'home');
  return true;
 };
 I.apply();labels();
 return;
}
if (!params.has('app')) {
 window.addEventListener('load',()=>{
  const link=document.createElement('a');
  link.href='index.html?phone=1';
  link.textContent=I.language==='en'?'Return to app':'返回手机应用';
  document.querySelector('.bench-note')?.prepend(link);
 });
 window.previewBack=()=>{location.replace('index.html?phone=1');return true;};
}
if (window.OfflineAndroid) {
 document.addEventListener('click',event=>{
  const a=event.target.closest('a[download]');
  if(a?.href.startsWith('data:image/png;base64,')){
   event.preventDefault();
   OfflineAndroid.png(a.href);
  }
 });
 window.print=()=>{
  const report=document.querySelector('.s5-report');
  if(!report)return;
  const css=Array.from(document.querySelectorAll('link[rel=stylesheet]'),l=>l.outerHTML).join('');
  OfflineAndroid.printHtml('<!doctype html><html lang="'+document.documentElement.lang+'"><head><meta charset="utf-8">'+css+'</head><body class="product">'+report.outerHTML+'</body></html>');
 };
}
