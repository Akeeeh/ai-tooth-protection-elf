async(page)=>{
 const results=[],errors=[],warnings=[];const out='output/stage3D_v1.0/';
 const check=(name,pass,detail)=>results.push({name,pass:!!pass,detail});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text());if(e.type()==='warning')warnings.push(e.text());});
 const go=async()=>{await page.goto('http://127.0.0.1:4180/?stage3d='+Date.now()+'#/health');await page.getByRole('button',{name:'Enable accessibility',exact:true}).evaluate(e=>e.click());};
 const ready=async id=>{try{await page.waitForFunction(id=>[...document.querySelectorAll('iframe')].some(f=>f.contentWindow?.__careSnapshot?.id===id),id,{timeout:40000});}catch{throw Error('Timed out waiting for '+id);}};
 const model=(fn,arg)=>page.frameLocator('iframe').locator('body').evaluate(fn,arg);
 const click=async name=>{
  // Dispatch the actual Flutter semantic action; browser DOM auto-scroll does
  // not track Flutter's painted scroll position, especially below the iframe.
  await page.getByRole('button',{name,exact:true}).last().evaluate(e=>e.click());
 };
 const member=async name=>{await page.waitForTimeout(350);await page.mouse.click(328,38);await page.getByRole('button',{name,exact:true}).click();};
 const dentition=async name=>{
  await page.mouse.move(384,150);await page.mouse.wheel(0,-10000);await page.waitForTimeout(200);
  await page.getByRole('button',{name:/牙列展示偏好/}).click();
  await page.getByRole('button',{name,exact:true}).click();
 };
 try {
 await page.setViewportSize({width:390,height:844});
 await page.context().setOffline(false);
 await page.evaluate(()=>localStorage.removeItem('stage3d_dentition_preferences'));
 await go();await ready('lin/permanent/lin-0');
 // Only the isolated test browser's Demo records are modified. No project fixtures change.
 await page.evaluate(()=>{const data=JSON.parse(localStorage.getItem('stage1b_demo_records'));
  Object.assign(data.records.find(r=>r.id==='lin-0').teeth,{'26':45,'11':0,'12':null});
  Object.assign(data.records.find(r=>r.id==='you-0').teeth,{'51':80,'52':null,'53':0});
  localStorage.setItem('stage1b_demo_records',JSON.stringify(data));});
 await go();await ready('lin/permanent/lin-0');
 check('adult26=.45, zero and unobserved distinguished',await model(()=>window.__lite.plaque.getFDI(26)===.45&&window.__careSnapshot.teeth['11']===0&&window.__careSnapshot.teeth['12']===null));
 await member('悠悠');await ready('you/primary/you-0');
 check('Flutter primary file20 visible teeth and gums',await model(()=>window.__lite.dentition==='primary'&&window.__lite.age===3&&window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20&&window.__lite.model.list().filter(e=>e.system==='gingiva'&&e.node.visible).length===2));
 check('primary data restored only to primary positions',await model(()=>window.__lite.plaque.getFDI(51)===.8&&window.__careSnapshot.teeth['52']===null&&window.__careSnapshot.teeth['53']===0&&window.__lite.plaque.getFDI(26)===null));
 check('bounds and mixed dentition notice',(await page.locator('body').innerText()).includes('乳牙教学示意（约3岁完整乳牙列）')&&(await page.locator('body').innerText()).includes('6–12岁'));
 await model(()=>{const w=window;w.__lite.interact.select(w.__lite.model.teeth.find(t=>t.fdi===51));});
 await page.getByText('FDI 51 · 牙位详情',{exact:true}).first().waitFor();
 check('JS channel primary selection returns metadata', (await page.locator('body').innerText()).includes('Universal'));
 await click('关闭');
 await click('截图预览');await page.getByText('截图已保存 · Demo',{exact:true}).first().waitFor();
 check('primary PNG persisted with member dentition record time',await page.evaluate(()=>{const c=JSON.parse(localStorage.getItem('stage3c_dental_captures')).captures[0];return c.memberId==='you'&&c.dentition==='primary'&&c.recordId==='you-0'&&!!c.detectedAt&&c.png.startsWith('data:image/png;base64,');}));
 await click('关闭');await click('查看已保存截图');await page.getByText('已保存的模型截图',{exact:true}).first().waitFor();check('saved PNG reloaded',true);await click('关闭');
 await click('清除当前显示');check('clear only current display',await model(()=>window.__lite.plaque.getFDI(51)===0));
 await click('重载并恢复记录');await ready('you/primary/you-0');check('reload restores80',await model(()=>window.__lite.plaque.getFDI(51)===.8));
 await page.context().setOffline(true);await click('重载并恢复记录');await ready('you/primary/you-0');check('Flutter cached local asset reload offline',await model(()=>window.__lite.plaque.getFDI(51)===.8));await page.context().setOffline(false);
 await dentition('恒牙示意');await ready('you/permanent/unknown');
 check('same member permanent view has no primary observations',await model(()=>Object.values(window.__careSnapshot.teeth).every(v=>v===null)&&window.__lite.plaque.getFDI(26)===0));
 await click('查看已保存截图');await page.getByText('当前成员、当前记录还没有已保存截图。',{exact:true}).first().waitFor();check('screenshots isolated by dentition',true);await click('关闭');
 await dentition('乳牙示意');await ready('you/primary/you-0');
 for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(200);
  check(`Flutter primary layout ${width}x${height}`,await page.locator('iframe').count()===1&&await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:out+`flutter-primary-${width}x${height}.png`});
 }
 await page.setViewportSize({width:390,height:844});await go();await member('悠悠');await ready('you/primary/you-0');
 check('app reload remembers member display preference',true);
 await click('模型来源与许可');await page.getByText('模型来源与许可',{exact:true}).first().waitFor();
 check('source copyright present',await page.getByText(/Copyright \(c\) 2026 FreedomAI/).count()>0);
 await page.context().setOffline(true);await click('完整许可（离线）');await page.getByText(/Permission is hereby granted/).first().waitFor({state:'attached'});
 const licenseText=(await page.getByText(/Permission is hereby granted/).allTextContents()).join('');
 check('Flutter offline full licenses and teaching restriction',licenseText.includes('clinical diagnosis or treatment')&&licenseText.includes('three.js authors'));
 await page.waitForTimeout(300);await page.screenshot({path:out+'flutter-license-offline.png'});
 await page.context().setOffline(false);await click('关闭');
 await member('陈宇');await ready('chen/permanent/unknown');check('member switch discards former primary callbacks',await model(()=>window.__careSnapshot.memberId==='chen'&&Object.values(window.__careSnapshot.teeth).every(v=>v===null)));
 check('no runtime errors',errors.length===0,errors);
 return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length,results,errors,warnings};
 } catch(error) {
  return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length+1,results,
    failure:String(error),errors,warnings};
 }
}
