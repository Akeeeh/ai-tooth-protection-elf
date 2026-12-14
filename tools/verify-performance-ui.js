async(page)=>{
 const results=[],check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:4196/design_preview/index.html?app=1&check=motion#health');
 await page.locator('.dental-embed[data-dental-state=ready]').waitFor();
 const icon=page.locator('.dental-reset svg');
 const info=await icon.evaluate(s=>{const r=s.getBoundingClientRect(),b=s.parentElement.getBoundingClientRect(),p=s.querySelector('path');return {box:s.getAttribute('viewBox'),d:p.getAttribute('d'),fill:getComputedStyle(p).fill,stroke:getComputedStyle(p).stroke,width:r.width,height:r.height,dx:r.x+r.width/2-b.x-b.width/2,dy:r.y+r.height/2-b.y-b.height/2};});
 check('1024 filled reset vector centered in 28px box, deep brand green',info.box==='0 0 1024 1024'&&info.d.startsWith('M349.137455')&&info.fill==='rgb(44, 94, 64)'&&info.stroke==='none'&&info.width===28&&info.height===28&&Math.abs(info.dx)<.1&&Math.abs(info.dy)<.1,info);
 await icon.screenshot({path:'output/stage3C_v1.4/reset-html.png'});
 for(const route of ['archive','home','health']){
  // Pause in the navigation task, before shader initialization can consume its duration.
  const state=await page.evaluate(route=>{document.querySelector(`.bottom-nav [data-route=${route}]`).click();const p=document.querySelector('.page-content'),animations=p.getAnimations();for(const a of animations){a.pause();a.currentTime=110;}return {count:document.querySelectorAll('.page-content').length,opacity:getComputedStyle(p).opacity,kind:p.dataset.transition,frames:animations.flatMap(a=>a.effect.getKeyframes())};},route);
  check('single fully opaque horizontal route '+route,state.count===1&&state.opacity==='1'&&state.kind==='opaque-slide'&&state.frames.length>0&&state.frames.every(f=>f.opacity===undefined)&&state.frames[0].transform.startsWith('translateX'),state);
  await page.screenshot({path:'output/stage3C_v1.4/slide-'+route+'-mid.png'});
  await page.evaluate(()=>document.getAnimations().forEach(a=>a.finish()));
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('.bottom-nav [data-route=archive]').click();check('reduced motion does not animate pages',await page.locator('.page-content').evaluate(p=>p.getAnimations().length===0));await page.emulateMedia({reducedMotion:'no-preference'});
 return {version:'stage3C_v1.4',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
}
