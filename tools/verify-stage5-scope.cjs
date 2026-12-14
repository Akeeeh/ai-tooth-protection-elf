/* Read-only final comparison against the frozen pre-Stage5 source snapshot. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const baseline='archive/project_v1.7',out='output/stage5_v1.0';
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const allowed=new Set(['AGENTS.md','CHANGELOG.md','PROJECT_CONTEXT.md','design_preview/DESIGN_SYSTEM.md','design_preview/README.md','design_preview/app.js','design_preview/index.html','docs/3d_asset_inventory.md']);
const changed=[],unchanged=[];
for(const line of fs.readFileSync(path.join(baseline,'SHA256SUMS.txt'),'utf8').trim().split('\n')){
 const [expected,rel]=line.split('  '),name=rel.replaceAll('\\','/');
 assert.equal(hash(path.join(baseline,rel)),expected,'Archived baseline altered: '+name);
 assert.ok(fs.existsSync(rel),'Existing source deleted: '+name);
 if(hash(rel)!==expected){assert.ok(allowed.has(name),'Unexpected change: '+name);changed.push(name);}else unchanged.push(name);
}
assert.ok(fs.readFileSync('PROJECT_CONTEXT.md','utf8').startsWith('# 当前交接 · stage5_v1.0'));
assert.ok(fs.readFileSync('../PROJECT_CONTEXT.md','utf8').startsWith('# 当前交接 · stage5_v1.0'));
assert.deepEqual(changed.sort(),[...allowed].sort());
assert.equal(fs.readFileSync('pubspec.yaml','utf8').match(/version: (.+)/)[1],'0.4.1+14');
const browser=JSON.parse(fs.readFileSync(out+'/browser.json')),pdf=JSON.parse(fs.readFileSync(out+'/pdf-verification.json')),data=JSON.parse(fs.readFileSync(out+'/data.json'));
assert.equal(browser.passed,browser.total);assert.equal(data.passed,data.total);assert.equal(pdf.passed,true);
const artifacts=['demo-report-zh.pdf','demo-report-en.pdf','pagination-stress.pdf','browser.json','data.json','pdf-verification.json','demo-records.json'].map(name=>({name,bytes:fs.statSync(out+'/'+name).size,sha256:hash(out+'/'+name)}));
fs.writeFileSync(out+'/scope-verification.json',JSON.stringify({executedAt:new Date().toISOString(),version:'stage5_v1.0',baseline,baselineFilesVerified:changed.length+unchanged.length,changed,unchangedCount:unchanged.length,flutterAndModelsUnchanged:true,workspaceContextUpdated:true,artifacts},null,2));
console.log(JSON.stringify({baselineVerified:changed.length+unchanged.length,changed,unchanged:unchanged.length,passed:true}));
