async(page)=>{
 const out='output/stage3D_v1.1/',results=[];
 // This is the actual compatibility expression shipped in stage3D_v1.0.
 const oldCheck="(function(){try{new Function('return window.__lite?.ready');const c=document.querySelector('canvas');return c?!!(c.getContext('webgl2')||c.getContext('webgl')):typeof WebGL2RenderingContext==='function';}catch(e){return false;}})()";
 await page.setViewportSize({width:390,height:844});
 let unblock;const hold=new Promise(resolve=>unblock=resolve);
 await page.route('**/assembled-runtime.glb',async route=>{await hold;await route.continue();});
 await page.goto('http://127.0.0.1:4180/assets/assets/web/toothbrush/index.html',{waitUntil:'domcontentloaded'});
 const loading=await page.locator('.model-stage').getAttribute('data-model-state');
 const compatible=await page.evaluate(s=>(0,eval)(s),oldCheck);
 unblock();
 await page.waitForFunction(()=>document.querySelector('.model-stage').dataset.modelState==='error');
 results.push({name:'old check reports compatible while brush renderer then fails',pass:loading==='loading'&&compatible===true,
  observed:await page.locator('.model-stage').getAttribute('data-model-state')});
 results.push({name:'old check reserves display canvas as WebGL2',pass:await page.evaluate(()=>{
   const c=document.querySelector('.model-stage canvas');return !!c.getContext('webgl2')&&c.getContext('webgl')===null;
 })});
 await page.screenshot({path:out+'brush-before.png'});
 await page.unroute('**/assembled-runtime.glb');
 return {executedAt:new Date().toISOString(),results,passed:results.filter(r=>r.pass).length,total:results.length};
}
