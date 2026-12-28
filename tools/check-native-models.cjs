const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:330,height:262}});
 p.on('pageerror',e=>console.error(e.message));
 await p.route('**/*',r=>{const f=path.resolve('.'+decodeURIComponent(new URL(r.request().url()).pathname));
 return f.startsWith(path.resolve('assets')+path.sep)&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
 await p.goto('http://localhost/assets/web/toothbrush/index.html?swipe=1');
 await p.waitForSelector('[data-swipe-only][data-model-state=ready]',{timeout:60000});
 const before=await p.screenshot({path:'output/playwright/parity/brush.png'});
 await p.mouse.move(130,110);await p.mouse.down();await p.mouse.move(240,110,{steps:6});await p.mouse.up();
 await p.waitForTimeout(600);
 assert(!before.equals(await p.screenshot({path:'output/playwright/parity/brush-rotated.png'})));console.log('brush GLB loaded and rotation changed frame');
 for(const f of fs.readdirSync('assets/web/dental').filter(x=>x.endsWith('.html'))){
 const primary=f.includes('乳牙');
 await p.goto('http://localhost/assets/web/dental/'+f);
 await p.addScriptTag({path:'assets/web/dental/care-bridge.js'});
 await p.evaluate(primary=>{window.__careDentalConfig={dentition:primary?'primary':'permanent'};window.__careInstallDentalBridge(e=>window.lastEvent=e)},primary);
 await p.waitForFunction(()=>window.__careDentalInstalled);
 await p.addScriptTag({path:'assets/web/dental/native-focus.js'});
 await p.evaluate(primary=>window.__careShowPins([80,63,42,0].map((coverage,i)=>({coverage,fdi:(primary?51:11)+i}))),primary);
 assert.equal(await p.locator('.tooth-pin').count(),3);
 await p.locator('.tooth-pin:visible').first().click({timeout:4000});await p.waitForTimeout(600);
 assert.equal(await p.locator('.tooth-pin.located').count(),1);
 await p.screenshot({path:'output/playwright/parity/'+(primary?'primary':'permanent')+'.png'});await p.evaluate(()=>window.__careReset());await p.waitForTimeout(400);
 assert.equal(await p.locator('.located').count(),0);
 await p.evaluate(()=>window.__careShowPins([]));assert.equal(await p.locator('.tooth-pin').count(),0);
 console.log(primary?'primary':'permanent','3 markers, focus, reset and no observations passed');
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
