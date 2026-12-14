const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const script=fs.readFileSync('assets/web/dental/care-bridge.js','utf8');
const results=[];const check=(name,fn)=>{fn();results.push({name,pass:true});};
function environment(ready=true,metadata={}){
 let clock=0,next=0,lost=false,disconnected=false;const timers=new Map(),listeners=new Map(),messages=[];
 const vector=()=>({clone:vector,copy(){}});
 const values=new Map([51,52,53,54,55,61,62,63,64,65,71,72,73,74,75,81,82,83,84,85].map(f=>[f,0]));
 const m={ready,dentition:'primary',age:3,primaryFDI:[...values.keys()],...metadata,
  plaque:{getFDI:f=>values.has(+f)?values.get(+f):null,setFDI:(f,v)=>values.set(+f,v)},
  model:{setJawOpen(){},},setRegion(){},interact:{addEventListener:(t,f)=>listeners.set(t,f),removeEventListener:t=>listeners.delete(t)},
  viewer:{resize(){},camera:{position:vector()},controls:{target:vector(),enableDamping:true,update(){},dispose(){}},scene:{traverse(){}},
   renderer:{getContext:()=>({}),setAnimationLoop(){},dispose(){},forceContextLoss(){lost=true;}}}};
 const w={__lite:m,__careDentalConfig:{dentition:'primary',memberId:'you'}};
 const context=vm.createContext({window:w,Date:{now:()=>clock},setInterval:f=>{timers.set(++next,f);return next;},clearInterval:i=>timers.delete(i),
  ResizeObserver:class{observe(){}disconnect(){disconnected=true;}},PointerEvent:function(){},
  document:{createElement:()=>({remove(){}}),head:{appendChild(){}},body:{}},addEventListener(){},removeEventListener(){}});
 vm.runInContext(script,context);w.__careInstallDentalBridge(m=>messages.push(m));
 return {w,m,messages,tick(ms=80){clock+=ms;for(const f of [...timers.values()])f();},get pending(){return timers.size;},get lost(){return lost;},get disconnected(){return disconnected;},listeners};
}
check('page load without model ready emits no ready',()=>{const e=environment(false);e.tick();assert.equal(e.messages.length,0);e.w.__careDispose();assert.equal(e.pending,0);e.tick(40000);assert.equal(e.messages.length,0);});
check('ready wait bounded at30s',()=>{const e=environment(false);e.tick(30001);assert.equal(e.messages[0].type,'error');assert.equal(e.pending,0);});
for(const metadata of [{age:6},{dentition:'permanent'},{primaryFDI:[51,51]}])check('invalid child metadata '+JSON.stringify(metadata),()=>{const e=environment(true,metadata);e.tick();assert.equal(e.messages[0].type,'error');});
check('validated bridge normalizes nothing and rejects foreign FDI',()=>{const e=environment();e.tick();assert.equal(e.messages[0].type,'ready');e.m.plaque.setFDI(51,.8);assert.equal(e.m.plaque.getFDI(51),.8);assert.equal(e.m.plaque.getFDI(52),0);assert.equal(e.m.plaque.getFDI(26),null);for(const [f,v]of [[26,.8],[51,80],[51,NaN],[51,-1]])assert.throws(()=>e.m.plaque.setFDI(f,v));e.w.__careDispose();assert.equal(e.listeners.size,0);assert.ok(e.lost);assert.ok(e.disconnected);});
const report={executedAt:new Date().toISOString(),results,passed:results.length,total:results.length};
fs.writeFileSync('output/stage3D_v1.0/bridge-lifecycle.json',JSON.stringify(report,null,2));console.log(`${results.length} bridge lifecycle checks passed`);
