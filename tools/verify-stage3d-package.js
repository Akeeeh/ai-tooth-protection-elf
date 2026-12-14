async(page)=>{
 const results=[],external=[];const check=(name,pass)=>results.push({name,pass:!!pass});
 page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:4212/'))external.push(r.url());});
 await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:4212/design_preview/index.html?app=1#home');
 await page.locator('.model-stage[data-model-state=ready]').waitFor({timeout:40000});
 check('independent package real brush ready',await page.locator('.model-stage').getAttribute('data-primitives')==='57');
 await page.locator('.bottom-nav [data-route=health]').click();await page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 const model=fn=>page.frameLocator('.dental-frame').locator('body').evaluate(fn);
 check('independent package adult32',await model(()=>window.__lite.model.teeth.filter(t=>!t.tooth.primary&&t.node.visible).length===32));
 await page.locator('.member-btn').click();await page.locator('[data-member=you]').click();await page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 check('independent package child20 automatic',await model(()=>window.__lite.dentition==='primary'&&window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20)&&await page.locator('#dentition-picker').count()===0);
 await page.locator('[data-action=model-source]').click();await page.locator('[data-action=model-license]').click();await page.getByText('MIT License',{exact:false}).waitFor();
 check('independent package complete licenses',(await page.locator('[role=dialog]').innerText()).includes('three.js authors'));
 check('package never requests developer or external servers',external.length===0);
 return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length,results,external};
}
