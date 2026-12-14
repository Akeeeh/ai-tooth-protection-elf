async(page)=>{
 const checkScript=__BRUSH_CHECK__,results=[],errors=[];
 const check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  window.__canvasRequests=[];const original=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,...args){
   if(this.matches('.model-stage>canvas:not(.model-reflection)'))window.__canvasRequests.push(type);
   return original.call(this,type,...args);
  };
 });
 await page.setViewportSize({width:390,height:844});
 let unblock;const hold=new Promise(resolve=>unblock=resolve);
 await page.route('**/assembled-runtime.glb',async route=>{await hold;await route.continue();});
 await page.goto('http://127.0.0.1:4180/assets/assets/web/toothbrush/index.html',{waitUntil:'domcontentloaded'});
 check('native check accepts supported browser',await page.evaluate(s=>(0,eval)(s),checkScript));
 check('native check never reserves display canvas',await page.evaluate(()=>window.__canvasRequests.length===0));
 unblock();await page.waitForFunction(()=>document.querySelector('.model-stage').dataset.modelState==='ready');
 check('real brush GLB initializes57 draw batches',await page.locator('.model-stage').getAttribute('data-primitives')==='57');
 check('renderer requests WebGL1',await page.evaluate(()=>window.__canvasRequests[0]==='webgl'));
 check('GPU renders nonblank pixels',await page.evaluate(()=>{
  const c=document.querySelector('.model-stage>canvas'),g=c.getContext('webgl');
  const bytes=new Uint8Array(c.width*c.height*4);g.readPixels(0,0,c.width,c.height,g.RGBA,g.UNSIGNED_BYTE,bytes);
  return bytes.some((v,i)=>i%4===3&&v>0);
 }));
 const canvas=page.locator('.model-stage>canvas:not(.model-reflection)');
 const before=await page.locator('.model-stage').getAttribute('data-model-yaw');
 const r=await canvas.boundingBox();await page.mouse.move(r.x+r.width*.4,r.y+r.height*.5);await page.mouse.down();await page.mouse.move(r.x+r.width*.7,r.y+r.height*.5,{steps:10});await page.mouse.up();
 check('brush pointer rotation retained',await page.locator('.model-stage').getAttribute('data-model-yaw')!==before);
 await canvas.press('Home');await page.screenshot({path:'output/stage3D_v1.1/brush-after.png'});
 check('no uncaught renderer errors',errors.length===0,errors);
 await page.unroute('**/assembled-runtime.glb');
 return {executedAt:new Date().toISOString(),results,passed:results.filter(r=>r.pass).length,total:results.length,errors};
}
