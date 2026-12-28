const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.resolve('output/playwright/parity');fs.mkdirSync(root,{recursive:true});
const ids='home calendar health coverage profile editProfile devices device settings family language assistant archive trends report record scan result welcome login'.split(' ');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 if(!process.argv.includes('--compare')){
 await p.route('**/*',r=>{const f=path.resolve('.'+decodeURIComponent(new URL(r.request().url()).pathname));
 if(!f.startsWith(process.cwd()+path.sep)||!fs.existsSync(f))return r.abort();
 if(f.endsWith('design_preview'+path.sep+'index.html'))return r.fulfill({contentType:'text/html',body:fs.readFileSync(f,'utf8').replace('<head>','<head><meta name="brush-preview" content="simulate"><script src="preview-brush-log.js" defer></script>')});
 return r.fulfill({path:f}).catch(()=>{})});
 await p.goto('https://preview.local/design_preview/index.html?app=1#home');
 await p.click('[data-first-language=zh]');
 const metrics={};
 for(const id of ids){
 await p.evaluate(id=>location.hash=id,id);
 await p.waitForTimeout(['home','health','record','report','device'].includes(id)?2000:740);
 if(!p.url().endsWith('#'+id))throw Error('route '+id);
 await p.screenshot({path:path.join(root,id+'.png')});
 metrics[id]=await p.evaluate(()=>Array.from(document.querySelectorAll('h1,h2,h3,.card,.home-board>*,.topbar,.bottom-nav,.page-content,.btn,.brush-orb')).map(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return [el.className,el.textContent.slice(0,12),...[r.x,r.y,r.width,r.height].map(Math.round),s.fontSize,s.padding,s.borderRadius,s.backgroundColor]}));
 }
 fs.writeFileSync(path.join(root,'metrics.json'),JSON.stringify(metrics,null,1));
 }
 const compare=process.argv.includes('--compare');
 const q=await browser.newPage();
 for(let n=0;n<20;n+=compare?2:5){
 const subset=ids.slice(n,n+(compare?2:5));
 const html=subset.flatMap(id=>(compare?['','flutter-']:['']).map(prefix=>'<div>'+prefix+id+'<br><img width="'+(compare?290:220)+'" src="data:image/png;base64,'+fs.readFileSync(path.join(root,prefix+id+'.png')).toString('base64')+'"></div>')).join('');
 await q.setViewportSize({width:compare?1176:1120,height:compare?652:502});
 await q.setContent('<body style="margin:0;display:flex;gap:4px;background:#ddd;font:16px Arial">'+html);
 await q.screenshot({path:path.join(root,(compare?'compare':'web')+n+'.png')});
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
