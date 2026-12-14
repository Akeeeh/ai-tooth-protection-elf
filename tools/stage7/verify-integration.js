async(page)=>{
  const checks=[],errors=[];
  const check=(name,pass,detail)=>{checks.push({name,pass:!!pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
  page.on('pageerror',e=>errors.push(e.message));
  const base='http://127.0.0.1:4231/design_preview/index.html?app=1';
  const go=async route=>{await page.evaluate(r=>location.hash=r,route);await page.locator('[data-page='+route+']').waitFor();};
  const ready=()=>page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
  const model=(fn,arg)=>page.frameLocator('.dental-frame').locator('body').evaluate(fn,arg);
  const member=async id=>{await page.locator('.member-btn').click();await page.locator('[data-member='+id+']').click();await ready();};
  await page.context().setOffline(false);
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'#welcome');await page.evaluate(()=>localStorage.clear());await page.reload();
  check('Startup shows language choice and Demo',await page.locator('h1').count()===1&&(await page.locator('body').innerText()).includes('Demo'));
  await page.locator('[data-action=language-toggle]').click();
  check('English startup text renders',await page.locator('html').getAttribute('lang')==='en'&&!(await page.locator('h1').innerText()).includes('你好'));
  await page.reload();check('HTML locale persists after reload',await page.locator('html').getAttribute('lang')==='en');
  await page.locator('[data-action=language-toggle]').click();await go('login');
  await page.locator('#demo-name').fill('阶段7演示');await page.locator('#demo-consent').check();await page.locator('#login-form button[type=submit]').click();
  await page.locator('[data-page=home]').waitFor();await page.locator('.model-stage[data-model-state=ready]').waitFor({timeout:60000});
  check('Demo login reaches real brush GLB',await page.locator('.model-stage').getAttribute('data-primitives')==='57');
  check('Home states battery86 and simulated connection',await page.locator('.hero-meta').innerText().then(t=>t.includes('86%')&&t.includes('模拟已连接')));
  check('Brush-head reminder is shown as demo',await page.locator('.home-lower').innerText().then(t=>t.includes('刷头更换提醒')&&t.includes('90 天周期演示')));
  const canvas=page.locator('.model-stage>canvas:not(.model-reflection)');
  const yaw=await page.locator('.model-stage').getAttribute('data-model-yaw'),box=await canvas.boundingBox();
  await page.mouse.move(box.x+box.width*.35,box.y+box.height*.4);await page.mouse.down();await page.mouse.move(box.x+box.width*.7,box.y+box.height*.4,{steps:12});await page.mouse.up();
  check('Brush pointer rotates actual model',await page.locator('.model-stage').getAttribute('data-model-yaw')!==yaw);
  await canvas.press('Home');
  await go('device');await page.locator('[data-action=connect]').click();
  check('Device manager toggles simulated connection',(await page.locator('.device-info').innerText()).includes('模拟未连接'));
  await page.locator('[data-action=connect]').click();await go('health');await ready();
  check('Adult local __lite ready with32 crowns',await model(()=>window.__lite.ready===true&&window.__lite.model.teeth.filter(t=>!t.tooth.primary&&t.node.visible).length===32));
  check('Saved adult snapshot retains observed zero',await model(()=>Object.values(window.__careSnapshot.teeth).some(v=>v===0)));
  check('FDI adult26 and unsupported51',await model(()=>{window.__lite.plaque.setFDI(26,.45);return window.__lite.plaque.getFDI(26)===.45&&window.__lite.plaque.getFDI(51)===null;}));
  await page.locator('[data-dental-control=restore]').click();
  const snapshot=await model(()=>JSON.stringify(window.__careSnapshot));
  check('Percent is divided by100 exactly once',await model(()=>Object.entries(window.__careSnapshot.teeth).filter(([,v])=>v!==null).every(([f,v])=>Math.abs(window.__lite.plaque.getFDI(+f)-v)<1e-6)));
  await page.reload();await ready();check('Reload replays identical member and tooth snapshot',await model(()=>JSON.stringify(window.__careSnapshot))===snapshot);
  await member('you');
  check('Child uses independent20 primary model',await model(()=>window.__lite.dentition==='primary'&&window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length===20&&window.__careSnapshot.memberId==='you'));
  for(const [region,count] of [['upper',10],['lower',10],['anterior',12],['posterior',8],['all',20]]) {
    await page.selectOption('[data-dental-region]',region);
    check('Primary region '+region,await model(()=>window.__lite.model.teeth.filter(t=>t.tooth.primary&&t.node.visible).length)===count);
  }
  await page.selectOption('#tooth-picker','51');await page.locator('[role=dialog]').waitFor();
  check('Selected tooth detail includes FDI51 and metadata',(await page.locator('[role=dialog]').innerText()).includes('51')&&(await page.locator('[role=dialog]').innerText()).includes('Universal'));
  await page.keyboard.press('Escape');await member('chen');
  check('No-record member remains fully unobserved',await model(()=>window.__careSnapshot.memberId==='chen'&&Object.values(window.__careSnapshot.teeth).every(v=>v===null)));
  await member('lin');await go('trends');
  for(const days of [7,30,90]) {await page.locator('[data-range="'+days+'"]').click();check('Trend range '+days,await page.locator('[data-range="'+days+'"]').getAttribute('aria-pressed')==='true');}
  for(const [name,dentition,count] of [['牙齿牙龈','permanent',32],['牙齿乳牙','primary',20]]) {
    await page.goto('file:///F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/assets/web/dental/'+name+'_精简交互预览.html');
    await page.context().setOffline(true);await page.reload();await page.waitForFunction(()=>window.__lite?.ready===true);
    check(dentition+' single-file model works offline',await page.evaluate(({dentition,count})=>window.__lite.model.teeth.filter(t=>t.tooth.primary===(dentition==='primary')&&t.node.visible).length===count,{dentition,count}));
    await page.context().setOffline(false);
  }
  check('No uncaught runtime errors',errors.length===0,errors);
  return {executedAt:new Date().toISOString(),passed:checks.length,total:checks.length,checks,errors};
}
