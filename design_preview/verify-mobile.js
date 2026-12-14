/* Phone viewport UI and interaction verification, using the existing Playwright CLI. */
async(page)=>{
 const base='http://127.0.0.1:4173/design_preview/index.html',out='output/playwright/mobile-ui/',routes=['welcome','login','home','health','archive','record','trends','devices','device','brushing','scan','result','assistant','profile','family','language','report'],results=[],errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/')&&!r.url().startsWith('data:'))external.push(r.url());});
 const check=(name,pass,details)=>{results.push({name,pass:!!pass,...(details?{details}: {})});if(!pass)console.log('FAIL '+name+' '+JSON.stringify(details));};
 const settle=async()=>{await page.evaluate(()=>document.fonts.ready);if(await page.locator('.dental-embed').count())await page.locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});};
 await page.goto(base+'?app=1#home');await page.reload();
 for(const [width,height]of[[360,740],[390,844],[430,932],[390,560]]){
  await page.setViewportSize({width,height});
  for(const route of routes){
   await page.goto(base+'?app=1#'+route);await page.locator(`[data-page="${route}"]`).waitFor();await settle();
   const layout=await page.evaluate(()=>{const main=document.querySelector('.content-scroll'),nav=document.querySelector('.bottom-nav'),r=main.getBoundingClientRect(),n=nav.getBoundingClientRect();const overflow=[...document.querySelectorAll('.page-content *')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&(b.right>innerWidth+1||b.left< -1);}).map(e=>({tag:e.tagName,class:String(e.className?.baseVal||e.className),text:e.textContent.slice(0,20)}));return{overflow:overflow.slice(0,4),scrollWidth:main.scrollWidth,clientWidth:main.clientWidth,navVisible:getComputedStyle(nav).display!=='none',navBottom:n.bottom,contentBottom:r.bottom,navTop:n.top,available:Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--available-height'))};});
   check(`${width}x${height} ${route} fits viewport`,!layout.overflow.length&&layout.scrollWidth<=layout.clientWidth+1&&layout.navVisible&&layout.navBottom<=height+1&&layout.contentBottom<=layout.navTop+1&&Math.abs(layout.available-height)<2,layout);
   await page.locator('.content-scroll').evaluate(el=>{el.scrollTop=el.scrollHeight;});
   check(`${width}x${height} ${route} footer scrolls above navigation`,await page.locator('.page-foot').evaluate(e=>e.getBoundingClientRect().bottom<=document.querySelector('.bottom-nav').getBoundingClientRect().top+1));
   await page.locator('.content-scroll').evaluate(el=>{el.scrollTop=0;});
   if(width===390&&height===844&&['home','health','archive','assistant','profile','family','report','login'].includes(route))await page.screenshot({path:out+route+'-390.png'});
   if(route==='health'){const targets=await page.locator('[data-dental-control],[data-dental-region],#tooth-picker').evaluateAll(els=>els.map(e=>({width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})));check(`${width}x${height} dental controls have 44px touch targets`,targets.every(t=>t.width>=44&&t.height>=44),targets);}
   if(route==='home'){await page.locator('.model-stage[data-model-state="ready"]').waitFor({timeout:30000});check(`${width}x${height} home actions stay below product`,await page.locator('.home-hero').evaluate(e=>e.querySelector('.hero-actions').getBoundingClientRect().top>=e.querySelector('.model-stage').getBoundingClientRect().bottom));}
   if(route==='login'||route==='assistant'){const input=page.locator(route==='login'?'#demo-name':'#chat-input');check(`${width}x${height} ${route} input prevents small-font zoom`,await input.evaluate(e=>Number.parseFloat(getComputedStyle(e).fontSize)>=16));}
  }
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base+'?app=1#health');await settle();
 await page.selectOption('#tooth-picker','31');await page.locator('[role="dialog"]').waitFor();
 check('Phone tooth sheet stays inside screen',await page.locator('.modal').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1&&r.width<=innerWidth;}));await page.screenshot({path:out+'tooth-sheet-390.png'});
 await page.keyboard.press('Escape');await page.goto(base+'?app=1#family');await page.locator('[data-action="add-member"]').click();await page.setViewportSize({width:390,height:460});await page.locator('#new-name').fill('演示家人');
 await page.locator('#member-form button').scrollIntoViewIfNeeded();
 check('Member sheet form stays reachable in short visual viewport',await page.locator('#member-form button').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}));await page.screenshot({path:out+'form-short-390.png'});await page.keyboard.press('Escape');
 await page.goto(base+'?app=1#assistant');await page.locator('#chat-input').fill('怎样理解菌斑覆盖率？');await page.locator('#chat-form button').click();check('Short-screen chat send remains usable',await page.locator('.chat-message.user').count()===1);await page.screenshot({path:out+'chat-short-390.png'});
 await page.goto(base);await page.setViewportSize({width:390,height:844});await page.selectOption('#page-picker','health');await page.frameLocator('.mobile-frame').locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});
 check('Narrow workbench has no page overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 check('Workbench label matches actual iframe width',await page.locator('.mobile-frame').evaluate(f=>Number(document.querySelector('#mobile-size').textContent)===f.contentWindow.innerWidth));
 await page.screenshot({path:out+'workbench-phone.png'});
 await page.setViewportSize({width:1440,height:900});await page.goto(base+'?app=1#health');await settle();check('Desktop keeps sidebar and hides phone navigation',await page.locator('.sidebar').isVisible()&&await page.locator('.bottom-nav').isHidden());await page.screenshot({path:out+'health-desktop.png'});
 check('No uncaught page errors',errors.length===0,errors);check('No external network requests',external.length===0,external);
 return{date:'2026-12-03',results,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,errors,external};
}
