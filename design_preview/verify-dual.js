/* Required desktop/phone release gate. Current revision is read from the running page. */
async(page)=>{
 await page.route('**/*',route=>route.continue());
 const base='http://127.0.0.1:4173/design_preview/index.html',results=[],errors=[],external=[],baseline=new Map();
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/')&&!r.url().startsWith('data:'))external.push(r.url());});
 const check=(name,pass,details)=>{results.push({name,pass:!!pass,...(details?{details}: {})});if(!pass)console.log('FAIL '+name+' '+JSON.stringify(details||''));};
 await page.goto(base+'?audit=dual');const revision=await page.locator('meta[name="preview-revision"]').getAttribute('content'),out='output/web-versions/'+revision+'/';
 const routes=await page.locator('#page-picker option').evaluateAll(els=>els.map(e=>({id:e.value,label:e.textContent})));
 const cases=[{id:'desktop',w:1440,h:900,mobile:false},{id:'phone390',w:390,h:844,mobile:true},{id:'phone360',w:360,h:740,mobile:true},{id:'phone430',w:430,h:932,mobile:true},{id:'short',w:390,h:560,mobile:true},{id:'landscape',w:844,h:390,mobile:true}];
 async function settle(){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(document.getAnimations().filter(a=>a.effect?.target?.matches('.page-content,.modal,.modal-layer,details')).map(a=>a.finished.catch(()=>{})));await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});if(await page.locator('.dental-embed').count())await page.locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});if(await page.locator('.model-stage').count())await page.locator('.model-stage[data-model-state="ready"]').waitFor({timeout:30000});}
 for(const c of cases){
  await page.setViewportSize({width:c.w,height:c.h});
  for(const route of routes){
   await page.goto(base+'?app=1&rev='+revision+'#'+route.id);await page.locator(`[data-page="${route.id}"]`).waitFor();await settle();
   const info=await page.evaluate(()=>{const main=document.querySelector('.content-scroll'),nav=document.querySelector('.bottom-nav'),n=nav.getBoundingClientRect(),m=main.getBoundingClientRect(),sidebar=document.querySelector('.sidebar');const overflow=[...document.querySelectorAll('.page-content *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.right>innerWidth+1||r.left< -1);}).slice(0,3).map(e=>({tag:e.tagName,cls:String(e.className?.baseVal||e.className)}));return {revision:document.documentElement.dataset.previewRevision,overflow,scrollWidth:main.scrollWidth,width:main.clientWidth,navVisible:getComputedStyle(nav).display!=='none',sidebarVisible:getComputedStyle(sidebar).display!=='none',navTop:n.top,navBottom:n.bottom,contentBottom:m.bottom,demo:document.querySelector('.page-content').textContent.includes('Demo / 演示数据'),fingerprint:document.querySelector('.page-content').textContent.replace(/\s/g,'')};});
   check(`${c.id} ${route.id} layout and revision`,info.revision===revision&&!info.overflow.length&&info.scrollWidth<=info.width+1&&info.navVisible===c.mobile&&info.sidebarVisible!==c.mobile&&info.demo&&info.contentBottom<=c.h+1&&(!c.mobile||(info.navBottom<=c.h+1&&info.contentBottom<=info.navTop+1)),{overflow:info.overflow,nav:info.navVisible,sidebar:info.sidebarVisible,revision:info.revision,navBottom:info.navBottom,navTop:info.navTop,contentBottom:info.contentBottom,height:c.h});
   if(c.id==='desktop')baseline.set(route.id,info.fingerprint);else check(`${c.id} ${route.id} matches desktop content and data`,baseline.get(route.id)===info.fingerprint);
   await page.locator('.content-scroll').evaluate(e=>{e.scrollTop=e.scrollHeight;});
   check(`${c.id} ${route.id} last content remains reachable`,await page.locator('.page-foot').evaluate(e=>e.getBoundingClientRect().bottom<=document.querySelector('.content-scroll').getBoundingClientRect().bottom+1));
   await page.locator('.content-scroll').evaluate(e=>{e.scrollTop=0;});
   if(c.id==='desktop'||c.id==='phone390'||route.id==='health')await page.screenshot({path:out+route.id+'-'+c.id+'.png'});
   if(route.id==='health'||route.id==='record'){
    const model=await page.frameLocator('.dental-frame').locator('body').evaluate(()=>({revision:document.documentElement.dataset.integrationRevision,teeth:Object.entries(window.__careSnapshot.teeth).map(([fdi,coverage])=>({fdi:Number(fdi),coverage}))}));
    check(`${c.id} ${route.id} actual model matches current version`,model.revision===revision&&model.teeth.length===32&&model.teeth.every(t=>t.coverage!==null));
   }
   if(route.id==='health'&&c.mobile)check(`${c.id} 3D controls support touch`,await page.locator('[data-dental-control],#tooth-picker').evaluateAll(els=>els.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)));
  }
 }
 // Check that identical record values reach desktop and phone model instances.
 await page.goto(base+'?rev='+revision);await page.setViewportSize({width:1920,height:1080});await page.selectOption('#page-picker','health');
 for(const side of['desktop','mobile'])await page.frameLocator('.'+side+'-frame').locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});
 const desktop=await page.frameLocator('.desktop-frame').frameLocator('.dental-frame').locator('body').evaluate(()=>window.__careSnapshot);
 const phone=await page.frameLocator('.mobile-frame').frameLocator('.dental-frame').locator('body').evaluate(()=>window.__careSnapshot);
 check('Both workbench forms use identical member record values',JSON.stringify(desktop)===JSON.stringify(phone));
 check('Desktop preview viewport is exactly 1440x900',await page.locator('.desktop-frame').evaluate(f=>f.contentWindow.innerWidth===1440&&f.contentWindow.innerHeight===900));
 check('Default phone preview viewport is exactly 390x844',await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===390&&f.contentWindow.innerHeight===844));
 await page.screenshot({path:out+'workbench-both.png'});
 await page.locator('[data-view="mobile"]').click();await page.selectOption('#width-picker','360');
 check('Phone preset changes width and height together',await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===360&&f.contentWindow.innerHeight===740));
 await page.selectOption('#width-picker','430');check('Large phone preset is 430x932',await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===430&&f.contentWindow.innerHeight===932));
 await page.selectOption('#width-picker','390');await page.locator('#rotate-phone').click();
 check('Phone rotation preserves exact 844x390 layout',await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===844&&f.contentWindow.innerHeight===390));
 check('Phone landscape uses compact navigation',await page.frameLocator('.mobile-frame').locator('.bottom-nav').isVisible()&&await page.frameLocator('.mobile-frame').locator('.sidebar').isHidden());
 await page.screenshot({path:out+'workbench-landscape.png'});
 await page.locator('#rotate-phone').click();await page.setViewportSize({width:390,height:844});await settle();
 check('Narrow workbench still lays out phone at exactly 390x844',await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===390&&f.contentWindow.innerHeight===844));
 check('Narrow workbench scales phone to fit without overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.mobile-frame').getBoundingClientRect().width<390));
 check('Phone preview dimension label is truthful',await page.locator('.mobile-frame').evaluate(f=>Number(document.querySelector('#mobile-size').textContent)===f.contentWindow.innerWidth&&Number(document.querySelector('#mobile-height').textContent)===f.contentWindow.innerHeight));
 await page.screenshot({path:out+'workbench-narrow.png'});
 await page.goto(base+'?app=1&rev='+revision+'#family');await page.locator('[data-action="add-member"]').click();await page.setViewportSize({width:390,height:460});await page.locator('#new-name').fill('演示家人');await page.locator('#member-form button').scrollIntoViewIfNeeded();
 check('Short viewport sheet keeps form action accessible',await page.locator('#member-form button').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}));await page.keyboard.press('Escape');
 await page.goto(base+'?app=1&rev='+revision+'#assistant');await page.locator('#chat-input').fill('怎样理解菌斑覆盖率？');await page.locator('#chat-form button').click();check('Short viewport chat remains operable',await page.locator('.chat-message.user').count()===1);
 check('No uncaught page errors',errors.length===0,errors);check('No external requests',external.length===0,external);
 return{date:'2026-12-05',demoDate:'2026-12-03',revision,viewports:cases,pageCount:routes.length,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors,external};
}
