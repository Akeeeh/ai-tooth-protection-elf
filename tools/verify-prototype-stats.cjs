// Run the actual prototype render functions with synthetic records, without adding runtime hooks.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sourcePath=process.argv[2]||'design_preview/app.js';
let source=fs.readFileSync(sourcePath,'utf8');
if(sourcePath.endsWith('.html'))source=source.slice(source.lastIndexOf('/* Stage 1A-2.'),source.lastIndexOf('</script>'));
source=source.slice(0,source.indexOf("document.addEventListener('click'"));
const context={URLSearchParams,setTimeout,clearTimeout,clearInterval,location:{search:'?app=1',hash:'#home'},
 document:{querySelector:()=>({content:'stage1A-2_v1.9'}),documentElement:{dataset:{},style:{setProperty(){}}}},window:{innerHeight:844,addEventListener(){}}};
vm.createContext(context);
vm.runInContext(source+'\nglobalThis.audit={summary,toothValue,chart,health,archive,trends,result,report,dentalSnapshot,childCompanion,home,members,fixtures,state};})();',context);
const a=context.audit,results=[];
function check(name,pass){results.push({name,pass:!!pass});}
for(const [name,values,known,avg,positive]of[
 ['null plus observed',[null,20],1,'20.0',1],['zero is observed',[0,null,20],2,'10.0',1],
 ['all unknown',[null,undefined],0,null,0],['no record',[],0,null,0],['sparse array',[,20],1,'20.0',1],
 ['invalid coverage',[NaN,Infinity,-1,101,'20',20],1,'20.0',1],['measured zero',[0,0],2,'0.0',0]]){
 const s=a.summary(values);check(name,s.known===known&&s.avg===avg&&s.positive===positive);
}
check('adult fixture unchanged',a.summary(a.members[0].values).avg==='11.6');
check('child fixture unchanged',a.summary(a.members[1].values).avg==='10.2');
check('trend gaps are not connected',(a.chart([20,null,40],['a','b','c']).match(/<polyline/g)||[]).length===2);
check('single sample has finite coordinates',!a.chart([20],['a']).includes('NaN'));
for(const memberId of ['lin','you']){
 a.state.memberId=memberId;a.state.reportMember=memberId;
 const m=a.members.find(m=>m.id===memberId),records=a.fixtures.filter(r=>r.memberId===memberId);
 const saved=records.map(r=>r.values),savedMember=m.values;
 const inventory=m.inventory.length;
 records[0].values=[null,20,0];records[1].values=[null,undefined];records[2].values=[,40];m.values=records[0].values;
 const health=a.health(records[0]),archive=a.archive(),report=a.report(),result=a.result(),trends=a.trends();
 check(memberId+' health known/unknown denominator',health.includes('2 / '+inventory)&&health.includes('10.0%')&&health.includes('<strong>'+(inventory-2)+'</strong>'));
 check(memberId+' desktop and phone archive counts',archive.includes('2 / '+inventory)&&archive.includes('2 牙位 · Demo')&&!archive.includes('undefined%'));
 check(memberId+' report uses observed mean and count',report.includes('10.0%')&&report.includes('2/'+inventory));
 check(memberId+' result uses observed count',result.includes('已检测 2 / '+inventory)&&result.includes('10.0%'));
 check(memberId+' home uses observed count',a.home().includes('2 / '+inventory+' 牙位已检测'));
 check(memberId+' snapshot normalizes missing slots',a.dentalSnapshot(records[0]).teeth.every((t,i)=>t.coverage===(i===1?20:i===2?0:null)));
 check(memberId+' unknown picker and zero stay distinct',health.includes(m.inventory[0]+' · 未检测')&&health.includes(m.inventory[2]+' · 已检测 0%')&&!health.includes('undefined%')&&!health.includes('null%'));
 check(memberId+' unknown trend sample remains a gap',trends.includes('无数据')&&!trends.includes('NaN'));
 for(const r of records)r.values=[null,undefined];
 check(memberId+' all unknown trend has no zero points',!a.trends().includes('class="plaque-ink">0.0%')&&a.trends().includes('<strong>—</strong>'));
 check(memberId+' all unknown companion stays unknown',a.childCompanion(records[0]).includes('data-level="unknown"'));
 records.forEach((r,i)=>r.values=saved[i]);m.values=savedMember;
}
a.state.memberId='chen';
check('member without records has unknown mean',a.health().includes('<strong>—</strong>')&&a.result().includes('已检测 0 / 32'));
const report={date:'2026-12-05',source:path.resolve(sourcePath),passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results};
console.log(JSON.stringify(report,null,2));if(report.failed)process.exitCode=1;
