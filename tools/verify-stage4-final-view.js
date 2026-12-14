async(page)=>{
await page.goto('http://127.0.0.1:4215/design_preview/index.html?app=1#home');await page.reload();await page.locator('[data-action=scan-start]').click();
for(let i=0;i<4;i++)await page.locator('[data-action=scan-next]').click();await page.locator('[aria-busy=false]').waitFor();await page.locator('[data-action=scan-next]').click();await page.locator('[data-action=scan-next]').click();await page.locator('.dental-embed[data-dental-state=ready]').waitFor({timeout:40000});
const checks=[];
for(const [width,height]of [[1440,900],[390,844],[360,740]]){await page.setViewportSize({width,height});await page.locator('h1').scrollIntoViewIfNeeded();await page.waitForTimeout(200);checks.push({width,noOverflow:await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),captureControlsFit:await page.locator('.dental-capture-row').evaluate(el=>[...el.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth))});await page.screenshot({path:'output/stage4_v1.0/result-overview-'+width+'.png'});}
return checks;
}
