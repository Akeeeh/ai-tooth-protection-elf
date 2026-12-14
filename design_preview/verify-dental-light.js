/* Prevent broad dark-gray enamel from returning; validate the actual rendered pixels. */
async(page)=>{
 const base='http://127.0.0.1:4173/design_preview/index.html',results=[],errors=[],external=[];
 const check=(name,pass,details)=>results.push({name,pass:!!pass,...(details?{details}: {})});
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/')&&!r.url().startsWith('data:'))external.push(r.url());});
 const ready=()=>page.locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});
 const scene=(fn,arg)=>page.frameLocator('.dental-frame').locator('body').evaluate(fn,arg);
 await page.goto(base+'?verify=lighting');const revision=await page.locator('meta[name="preview-revision"]').getAttribute('content');
 const out='output/web-versions/'+revision+'/lighting/';
 for(const width of[390,1440]){
  await page.setViewportSize({width,height:width===390?844:900});await page.goto(base+'?app=1&rev='+revision+'#health');await page.reload();await ready();
  check(`${width} host revision is current`,await page.locator('html').getAttribute('data-preview-revision')===revision);
  check(`${width} iframe and JS have current resource revision`,await scene((body,r)=>{return window.__dentalEmbed.getDiagnostics().revision===r&&new URL(location.href).searchParams.get('v')===r&&new URL(document.scripts[0].src).searchParams.get('v')===r;},revision));
  for(const turns of[0,4,-4]){
   const info=await scene(async()=>{
    const a=window.__dentalEmbed,original=a.getSnapshot(),c=document.querySelector('canvas'),gl=c.getContext('webgl'),r=c.getBoundingClientRect();
    // Coverage zero isolates enamel lighting; no host data or records are changed.
    a.applySnapshot({...original,teeth:original.teeth.map(t=>({...t,coverage:0}))});await new Promise(requestAnimationFrame);a.capture();
    const pixels=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    const values=[];for(let y=1;y<20;y++)for(let x=1;x<20;x++){
     const sx=r.width*x/20,sy=r.height*y/20,id=a.pick(sx,sy);if(!id)continue;
     // IDs at MSAA boundaries blend between gum and teeth; keep interior samples only.
     const inset=2*r.width/c.width;
     if(![[inset,0],[-inset,0],[0,inset],[0,-inset]].every(([dx,dy])=>a.pick(sx+dx,sy+dy)===id))continue;
     const ix=Math.floor(sx/r.width*c.width),iy=Math.floor((r.height-sy)/r.height*c.height),i=(iy*c.width+ix)*4,rgb=[pixels[i],pixels[i+1],pixels[i+2]];
     // Exclude anti-aliased silhouettes and pink gingiva boundary blends.
     if(pixels[i+3]!==255||Math.max(...rgb)-Math.min(...rgb)>12)continue;
     values.push(.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]);
    }
    a.applySnapshot(original);values.sort((a,b)=>a-b);
    return {sampleCount:values.length,min:values[0],median:values[Math.floor(values.length/2)],snapshotRestored:JSON.stringify(original)===JSON.stringify(a.getSnapshot())};
   });
   check(`${width} angle ${turns} tooth surface is ivory rather than gray`,info.sampleCount>=3&&info.min>=225&&info.median>=233,info);
   check(`${width} angle ${turns} record data remains unchanged`,info.snapshotRestored);
   await page.screenshot({path:out+`${width}-angle-${turns}.png`});
   await scene(()=>window.__dentalEmbed.reset());
   if(turns===0){for(let i=0;i<4;i++)await page.locator('[data-dental-control="right"]').click();}
   if(turns===4){for(let i=0;i<4;i++)await page.locator('[data-dental-control="left"]').click();}
  }
 }
 await page.goto(base+'?rev='+revision);await page.setViewportSize({width:1920,height:1080});await page.selectOption('#page-picker','health');
 for(const side of['desktop','mobile']){
  const frame=page.frameLocator('.'+side+'-frame');await frame.locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});
  check(`Workbench ${side} loads the current model revision`,await frame.locator('html').getAttribute('data-preview-revision')===revision&&await frame.frameLocator('.dental-frame').locator('body').evaluate(()=>window.__dentalEmbed.getDiagnostics().revision)===revision);
 }
 await page.screenshot({path:out+'workbench.png'});check('No uncaught page errors',errors.length===0,errors);check('No external network requests',external.length===0,external);
 return{date:'2026-12-03',revision,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass).length,results,errors,external};
}
