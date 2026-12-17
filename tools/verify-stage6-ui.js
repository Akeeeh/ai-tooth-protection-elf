async(page)=>{
 const checks=[],errors=[],screens='output/playwright/stage6_v1.3/';
 const base='http://127.0.0.1:4222/design_preview/index.html?app=1&rev=stage6_v1.3';
 const check=(name,pass,detail)=>{checks.push({name,pass:!!pass,detail});if(!pass)throw Error(name+': '+JSON.stringify(detail));};
 const go=async route=>{await page.evaluate(r=>location.hash=r,route);await page.locator('[data-page='+route+']').waitFor();};
 const locale=async lang=>{if(!(await page.locator('html').getAttribute('lang')).startsWith(lang))await page.locator('[data-action=language-toggle]').click();};
 const select=async(id,value)=>{
  const text=await page.locator('#'+id+' option').evaluateAll((rows,v)=>rows.find(row=>row.value===v).textContent,value);
  await page.locator('#'+id+'--trigger').click();await page.getByRole('option',{name:text,exact:true}).click();
 };
 page.on('pageerror',error=>errors.push(error.message));
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  await page.setViewportSize({width:1440,height:900});await page.goto(base+'#archive');await page.reload();await locale('zh');
  await page.locator('#archive-range--trigger').waitFor();
  await page.evaluate(()=>{window.__selectionChanges=[];document.addEventListener('change',event=>{if(event.target.id==='archive-range')window.__selectionChanges.push(event.target.value);});});
  await page.locator('#archive-range--trigger').focus();await page.keyboard.press('ArrowDown');
  check('Keyboard opens styled listbox',await page.getByRole('listbox').isVisible());
  check('Selected option exposed to assistive technology',await page.getByRole('option',{selected:true}).innerText().then(t=>t.includes('30')));
  check('Rounded menu has three complete labels',await page.getByRole('option').count()===3&&await page.getByRole('listbox').evaluate(el=>parseFloat(getComputedStyle(el).borderRadius)>=18));
  await page.screenshot({path:screens+'archive-menu-zh-1440.png'});
  await page.keyboard.press('End');await page.keyboard.press('Enter');
  check('Keyboard selection updates the existing date filter',await page.locator('#archive-range').inputValue()==='90'&&await page.locator('#archive-range--trigger').innerText().then(t=>t.includes('90')));
  check('Selection emits exactly one existing change event',await page.evaluate(()=>JSON.stringify(window.__selectionChanges)==='["90"]'));
  await page.locator('#archive-range--trigger').click();await page.keyboard.press('Home');await page.keyboard.press('Escape');
  check('Escape cancels without changing value and restores focus',await page.getByRole('listbox').count()===0&&await page.locator('#archive-range').inputValue()==='90'&&await page.locator('#archive-range--trigger').evaluate(el=>el===document.activeElement));
  await page.locator('#archive-range--trigger').click();await page.locator('h1').click();
  check('Outside click dismisses the menu',await page.getByRole('listbox').count()===0);
  await page.locator('#archive-range--trigger').click();await page.locator('#archive-member--trigger').click();
  check('Only one selection menu can be open',await page.getByRole('listbox').count()===1&&await page.locator('#archive-range--trigger').getAttribute('aria-expanded')==='false');
  await page.keyboard.press('Tab');
  check('Tab dismisses without focusing hidden native control',await page.getByRole('listbox').count()===0&&await page.evaluate(()=>!document.activeElement.classList.contains('care-select-native')));
  await locale('en');
  check('Language updates selected text and keeps filter value',await page.locator('#archive-range').inputValue()==='90'&&await page.locator('#archive-range--trigger').innerText().then(t=>t.includes('90')&&!/[\u3400-\u9fff]/.test(t)));
  await select('archive-member','you');
  check('Member selection still updates the member repository context',await page.locator('.member-btn strong').innerText()==='悠悠'&&await page.locator('#archive-member').inputValue()==='you');
  await select('archive-member','lin');
  for(const lang of ['zh','en']){
   await locale(lang);
   for(const [width,height]of [[1440,900],[390,844],[360,740],[430,932],[390,560],[844,390]]){
    await page.setViewportSize({width,height});
    await page.locator('#archive-range--trigger').click();
    const menu=await page.getByRole('listbox').boundingBox();
    const rows=await page.getByRole('option').evaluateAll(items=>items.map(el=>({height:el.getBoundingClientRect().height,overflow:el.scrollWidth>el.clientWidth+1})));
    check(lang+' menu is in viewport '+width+'x'+height,menu.x>=0&&menu.y>=0&&menu.x+menu.width<=width+1&&menu.y+menu.height<=height+1,menu);
    check(lang+' options are readable touch targets '+width+'x'+height,rows.every(row=>row.height>=44&&!row.overflow),rows);
    if(height!==390&&width!==1440||width===1440)await page.screenshot({path:screens+'archive-menu-'+lang+'-'+width+'x'+height+'.png'});
    await page.keyboard.press('Escape');
   }
  }
  await page.setViewportSize({width:1440,height:900});await go('assistant');
  const before=await page.locator('.assistant-context').boundingBox();
  await page.locator('.content-scroll').evaluate(el=>el.scrollTop=220);
  const space=await page.evaluate(()=>{const top=document.querySelector('.topbar').getBoundingClientRect(),scroll=document.querySelector('.content-scroll').getBoundingClientRect();return scroll.top-top.bottom;});
  check('Scrolling leaves persistent space below the top bar',space>=16,{space,initialContextTop:before.y});
  await page.screenshot({path:screens+'assistant-scrolled-1440.png'});
  await page.setViewportSize({width:390,height:844});
  const compactGap=await page.evaluate(()=>document.querySelector('.content-scroll').getBoundingClientRect().top-document.querySelector('.topbar').getBoundingClientRect().bottom);
  check('Compact layout retains breathing room',compactGap>=12,compactGap);
  await page.screenshot({path:screens+'assistant-scrolled-390.png'});
  await go('health');await page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
  const vectors=await page.locator('.dental-action-icon path').evaluateAll(paths=>paths.map(el=>({fill:getComputedStyle(el).fill,stroke:getComputedStyle(el).stroke})));
  check('All four toolbar icons render their original solid paths',vectors.length>=4&&vectors.every(v=>v.fill!=='none'&&v.stroke==='none'),vectors);
  await page.locator('.dental-capture-row').scrollIntoViewIfNeeded();await page.screenshot({path:screens+'solid-icons-390.png'});
  await page.locator('[data-dental-control=clear]').click();await page.locator('[data-dental-control=restore]').click();await page.locator('[data-dental-control=fit]').click();
  check('Solid icon controls preserve the live model',await page.locator('.dental-embed').getAttribute('data-dental-state')==='ready');
  await page.locator('[data-dental-control=view]').click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
  await page.locator('#tooth-picker--trigger').scrollIntoViewIfNeeded();await page.locator('#tooth-picker--trigger').click();
  const longMenu=await page.getByRole('listbox').boundingBox();
  check('Long tooth list stays within compact viewport',await page.getByRole('option').count()===33&&longMenu.y>=0&&longMenu.y+longMenu.height<=844,longMenu);
  await page.keyboard.press('3');await page.keyboard.press('Enter');await page.getByRole('dialog').waitFor();
  check('Typeahead selection opens the existing tooth detail',await page.getByRole('dialog').innerText().then(t=>t.includes('31')));
  await page.keyboard.press('Escape');
  await page.locator('[data-dental-region]').locator('..').locator('.care-select-trigger').click();
  await page.getByRole('option',{name:'Upper',exact:true}).click();
  check('Region selector still reaches the local dental bridge',await page.locator('[data-dental-region]').inputValue()==='upper');
  await go('report');await page.locator('#report-language--trigger').waitFor();
  await select('report-language','zh');
  check('Styled report language keeps independent report language',await page.locator('html').getAttribute('lang')==='en'&&await page.locator('.s5-report').getAttribute('lang')==='zh-CN');
  await select('report-range','90');
  check('Styled report range retains the existing report state',await page.locator('#report-range').inputValue()==='90');
  await go('family');await page.locator('[data-action=add-member]').click();await page.getByRole('dialog').waitFor();
  await page.locator('#new-type--trigger').click();await page.keyboard.press('Escape');
  check('First Escape closes only the menu inside a dialog',await page.getByRole('dialog').count()===1&&await page.getByRole('listbox').count()===0);
  const focusable=await page.getByRole('dialog').locator('button,input,select,textarea,a[href]').evaluateAll(els=>els.filter(el=>!el.disabled&&el.tabIndex>=0&&el.getClientRects().length&&!el.closest('[aria-hidden="true"]')).map(el=>el.id||el.className));
  check('Dialog tab order excludes hidden native selects',!focusable.some(name=>name==='new-type')&&focusable.includes('new-type--trigger'),focusable);
  await page.keyboard.press('Escape');
  await page.setViewportSize({width:1440,height:900});
  await page.goto('http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.3#assistant');
  await page.locator('#page-picker--trigger').waitFor();await select('page-picker','archive');
  await page.waitForFunction(()=>[...document.querySelectorAll('iframe')].every(frame=>frame.contentDocument.querySelector('[data-page=archive]')));
  check('Workbench custom selector updates both previews',true);
  await select('width-picker','360');
  check('Workbench size selector preserves the actual viewport',await page.locator('.mobile-frame').evaluate(el=>el.contentWindow.innerWidth)===360&&await page.locator('#height-picker').inputValue()==='740');
  await page.locator('#width-picker--trigger').click();await page.screenshot({path:screens+'workbench-menu-1440.png'});await page.keyboard.press('Escape');
  check('No uncaught page errors',errors.length===0,errors);
  return {executedAt:new Date().toISOString(),version:'stage6_v1.3',passed:checks.filter(c=>c.pass).length,total:checks.length,checks,errors};
 }catch(error){await page.screenshot({path:screens+'failure.png'});return {executedAt:new Date().toISOString(),version:'stage6_v1.3',passed:checks.filter(c=>c.pass).length,total:checks.length,checks,errors,failure:error.stack};}
}
