async(page)=>{
 const results=[];const check=(name,pass,details)=>results.push({name,pass:!!pass,details});
 await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:4180/?extra=3c#/health');
 await page.locator('flt-glass-pane').waitFor({state:'attached'});
 const a=page.getByRole('button',{name:'Enable accessibility',exact:true});if(await a.count())await a.evaluate(e=>e.click());
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow.__careSnapshot?.id==='lin/lin-0');
 const evaluate=fn=>page.evaluate(fn);
 const before=await evaluate(()=>document.querySelector('iframe').contentWindow.__lite.model.lowerGroup.rotation.x);
 const slider=page.getByRole('slider').first();await slider.focus();await slider.press('ArrowRight');
 await page.waitForFunction(v=>document.querySelector('iframe').contentWindow.__lite.model.lowerGroup.rotation.x!==v,before);
 check('Flutter jaw changes actual lower-jaw transform',true);
 const isolated=await evaluate(()=>{const m=document.querySelector('iframe').contentWindow.__lite,teeth=m.model.teeth.filter(e=>!e.tooth.primary),before=teeth.map(e=>m.plaque.getFDI(e.fdi));m.plaque.setFDI(26,.12);m.plaque.setFDI(26,.45);return m.plaque.getFDI(26)===.45&&teeth.every((e,i)=>e.fdi===26||m.plaque.getFDI(e.fdi)===before[i]);});
 check('FDI26 .45 round trip leaves all other teeth unchanged',isolated);
 const width=await evaluate(()=>{const w=document.querySelector('iframe').contentWindow;w.__resizeMarker=true;return w.document.querySelector('canvas').width;});
 await page.setViewportSize({width:430,height:932});
 await page.waitForFunction(w=>document.querySelector('iframe').contentDocument.querySelector('canvas').width!==w,width);
 check('ResizeObserver updates same scene on container change',await evaluate(()=>document.querySelector('iframe').contentWindow.__resizeMarker===true));
 const canvas=page.frameLocator('iframe').locator('canvas');await canvas.scrollIntoViewIfNeeded();
 // Project a real tooth surface into the canvas, then use a physical pointer click.
 const point=await evaluate(()=>{const w=document.querySelector('iframe').contentWindow,m=w.__lite,e=m.model.teeth.find(e=>e.fdi===11),mesh=e.layerMeshes.enamel;mesh.geometry.computeBoundingSphere();mesh.updateWorldMatrix(true,false);const p=mesh.localToWorld(mesh.geometry.boundingSphere.center.clone()).project(m.viewer.camera),c=w.document.querySelector('canvas');return {x:(p.x+1)*c.clientWidth/2,y:(1-p.y)*c.clientHeight/2};});
 await canvas.click({position:point});
 await page.getByText(/FDI \d+ · 牙位详情/).first().waitFor();check('real pointer tooth selection opens Flutter detail',true);
 await page.getByRole('button',{name:'关闭',exact:true}).first().click();
 await page.goto('http://127.0.0.1:4189/design_preview/stage3c.html');
 await page.getByRole('button',{name:/电脑预览/}).click();
 check('workbench desktop size 1440x900',await page.locator('iframe[data-size=desktop]').evaluate(e=>e.clientWidth===1440&&e.clientHeight===900));
 await page.getByRole('button',{name:/手机预览/}).click();
 check('workbench mobile size 390x844',await page.locator('iframe[data-size=mobile]').evaluate(e=>e.clientWidth===390&&e.clientHeight===844));
 await page.getByRole('button',{name:'并排预览',exact:true}).click();
 check('workbench both previews visible',await page.locator('#workbench>iframe:visible').count()===2);
 return {passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
}
