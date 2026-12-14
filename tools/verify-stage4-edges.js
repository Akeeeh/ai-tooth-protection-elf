async(page)=>{
const results=[],check=(name,pass)=>{results.push({name,pass:!!pass});if(!pass)throw Error(name);};
const click=a=>page.locator('[data-action="'+a+'"]').click();
try{
await page.setViewportSize({width:390,height:844});
await page.goto('http://127.0.0.1:4215/design_preview/index.html?app=1#brushing');await page.reload();
await page.clock.install();await click('brush-toggle');await page.clock.runFor(120100);
check('120 second timer completion enters scan automatically',page.url().endsWith('#scan')&&await page.locator('.step-count').innerText()==='第 1 / 6 步');
await page.clock.resume();
for(let i=0;i<3;i++)await click('scan-next');await click('scan-next');
await page.locator('.member-btn').click();await page.locator('[data-member=chen]').click();await page.waitForTimeout(1800);
check('member switch cancels old analysis callback',await page.locator('.step-count').innerText()==='第 1 / 6 步');
await click('scan-next');for(let i=0;i<3;i++)await click('scan-next');await click('scan-next');await page.locator('[aria-busy=false]').waitFor();await click('scan-next');await click('scan-next');
await page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
check('member with no fixtures can generate own mock result',await page.locator('.stage4-tooth').count()===32&&(await page.locator('h1+p').innerText()).includes('陈宇'));
await page.locator('h1').scrollIntoViewIfNeeded();await page.screenshot({path:'output/stage4_v1.0/result-top-390.png'});
// Inject a storage write failure in an isolated test page only, preserving production code and existing demo storage.
await page.route('**/stage4-data.js*',async route=>{const response=await route.fetch();await route.fulfill({response,body:(await response.text())+'\nconst originalStage4Save=Stage4Demo.save;let failStage4Once=true;Stage4Demo.save=r=>{if(failStage4Once){failStage4Once=false;throw Error("Test storage unavailable");}return originalStage4Save(r);};'});});
await page.goto('http://127.0.0.1:4215/design_preview/index.html?app=1#scan');await page.reload();
await click('scan-next');for(let i=0;i<3;i++)await click('scan-next');await click('scan-next');await page.locator('[aria-busy=false]').waitFor();await click('scan-next');await click('scan-next');
await click('save-result');check('save error visible and draft remains retryable',(await page.locator('#save-status').innerText()).includes('保存失败')&&await page.locator('[data-action=save-result]').count()===1);
await click('save-result');check('retry saves without regenerating record',(await page.locator('#save-status').innerText()).includes('保存成功'));
await page.unroute('**/stage4-data.js*');
}catch(e){results.push({name:'edge exception',pass:false,detail:e.message});}
return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length,results};
}
