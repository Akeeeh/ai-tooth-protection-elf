async(page)=>{
 const checks=[],errors=[],warnings=[],requests=[],base='http://127.0.0.1:4218/design_preview/index.html',out='output/stage5_v1.1/',shots='output/playwright/stage5_v1.1/';
 const check=(name,pass,detail)=>{checks.push({name,pass:!!pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='warning')warnings.push(m.text());});page.on('request',r=>requests.push(r.url()));
 const ready=()=>page.locator('[data-report-snapshots][data-snapshot-state=ready]').waitFor({timeout:45000});
 await page.emulateMedia({media:'screen',reducedMotion:'reduce'});await page.setViewportSize({width:390,height:844});await page.goto(base+'?app=1#report');
 const seed=await page.evaluate(()=>{
  localStorage.removeItem(Stage4Demo.key);const rows=[];
  for(const [memberId,age] of [['lin',22],['you',6]])for(let i=0;i<4;i++){
   const date=new Date();date.setDate(date.getDate()-i);date.setHours(7,28,0,0);
   const r=Stage4Demo.create({memberId,age,mode:'Three-view PDF verification'},date);
   if(i===1||i===2){r.values=r.values.map(()=>i===1?null:0);Object.assign(r,Stage4Demo.metrics(r.values));r.toothStates=r.inventory.map((fdi,j)=>({fdi,coverageRate:r.values[j],observedStatus:r.values[j]===null?'unobserved':'observed',severity:Stage4Demo.band(r.values[j])}));}
   Stage4Demo.save(r);rows.push(r);
  }return rows;
 });
 await page.reload();
 check('print disabled while model views load',await page.locator('[data-action=print]').isDisabled());
 check('capture worker does not widen mobile document',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await ready();
 const adult=await page.locator('[data-report-snapshots]').evaluate(s=>({record:s.dataset.snapshotRecord,views:JSON.parse(s.dataset.snapshotViews),pngs:[...s.querySelectorAll('img')].map(i=>i.src),config:JSON.parse(s.querySelector('[data-snapshot-config]').textContent)}));
 check('exactly three real PNGs are decoded',await page.locator('.s5-model-grid img').count()===3&&await page.locator('.s5-model-grid img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth===960&&i.naturalHeight===720&&i.src.length>20000)));
 check('three PNGs have distinct perspective content',new Set(adult.pngs).size===3);
 check('latest range record is used, with null and zero retained',adult.record===seed[0].id&&adult.config.teeth[0].coverage===null&&adult.config.teeth[1].coverage===0&&adult.config.teeth[4].coverage===36);
 for(const [i,expected]of [0,60,-60].entries()){
  const v=adult.views[i],yaw=Math.atan2(v.camera[0]-v.target[0],v.camera[2]-v.target[2])*180/Math.PI;
  check('actual camera yaw '+expected+' degrees',Math.abs(yaw-expected)<1e-8&&Math.abs(v.distance-adult.views[0].distance)<1e-8&&v.camera[1]===adult.views[0].camera[1],{yaw,distance:v.distance});
 }
 check('all views use same member, dentition and source snapshot',adult.views.every(v=>v.snapshotId==='lin/permanent/'+seed[0].id));
 check('worker GPU surface released and print enabled',await page.locator('.s5-capture-worker').count()===0&&await page.locator('[data-action=print]').isEnabled());
 for(const [width,height] of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
  await page.setViewportSize({width,height});check('report and model views fit '+width+'x'+height,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.content-scroll').scrollWidth<=document.querySelector('.content-scroll').clientWidth));
  if(width===1440||width===390&&height===844)await page.locator('.s5-model-section').screenshot({path:shots+'model-module-'+width+'.png'});
 }
 await page.setViewportSize({width:1440,height:900});
 async function pdf(name){await ready();await page.emulateMedia({media:'print'});check(name+' has three decoded print images',await page.locator('.s5-model-grid img:visible').count()===3);await page.pdf({path:out+name+'.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="width:100%;text-align:center;font:9px sans-serif;color:#65786b">Demo · <span class="pageNumber"></span> / <span class="totalPages"></span></div>'});await page.emulateMedia({media:'screen'});}
 await pdf('demo-report-zh');await page.locator('#report-language').selectOption('en');await ready();
 check('English caption order preserved',(await page.locator('.s5-model-grid figcaption').allTextContents()).join('|')==='Front|Left-front 60°|Right-front 60°');await pdf('demo-report-en');
 await page.locator('#report-language').selectOption('zh');await ready();
 check('language change reuses identical model images',await page.locator('.s5-model-grid img').evaluateAll((imgs,pngs)=>imgs.every((im,i)=>im.src===pngs[i]),adult.pngs));
 await page.locator('#report-member').selectOption('you');await page.locator('#report-member').selectOption('chen');
 await page.waitForTimeout(1000);check('switch during capture cancels old model, no stale imagery',await page.locator('[data-snapshot-state=empty]').count()===1&&await page.locator('.s5-model-grid img[src]').count()===0&&await page.locator('.s5-capture-worker').count()===0);
 await page.locator('#report-member').selectOption('you');await ready();
 const child=await page.locator('[data-report-snapshots]').evaluate(s=>({views:JSON.parse(s.dataset.snapshotViews),config:JSON.parse(s.querySelector('[data-snapshot-config]').textContent),png:s.querySelector('img').src}));
 check('child report uses own existing primary resource and record',child.config.dentition==='primary'&&child.config.teeth.length===20&&child.views.every(v=>v.snapshotId==='you/primary/'+seed[4].id)&&child.png!==adult.pngs[0]);await page.locator('.s5-model-section').screenshot({path:shots+'child-module.png'});await pdf('child-report-zh');
 await page.locator('#report-member').selectOption('lin');await page.locator('#report-range').selectOption('90');await ready();
 check('range change keeps correct latest record',await page.locator('[data-report-snapshots]').getAttribute('data-snapshot-record')===seed[0].id);
 // Make both unknown-only and observed-zero latest records. Neither changes history semantics.
 for(const value of [null,0]){
  const edgeId=await page.evaluate(value=>{const r=Stage4Demo.create({memberId:'lin',age:22,mode:'Snapshot edge'},new Date());r.values=r.values.map(()=>value);Object.assign(r,Stage4Demo.metrics(r.values));r.toothStates=r.inventory.map(fdi=>({fdi,coverageRate:value,observedStatus:value===null?'unobserved':'observed',severity:Stage4Demo.band(value)}));Stage4Demo.save(r);return r.id;},value);
  await page.reload();await ready();check('latest '+String(value)+' record retains all tooth states',await page.locator('[data-report-snapshots]').evaluate((s,{id,value})=>s.dataset.snapshotRecord===id&&JSON.parse(s.querySelector('[data-snapshot-config]').textContent).teeth.every(t=>t.coverage===value),{id:edgeId,value}));
 }
 await page.evaluate(rows=>localStorage.setItem(Stage4Demo.key,JSON.stringify({schema:1,records:rows})),seed);
 await page.evaluate(()=>{for(let i=4;i<44;i++){const d=new Date();d.setDate(d.getDate()-i);d.setHours(21,10,0,0);Stage4Demo.save(Stage4Demo.create({memberId:'lin',age:22,mode:'Pagination stress'},d));}});
 await page.reload();await page.locator('#report-range').selectOption('90');await ready();check('50-row report retains all history and unknown rows',await page.locator('.s5-report .s5-table').first().locator('tbody tr').count()===50&&await page.locator('.s5-report .s5-table').last().locator('tbody tr').count()===50);await pdf('pagination-stress');
 await page.evaluate(rows=>localStorage.setItem(Stage4Demo.key,JSON.stringify({schema:1,records:rows})),seed);
 // Verify explicit load-failure / retry without borrowing another member's cached pictures.
 const failPage=await page.context().newPage();await failPage.route('**/assets/web/dental/**',r=>r.abort());await failPage.goto(base+'?app=1#report');await failPage.locator('[data-snapshot-state=error]').waitFor({timeout:45000});
 check('failed capture reports error, no fake images and print blocked',await failPage.locator('[data-snapshot-retry]').isVisible()&&await failPage.locator('.s5-model-grid img[src]').count()===0&&await failPage.locator('[data-action=print]').isDisabled());await failPage.unroute('**/assets/web/dental/**');await failPage.locator('[data-snapshot-retry]').click();await failPage.locator('[data-snapshot-state=ready]').waitFor({timeout:45000});check('capture retry recovers three images',await failPage.locator('.s5-model-grid img[src]').count()===3);await failPage.close();
 await page.goto(base+'?app=1#archive');await page.reload();await page.locator('#archive-member').selectOption('lin');check('archive remains available after report changes',await page.locator('.record-table tbody tr').count()===8);
 await page.goto(base+'?app=1#trends');await page.locator('[data-range="30"]').click();check('trend data and charts preserved',await page.locator('.s5-chart').count()===2);
 check('no uncaught errors in normal report paths',errors.length===0,errors);check('normal reports request only local assets',requests.every(u=>u.startsWith('http://127.0.0.1:4218/')||u.startsWith('data:')||u==='about:blank'));
 return {executedAt:new Date().toISOString(),passed:checks.filter(c=>c.pass).length,total:checks.length,checks,errors,warnings,seed,adultViews:adult.views};
}
