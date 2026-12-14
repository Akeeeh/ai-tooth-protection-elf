async(page)=>{
 const results=[],errors=[],requests=[];const check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 const base='http://127.0.0.1:4189/design_preview/index.html',out='output/stage3C_v1.3/';
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
 const ready=()=>page.locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:45000});
 const model=fn=>page.frameLocator('.dental-frame').locator('body').evaluate(fn);
 const selectMember=async id=>{await page.locator('.member-btn').click();await page.locator(`[data-member="${id}"]`).click();};
 for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[844,390]]){
  await page.setViewportSize({width,height});await page.goto(base+'?app=1&rev=stage3C_v1.3#health');await ready();
  check(`${width} current __lite,32 adults,one canvas`,await model(()=>{const m=window.__lite;return m.ready&&m.model.teeth.filter(e=>!e.tooth.primary).length===32&&document.querySelectorAll('canvas').length===1&&!window.__dentalEmbed;}));
  check(`${width} host record normalized at model boundary`,await model(()=>window.__careSnapshot.id==='lin/lin-0'&&window.__lite.plaque.getFDI(14)===.36&&window.__lite.plaque.getFDI(18)===0&&window.__lite.plaque.getFDI(51)===null));
  const camera=()=>model(()=>window.__lite.viewer.camera.position.toArray());
  const reset=page.locator('[data-dental-control=reset]'),viewport=page.locator('.dental-viewport');
  const rb=await reset.boundingBox(),vb=await viewport.boundingBox();
  check(width+' one reset overlay, no rotate/zoom buttons',await page.locator('[data-dental-control]').count()===1&&await reset.count()===1);
  check(width+' reset 48px at upper right inside model',Math.abs(rb.width-48)<1&&Math.abs(rb.height-48)<1&&Math.abs(rb.y-vb.y-12)<1&&Math.abs(vb.x+vb.width-rb.x-rb.width-12)<1,{rb,vb});
  const canvas=page.frameLocator('.dental-frame').locator('canvas');
  await canvas.scrollIntoViewIfNeeded();
  await page.locator('.content-scroll').evaluate(e=>{const r=e.querySelector('.dental-viewport').getBoundingClientRect(),c=e.getBoundingClientRect();e.scrollTop+=r.top+r.height/2-c.top-c.height/2;});
  const rect=await canvas.boundingBox(),before=await camera();
  await page.mouse.move(rect.x+rect.width*.35,rect.y+rect.height*.5);await page.mouse.down();await page.mouse.move(rect.x+rect.width*.6,rect.y+rect.height*.5,{steps:12});await page.mouse.up();
  check(width+' pointer rotation retained',JSON.stringify(await camera())!==JSON.stringify(before));
  await reset.click();await page.waitForTimeout(150);
  await page.mouse.move(rect.x+rect.width*.45,rect.y+rect.height*.5);await page.mouse.wheel(0,-160);await page.waitForTimeout(180);
  check(width+' wheel zoom retained',JSON.stringify(await camera())!==JSON.stringify(before));
  for(const [region,count]of [['upper',16],['lower',16],['anterior',12],['posterior',20],['all',32]]){
   await page.selectOption('[data-dental-region]',region);check(`${width} ${region} filter`,await model(()=>window.__lite.model.teeth.filter(e=>!e.tooth.primary&&e.visible).length)===count);
  }
  await page.locator('[data-dental-jaw]').press('End');check(`${width} jaw`,Math.abs(await model(()=>window.__lite.model.lowerGroup.rotation.x)-24*Math.PI/180)<1e-6);
  await page.locator('[data-dental-control=reset]').click();await page.waitForTimeout(120);check(`${width} reset exact pose and jaw`,(await camera()).every((v,i)=>Math.abs(v-before[i])<1e-6)&&await page.locator('[data-dental-jaw]').inputValue()==='25');
  await page.selectOption('#tooth-picker','26');await page.locator('[role=dialog]').waitFor();check(`${width} FDI/name/Universal/Palmer dialog`,(await page.locator('[role=dialog]').innerText()).includes('Universal 14')&&(await page.locator('[role=dialog]').innerText()).includes('Palmer'));
  await page.keyboard.press('Escape');await page.locator('[data-dental-capture]').click();await page.locator('[role=dialog] img').waitFor();check(`${width} synchronous PNG capture`,(await page.locator('[role=dialog] img').getAttribute('src')).startsWith('data:image/png;base64,'));await page.keyboard.press('Escape');
  await page.locator('.content-scroll').evaluate(e=>e.scrollTop=0);await page.screenshot({path:out+`health-${width}.png`});
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base+'?app=1#health');await ready();
 await selectMember('chen');await ready();check('No-record member remains unknown',await model(()=>Object.values(window.__careSnapshot.teeth).every(v=>v===null)&&window.__lite.model.teeth.every(e=>e.plaque===0)));
 await selectMember('you');check('Child stays20-position2D',await page.locator('.tooth').count()===20&&await page.locator('.dental-frame').count()===0);await page.screenshot({path:out+'child.png'});
 await selectMember('lin');await ready();await page.locator('.bottom-nav [data-route=archive]').click();await page.locator('.record-mobile [data-record="lin-1"]').click();await ready();check('History uses its own saved demo record',await model(()=>window.__careSnapshot.id==='lin/lin-1'&&window.__lite.plaque.getFDI(16)===.13));
 await page.locator('.bottom-nav [data-route=health]').click();await ready();check('Navigation restores latest record',await model(()=>window.__careSnapshot.id==='lin/lin-0'&&window.__lite.plaque.getFDI(16)===.12));
 // A real surface hit must open the host detail dialog.
 const canvas=page.frameLocator('.dental-frame').locator('canvas');await canvas.scrollIntoViewIfNeeded();
 const point=await model(()=>{const m=window.__lite,mesh=m.model.teeth.find(e=>e.fdi===11).layerMeshes.enamel;mesh.geometry.computeBoundingSphere();mesh.updateWorldMatrix(true,false);const v=mesh.localToWorld(mesh.geometry.boundingSphere.center.clone()).project(m.viewer.camera),c=document.querySelector('canvas');return{x:(v.x+1)*c.clientWidth/2,y:(1-v.y)*c.clientHeight/2};});
 await canvas.click({position:point});await page.locator('[role=dialog]').waitFor();check('Real pointer selection reaches platform dialog',(await page.locator('[role=dialog]').innerText()).includes('Universal'));await page.keyboard.press('Escape');
 await page.goto(base+'?rev=stage3C_v1.3');await page.setViewportSize({width:1920,height:1080});await page.selectOption('#page-picker','health');
 for(const side of ['desktop','mobile'])await page.frameLocator('.'+side+'-frame').locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:45000});
 check('Full-platform dual workbench has two current models',await page.frameLocator('.desktop-frame').frameLocator('.dental-frame').locator('body').evaluate(()=>window.__lite.ready)&&await page.frameLocator('.mobile-frame').frameLocator('.dental-frame').locator('body').evaluate(()=>window.__lite.ready));await page.screenshot({path:out+'platform-both.png',fullPage:true});
 check('No legacy dental GLB requests',!requests.some(u=>/dentalvista\.glb|dental\/viewer\/embed\.js/.test(u)));
 check('No uncaught errors',errors.length===0,errors);
 return {version:'stage3C_v1.3',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors};
}
