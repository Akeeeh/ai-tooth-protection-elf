async(page)=>{
 await page.route('**/*',r=>r.continue());
 const routes=['welcome','login','home','health','archive','record','trends','devices','device','brushing','scan','result','assistant','profile','family','language','report'];
 const results=[],check=(name,pass,detail)=>results.push({name,pass:!!pass,...(detail?{detail}:{})});
 async function read(port,route,w,h){await page.setViewportSize({width:w,height:h});await page.goto('http://127.0.0.1:'+port+'/design_preview/index.html?app=1#'+route);await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});if(await page.locator('.dental-embed').count())await page.locator('.dental-embed[data-dental-state=ready]').waitFor();if(await page.locator('.model-stage').count())await page.locator('.model-stage[data-model-state=ready]').waitFor();return await page.locator('.page-content').evaluate(el=>({text:el.textContent,geometry:[el,...el.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height;}).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,x:r.x,y:r.y,w:r.width,h:r.height,padding:s.padding,margin:s.margin,radius:s.borderRadius};})}));}
 for(const [w,h] of [[1440,900],[390,844],[360,740],[430,932]])for(const route of routes){
 const before=await read(4176,route,w,h),after=await read(4173,route,w,h);
 check(w+' '+route+' content unchanged',before.text===after.text);
 check(w+' '+route+' geometry unchanged',JSON.stringify(before.geometry)===JSON.stringify(after.geometry),before.geometry.map((b,i)=>JSON.stringify(b)!==JSON.stringify(after.geometry[i])?{index:i,before:b,after:after.geometry[i]}:null).filter(Boolean).slice(0,4));
 }
 await page.goto('http://127.0.0.1:4173/design_preview/index.html?app=1#home');
 const style=await page.locator('.progress-card').evaluate(e=>{const s=getComputedStyle(e);return {fill:s.backgroundColor,filter:s.backdropFilter,webkit:s.webkitBackdropFilter,shadow:s.boxShadow,opacity:s.opacity};});
 check('Light fill and blur applied',style.fill==='rgba(255, 255, 255, 0.64)'&&style.filter==='blur(14px) saturate(1.6)'&&style.opacity==='1',style);
 check('Lower-priority cards also get glass',await page.locator('.home-lower .card').first().evaluate(e=>getComputedStyle(e).backdropFilter==='blur(14px) saturate(1.6)'&&getComputedStyle(e).boxShadow.includes('32px')));
 check('Buttons keep opaque branded fill',await page.locator('.btn.primary').first().evaluate(e=>getComputedStyle(e).backgroundColor==='rgb(63, 125, 88)'));
 await page.locator('body').evaluate(e=>e.dataset.glassTheme='dark');check('Dark glass uses separate parameters',await page.locator('.progress-card').evaluate(e=>getComputedStyle(e).backgroundColor==='rgba(255, 255, 255, 0.12)'));await page.locator('body').evaluate(e=>delete e.dataset.glassTheme);
 await page.locator('[data-action="mode-picker"]').click();check('Modal uses glass and remains operable',await page.locator('.modal').evaluate(e=>getComputedStyle(e).backdropFilter==='blur(14px) saturate(1.6)'));await page.keyboard.press('Escape');
 // Simulate an engine rejecting both backdrop-filter support tests, using the exact stylesheet fallback.
 await page.route('**/glass.css*',async r=>{const response=await r.fetch();let css=await response.text();css=css.replaceAll('((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))','(unknown-glass-property: unsupported)');await r.fulfill({response,body:css});});
 await page.reload();check('Unsupported engine gets light fallback',await page.locator('.progress-card').evaluate(e=>getComputedStyle(e).backgroundColor==='rgba(255, 255, 255, 0.92)'));
 await page.locator('body').evaluate(e=>e.dataset.glassTheme='dark');check('Unsupported engine gets dark fallback',await page.locator('.progress-card').evaluate(e=>getComputedStyle(e).backgroundColor==='rgba(30, 45, 70, 0.85)'));
 await page.unroute('**/glass.css*');
 return {passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
}

