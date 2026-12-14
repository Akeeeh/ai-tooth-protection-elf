async(page)=>{
 const out='output/stage1B_v1.1/',checks=[],errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const check=(name,pass)=>{checks.push({name,pass:!!pass});if(!pass)throw Error(name);};
 async function tapInitial(text){
  if(await page.getByText(text,{exact:true}).count()===0)throw Error('Initial missing: '+text);
  // The screenshot-confirmed 390px header has a 30px avatar at x=288,y=25.
  // Flutter's canvas text can have a zero-size DOM wrapper; use its real hit area.
  await page.mouse.click(page.viewportSize().width-16-86+15,40);
  await page.waitForTimeout(250);
 }
 async function memberSelected(name){
  await page.getByText(name+'，微笑从今天开始',{exact:true}).first().waitFor();
  await page.waitForTimeout(350);
 }
 async function readySemantics(){
  await page.waitForFunction(()=>document.querySelector('flt-semantics-placeholder')||document.querySelector('flt-semantics'));
  const button=page.getByRole('button',{name:'Enable accessibility',exact:true});
  if(await button.count())await button.evaluate(el=>el.click());
  await page.waitForTimeout(200);
 }
 async function home(w,h){
  await page.setViewportSize({width:w,height:h});
  await page.goto('http://127.0.0.1:4180/?shell=v1.1-'+Date.now()+'#/home');
  await readySemantics();
  await page.waitForFunction(()=>document.querySelector('iframe')?.contentDocument.querySelector('.model-stage')?.dataset.modelState==='ready',null,{timeout:45000});
  check(w+' member initial visible',await page.getByText('沐',{exact:true}).first().isVisible());
  check(w+' member name rendered',await page.getByText('林沐',{exact:true}).count()>0);
  check(w+' placeholder battery removed',await page.getByText('▰ 86%',{exact:true}).count()===0);
  await page.screenshot({path:out+'home-'+w+'.png'});
 }
 for(const [w,h] of [[360,740],[390,844],[430,932],[1440,900]])await home(w,h);
 await home(390,844);
 for(const [label,route] of [['牙齿健康','health'],['健康档案','archive'],['我的','profile'],['首页','home']]){
  await page.getByRole('button',{name:label,exact:true}).last().click();
  await page.waitForFunction(route=>location.hash==='#/'+route,route);
  check('bottom navigation '+route,true);
  if(route==='health')await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow.__careSnapshot?.id==='lin/lin-0');
  await page.screenshot({path:out+'nav-'+route+'-390.png'});
 }
 await tapInitial('沐');
 await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');
 await memberSelected('陈宇');
 await page.getByText('宇',{exact:true}).first().waitFor({state:'attached'});
 check('member menu switches name and initial',await page.getByText('陈宇',{exact:true}).count()>0);
 await page.screenshot({path:out+'member-chen-390.png'});
 await tapInitial('宇');
 await page.keyboard.press('ArrowUp');await page.keyboard.press('Enter');
 await memberSelected('悠悠');
 await page.getByText('悠',{exact:true}).first().waitFor({state:'attached'});
 check('child member initial updates',true);
 await page.screenshot({path:out+'member-you-390.png'});
 await tapInitial('悠');
 await page.keyboard.press('ArrowUp');await page.keyboard.press('Enter');
 await memberSelected('林沐');
 await page.getByText('沐',{exact:true}).first().waitFor({state:'attached'});
 check('return to original member',true);
 check('no uncaught browser errors',errors.length===0);
 return{version:'stage1B_v1.1',passed:checks.filter(c=>c.pass).length,failed:checks.filter(c=>!c.pass).length,checks,errors};
}
