async(page)=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>{
  const p=window.__brushProbe={frames:[],copies:[],current:null,errors:0};
  const proto=WebGLRenderingContext.prototype;
  const clear=proto.clear,draw=proto.drawElements,arrays=proto.drawArrays,error=proto.getError,copy=CanvasRenderingContext2D.prototype.drawImage;
  proto.clear=function(...args){if(p.current?.calls)p.frames.push(p.current);p.current={start:performance.now(),calls:0,triangles:0,submitMs:0};return clear.apply(this,args);};
  proto.drawElements=function(mode,count,...args){const r=draw.call(this,mode,count,...args);if(p.current){p.current.calls++;p.current.triangles+=count/3;p.current.submitMs=performance.now()-p.current.start;}return r;};
  proto.drawArrays=function(mode,first,count){const r=arrays.call(this,mode,first,count);if(p.current){p.current.calls++;p.current.triangles+=count/3;p.current.submitMs=performance.now()-p.current.start;}return r;};
  proto.getError=function(...args){p.errors++;return error.apply(this,args);};
  CanvasRenderingContext2D.prototype.drawImage=function(...args){const start=performance.now(),r=copy.apply(this,args);if(args[0] instanceof HTMLCanvasElement)p.copies.push(performance.now()-start);return r;};
 });
 const start=Date.now();await page.goto('http://127.0.0.1:4196/design_preview/index.html?app=1&bench='+Date.now()+'#home');
 const stage=page.locator('.model-stage[data-model-state=ready]');await stage.waitFor({timeout:60000});
 const loaded=Date.now()-start,canvas=stage.locator('canvas:not(.model-reflection)');await canvas.scrollIntoViewIfNeeded();
 const result=await canvas.evaluate(async c=>{
  c.focus();window.__brushProbe.frames=[];window.__brushProbe.copies=[];window.__brushProbe.errors=0;
  const intervals=[];let last=performance.now();
  for(let i=0;i<60;i++){c.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const now=performance.now();intervals.push(now-last);last=now;}
  const p=window.__brushProbe;if(p.current?.calls)p.frames.push(p.current);
  const mean=a=>a.reduce((n,v)=>n+v,0)/Math.max(a.length,1),samples=p.frames.slice(3);
  const gl=c.getContext('webgl'),ext=gl.getExtension('WEBGL_debug_renderer_info');
  return {sampleFrames:samples.length,drawCallsPerFrame:mean(samples.map(f=>f.calls)),trianglesPerFrame:mean(samples.map(f=>f.triangles)),cpuSubmitMs:mean(samples.map(f=>f.submitMs)),copyCount:p.copies.length,copyMeanMs:mean(p.copies),synchronousErrorQueries:p.errors,twoRafIntervalMs:mean(intervals.slice(3)),backingSize:[c.width,c.height],renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unavailable',yaw:Number(c.closest('.model-stage').dataset.modelYaw)};
 });
 return {measuredAt:new Date().toISOString(),initialPageAndReadyMs:loaded,environment:'isolated desktop Chrome; not Mate70; instrumented CPU submission, not GPU frame time/FPS',...result};
}
