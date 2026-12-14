async(page)=>{
 const results=[];const check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 async function go(route,width=390,height=844){
  await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:4180/?acceptance=stage3C_v1.2&audit='+Date.now()+'#/'+route);
  await page.locator('flt-glass-pane').waitFor({state:'attached'});
  const a=page.getByRole('button',{name:'Enable accessibility',exact:true});await a.waitFor({state:'attached',timeout:5000}).catch(()=>{});if(await a.count())await a.evaluate(e=>e.click());
  if(route==='health')await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow.__careSnapshot?.id==='lin/lin-0');
 }
 const pose=()=>page.evaluate(()=>document.querySelector('iframe').contentWindow.__lite.viewer.camera.position.toArray());
 const button=name=>page.getByRole('button',{name,exact:true}).first();
 await go('health');
 await button('向左旋转').click();await page.waitForFunction(()=>document.querySelector('iframe').contentWindow.__lite.viewer.camera.position.x!==0);const left=await pose();
 await button('复位视角').click();await button('向右旋转').click();await page.waitForFunction(()=>document.querySelector('iframe').contentWindow.__lite.viewer.camera.position.x!==0);const right=await pose();
 check('Flutter left/right controls rotate in opposite directions',left[0]*right[0]<0,{left,right});await button('复位视角').click();
 await button('选择牙位查看详情').click();await page.keyboard.press('Home');for(let i=0;i<13;i++)await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');
 await page.getByText('FDI 26 · 牙位详情',{exact:true}).first().waitFor();
 check('Flutter tooth picker receives full model metadata',await page.getByText(/Universal 14 · Palmer/).count()>0);await button('关闭').click();
 for(const [width,height]of [[390,844],[360,740],[1440,900]]){
  await go('health',width,height);
  const boxes=[];for(const name of ['向左旋转','向右旋转','放大','缩小','复位视角'])boxes.push(await button(name).boundingBox());
  const c=await page.frameLocator('iframe').locator('canvas').boundingBox();
  check(`${width} toolbar precedes model`,boxes.every(b=>b.y+b.height<=c.y+1),{boxes,canvas:c});
  check(`${width} round controls keep required sizes`,boxes.every(b=>Math.abs(b.width-b.height)<1&&b.width>=56),boxes);
  if(width===390)check('390 five buttons fit one row',boxes.every(b=>Math.abs(b.y-boxes[0].y)<1),boxes);
  if(width===360)check('360 buttons wrap without shrinking',boxes[3].y>boxes[0].y,boxes);
  await page.screenshot({path:`output/stage3C_v1.2/controls-${width}.png`});
 }
 await go('profile');await button('关于此演示').click();
 await page.getByText('关于 AI 护牙精灵',{exact:true}).first().waitFor();
 check('About shows exact APK and HTML baseline',await page.getByText(/0\.3\.3\+10/).count()>0&&await page.getByText(/stage3C_v1\.1/).count()>0);
 await page.screenshot({path:'output/stage3C_v1.2/about.png'});
 return {version:'stage3C_v1.2',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
}
