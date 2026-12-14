async(page)=>{
 await page.route('**/*',r=>r.continue());const results=[],out='output/web-versions/stage1A-2_v1.2/';const check=(name,pass,detail)=>results.push({name,pass:!!pass,...(detail?{detail}:{})});
 for(const width of [1440,360,390,430]){
 await page.setViewportSize({width,height:width===1440?900:844});await page.goto('http://127.0.0.1:4173/design_preview/index.html?app=1#report');
 const chinese=await page.locator('.page-heading h1').evaluate(e=>{const s=getComputedStyle(e);return {font:s.fontFamily,size:parseFloat(s.fontSize),weight:s.fontWeight};});check(width+' Chinese title uses system sans',chinese.font.startsWith('"PingFang SC"')&&chinese.size>=28,chinese);
 await page.locator('.page-heading h1').evaluate(e=>e.lang='en');check(width+' English page heading specificity',await page.locator('.page-heading h1').evaluate(e=>getComputedStyle(e).fontFamily.startsWith('Georgia')&&getComputedStyle(e).fontWeight==='400'));await page.locator('.page-heading h1').evaluate(e=>e.removeAttribute('lang'));await page.selectOption('#report-language','en');
 const title=page.locator('.report-head h2');const info=await title.evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return{font:s.fontFamily,size:parseFloat(s.fontSize),weight:s.fontWeight,line:parseFloat(s.lineHeight),width:r.width,lines:Math.round(r.height/parseFloat(s.lineHeight)),clipped:e.scrollWidth>e.clientWidth+1};});
 check(width+' English title uses serif and requested scale',info.font.startsWith('Georgia')&&info.size>=44&&info.size<=56&&info.weight==='400'&&Math.abs(info.line/info.size-1.15)<0.01,info);
 check(width+' English title wraps without clipping',!info.clipped&&info.lines<=2,info);
 check(width+' body and caption scale',await page.locator('.report-section').first().evaluate(e=>{const p=e.querySelector('.section-caption');return getComputedStyle(p).fontSize==='12px'&&getComputedStyle(document.body).fontSize==='14px';}));
 await title.scrollIntoViewIfNeeded();await page.screenshot({path:out+'report-en-'+width+'.png'});
 }
 return {date:'2026-12-04',passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
}
