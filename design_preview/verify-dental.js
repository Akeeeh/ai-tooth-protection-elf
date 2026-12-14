/* Native WebGL dental integration checks. Run through the local Playwright CLI. */
async(page)=>{
 const base='http://127.0.0.1:4173/design_preview/index.html',out='output/playwright/dental-lighting/integration/',results=[],errors=[],external=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{requests.push(r.url());if(!r.url().startsWith('http://127.0.0.1:4173/')&&!r.url().startsWith('data:'))external.push(r.url());});
 const check=(name,pass,detail)=>results.push({name,pass:!!pass,...(detail?{detail}: {})});
 const ready=()=>page.locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});
 const scene=fn=>page.frameLocator('.dental-frame').locator('body').evaluate(fn);
 const data=()=>scene(()=>window.__dentalEmbed.getSnapshot());
 const diagnostics=()=>scene(()=>window.__dentalEmbed.getDiagnostics());
 await page.setViewportSize({width:1440,height:900});await page.goto(base+'?app=1#health');await page.reload();await ready();
 const start=await data(),diag=await diagnostics();
 check('Actual native WebGL renders 32 crowns and 2 gingiva',diag.renderer==='native-webgl'&&diag.teethCount===32&&diag.gums===2&&diag.primitives===34,diag);
 check('No Three.js or source inline runtime is loaded',await scene(()=>!window.THREE&&!window.__lite&&[...document.scripts].length===1&&new URL(document.scripts[0].src).pathname.endsWith('/embed.js')));
 check('Supplied GLB is fetched from project-relative path',requests.some(u=>u.endsWith('/assets/models/dental/dentalvista.glb')));
 check('Preview record observes all 32 teeth',start.teeth.every(t=>t.coverage!==null)&&diag.unknownCount===0);
 check('Previously gray teeth now have explicit Demo zero values',start.teeth.find(t=>t.fdi===18).coverage===0&&start.teeth.find(t=>t.fdi===31).coverage===0);
 check('No monster or peak image remains in 3D view',await scene(()=>document.querySelectorAll('img,.monster,.plaque-maximum-marker').length===0));
 await page.screenshot({path:out+'adult-desktop.png'});
 await page.locator('[data-dental-control="right"]').click();check('Rotate changes view without changing data',(await diagnostics()).yaw!==diag.yaw&&JSON.stringify((await data()).teeth)===JSON.stringify(start.teeth));
 await page.locator('[data-dental-control="in"]').click();check('Zoom changes distance',(await diagnostics()).distance<diag.distance);
 await page.selectOption('[data-dental-region]','upper');check('Upper filter contains only upper FDI',(await diagnostics()).visibleFDI.length===16&&(await diagnostics()).visibleFDI.every(id=>id<30));
 await page.selectOption('[data-dental-region]','lower');check('Lower filter contains only lower FDI',(await diagnostics()).visibleFDI.length===16&&(await diagnostics()).visibleFDI.every(id=>id>=30));
 await page.selectOption('[data-dental-region]','anterior');check('Anterior filter uses FDI positions 1–3',(await diagnostics()).visibleFDI.length===12);
 await page.locator('[data-dental-jaw]').press('End');check('Jaw slider changes model jaw state',(await diagnostics()).jaw===1);
 await page.locator('[data-dental-control="reset"]').click();check('Reset restores full scene and jaw',(await diagnostics()).jaw===.16&&(await diagnostics()).visibleFDI.length===32&&await page.locator('[data-dental-jaw]').inputValue()==='16');
 const target=await scene(()=>{const c=document.querySelector('canvas'),r=c.getBoundingClientRect(),a=window.__dentalEmbed;for(const fy of[.62,.67,.57,.72,.52,.77,.47])for(const fx of[.5,.4,.6,.3,.7]){const x=r.width*fx,y=r.height*fy,fdi=a.pick(x,y);if(fdi)return{x,y,fdi};}return null;});
 check('GPU depth picking identifies an actual tooth surface',!!target,target);
 if(target){await page.frameLocator('.dental-frame').locator('canvas').click({position:{x:target.x,y:target.y}});await page.locator('[role="dialog"]').waitFor();check('Real pointer click opens matching FDI detail',(await page.locator('[role="dialog"]').innerText()).includes('牙位 '+target.fdi));await page.keyboard.press('Escape');}
 await page.selectOption('#tooth-picker','31');check('Formerly unknown tooth detail now says observed zero',(await page.locator('[role="dialog"]').innerText()).includes('未发现菌斑'));await page.keyboard.press('Escape');
 await page.selectOption('#tooth-picker','18');check('Zero detail reports observed zero',(await page.locator('[role="dialog"]').innerText()).includes('未发现菌斑'));await page.keyboard.press('Escape');
 // Ephemeral renderer-only test snapshots; host fixtures and records never change.
 const variants=await scene(async()=>{const a=window.__dentalEmbed,original=a.getSnapshot(),set=async v=>{a.applySnapshot({...original,teeth:original.teeth.map(t=>({...t,coverage:v}))});await new Promise(requestAnimationFrame);return a.capture();};const zero=await set(0),positive=await set(75),unknown=await set(null);a.applySnapshot(original);return{zeroPositive:zero!==positive,zeroUnknown:zero===unknown,restored:JSON.stringify(a.getSnapshot())===JSON.stringify(original)};});
 check('Positive plaque changes rendered pixels',variants.zeroPositive);check('Missing-data appearance no longer turns enamel gray',variants.zeroUnknown);check('Synthetic renderer samples restore exact original snapshot',variants.restored);
 const rejects=await scene(()=>{const a=window.__dentalEmbed,s=a.getSnapshot();return [()=>a.applySnapshot({...s,teeth:s.teeth.slice(1)}),()=>a.applySnapshot({...s,teeth:s.teeth.map((t,i)=>i? t:{...t,coverage:101})}),()=>a.applySnapshot({...s,teeth:s.teeth.map((t,i)=>i? t:{...t,coverage:NaN})})].every(f=>{try{f();return false;}catch{return true;}});});check('Invalid inventory and coverage are rejected without silent clamping',rejects);
 for(const width of[360,390,430]){await page.setViewportSize({width,height:844});await ready();await page.waitForTimeout(100);check(`Mobile ${width} fits 3D controls`,await page.evaluate(()=>{const m=document.querySelector('.content-scroll'),f=document.querySelector('.dental-frame');return m.scrollWidth===m.clientWidth&&f.getBoundingClientRect().width>200;}));}
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:out+'adult-mobile.png'});
 await page.locator('.member-btn').click();await page.locator('[data-member="you"]').click();
 check('Primary member keeps 20 accurate positions and purple plaque',await page.locator('.tooth').count()===20&&await page.locator('.tooth.plaque').count()>0&&await page.locator('.dental-frame').count()===0);
 check('Primary member contains no monster marker or display-mode switch',await page.locator('.maximum-character,.monster,[data-mode],.plaque-maximum-marker').count()===0);
 check('Primary preview observes all 20 teeth',await page.locator('.tooth:not(.unknown)').count()===20);
 check('Primary resource limitation is stated',(await page.locator('.dental-card').innerText()).includes('只开放恒牙'));
 await page.screenshot({path:out+'primary-mobile.png'});
 await page.locator('.member-btn').click();await page.locator('[data-member="chen"]').click();await ready();check('No-data member clears all 32 states',(await data()).teeth.every(t=>t.coverage===null)&&(await diagnostics()).positiveCount===0);
 await page.screenshot({path:out+'unknown-mobile.png'});
 await page.locator('.member-btn').click();await page.locator('[data-member="lin"]').click();await ready();check('Returning member restores its own data',JSON.stringify((await data()).teeth)===JSON.stringify(start.teeth));
 await page.locator('.bottom-nav [data-route="archive"]').click();await page.locator('.record-mobile [data-record="lin-1"]').click();await ready();check('Historical record has its own coverage values',(await data()).recordId==='lin-1'&&(await data()).teeth.find(t=>t.fdi===16).coverage===13);
 await page.screenshot({path:out+'history-mobile.png'});
 await page.locator('.bottom-nav [data-route="archive"]').click();check('Leaving page removes renderer iframe',await page.locator('.dental-frame').count()===0);
 await page.route('**/dentalvista.glb',r=>r.abort());await page.goto(base+'?app=1#health');await page.locator('.dental-embed[data-dental-state="error"]').waitFor({timeout:25000});check('Missing GLB produces honest failure state',(await page.locator('.dental-status').innerText()).includes('暂未加载'));
 await page.selectOption('#tooth-picker','31');check('Host details remain usable after GLB failure',(await page.locator('[role="dialog"]').innerText()).includes('未发现菌斑'));await page.keyboard.press('Escape');await page.unroute('**/dentalvista.glb');
 await page.goto(base);await page.setViewportSize({width:1920,height:1080});await page.selectOption('#page-picker','health');await page.frameLocator('.desktop-frame').locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});await page.frameLocator('.mobile-frame').locator('.dental-embed[data-dental-state="ready"]').waitFor({timeout:30000});check('Workbench renders desktop and phone native scenes',true);await page.screenshot({path:out+'workbench.png'});
 check('No monster image requested',!requests.some(u=>u.includes('plaque-monster')));check('No uncaught page errors',errors.length===0,errors);check('No external network requests',external.length===0,external);
 return{date:'2026-12-03',passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass).length,results,errors,external};
}
