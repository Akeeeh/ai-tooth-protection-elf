/* Stage3B integration: actual GPU pixels, pointer/touch input, bounds and honest failures. */
async(page)=>{
 await page.unroute('**/assembled.glb');
 const types=['html'],out='output/stage3B_v1.1/',results=[],errors=[];
 const check=(name,pass,detail)=>{results.push({name,pass:!!pass,...detail!==undefined?{detail}:{}});};
 page.on('pageerror',e=>errors.push(e.message));
 const url=type=>type==='html'?'http://127.0.0.1:4186/design_preview/index.html?app=1&rev=stage3B_v1.1#home':'http://127.0.0.1:4180/?rev=stage3B_v1.1#/home';
 const expected=['今日刷牙','本周刷牙趋势','当前刷牙模式','早晚刷牙日记','刷头更换提醒','最近菌斑摘要','牙齿健康','AI 口腔助手'];
 for(const type of types){
  for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[844,390]]){
   await page.setViewportSize({width,height});await page.goto(url(type));
   const host=type==='html'?page:page.frameLocator('iframe[title="真实牙刷 GLB 模型"]');
   await host.locator('.model-stage[data-model-state="ready"]').waitFor({timeout:45000});
   const stage=host.locator('.model-stage'),canvas=stage.locator('canvas:not(.model-reflection)');
   await canvas.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const pixels=()=>canvas.evaluate(c=>c.toDataURL()),state=()=>stage.evaluate(s=>({zoom:Number(s.dataset.modelZoom),yaw:Number(s.dataset.modelYaw),primitives:Number(s.dataset.primitives)}));
   check(type+' '+width+' loads real 483-primitive GLB',(await state()).primitives===483);
   await canvas.scrollIntoViewIfNeeded();const initial=await pixels(),r=await canvas.boundingBox();
   await page.mouse.move(r.x+r.width*.4,r.y+r.height*.45);await page.mouse.down();await page.mouse.move(r.x+r.width*.65,r.y+r.height*.45,{steps:10});await page.mouse.up();await page.waitForTimeout(90);
   check(type+' '+width+' pointer rotation changes pixels',initial!==await pixels()&&(await state()).yaw!==0);
   await canvas.focus();await page.keyboard.press('Home');await page.waitForTimeout(90);check(type+' '+width+' Home resets rotation and scale',initial===await pixels()&&(await state()).zoom===1);
   await canvas.focus();await page.keyboard.press('+');await page.waitForTimeout(90);check(type+' '+width+' zoom changes actual GPU pixels',initial!==await pixels()&&(await state()).zoom>1);
   for(let i=0;i<8;i++)await page.keyboard.press('+');await page.waitForTimeout(90);check(type+' '+width+' zoom-in is bounded',(await state()).zoom===1.15);
   const bounds=await canvas.evaluate(c=>{const gl=c.getContext('webgl'),p=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,p);let x0=c.width,y0=c.height,x1=0,y1=0;for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(p[(y*c.width+x)*4+3]>64){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}return{left:x0/c.width,right:x1/c.width,top:1-y1/c.height,bottom:1-y0/c.height};});
   check(type+' '+width+' largest model stays inside canvas',bounds.left>.015&&bounds.right<.985&&bounds.top>.015&&bounds.bottom<.985,bounds);
   for(let i=0;i<12;i++)await page.keyboard.press('-');await page.waitForTimeout(90);check(type+' '+width+' zoom-out is bounded',(await state()).zoom===.8);
   await canvas.dblclick({position:{x:r.width*.5,y:r.height*.45}});await page.waitForTimeout(90);check(type+' '+width+' double click restores initial pixels',initial===await pixels());
   if(width===1440||width===390)await page.screenshot({path:out+type+'-home-'+width+'.png'});
   if(type==='html'){
    const copy=await page.locator('[data-page="home"]').innerText();check('HTML '+width+' all required home sections and shortcuts exist',expected.every(t=>copy.includes(t)));
    check('HTML '+width+' member/device/connection/battery/demo visible',copy.includes('林沐')&&copy.includes('我的 AI 智能牙刷')&&copy.includes('模拟已连接')&&copy.includes('86%')&&copy.includes('Demo'));
   }
   if(width===390){
    await canvas.focus();await page.keyboard.press('Home');await page.mouse.move(r.x+r.width*.5,r.y+r.height*.45);await page.mouse.wheel(0,-150);await page.waitForTimeout(120);check(type+' wheel zoom works',(await state()).zoom>1);await page.keyboard.press('Home');
    const session=await page.context().newCDPSession(page);await session.send('Emulation.setTouchEmulationEnabled',{enabled:true});
    const center={x:r.x+r.width*.5,y:r.y+r.height*.45};
    const touches=distance=>[{id:1,x:center.x-distance,y:center.y},{id:2,x:center.x+distance,y:center.y}];
    await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touches(35)});for(let i=1;i<=5;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touches(35+i*6)});await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(150);
    check(type+' two-finger pinch enlarges actual model',(await state()).zoom>1&&initial!==await pixels());
    for(let i=0;i<2;i++){await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,...center}]});await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(70);}await page.waitForTimeout(120);
    check(type+' double touch resets model',(await state()).zoom===1&&(await state()).yaw===0);
    await session.send('Emulation.setTouchEmulationEnabled',{enabled:false});await session.detach();
   }
  }
  await page.setViewportSize({width:390,height:844});await page.route('**/assembled.glb',r=>r.abort());await page.goto(url(type));await page.reload();
  if(type==='html'){
   await page.locator('.model-stage[data-model-state="error"]').waitFor({timeout:30000});check('HTML missing model has honest error',await page.locator('.model-status').innerText());
   await page.locator('.bottom-nav [data-route="health"]').click();check('HTML navigation survives model failure',await page.locator('[data-page="health"]').count()===1);
  }else{
   await page.getByText('牙刷 3D 模型暂时无法显示',{exact:true}).first().waitFor({timeout:10000});check('Flutter failed model exits loading promptly',true);await page.screenshot({path:out+'flutter-failed-model.png'});
  }
  await page.unroute('**/assembled.glb');
 }
 check('No uncaught browser exceptions',errors.length===0,errors);
 return{version:'stage3B_v1.1',types,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors,deviceTesting:false};
}
