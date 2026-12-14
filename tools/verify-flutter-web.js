async(page)=>{
 const results=[],errors=[];
 const check=(name,pass,details)=>results.push({name,pass:!!pass,...details?{details}:{}});
 page.on('pageerror',error=>errors.push(error.message));
 async function go(route,width=390,height=844){
  await page.setViewportSize({width,height});
  await page.goto('http://127.0.0.1:4180/?audit='+Date.now()+'#/'+route);
  await page.locator('flt-glass-pane').waitFor({state:'attached'});
  await page.waitForTimeout(350);
  const accessibility=page.getByRole('button',{name:'Enable accessibility',exact:true});
  if(await accessibility.count())await accessibility.evaluate(el=>el.click());
  await page.waitForTimeout(150);
 }
 await go('health');
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow.__careSnapshot?.id==='lin/lin-0');
 let data=await page.evaluate(()=>{const w=document.querySelector('iframe').contentWindow;return {ready:w.__lite.ready,snapshot:w.__careSnapshot,coverage:w.__lite.plaque.getFDI(14),teeth:w.__lite.model.teeth.filter(e=>!e.tooth.primary).length};});
 check('Local single HTML ready and 32 adult teeth',data.ready&&data.teeth===32,data);
 check('Flutter replayed record in normalized units',data.snapshot.teeth['14']===.36&&data.coverage===.36);
 await page.screenshot({path:'output/stage1B_v1.0/flutter-health-390.png'});
 await page.getByRole('button',{name:'上颌',exact:true}).first().click();
 check('Flutter region control invokes model API',await page.evaluate(()=>{const teeth=document.querySelector('iframe').contentWindow.__lite.model.teeth.filter(e=>!e.tooth.primary&&e.visible);return teeth.length===16&&teeth.every(e=>e.fdi<30);}));
 await page.getByRole('button',{name:'全口',exact:true}).first().click();
 // Trigger the real model selection event; Flutter must show its native dialog.
 await page.evaluate(()=>{const m=document.querySelector('iframe').contentWindow.__lite;m.interact.select(m.model.teeth.find(e=>e.fdi===14));});
 await page.getByText('FDI 14 · 牙位详情',{exact:true}).first().waitFor();
 check('Model selection reaches Flutter dialog',true);
 await page.screenshot({path:'output/stage1B_v1.0/flutter-tooth-dialog.png'});
 await page.getByRole('button',{name:'关闭',exact:true}).first().click();
 await page.mouse.move(380,650);await page.mouse.wheel(0,430);
 await page.waitForTimeout(300);
 await page.getByRole('button',{name:'截图',exact:true}).first().click();
 await page.getByText('模型当前截图',{exact:true}).first().waitFor();
 check('Synchronous PNG capture reaches Flutter',true);
 await page.getByRole('button',{name:'关闭',exact:true}).first().click();
 await page.reload();
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow.__careSnapshot?.id==='lin/lin-0');
 check('Reload restores saved member/FDI record',await page.evaluate(()=>document.querySelector('iframe').contentWindow.__lite.plaque.getFDI(14)===.36));
 await go('health',1440,900);
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow.__careSnapshot?.id==='lin/lin-0');
 await page.screenshot({path:'output/stage1B_v1.0/flutter-health-1440.png'});
 await go('home',1440,900);
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentDocument.querySelector('.model-stage')?.dataset.modelState==='ready',null,{timeout:45000});
 check('Home renders real local toothbrush GLB',true);
 await page.screenshot({path:'output/stage1B_v1.0/flutter-home-1440.png'});
 await go('home');
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentDocument.querySelector('.model-stage')?.dataset.modelState==='ready',null,{timeout:45000});
 await page.screenshot({path:'output/stage1B_v1.0/flutter-home-390.png'});
 for(const route of ['archive','profile','devices','brushing','scan','assistant','report']){
  await go(route);await page.screenshot({path:'output/stage1B_v1.0/flutter-'+route+'-390.png'});
 }
 check('No uncaught browser errors',errors.length===0,errors);
 return {version:'stage1B_v1.0',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors};
}
