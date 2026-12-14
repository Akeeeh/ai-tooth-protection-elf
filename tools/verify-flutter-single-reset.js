async (page) => {
 const results=[],errors=[],external=[];
 const check=(name,pass,details)=>results.push({name,pass:!!pass,details});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:4180/'))external.push(r.url());});
 async function go(width,height,route='health') {
  await page.setViewportSize({width,height});
  await page.goto('http://127.0.0.1:4180/?stage3c='+Date.now()+'#/'+route);
  await page.locator('flt-glass-pane').waitFor({state:'attached'});
  const a=page.getByRole('button',{name:'Enable accessibility',exact:true});
  await a.waitFor({state:'attached',timeout:5000}).catch(()=>{});if(await a.count())await a.evaluate(e=>e.click());
 }
 async function ready() {await page.waitForFunction(()=>document.querySelector('iframe[title="成人恒牙教学模型"]')?.contentWindow.__careSnapshot?.id==='lin/lin-0');}
 const model=fn=>page.evaluate(fn);
 async function centerCanvas(canvas,width,height){
  const r=await canvas.boundingBox();
  // Scroll Flutter's parent at card padding; the model owns gestures inside canvas.
  await page.mouse.move(r.x-12,height*.5);
  await page.mouse.wheel(0,r.y+r.height*.5-height*.5);
  await page.waitForTimeout(250);
 }
 async function click(name){await page.getByRole('button',{name,exact:true}).first().click();}
 await go(390,844);await ready();
 // Test-only partial record in isolated browser storage; never edits app fixtures.
 await page.evaluate(()=>{const json=JSON.parse(localStorage.getItem('stage1b_demo_records'));const r=json.records.find(r=>r.id==='lin-0');r.teeth['26']=45;r.teeth['11']=0;r.teeth['12']=null;localStorage.setItem('stage1b_demo_records',JSON.stringify(json));});
 for(const [width,height] of [[1440,900],[390,844],[360,740],[430,932],[844,390]]) {
  await go(width,height);await ready();
  const initial=await model(()=>{const w=document.querySelector('iframe').contentWindow,m=w.__lite;return {ready:m.ready,values:w.__careSnapshot.teeth,c26:m.plaque.getFDI(26),c11:m.plaque.getFDI(11),missing:m.plaque.getFDI(51),canvas:w.document.querySelectorAll('canvas').length,adult:m.model.teeth.filter(e=>!e.tooth.primary).length,primaryHidden:m.model.teeth.filter(e=>e.tooth.primary).every(e=>{for(let n=e.node;n;n=n.parent)if(!n.visible)return true;return false;})};});
  check(`${width} ready,32 adult,hidden primary,one canvas`,initial.ready&&initial.adult===32&&initial.primaryHidden&&initial.canvas===1,initial);
  check(`${width} 45 percent -> .45,zero,unknown,unsupported`,initial.c26===.45&&initial.c11===0&&initial.values['12']===null&&initial.missing===null);
  for(const [label,count] of [['上颌',16],['下颌',16],['前牙',12],['后牙',20],['全口',32]]) {
   await page.getByRole('button',{name:/^显示范围/}).first().click();await page.getByRole('button',{name:label,exact:true}).last().click();
   await page.waitForFunction(n=>document.querySelector('iframe').contentWindow.__lite.model.teeth.filter(e=>!e.tooth.primary&&e.visible).length===n,count);
   check(`${width} ${label} ${count}`,true);
  }
  const canvas=page.frameLocator('iframe[title="成人恒牙教学模型"]').locator('canvas');
  await canvas.scrollIntoViewIfNeeded();
  await centerCanvas(canvas,width,height);
  const pose=()=>model(()=>{const m=document.querySelector('iframe').contentWindow.__lite;return [...m.viewer.camera.position.toArray(),...m.viewer.controls.target.toArray()];});
  const before=await pose(),rect=await canvas.boundingBox();
  await page.mouse.move(rect.x+rect.width*.4,rect.y+rect.height*.45);await page.mouse.down();await page.mouse.move(rect.x+rect.width*.65,rect.y+rect.height*.5,{steps:12});await page.mouse.up();
  check(`${width} pointer rotation`,JSON.stringify(before)!==JSON.stringify(await pose()));
  await click('复位视角');
  await page.waitForTimeout(200);
  const after=await pose();check(`${width} exact reset clears damping`,after.every((v,i)=>Math.abs(v-before[i])<1e-6),{before,after});
  const reset=page.getByRole('button',{name:'复位视角',exact:true}).first();
  await centerCanvas(canvas,width,height);
  const rb=await reset.boundingBox(),vb=await canvas.boundingBox();
  check(width+' single reset, no rotate/zoom buttons',await page.getByRole('button',{name:'复位视角',exact:true}).count()===1&&await page.getByRole('button',{name:/^(放大|缩小|向左旋转|向右旋转)$/}).count()===0);
  // Exact 12px visual inset is checked against Flutter render boxes in Widget tests.
  // The HTML renderer's scrolled accessibility node has an independent vertical offset.
  check(width+' reset 48px semantic target inside model',Math.abs(rb.width-48)<1&&Math.abs(rb.height-48)<1&&rb.x>=vb.x&&rb.x+rb.width<=vb.x+vb.width&&rb.y>=vb.y&&rb.y+rb.height<=vb.y+vb.height,{rb,vb});
  await page.mouse.move(vb.x+vb.width*.45,vb.y+vb.height*.5);await page.mouse.wheel(0,-160);
  await page.waitForFunction(before=>{const m=document.querySelector('iframe').contentWindow.__lite;return JSON.stringify([...m.viewer.camera.position.toArray(),...m.viewer.controls.target.toArray()])!==JSON.stringify(before);},before);
  check(width+' wheel zoom retained',JSON.stringify(await pose())!==JSON.stringify(before));
  await click('复位视角');
  await model(()=>{const w=document.querySelector('iframe').contentWindow;w.__lite.interact.select(w.__lite.model.teeth.find(e=>e.fdi===26));});
  await page.getByText('FDI 26 · 牙位详情',{exact:true}).first().waitFor();
  check(`${width} selection reaches native Flutter metadata`,await page.getByText(/Universal 14 · Palmer/).count()>0);
  await click('关闭');
  await click('清除当前显示');
  await page.waitForFunction(()=>document.querySelector('iframe').contentWindow.__lite.plaque.getFDI(26)===0);
  check(`${width} clear affects display only`,await page.evaluate(()=>JSON.parse(localStorage.getItem('stage1b_demo_records')).records.find(r=>r.id==='lin-0').teeth['26']===45));
  await click('重载并恢复记录');await ready();
  check(`${width} widget reload restores repository`,await model(()=>document.querySelector('iframe').contentWindow.__lite.plaque.getFDI(26)===.45));
  await click('截图预览');
  await page.getByText('截图已保存 · Demo',{exact:true}).first().waitFor();
  const capture=await page.evaluate(()=>JSON.parse(localStorage.getItem('stage3c_dental_captures')).captures[0]);
  check(`${width} synchronous PNG bridge saved with identity`,capture.png.startsWith('data:image/png;base64,')&&capture.memberId==='lin'&&capture.recordId==='lin-0'&&!!capture.detectedAt);
  await click('关闭');await click('查看已保存截图');await page.getByText('已保存的模型截图',{exact:true}).first().waitFor();check(`${width} saved capture retrievable`,true);await click('关闭');
  await canvas.scrollIntoViewIfNeeded();await page.screenshot({path:`output/stage3C_v1.3/flutter-${width}.png`});
 }
 // Once bundled assets are loaded, reset/replay/capture need no network.
 await page.context().setOffline(true);
 await click('重载并恢复记录');await ready();
 check('model reload works with network offline',await model(()=>document.querySelector('iframe').contentWindow.__lite.plaque.getFDI(26)===.45));
 await page.context().setOffline(false);
 await go(390,844);await ready();await click('查看已保存截图');await page.getByText('已保存的模型截图',{exact:true}).first().waitFor();check('full app reload preserves capture and record',true);await click('关闭');
 // Member isolation and child fallback through real Flutter controls.
 await page.waitForTimeout(350);await page.mouse.click(328,38);
 await click('陈宇');
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow.__careSnapshot?.id==='chen/unknown');
 check('unobserved member not filled with measured zeros',await model(()=>Object.values(document.querySelector('iframe').contentWindow.__careSnapshot.teeth).every(v=>v===null)));
 await click('查看已保存截图');await page.getByText('当前成员、当前记录还没有已保存截图。',{exact:true}).first().waitFor();check('capture never crosses members',true);await click('关闭');
 await page.waitForTimeout(350);await page.mouse.click(328,38);await click('悠悠');
 await page.getByText('乳牙 · 20 牙位二维示意',{exact:true}).first().waitFor();
 check('child uses 2D and no adult WebGL scene',await page.locator('iframe').count()===0);await page.screenshot({path:'output/stage3C_v1.3/flutter-child.png'});
 await go(1440,900,'home');
 await page.waitForFunction(()=>document.querySelector('iframe')?.contentDocument.querySelector('.model-stage')?.dataset.modelState==='ready');check('existing toothbrush still loads',true);
 check('no uncaught browser errors',errors.length===0,errors);check('no external runtime requests',external.length===0,external);
 return {version:'stage3C_v1.3',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors};
}



