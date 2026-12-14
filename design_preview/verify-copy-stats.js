// Browser checks for the two v1.5 handoff issues. The existing fixtures stay unchanged.
async(page)=>{
 const base='http://127.0.0.1:4183/design_preview/index.html',out='output/web-versions/stage1A-2_v1.10/';
 const results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 const check=(name,pass)=>results.push({name,pass:!!pass});
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:width===1440?900:844});
  await page.goto(base+'?app=1#profile');
  await page.locator('[data-action=about]').click();
  await page.getByRole('dialog').evaluate(async e=>{await Promise.all(e.getAnimations().map(a=>a.finished.catch(()=>{})));});
  const about=await page.getByRole('dialog').innerText();
  check(width+' About shows current version and pending approval',about.includes('stage1A-2_v1.10')&&about.includes('待用户视觉验收')&&about.includes('Demo / 演示数据')&&!about.includes('尚未进入'));
  check(width+' About fits viewport',await page.getByRole('dialog').evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1;}));
  await page.screenshot({path:out+'about-'+width+'.png'});
  await page.keyboard.press('Escape');
  check(width+' About closes and restores focus',await page.getByRole('dialog').count()===0&&await page.locator('[data-action=about]').evaluate(e=>e===document.activeElement));
  await page.goto(base+'?app=1#assistant');
  await page.locator('#chat-input').fill('如何查看未检测牙位？');await page.locator('#chat-form button').click();
  const reply=await page.locator('.chat-message').last().innerText();
  check(width+' assistant describes details rather than obsolete stripes',reply.includes('未检测')&&reply.includes('已检测 0%')&&reply.includes('不计入均值')&&reply.includes('正常齿色')&&!reply.includes('斜线'));
  await page.screenshot({path:out+'assistant-unknown-'+width+'.png'});
  await page.goto(base+'?app=1#archive');
  for(const [id,mean,known]of [['lin','11.6%',32],['you','10.2%',20],['chen',null,0]]){
   await page.selectOption('#archive-member',id);
   const rows=page.locator(width===1440?'.record-table tbody tr':'.record-mobile .record-item');
   if(id==='chen')check(width+' unrecorded member has no fabricated records',await rows.count()===0&&await page.locator('.empty').isVisible());
   else{
    check(width+' '+id+' latest archive mean and count',await rows.first().innerText().then(s=>s.includes(mean)&&s.includes(String(known))));
    await rows.first().locator(width===1440?'[data-record]':':scope').click();
    const stats=await page.locator('.health-stats').innerText();
    check(width+' '+id+' detail retains observed denominator',stats.includes(mean)&&stats.includes(known+' / '+known));
    if(id==='lin')await page.locator('.dental-embed[data-dental-state=ready]').waitFor();
    await page.selectOption('#tooth-picker',id==='lin'?'18':'55');
    check(width+' '+id+' measured zero is explicit',await page.getByRole('dialog').innerText().then(s=>s.includes('已检测 · 未发现菌斑')&&s.includes('0%')));
    await page.keyboard.press('Escape');await page.locator('[data-action="route:archive"]').click();
   }
  }
  await page.locator('[data-route=health]:visible').first().click();await page.locator('.dental-embed[data-dental-state=ready]').waitFor();
  const stats=await page.locator('.health-stats').innerText();
  check(width+' unrecorded member keeps unknown mean and 32 unknown teeth',stats.includes('—')&&stats.includes('0 / 32')&&stats.includes('32'));
  await page.selectOption('#tooth-picker','18');
  check(width+' unknown tooth never displays zero',await page.getByRole('dialog').innerText().then(s=>s.includes('未知 / 不计算')&&s.includes('未检测')));
  await page.screenshot({path:out+'unknown-tooth-'+width+'.png'});await page.keyboard.press('Escape');
 }
 check('No uncaught browser errors',errors.length===0);
 return{date:'2026-12-05',revision:'stage1A-2_v1.10',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors};
}
