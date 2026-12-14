async(page)=>{
 const checks=[],check=(name,pass)=>{checks.push({name,pass:!!pass});if(!pass)throw Error(name);};
 await page.setViewportSize({width:1920,height:1080});await page.goto('http://127.0.0.1:4218/design_preview/index.html?rev=stage5_v1.1');
 await page.frameLocator('.desktop-frame').locator('.model-stage').waitFor();await page.frameLocator('.mobile-frame').locator('.model-stage').waitFor();
 await page.locator('#page-picker').selectOption('report');
 for(const type of ['desktop','mobile']){
  const f=page.frameLocator('.'+type+'-frame');await f.locator('[data-snapshot-state=ready]').waitFor({timeout:45000});
  check(type+' workbench has three model images',await f.locator('.s5-model-grid img[src]').count()===3);
  check(type+' workbench releases capture surface',await f.locator('.s5-capture-worker').count()===0);
 }
 check('true preview dimensions preserved',await page.locator('.desktop-frame').evaluate(f=>f.contentWindow.innerWidth===1440&&f.contentWindow.innerHeight===900)&&await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===390&&f.contentWindow.innerHeight===844));
 await page.screenshot({path:'output/playwright/stage5_v1.1/workbench.png',fullPage:true});
 return {executedAt:new Date().toISOString(),passed:checks.length,total:checks.length,checks};
}
