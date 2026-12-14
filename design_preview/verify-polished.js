async(page)=>{
 await page.route('**/*',route=>route.continue());
 const results=[],check=(name,pass)=>results.push({name,pass:!!pass}),base='http://127.0.0.1:4173/design_preview/index.html?app=1';
 for(const width of [1440,360,390,430]){
 await page.setViewportSize({width,height:width===1440?900:844});await page.goto(base+'#health');
 await page.locator('.dental-embed[data-dental-state="ready"]').waitFor();
 await page.locator('.member-btn').click();await page.locator('[data-member="you"]').click();
 check(width+' child companion uses record FDI and value',/61 牙位.*36%/.test(await page.locator('.companion-bubble').innerText()));
 check(width+' child display is 20-tooth 2D, no adult 3D',await page.locator('.tooth').count()===20&&await page.locator('.dental-frame').count()===0);
 check(width+' child summary uses existing 10.2% mean',(await page.locator('.health-stats').innerText()).includes('10.2%'));
 await page.locator('.child-companion').scrollIntoViewIfNeeded();
 check(width+' child companion has no horizontal overflow',await page.locator('.child-companion').evaluate(e=>e.getBoundingClientRect().left>=0&&e.getBoundingClientRect().right<=innerWidth));
 await page.screenshot({path:'output/web-versions/stage1A-2_v1.0/child-'+width+'.png'});
 await page.selectOption('#tooth-picker','61');check(width+' tooth detail agrees with companion',(await page.locator('[role="dialog"]').innerText()).includes('36%'));await page.keyboard.press('Escape');
 await page.locator('.member-btn').click();await page.locator('[data-member="chen"]').click();
 await page.selectOption('#tooth-picker','11');check(width+' no record remains unknown',(await page.locator('[role="dialog"]').innerText()).includes('未知 / 不计算'));await page.keyboard.press('Escape');
 }
 await page.emulateMedia({reducedMotion:'reduce'});check('Reduced motion disables transitions',await page.locator('.member-btn').evaluate(e=>getComputedStyle(e).transitionDuration==='0s'));await page.emulateMedia({reducedMotion:'no-preference'});
 return {passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
}

