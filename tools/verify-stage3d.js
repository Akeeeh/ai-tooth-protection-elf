async(page)=>{
 const results=[],errors=[],warnings=[],external=[];
 const out='output/stage3D_v1.0/',base='http://127.0.0.1:4210/design_preview/index.html?app=1';
 const check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text());if(e.type()==='warning')warnings.push(e.text());});
 page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:4210/'))external.push(r.url());});
 const ready=()=>page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
 const model=(fn,arg)=>page.frameLocator('.dental-frame').locator('body').evaluate(fn,arg);
 const member=async id=>{await page.locator('.member-btn').click();await page.locator(`[data-member="${id}"]`).click();};
 await page.setViewportSize({width:390,height:844});await page.goto(base+'#health');
 await member('you');await ready();
 check('child is exact20 primary, no visible permanent and two gums',await model(()=>{
   const m=window.__lite;return m.dentition==='primary'&&m.age===3&&m.primaryFDI.length===20&&new Set(m.primaryFDI).size===20&&
    m.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20&&
    m.model.teeth.filter(t=>!t.tooth.primary&&t.node.visible).length===0&&
    m.model.list().filter(t=>t.system==='gingiva'&&t.node.visible).length===2;
 }));
 check('primary record isolated and percent normalized',await model(()=>window.__careSnapshot.id==='you/primary/you-0'&&window.__lite.plaque.getFDI(51)===.12));
 check('age3 and unsupported mixed dentition visible', (await page.locator('.dental-card').innerText()).includes('约3岁完整乳牙列')&&(await page.locator('.dental-card').innerText()).includes('6–12岁'));
 check('51=.8, neighbor unchanged, absent permanent returns null',await model(()=>{const m=window.__lite,b=m.plaque.getFDI(52);m.plaque.setFDI(51,.8);return m.plaque.getFDI('51')===.8&&m.plaque.getFDI(52)===b&&m.plaque.getFDI(26)===null;}));
 check('Bridge rejects illegal FDI, NaN, percent-as-ratio and negatives',await model(()=>{
  const m=window.__lite;return [[26,.4],[51,80],[51,-.1],[51,NaN],[51,Infinity]].every(([f,v])=>{try{m.plaque.setFDI(f,v);return false;}catch{return true;}});
 }));
 for(const [region,count] of [['upper',10],['lower',10],['anterior',12],['posterior',8],['all',20]]){
  await page.selectOption('[data-dental-region]',region);
  check('primary region '+region,await model(()=>window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length)===count);
 }
 await page.locator('[data-dental-jaw]').press('End');
 check('jaw opens',await model(()=>window.__lite.model.lowerGroup.rotation.x)>.3);
 await page.locator('[data-dental-control=reset]').click();
 const camera=()=>model(()=>window.__lite.viewer.camera.position.toArray());
 const original=await camera(),canvas=page.frameLocator('.dental-frame').locator('canvas');
 await canvas.scrollIntoViewIfNeeded();
 const r=await canvas.boundingBox();await page.mouse.move(r.x+r.width*.3,r.y+r.height*.5);await page.mouse.down();await page.mouse.move(r.x+r.width*.7,r.y+r.height*.5,{steps:12});await page.mouse.up();
 check('pointer rotates',JSON.stringify(await camera())!==JSON.stringify(original));
 await page.locator('[data-dental-control=reset]').click();await page.waitForTimeout(200);
 check('reset clears damping and restores child pose',(await camera()).every((v,i)=>Math.abs(v-original[i])<1e-6));
 await canvas.hover();await page.mouse.wheel(0,-180);await page.waitForTimeout(250);
 check('wheel zoom',JSON.stringify(await camera())!==JSON.stringify(original));
 await page.locator('[data-dental-control=reset]').click();
 // Use the projected center of an actual tooth surface for a real pointer hit.
 const point=await model(()=>{const m=window.__lite,e=m.model.teeth.find(t=>t.fdi===51),mesh=e.layerMeshes.enamel;mesh.geometry.computeBoundingSphere();mesh.updateWorldMatrix(true,false);const v=mesh.localToWorld(mesh.geometry.boundingSphere.center.clone()).project(m.viewer.camera),c=document.querySelector('canvas');return {x:(v.x+1)*c.clientWidth/2,y:(1-v.y)*c.clientHeight/2};});
 await canvas.click({position:point});await page.locator('[role=dialog]').waitFor();
 check('pointer selection returns tooth metadata', (await page.locator('[role=dialog]').innerText()).includes('Universal'));
 await page.keyboard.press('Escape');
 await page.locator('[data-dental-capture]').click();await page.locator('[role=dialog] img').waitFor();
 check('synchronous PNG capture',(await page.locator('[role=dialog] img').getAttribute('src')).startsWith('data:image/png;base64,'));
 await page.keyboard.press('Escape');
 await page.locator('[data-dental-control=clear]').click();check('clear',await model(()=>window.__lite.plaque.getFDI(51)===0));
 await page.locator('[data-dental-control=restore]').click();check('restore current record',await model(()=>window.__lite.plaque.getFDI(51)===.12));
 for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
   await page.setViewportSize({width,height});await page.locator('.content-scroll').evaluate(e=>e.scrollTop=0);await page.waitForTimeout(150);
   check(`primary layout ${width}x${height}`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)&&await page.locator('.dental-frame').count()===1);
   await page.screenshot({path:out+`primary-${width}x${height}.png`});
 }
 await page.setViewportSize({width:390,height:844});
 await page.selectOption('#dentition-picker','permanent');await ready();
 check('same child member permanent view has no copied data',await model(()=>window.__careSnapshot.id==='you/permanent/unknown'&&Object.values(window.__careSnapshot.teeth).every(v=>v===null)&&window.__lite.plaque.getFDI(26)===0));
 await page.reload();await member('you');await ready();
 check('member preference persisted on reload',await page.locator('#dentition-picker').inputValue()==='permanent');
 await page.selectOption('#dentition-picker','primary');await ready();
 check('primary data restored, never renumbered',await model(()=>window.__careSnapshot.id==='you/primary/you-0'&&window.__lite.plaque.getFDI(51)===.12));
 for(const d of ['permanent','primary','permanent','primary','permanent','primary'])await page.selectOption('#dentition-picker',d);
 await ready();check('rapid toggles leave one primary scene',await page.locator('.dental-frame').count()===1&&await model(()=>window.__careDentalConfig.dentition==='primary'&&document.querySelectorAll('canvas').length===1&&window.__careSnapshot.memberId==='you'));
 await member('lin');await page.selectOption('#dentition-picker','permanent');await ready();
 check('adult regression32 and saved record',await model(()=>window.__lite.model.teeth.filter(t=>!t.tooth.primary&&t.node.visible).length===32&&window.__careSnapshot.id==='lin/permanent/lin-0'));
 check('adult26=.45 and absent51 null',await model(()=>{window.__lite.plaque.setFDI(26,.45);return window.__lite.plaque.getFDI(26)===.45&&window.__lite.plaque.getFDI(51)===null;}));
 await page.selectOption('[data-dental-region]','upper');check('adult region regression',await model(()=>window.__lite.model.teeth.filter(t=>!t.tooth.primary&&t.node.visible).length===16));
 await page.selectOption('[data-dental-region]','all');check('adult capture regression',await model(()=>window.__lite.viewer.capture().startsWith('data:image/png;base64,')));
 await member('chen');await ready();check('no-record member remains unobserved',await model(()=>Object.values(window.__careSnapshot.teeth).every(v=>v===null)));
 await page.locator('[data-action=model-source]').click();await page.locator('[role=dialog]').waitFor();
 check('source copyright and non-endorsement', (await page.locator('[role=dialog]').innerText()).includes('Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence')&&(await page.locator('[role=dialog]').innerText()).includes('背书'));
 await page.locator('[data-action=model-license]').click();await page.getByText('MIT License',{exact:false}).waitFor();
 check('offline full original and dependency license', (await page.locator('[role=dialog]').innerText()).includes('must not be')&&(await page.locator('[role=dialog]').innerText()).includes('Copyright © 2010-2026 three.js authors'));
 await page.keyboard.press('Escape');
 // Offline is tested on the actual single-file model, with all requests blocked.
 await page.goto('file:///F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/assets/web/dental/牙齿乳牙_精简交互预览.html');
 await page.context().setOffline(true);await page.reload();await page.waitForFunction(()=>window.__lite?.ready===true);
 check('child file loads offline',await page.evaluate(()=>window.__lite.dentition==='primary'&&window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20));
 await page.context().setOffline(false);
 check('no external runtime requests',external.length===0,external);
 check('no runtime errors',errors.length===0,errors);
 const report={executedAt:new Date().toISOString(),results,errors,warnings,external,passed:results.filter(r=>r.pass).length,total:results.length};
 return report;
}
