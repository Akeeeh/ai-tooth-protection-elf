async(page)=>{
 const results=[],errors=[],out='output/stage3D_v1.1/';
 const check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 page.on('pageerror',e=>errors.push(e.message));
 const model=fn=>page.frameLocator('.dental-frame').locator('body').evaluate(fn);
 const ready=()=>page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 const member=async id=>{await page.locator('.member-btn').click();await page.locator(`[data-member="${id}"]`).click();await ready();};
 const validate=async(label,expected)=>{
  check(label+' no manual dentition picker',await page.locator('#dentition-picker').count()===0);
  check(label+' automatically selected '+expected,await model(()=>window.__careDentalConfig.dentition)===expected);
 };
 try {
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:4211/design_preview/index.html?app=1#health');await ready();
 await page.evaluate(()=>localStorage.setItem('stage3d_dentition_preferences',JSON.stringify({lin:'primary',you:'permanent'})));
 await page.reload();await ready();await validate('adult ignores obsolete primary preference','permanent');
 await member('you');await validate('child ignores obsolete permanent preference','primary');
 check('child20 teeth with own record',await model(()=>window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20&&window.__careSnapshot.id==='you/primary/you-0'));
 for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(100);
  check(`automatic child layout ${width}x${height}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)&&await page.locator('.dental-frame').count()===1);
  await page.screenshot({path:out+`auto-html-${width}x${height}.png`});
 }
 await page.setViewportSize({width:390,height:844});
 // Test-only profiles at the exact age boundary; distributed source is unchanged.
 await page.route('**/app.js*',async route=>{const response=await route.fetch();let text=await response.text();text=text.replace("age:22,initial:'沐'","age:12,initial:'沐'").replace("age:6,initial:'悠'","age:11,initial:'悠'");await route.fulfill({response,body:text});});
 await page.reload();await ready();await validate('age12 boundary','permanent');await member('you');await validate('age11 boundary','primary');
 await page.unroute('**/app.js*');
 const offline='file:///F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/deliveries/AI-Tooth-Elf-stage3D_v1.1-offline.html#offline-app';
 await page.context().setOffline(true);await page.goto(offline,{waitUntil:'domcontentloaded'});
 await page.locator('.model-stage[data-model-state=ready]').waitFor({timeout:60000});
 check('single HTML offline brush loads',await page.locator('.model-stage').getAttribute('data-primitives')==='57');
 await page.locator('.bottom-nav [data-route=health]').click();await ready();await validate('single HTML offline adult','permanent');
 await member('you');await validate('single HTML offline child','primary');
 check('single HTML offline child20 visible',await model(()=>window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20));
 await page.locator('[data-action=model-source]').click();await page.locator('[data-action=model-license]').click();
 await page.getByText('MIT License',{exact:false}).waitFor();
 check('single HTML complete licenses offline',(await page.locator('[role=dialog]').innerText()).includes('clinical diagnosis or treatment')&&(await page.locator('[role=dialog]').innerText()).includes('three.js authors'));
 await page.keyboard.press('Escape');await page.screenshot({path:out+'offline-child.png'});
 await page.context().setOffline(false);
 await page.goto('http://127.0.0.1:4211/design_preview/index.html?rev=stage3D_v1.1');
 await page.setViewportSize({width:1920,height:1080});await page.selectOption('#page-picker','health');
 for(const side of ['desktop','mobile'])await page.frameLocator('.'+side+'-frame').locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 check('dual workbench keeps exact internal viewport dimensions',await page.locator('.desktop-frame').evaluate(f=>f.contentWindow.innerWidth===1440&&f.contentWindow.innerHeight===900)&&await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===390&&f.contentWindow.innerHeight===844));
 await page.screenshot({path:out+'dual-preview.png',fullPage:true});
 check('no uncaught errors',errors.length===0,errors);
 return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length,results,errors};
 } catch(error){await page.context().setOffline(false);return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length+1,results,errors,failure:String(error)};}
}
