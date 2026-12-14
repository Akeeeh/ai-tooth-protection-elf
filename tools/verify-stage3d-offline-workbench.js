async(page)=>{
 const results=[],errors=[];const check=(name,pass)=>results.push({name,pass:!!pass});
 page.on('pageerror',e=>errors.push(e.message));
 try {
 await page.setViewportSize({width:1920,height:1080});await page.context().setOffline(true);
 await page.goto('file:///F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/deliveries/AI-Tooth-Elf-stage3D_v1.1-offline.html');
 for(const side of ['desktop','mobile'])await page.frameLocator('.'+side+'-frame').locator('.model-stage[data-model-state=ready]').waitFor({timeout:60000});
 check('default standalone HTML both brush scenes load offline',true);
 await page.selectOption('#page-picker','health');
 for(const side of ['desktop','mobile'])await page.frameLocator('.'+side+'-frame').locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 check('default standalone HTML both adult models ready offline',true);
 const mobile=page.frameLocator('.mobile-frame');await mobile.locator('.member-btn').click();await mobile.locator('[data-member=you]').click();await mobile.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 check('offline dual child selects primary automatically',await mobile.frameLocator('.dental-frame').locator('body').evaluate(()=>window.__lite.dentition==='primary'));
 check('offline dual desktop member isolated',await page.frameLocator('.desktop-frame').frameLocator('.dental-frame').locator('body').evaluate(()=>window.__careSnapshot.id==='lin/permanent/lin-0'));
 await page.screenshot({path:'output/stage3D_v1.1/offline-dual.png',fullPage:true});
 check('offline workbench no uncaught errors',errors.length===0);
 return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length,results,errors};
 }catch(error){return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length+1,results,errors,failure:String(error)};}
 finally{await page.context().setOffline(false);}
}
