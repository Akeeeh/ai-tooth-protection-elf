async (page) => {
 const results=[],errors=[]; const check=(name,pass,details)=>results.push({name,pass:!!pass,details});
 page.on('pageerror',e=>errors.push(e.message));
 for(const [width,height] of [[1440,900],[390,844],[360,740],[430,932],[844,390]]) {
  await page.setViewportSize({width,height});
  await page.goto('http://127.0.0.1:4189/design_preview/stage3c.html?app=1');
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('记录已恢复'));
  check(`${width} ready, normalized FDI26 and isolated FDI11`,await page.evaluate(()=>{const m=document.querySelector('#model').contentWindow.__lite;return m.ready&&m.plaque.getFDI(26)===.45&&m.plaque.getFDI(11)===0&&m.model.teeth.filter(e=>!e.tooth.primary).length===32;}));
  check(`${width} no overflow`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.getByRole('button',{name:'上颌',exact:true}).click();
  check(`${width} upper`,await page.evaluate(()=>document.querySelector('#model').contentWindow.__lite.model.teeth.filter(e=>e.visible&&!e.tooth.primary).every(e=>e.fdi<30)));
  await page.getByRole('button',{name:'全口',exact:true}).click();
  await page.getByRole('button',{name:'清除显示',exact:true}).click();
  check(`${width} clear`,await page.evaluate(()=>document.querySelector('#model').contentWindow.__lite.plaque.getFDI(26)===0));
  await page.getByRole('button',{name:'重载模型',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('#model').contentWindow.__lite?.plaque.getFDI(26)===.45);
  check(`${width} reload restores`,true);
  await page.evaluate(()=>{const m=document.querySelector('#model').contentWindow.__lite;m.interact.select(m.model.teeth.find(e=>e.fdi===26));});
  await page.waitForFunction(()=>document.querySelector('#selection').textContent.includes('FDI 26'));
  check(`${width} selection metadata`,await page.locator('#selection').textContent());
  await page.getByRole('button',{name:'截图并保存',exact:true}).click();
  check(`${width} capture saved`,await page.evaluate(()=>localStorage.getItem('stage3c-preview-capture')?.startsWith('data:image/png;base64,')&&document.querySelector('#saved').naturalWidth>0));
  await page.screenshot({path:`output/stage3C_v1.0/preview-${width}.png`,fullPage:true});
 }
 check('no uncaught errors',errors.length===0,errors);
 const result={version:'stage3C_v1.0',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results,errors};
 return result;
}


