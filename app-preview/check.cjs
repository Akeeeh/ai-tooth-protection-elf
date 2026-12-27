const {chromium}=require('playwright');
const fs=require('fs'), path=require('path'), assert=require('assert');
const stage=process.argv[2], root=path.join(stage,'verified/assets');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 for(const lang of ['zh','en']){
 const p=await b.newPage({viewport:{width:lang==='zh'?390:360,height:800},hasTouch:true,isMobile:true});
 p.setDefaultTimeout(5000);
 const errors=[];
 await p.addInitScript(()=>{window.OfflineAndroid={printHtml:html=>window.printed=html,png:url=>window.saved=url};});
 p.on('pageerror',e=>{console.log(e.stack.slice(0,240));errors.push(e.message)});
 await p.route('**/*',r=>{
   const u=new URL(r.request().url()), file=path.join(root,decodeURIComponent(u.pathname));
   if(u.host!=='appassets.androidplatform.net'||!fs.existsSync(file)){console.log('missing',u.pathname);errors.push(u.pathname);return r.abort();}
   return r.fulfill({path:file}).catch(()=>{});
 });
 await p.goto('https://appassets.androidplatform.net/design_preview/index.html?phone=1#home');
 await p.click('[data-first-language='+lang+']');
 const f=p.frameLocator('iframe');
 await f.locator('.orb-tooth').waitFor();
 await p.waitForTimeout(1200);
 await p.screenshot({path:path.join(stage,lang+'.png')});
 console.log(lang,await f.locator('body').innerText().then(s=>s.slice(0,95)));
 await p.click('#expand');
 await p.screenshot({path:path.join(stage,lang+'-open.png')});
 for(const state of ['charging','low','offline','online']){
   await p.click('[data-preset='+state+']');
   await p.waitForTimeout(100);
   console.log(state,(await f.locator('body').innerText()).slice(0,80).replaceAll('\n',' '));
 }
 await p.click('#expand');
 for(const running of [true,false,true,false]){
   await p.click('#brush-demo-toggle');
   await f.locator(running?'.brush-orb.running':'.brush-orb:not(.running)').waitFor();
   assert.equal(await f.locator('.orb-tooth path').evaluate(el=>getComputedStyle(el).fill),running?'none':'rgb(255, 255, 255)');
   if(running) await p.waitForTimeout(lang==='zh'?15500:1150);
 }
 await p.waitForTimeout(2700);
 console.log('storage',await p.evaluate(()=>Object.keys(localStorage)));
 if(lang==='zh'){
   const key='tooth_elf_pages_brush_v1:lin';
   assert(await p.evaluate(k=>JSON.parse(localStorage.getItem(k))[0].duration>=30,key));
   await p.reload();
   await f.locator('.orb-tooth').waitFor();
   assert(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).length===1,key));
   console.log('saved after reload',await p.evaluate(()=>PreviewBrushLog.days('lin').size));
 }
 const ids=await p.locator('#routes option').evaluateAll(opts=>opts.map(o=>o.value));
 assert.equal(ids.length,20);
 for(const id of ids){
  await p.click('#expand');
  await p.selectOption('#routes',id);
  await p.waitForFunction(id=>document.querySelector('iframe').contentWindow.location.hash==='#'+id,id);
  await p.waitForTimeout(id==='health'||id==='report'?1800:90);
  assert((await f.locator('body').innerText()).trim().length>0,id);
  if(id==='report'){
    await f.locator('[data-snapshot-state=ready]').waitFor({state:'attached',timeout:15000});
    assert(await f.locator('body').evaluate(el=>{el.ownerDocument.defaultView.print();return el.ownerDocument.defaultView.printed.includes('data:image/png');}));
  }
  if(id==='health'||id==='report')console.log(id,await f.locator('body').evaluate(el=>[el.querySelector('.dental-frame')?.contentWindow?.__lite?.model?.teeth?.length,el.querySelector('[data-report-snapshots]')?.dataset.snapshotState,!!el.querySelector('.s5-report')]));
 }
 console.log('routes',ids.length,errors);
 assert.deepEqual(errors,[]);
 await p.evaluate(()=>previewBack());
 await p.waitForFunction(()=>document.querySelector('iframe').contentWindow.location.hash==='#language');
 await p.click('#expand');
 await p.click('#bench');
 await p.locator('.mobile-frame').waitFor();
 assert.equal(await p.locator('.preview-grid iframe').count(),2);
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
