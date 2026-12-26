// Run with node tools/verify-preview-brush-log.cjs. No browser or real records required.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const code=fs.readFileSync(require.resolve('../design_preview/preview-brush-log.js'),'utf8');
const saved=new Map();
const storage={getItem:key=>saved.get(key)??null,setItem:(key,value)=>saved.set(key,value)};
function load(localStorage=storage){
 const window={};
 vm.runInNewContext(code,{window,localStorage});
 return window.PreviewBrushLog;
}
const log=load(),date=+new Date(2026,0,12),am=+new Date(2026,0,12,7,10);
const pm=+new Date(2026,0,12,20,30),late=+new Date(2026,0,12,23,59,50);
assert.equal(log.record('lin',am,am+29999),'orbSimShort');
assert.equal(saved.size,0);
assert.equal(log.record('lin',am,am+30000),'orbSimSaved');
assert.deepEqual([...log.days('lin').get(date)],['07:10',undefined,1]);
log.record('lin',am+60000,am+120000);
log.record('lin',pm,pm+120000);
log.record('lin',late,late+31000);
assert.equal(saved.size,1);
assert.equal(log.days('you').size,0);
const refreshed=load().days('lin');
assert.equal(refreshed.size,1);
assert.deepEqual([...refreshed.get(date)],['07:10','20:30',4]);
const blocked=load(null);
assert.equal(blocked.record('you',pm,pm+31000),'orbSimTemporary');
assert.equal(blocked.days('you').get(date)[2],1);
assert.equal(load().days('you').size,0);
console.log('PASS: threshold, persistence, member isolation, slots, midnight and temporary storage');
