async(page)=>{
 const checks=[],errors=[],out='output/playwright/stage6_v2.0/';
 const check=(name,pass,detail)=>{checks.push({name,pass:!!pass,detail});if(!pass)throw Error(name+' '+JSON.stringify(detail));};
 const enable=async()=>{const button=page.getByRole('button',{name:'Enable accessibility',exact:true});if(await button.count())await button.evaluate(el=>el.click());};
 const texts=async()=>[...(await page.locator('flt-semantics').allTextContents())].join('\n');
 const go=async route=>{await page.evaluate(route=>location.hash='/'+route,route);await page.waitForTimeout(350);await enable();};
 const button=async name=>page.getByRole('button',{name,exact:true}).last().evaluate(el=>el.click());
 const model=fn=>page.frameLocator('iframe').locator('body').evaluate(fn);
 const ready=()=>page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow?.__lite?.ready===true,{},{timeout:40000});
 const member=async name=>{await page.mouse.click(305,40);await page.waitForTimeout(200);await button(name);await page.waitForTimeout(250);};
 page.on('pageerror',error=>errors.push(error.message));
 try{
  await page.setViewportSize({width:390,height:844});
  await page.goto('http://127.0.0.1:4180/?acceptance='+Date.now()+'#/home');
  await page.evaluate(()=>localStorage.setItem('stage6_language_v1','zh'));await page.reload();await enable();
  await page.waitForFunction(()=>document.querySelector('iframe')?.contentDocument.querySelector('.model-stage')?.dataset.modelState==='ready',{},{timeout:60000});
  check('Native Flutter homepage renders real57-batch GLB',await model(()=>document.querySelector('.model-stage').dataset.primitives==='57'));
  const records=await page.evaluate(()=>localStorage.getItem('stage1b_demo_records'));
  await page.screenshot({path:out+'native-home-zh-390-final.png'});
  await page.mouse.click(212,40);await page.waitForTimeout(300);
  check('Native language toggle changes and saves English',await page.evaluate(()=>localStorage.getItem('stage6_language_v1'))==='en');
  check('Language change keeps the exact native record JSON',records===await page.evaluate(()=>localStorage.getItem('stage1b_demo_records')));
  check('English title font is bundled and loaded',await page.evaluate(()=>[...document.fonts].some(font=>font.family.includes('NotoSerif'))));
  await page.screenshot({path:out+'native-home-en-390-final.png'});
  await go('assistant');
  check('Mock assistant disclaimer visible',await texts().then(text=>text.includes('not a substitute for a professional dental examination')));
  await page.screenshot({path:out+'native-assistant-en-390-final.png'});
  await button('How is unobserved different from 0%?');
  await page.waitForTimeout(800);
  check('Native offline chat returns the adult unknown/zero template',await texts().then(text=>text.includes('Unobserved means there is no usable observation')));
  await page.mouse.click(305,40);await page.waitForTimeout(200);
  await page.screenshot({path:out+'native-member-menu-390.png'});await button('悠悠');await page.waitForTimeout(200);
  check('Switching member shows child context without adult messages',await texts().then(text=>text.includes('Child · Friendly guidance')&&!text.includes('Unobserved means there is no usable observation')));
  await button('What does plaque coverage mean?');await page.waitForTimeout(800);
  check('Native child chat uses the child teaching template',await texts().then(text=>text.includes('The plaque number averages the teeth')));
  await page.screenshot({path:out+'native-child-assistant-en-390.png'});
  await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(250);
  check('Expanded native layout has no document overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:out+'native-child-assistant-en-1440.png'});
  await page.setViewportSize({width:390,height:844});await go('health');await ready();
  check('Child uses the independent20-primary-teeth model',await model(()=>window.__careDentalConfig.dentition==='primary'&&window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20));
  check('Child record values restore to their own model',await model(()=>window.__lite.plaque.getFDI(51)===.12&&window.__lite.plaque.getFDI(26)===null));
  await page.screenshot({path:out+'native-child-health-en-390.png'});
  await member('林沐');await ready();
  check('Adult switches back to32 permanent teeth',await model(()=>window.__careDentalConfig.dentition==='permanent'&&window.__lite.model.teeth.filter(t=>!t.tooth.primary&&t.node.visible).length===32));
  check('Adult observations retain observed zero',await model(()=>Object.values(window.__careSnapshot.teeth).some(value=>value===0)));
  await page.screenshot({path:out+'native-adult-health-en-390.png'});
  for(const [width,height]of [[360,740],[430,932],[390,560],[844,390],[1440,900]]){
   await page.setViewportSize({width,height});await page.waitForTimeout(100);
   check('Native real-model viewport fits '+width+'x'+height,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)&&await page.locator('iframe').count()===1);
  }
  check('Browser acceptance has no uncaught errors',errors.length===0,errors);
  return {executedAt:new Date().toISOString(),version:'stage6_v2.0',passed:checks.length,total:checks.length,checks,errors};
 }catch(error){await page.screenshot({path:out+'native-acceptance-failure.png'});return {executedAt:new Date().toISOString(),passed:checks.filter(check=>check.pass).length,total:checks.length,checks,errors,failure:error.stack};}
}
