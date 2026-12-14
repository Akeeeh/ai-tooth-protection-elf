async(page)=>{
const checks=[],errors=[],requests=[],out='output/stage5_v1.0/',shots='output/playwright/stage5_v1.0/';
const check=(name,pass,detail)=>{checks.push({name,pass:!!pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
const url='http://127.0.0.1:4217/design_preview/index.html';
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
await page.emulateMedia({media:'screen',reducedMotion:'reduce'});
await page.setViewportSize({width:1440,height:900});await page.goto(url+'?app=1#archive');
await page.evaluate(()=>localStorage.removeItem(Stage4Demo.key));await page.reload();
const seed=await page.evaluate(()=>{
 const result=[];
 for(const [memberId,age] of [['lin',22],['you',6]]) for(let i=0;i<4;i++){
  const date=new Date();date.setDate(date.getDate()-i);date.setHours(7,28,0,0);
  const r=Stage4Demo.create({memberId,age,mode:'Stage5 PDF verification'},date);
  if(i===1||i===2){r.values=r.values.map(()=>i===1?null:0);Object.assign(r,Stage4Demo.metrics(r.values));r.toothStates=r.inventory.map((fdi,j)=>({fdi,coverageRate:r.values[j],observedStatus:r.values[j]===null?'unobserved':'observed',severity:Stage4Demo.band(r.values[j])}));}
  Stage4Demo.save(r);result.push(r);
 }
 return result;
});
await page.reload();
check('saved Stage4 records appear newest first',await page.locator('.record-table tbody tr').count()===8);
const cells=await page.locator('.record-table tbody tr').allInnerTexts();
check('unknown and observed zero distinct in history',cells.some(c=>c.includes('0/32')&&c.includes('未观测'))&&cells.some(c=>c.includes('0%')&&c.includes('32/32')));
await page.locator('#archive-range').selectOption('7');check('7 day range filters actual dates',await page.locator('.record-table tbody tr').count()===5);
await page.locator('#archive-range').selectOption('90');check('90 day range includes old fixtures',await page.locator('.record-table tbody tr').count()===10);
await page.locator('#archive-member').selectOption('you');check('member filter retains child inventory',(await page.locator('.record-table tbody tr').first().innerText()).includes('17/20'));
await page.locator('[data-action=s5-report]').click();check('report inherits selected member and range',await page.locator('#report-member').inputValue()==='you'&&await page.locator('#report-range').inputValue()==='90');
await page.locator('#report-member').selectOption('chen');check('empty report has no fabricated metric',(await page.locator('.report-stats').innerText()).includes('—')&&await page.locator('.s5-report tbody tr').count()===0);
await page.locator('#report-member').selectOption('lin');await page.locator('#report-range').selectOption('30');
for(const route of ['archive','trends','report']){
 await page.goto(url+'?app=1#'+route);await page.locator('[data-page="'+route+'"]').waitFor();await page.waitForTimeout(350);
 for(const [width,height] of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(60);
  check(route+' fits '+width+'x'+height,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.content-scroll').scrollWidth<=document.querySelector('.content-scroll').clientWidth));
  if(width===1440||width===390&&height===844)await page.screenshot({path:shots+route+'-'+width+'.png'});
 }
}
await page.setViewportSize({width:1440,height:900});await page.goto(url+'?app=1#trends');
for(const n of [7,30,90]){await page.locator('[data-range="'+n+'"]').click();check('trend range '+n,await page.locator('[data-range="'+n+'"]').getAttribute('aria-pressed')==='true');}
check('both trend charts and positive denominator rendered',await page.locator('.s5-chart').count()===2&&(await page.locator('.s5-rank').innerText()).includes('有效观测'));
await page.locator('[data-action=s5-report]').click();check('trend report inherits range',await page.locator('#report-range').inputValue()==='90');await page.locator('#report-range').selectOption('30');await page.locator('#report-member').selectOption('lin');
await page.evaluate(()=>document.fonts.ready);await page.emulateMedia({media:'print'});
check('report tables and charts remain visible in print',await page.locator('.s5-report .s5-chart').count()===2&&await page.locator('.s5-report .s5-table').first().isVisible());
await page.emulateMedia({media:'screen'});
for(const language of ['zh','en']){
 await page.locator('#report-language').selectOption(language);await page.evaluate(()=>document.fonts.ready);
 await page.emulateMedia({media:'print'});
 await page.pdf({path:out+'demo-report-'+language+'.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="width:100%;text-align:center;font:9px sans-serif;color:#65786b">Demo / 演示数据 · <span class="pageNumber"></span> / <span class="totalPages"></span></div>'});
 check('PDF '+language+' generated from current report',await page.locator('.s5-report').getAttribute('lang')===(language==='en'?'en':'zh-CN'));
 await page.emulateMedia({media:'screen'});
}
await page.emulateMedia({media:'screen'});await page.locator('#report-language').selectOption('zh');
await page.evaluate(()=>{
 for(let i=4;i<44;i++){
  const date=new Date();date.setDate(date.getDate()-i);date.setHours(21,10,0,0);
  Stage4Demo.save(Stage4Demo.create({memberId:'lin',age:22,mode:'Pagination stress fixture'},date));
 }
});
await page.reload();await page.locator('#report-range').selectOption('90');
check('long report has every history and unknown row',await page.locator('.s5-report .s5-table').first().locator('tbody tr').count()===50&&await page.locator('.s5-report .s5-table').last().locator('tbody tr').count()===50);
await page.emulateMedia({media:'print'});
await page.pdf({path:out+'pagination-stress.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});
await page.emulateMedia({media:'screen'});
// Restore the review dataset. Stress records belong only to the isolated browser.
await page.evaluate(rows=>localStorage.setItem(Stage4Demo.key,JSON.stringify({schema:1,records:rows})),seed);
await page.goto(url+'?app=1#archive');await page.setViewportSize({width:390,height:844});await page.locator('#archive-member').selectOption('lin');
await page.locator('.s5-record').first().click();await page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
check('history detail replays exact saved record',await page.frameLocator('.dental-frame').locator('body').evaluate((b,id)=>window.__careSnapshot.id==='lin/permanent/'+id,seed[0].id));
await page.goto(url);await page.setViewportSize({width:1920,height:1080});await page.locator('#page-picker').selectOption('trends');
await page.frameLocator('.desktop-frame').locator('.s5-chart').first().waitFor();
check('workbench has true 1440x900 and 390x844 contents',await page.locator('.desktop-frame').evaluate(f=>f.contentWindow.innerWidth===1440&&f.contentWindow.innerHeight===900)&&await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===390&&f.contentWindow.innerHeight===844));
await page.screenshot({path:shots+'workbench.png',fullPage:true});await page.setViewportSize({width:390,height:844});await page.locator('[data-view=desktop]').click();check('narrow workbench desktop switch',await page.locator('.desktop-panel').isVisible());await page.locator('[data-view=mobile]').click();check('narrow workbench mobile switch',await page.locator('.mobile-panel').isVisible());
check('no uncaught JavaScript errors',errors.length===0,errors);
check('no external business service calls',requests.every(u=>u.startsWith('http://127.0.0.1:4217/')||u.startsWith('data:')||u==='about:blank'),requests.filter(u=>!u.startsWith('http://127.0.0.1:4217/')));
return {executedAt:new Date().toISOString(),passed:checks.filter(c=>c.pass).length,total:checks.length,checks,errors,seed};
}
