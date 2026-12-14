async(page)=>{
 const results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 const check=(name,pass,detail)=>{results.push({name,pass:!!pass,detail});if(!pass)console.log('FAIL '+name+' '+JSON.stringify(detail));};
 const cases=[[1440,900],[390,844],[360,740],[430,932],[844,390]];
 for(const type of ['html','flutter'])for(const [w,h]of cases){
 await page.setViewportSize({width:w,height:h});await page.goto(type==='html'?'http://127.0.0.1:4178/design_preview/index.html?app=1&rev=stage1A-2_v1.8#home':'http://127.0.0.1:4180/?v=stage1B_v1.4#/home');
 const host=type==='html'?page:page.frameLocator('iframe[title="真实牙刷 GLB 模型"]');
 await host.locator('.model-stage[data-model-state="ready"]').waitFor({timeout:45000});
 await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
 await host.locator('.model-stage').evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
 const info=await host.locator('.model-stage').evaluate(stage=>{
  const main=stage.querySelector('canvas:not(.model-reflection)'),reflection=stage.querySelector('.model-reflection'),base=stage.querySelector('.model-base'),s=stage.getBoundingClientRect(),b=base.getBoundingClientRect(),gl=main.getContext('webgl');
  const pixels=new Uint8Array(main.width*main.height*4);gl.readPixels(0,0,main.width,main.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);let minX=main.width,maxX=0,minY=main.height,maxY=0;
  for(let y=0;y<main.height;y+=2)for(let x=0;x<main.width;x+=2)if(pixels[(y*main.width+x)*4+3]>64){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
  const r=reflection.getContext('2d').getImageData(0,0,reflection.width,reflection.height).data;let nonzero=0;for(let i=3;i<r.length;i+=4)if(r[i]>4)nonzero++;
  return{background:getComputedStyle(stage).backgroundColor,mainWidth:main.width,mainHeight:main.height,modelBox:{left:minX/main.width,right:maxX/main.width,top:1-maxY/main.height,bottom:1-minY/main.height},ringRatio:b.width/b.height,ringCenterError:Math.abs((b.left+b.width/2)-(s.left+s.width/2)),ringY:(b.top+b.height/2-s.top)/s.height,reflectionPixels:nonzero,overlayHitTest:getComputedStyle(base).pointerEvents==='none'&&getComputedStyle(reflection).pointerEvents==='none',primitives:stage.dataset.primitives,hasLabel:!!stage.querySelector('.model-label'),height:s.height};
 });
 const tag=type+' '+w;
 check(tag+' real model',info.primitives==='483'&&info.mainHeight>0);
 check(tag+' seamless color',info.background==='rgb(241, 248, 242)'&&!info.hasLabel);
 check(tag+' centered with breathing room',Math.abs((info.modelBox.left+info.modelBox.right)/2-.5)<.09&&info.modelBox.top>=.035&&info.modelBox.bottom<=.8,info.modelBox);
 check(tag+' flat centered glowing base',info.ringRatio>4&&info.ringCenterError<1&&info.ringY>.8&&info.ringY<.82,info);
 check(tag+' live reflection and safe overlays',info.reflectionPixels>50&&info.overlayHitTest,{pixels:info.reflectionPixels});
 if(type==='html')check(tag+' same card surface',await page.locator('.home-hero').evaluate(e=>{const s=getComputedStyle(e);return s.backgroundColor===getComputedStyle(e.querySelector('.model-stage')).backgroundColor&&s.borderTopWidth==='0px'&&s.boxShadow==='none';}));
 await page.screenshot({path:'output/stage1B_v1.4/'+type+'-home-'+w+'.png'});
 if(w===390){
 const canvas=host.locator('canvas:not(.model-reflection)'),mirror=host.locator('.model-reflection');await canvas.scrollIntoViewIfNeeded();const before=await canvas.evaluate(c=>c.toDataURL()),reflectionBefore=await mirror.evaluate(c=>c.toDataURL());
 const rect=await canvas.boundingBox();await page.mouse.move(rect.x+rect.width*.35,rect.y+rect.height*.5);await page.mouse.down();await page.mouse.move(rect.x+rect.width*.65,rect.y+rect.height*.5,{steps:10});await page.mouse.up();await page.waitForTimeout(100);
 check(tag+' pointer rotation updates model and reflection',before!==await canvas.evaluate(c=>c.toDataURL())&&reflectionBefore!==await mirror.evaluate(c=>c.toDataURL()));
 await canvas.focus();await page.keyboard.press('Home');await page.waitForTimeout(100);check(tag+' Home restores upright default',before===await canvas.evaluate(c=>c.toDataURL()));
 const keyBefore=await canvas.evaluate(c=>c.toDataURL());await canvas.focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(100);check(tag+' keyboard still rotates',keyBefore!==await canvas.evaluate(c=>c.toDataURL()));
 }
 }
 for(const type of ['html','flutter']){
 await page.setViewportSize({width:390,height:844});await page.goto(type==='html'?'http://127.0.0.1:4178/design_preview/index.html?app=1#device':'http://127.0.0.1:4180/?v=stage1B_v1.4#/devices');
 const host=type==='html'?page:page.frameLocator('iframe[title="真实牙刷 GLB 模型"]');await host.locator('.model-stage[data-model-state="ready"]').waitFor({timeout:45000});check(type+' device shares new showcase',await host.locator('.model-base').count()===1&&await host.locator('.model-reflection').count()===1);await page.screenshot({path:'output/stage1B_v1.4/'+type+'-device-390.png'});
 }
 check('No uncaught page errors',errors.length===0,errors);return{date:'2026-12-05',version:'stage1B_v1.4',html:'stage1A-2_v1.8',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors};
}