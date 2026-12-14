async(page)=>{
 const checks=[],errors=[],external=[],check=(name,pass,detail)=>{checks.push({name,pass:!!pass,detail});if(!pass)throw Error(name+' '+JSON.stringify(detail));};
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:4221/'))external.push(r.url());});
 const base='http://127.0.0.1:4221/design_preview/index.html?app=1&rev=stage6_v1.0';
 const goto=async route=>{await page.evaluate(r=>location.hash=r,route);await page.locator('[data-page='+route+']').waitFor();};
 const locale=async lang=>{if((await page.locator('html').getAttribute('lang')).startsWith(lang))return;await page.locator('[data-action=language-toggle]').click();};
 const member=async id=>{await page.locator('.member-btn').click();await page.locator('[data-member='+id+']').click();};
 const chinese=async()=>page.evaluate(()=>{
   const found=[],clean=s=>s.replace(/林沐|悠悠|陈宇|沐|悠|宇|简体中文|中文|自由动脉/g,'');
   const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   for(let n;n=w.nextNode();){if(n.parentElement.closest('script,style,pre,[data-i18n-skip]'))continue;if(/[\u3400-\u9fff]/.test(clean(n.nodeValue)))found.push(n.nodeValue.trim());}
   for(const el of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]'))if(!el.closest('[data-i18n-skip]'))for(const k of ['aria-label','title','placeholder','alt']){const v=el.getAttribute(k);if(v&&/[\u3400-\u9fff]/.test(clean(v)))found.push(k+': '+v);}
   return [...new Set(found)];
 });
 await page.setViewportSize({width:1440,height:900});await page.emulateMedia({reducedMotion:'reduce'});await page.goto(base+'#assistant');await page.reload();await locale('zh');
 await page.evaluate(()=>{localStorage.removeItem(Stage4Demo.key);const r=Stage4Demo.create({memberId:'lin',age:22,mode:'Stage6 verification'});Stage4Demo.save(r);});await page.reload();
 const saved=await page.evaluate(()=>localStorage.getItem(Stage4Demo.key));
 check('Chinese assistant, current member and disclaimer',await page.locator('.assistant-disclaimer').innerText().then(t=>t.includes('仅供参考，不替代专业牙医检查')&&t.includes('Mock'))&&await page.locator('.assistant-context').innerText().then(t=>t.includes('林沐')&&t.includes('7 条')));
 check('Whitespace disabled',await page.locator('#chat-send').isDisabled());await page.locator('#chat-input').fill('   ');check('Whitespace still disabled',await page.locator('#chat-send').isDisabled());
 await page.locator('#chat-input').fill('怎样理解未检测和 0%？');await page.locator('#chat-send').click();
 check('Async loading is visible and duplicate sends disabled',await page.locator('.assistant-pending').count()===1&&await page.locator('#chat-send').isDisabled()&&await page.locator('[data-question]:disabled').count()===4);
 await page.locator('.assistant-pending').waitFor({state:'detached'});check('Adult Mock explains unknown versus zero',await page.locator('.chat-message:not(.user)').last().innerText().then(t=>t.includes('不参与均值')&&t.includes('Demo')));
 await page.locator('#chat-input').fill('草稿不丢失 <b>safe</b>');await locale('en');
 check('Locale preserves draft and original user message',await page.locator('#chat-input').inputValue()==='草稿不丢失 <b>safe</b>'&&await page.locator('.chat-message.user').innerText().then(t=>t.includes('怎样理解未检测')));
 check('Existing assistant reply re-renders in English',await page.locator('.chat-message:not(.user)').last().innerText().then(t=>t.includes('Unobserved means')));
 check('Member and local history survive locale switch',await page.locator('.assistant-context h2').innerText()==='林沐'&&await page.evaluate(()=>localStorage.getItem(Stage4Demo.key))===saved);
 await page.locator('#chat-input').fill('<img src=x onerror="window.__xss=1">');await page.locator('#chat-send').click();await page.locator('.assistant-pending').waitFor({state:'detached'});
 check('User content is escaped',await page.locator('.chat-message.user').last().innerText().then(t=>t.includes('<img'))&&await page.locator('.chat-box img').count()===0&&await page.evaluate(()=>!window.__xss));
 await page.evaluate(()=>{document.querySelector('[data-question]').click();document.querySelector('[data-action=member-picker]').click();document.querySelector('[data-member=you]').click();});
 await page.waitForTimeout(750);check('Switching during loading cannot leak an adult reply',await page.locator('.chat-message').count()===1&&await page.locator('.assistant-context h2').innerText()==='悠悠');
 check('Child context and English greeting',await page.locator('.assistant-context').innerText().then(t=>t.includes('Child · Friendly')&&t.includes('6 records'))&&await page.locator('.bubble').first().innerText().then(t=>t.includes('tooth-care buddy')));
 await page.getByRole('button',{name:'How is unobserved different from 0%?',exact:true}).click();await page.locator('.assistant-pending').waitFor({state:'detached'});
 check('Child English template differs',await page.locator('.chat-message:not(.user)').last().innerText().then(t=>t.includes('box we haven’t opened')));
 await locale('zh');check('Child Chinese reply and disclaimer',await page.locator('.chat-message:not(.user)').last().innerText().then(t=>t.includes('小盒子'))&&await page.locator('.assistant-disclaimer').innerText().then(t=>t.includes('仅供参考')));
 await member('lin');check('Returning adult restores only adult chat and cancellation',await page.locator('.assistant-error').innerText().then(t=>t.includes('已取消'))&&await page.locator('.chat-box').innerText().then(t=>!t.includes('小盒子')));
 await page.locator('[data-action=assistant-retry]').click();await page.locator('.assistant-pending').waitFor({state:'detached'});check('Cancelled question can retry without duplicate input',await page.locator('.assistant-error').count()===0&&await page.locator('.chat-message.user').count()===3);
 await page.evaluate(()=>{const proto=Stage6Assistant.MockAssistantService.prototype,original=proto.reply;proto.reply=async function(...args){proto.reply=original;throw new Error('injected test failure');};});
 await page.locator('[data-question]').first().click();await page.locator('.assistant-error').waitFor();check('Service failure shows retry',await page.locator('.assistant-error').innerText().then(t=>t.includes('失败')));
 const userCount=await page.locator('.chat-message.user').count();await page.locator('[data-action=assistant-retry]').click();await page.locator('.assistant-pending').waitFor({state:'detached'});check('Failure retry preserves one user message',await page.locator('.chat-message.user').count()===userCount&&await page.locator('.assistant-error').count()===0);
 await member('chen');await page.locator('[data-question]').nth(2).click();await page.locator('.assistant-pending').waitFor({state:'detached'});check('Empty member has no invented metric',await page.locator('.chat-message:not(.user)').last().innerText().then(t=>t.includes('没有演示记录')&&!t.includes('0%')));
 await member('lin');await goto('device');await page.locator('[data-action=connect]').click();await locale('en');check('Device state survives locale switch',await page.locator('.device-info').innerText().then(t=>t.includes('Demo disconnected')));
 await goto('assistant');await page.locator('#chat-input').fill('A draft that stays');await page.locator('#chat-input').press('Shift+Enter');check('Shift Enter inserts newline',await page.locator('#chat-input').inputValue().then(t=>t.endsWith('\n')));
 const routes=['welcome','login','home','health','archive','record','trends','devices','device','brushing','scan','result','assistant','profile','family','language','report'];
 for(const lang of ['en','zh']){
  await locale(lang);
  for(const route of routes){
   await goto(route);await page.waitForTimeout(40);
   if(lang==='en'){const leftovers=await chinese();check('English resources '+route,leftovers.length===0,leftovers);}
   for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932]]){
    await page.setViewportSize({width,height});
    const fit=await page.evaluate(()=>{const c=document.querySelector('.content-scroll');return {doc:document.documentElement.scrollWidth<=innerWidth,content:c.scrollWidth<=c.clientWidth+1};});
    check(lang+' '+route+' fits '+width+'x'+height,fit.doc&&fit.content,fit);
   }
  }
 }
 await goto('assistant');
 for(const lang of ['zh','en']){await locale(lang);for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
  await page.setViewportSize({width,height});await page.locator('#chat-input').scrollIntoViewIfNeeded();const box=await page.locator('#chat-input').boundingBox(),send=await page.locator('#chat-send').boundingBox();
  check(lang+' composer usable '+width+'x'+height,box.width>=150&&send.width>=44&&send.height>=44&&send.x+send.width<=width);
  if(width===1440||width===390&&height===844){await page.locator('.content-scroll').evaluate(el=>el.scrollTop=0);await page.screenshot({path:'output/playwright/stage6_v1.0/assistant-'+lang+'-'+width+'.png'});}
 }}
 await page.setViewportSize({width:390,height:844});await locale('en');
 for(const action of ['member-picker','notifications','about','mode-picker','pair','head-reset','add-member','model-source']){
  await page.evaluate(a=>{const b=document.createElement('button');b.dataset.action=a;document.body.append(b);b.click();b.remove();},action);await page.locator('[role=dialog]').waitFor();const leftovers=await chinese();check('English dialog '+action,leftovers.length===0,leftovers);await page.keyboard.press('Escape');
 }
 await member('you');await goto('health');await page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 const leftovers=await chinese();check('Child teaching health copy is translated',leftovers.length===0,leftovers);
 await page.locator('#tooth-picker').selectOption('51');check('Tooth detail localized',await page.locator('[role=dialog]').innerText().then(t=>t.includes('Observation status')));await page.keyboard.press('Escape');
 check('All testing made no external API request',external.length===0,external);check('No uncaught page errors',errors.length===0,errors);
 return {executedAt:new Date().toISOString(),passed:checks.filter(c=>c.pass).length,total:checks.length,checks,errors,external};
}
