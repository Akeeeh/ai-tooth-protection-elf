async(page)=>{
const results=[],errors=[],warnings=[],requests=[],out='output/stage4_v1.0/';
const check=(name,pass,detail)=>{results.push({name,pass:!!pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['warning','error'].includes(m.type()))warnings.push(m.text());});page.on('request',r=>requests.push(r.url()));
const ready=()=>page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
const click=a=>page.locator('[data-action="'+a+'"]').click();
const next=()=>click('scan-next');
async function complete(){for(let i=0;i<3;i++)await next();await next();await page.locator('[aria-busy=false]').waitFor();await next();await next();await ready();}
try{
await page.setViewportSize({width:390,height:844});
await page.goto('http://127.0.0.1:4215/design_preview/index.html?app=1#home');await page.reload();
await page.locator('.model-stage[data-model-state=ready]').waitFor({timeout:60000});check('home real toothbrush ready',true);
await click('brush-start');await click('brush-toggle');await page.waitForTimeout(1150);await click('brush-toggle');
const paused=await page.locator('#brush-clock').innerText();await page.waitForTimeout(1100);check('brushing starts and pauses local countdown',paused!=='02:00'&&await page.locator('#brush-clock').innerText()===paused);
check('clean progress displayed',Number(await page.locator('#clean-progress').getAttribute('value'))>0);
await page.screenshot({path:out+'brushing-390.png'});await click('brush-end');
check('ending enters device check',await page.locator('.step-count').innerText()==='第 1 / 6 步');
await complete();check('all six steps generate a pending result',await page.locator('.stage4-tooth').count()===32&&await page.locator('[data-action=save-result]').count()===1);
const recordId=await page.locator('.stage4-result code').innerText();
check('same draft applied to 3D with null/zero separation',await page.frameLocator('.dental-frame').locator('body').evaluate((body,id)=>{const s=window.__careSnapshot;return s.id==='lin/permanent/'+id&&s.teeth[18]===null&&s.teeth[17]===0&&s.teeth[14]===.36;},recordId));
await page.locator('[data-tooth="18"]').click();check('unknown tooth detail uses pending result',(await page.locator('[role=dialog]').innerText()).includes('未知 / 不计算'));await page.keyboard.press('Escape');
for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
 await page.setViewportSize({width,height});await page.waitForTimeout(200);
 check('result layout '+width+'x'+height,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:out+'result-'+width+'x'+height+'.png'});
}
await page.setViewportSize({width:390,height:844});await click('save-result');check('save succeeds',await page.locator('#save-status').innerText()==='本地保存成功，刷新后可在档案查看。');
await page.locator('[data-action="route:archive"]').click();check('saved result listed in archive',await page.locator('[data-record="'+recordId+'"]').count()===2);
await page.reload();await page.locator('.record-mobile [data-record="'+recordId+'"]').click();await ready();
check('reload and detail restore exact record',await page.frameLocator('.dental-frame').locator('body').evaluate((body,id)=>window.__careSnapshot.id==='lin/permanent/'+id,recordId));
await page.locator('.member-btn').click();await page.locator('[data-member=you]').click();await ready();
check('member switch clears foreign record',await page.frameLocator('.dental-frame').locator('body').evaluate((body,id)=>window.__careSnapshot.memberId==='you'&&!window.__careSnapshot.id.includes(id),recordId));
await page.goto('http://127.0.0.1:4215/design_preview/index.html?app=1#home');await page.locator('.member-btn').click();await page.locator('[data-member=you]').click();await click('scan-start');await complete();
check('child reuses verified primary model and own new data',await page.locator('.stage4-tooth').count()===20&&await page.frameLocator('.dental-frame').locator('body').evaluate(()=>window.__careSnapshot.memberId==='you'&&window.__careSnapshot.dentition==='primary'));
await page.screenshot({path:out+'child-result-390.png'});
await click('save-result');await page.locator('[data-action="route:archive"]').click();check('child archive excludes adult new record',await page.locator('[data-record="'+recordId+'"]').count()===0);
// Disconnected device must block the first step; connect through the visible Demo action.
await page.goto('http://127.0.0.1:4215/design_preview/index.html?app=1#device');await page.reload();await click('connect');
await page.locator('.bottom-nav [data-route=home]').click();await click('scan-start');
check('disconnected simulation offers connect gate',await page.locator('[data-action=scan-connect]').count()===1);await click('scan-connect');await next();check('connect resumes step progression',await page.locator('.step-count').innerText()==='第 2 / 6 步');
await click('scan-reset');check('reset returns to first step',await page.locator('.step-count').innerText()==='第 1 / 6 步');
await click('scan-cancel');check('cancel returns home',page.url().endsWith('#home'));
await page.goto('http://127.0.0.1:4215/design_preview/index.html?app=1#result');check('refresh does not resurrect unsaved draft',await page.locator('h1').innerText()==='暂无待保存的检测结果');
await page.goto('http://127.0.0.1:4215/design_preview/index.html');await page.setViewportSize({width:1920,height:1080});
check('workbench exact iframe viewports',await page.locator('.desktop-frame').evaluate(f=>f.contentWindow.innerWidth===1440&&f.contentWindow.innerHeight===900)&&await page.locator('.mobile-frame').evaluate(f=>f.contentWindow.innerWidth===390&&f.contentWindow.innerHeight===844));await page.screenshot({path:out+'workbench.png',fullPage:true});
check('no uncaught JS errors',errors.length===0,errors);check('no external service requests',requests.every(u=>u.startsWith('http://127.0.0.1:4215/')||u.startsWith('data:')||u==='about:blank'),requests.filter(u=>!u.startsWith('http://127.0.0.1:4215/')));
}catch(e){results.push({name:'browser exception',pass:false,detail:e.message});}
return {executedAt:new Date().toISOString(),passed:results.filter(r=>r.pass).length,total:results.length,results,errors,warnings};
}
