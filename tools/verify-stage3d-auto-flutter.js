async(page)=>{
 const results=[],errors=[],out='output/stage3D_v1.1/';
 const check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 page.on('pageerror',e=>errors.push(e.message));
 const enable=async()=>{const a=page.getByRole('button',{name:'Enable accessibility',exact:true});if(await a.count())await a.evaluate(e=>e.click());};
 const model=fn=>page.frameLocator('iframe').locator('body').evaluate(fn);
 const ready=async id=>page.waitForFunction(id=>document.querySelector('iframe')?.contentWindow?.__careSnapshot?.id===id,id,{timeout:40000});
 const member=async name=>{await page.waitForTimeout(350);await page.mouse.click(328,38);await page.getByRole('button',{name,exact:true}).click();};
 const click=async name=>page.getByRole('button',{name,exact:true}).last().evaluate(e=>e.click());
 try {
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:4180/?fix='+Date.now()+'#/home');await enable();
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentDocument.querySelector('.model-stage')?.dataset.modelState==='ready');
 check('Flutter homepage real brush ready57',await model(()=>document.querySelector('.model-stage').dataset.primitives==='57'));
 await page.screenshot({path:out+'flutter-brush.png'});
 await page.evaluate(()=>localStorage.setItem('stage3d_dentition_preferences',JSON.stringify({schema:1,preferences:{lin:'primary',you:'permanent'}})));
 await page.goto('http://127.0.0.1:4180/?fix='+Date.now()+'#/health');await enable();await ready('lin/permanent/lin-0');
 check('adult auto permanent ignores stored primary preference',await model(()=>window.__careDentalConfig.dentition==='permanent'));
 check('no manual dentition controls',await page.getByRole('button',{name:/牙列展示偏好/}).count()===0&&(await page.locator('body').innerText()).includes('按年龄自动展示'));
 await member('悠悠');await ready('you/primary/you-0');
 check('child auto primary ignores stored permanent preference',await model(()=>window.__lite.dentition==='primary'&&window.__lite.age===3&&window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20));
 check('child own record restored',await model(()=>window.__lite.plaque.getFDI(51)===.12&&window.__lite.plaque.getFDI(26)===null));
 for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(100);
  check(`Flutter auto layout ${width}x${height}`,await page.locator('iframe').count()===1&&await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:out+`auto-flutter-${width}x${height}.png`});
 }
 await page.setViewportSize({width:390,height:844});await click('重载并恢复记录');await ready('you/primary/you-0');
 check('automatic child reload restores correct record',await model(()=>window.__lite.plaque.getFDI(51)===.12));
 await member('陈宇');await ready('chen/permanent/unknown');check('adult without records stays unobserved',await model(()=>Object.values(window.__careSnapshot.teeth).every(v=>v===null)));
 check('no runtime exceptions',errors.length===0,errors);
 return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length,results,errors};
 }catch(error){return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length+1,results,errors,failure:String(error)};}
}
