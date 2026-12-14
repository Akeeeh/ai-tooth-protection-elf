const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const baseline='archive/stage5_v1.0',out='output/stage5_v1.1';
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const allowed=new Set(['WORKSPACE_PROJECT_CONTEXT.md','PROJECT_CONTEXT.md','AGENTS.md','CHANGELOG.md','docs/STAGE5.md','docs/3d_asset_inventory.md','design_preview/README.md','design_preview/DESIGN_SYSTEM.md','design_preview/app.js','design_preview/index.html','design_preview/stage5-view.js','design_preview/stage5.css']);
const changed=[],unchanged=[];
for(const line of fs.readFileSync(baseline+'/SHA256SUMS.txt','utf8').trim().split('\n')){
 const [expected,relative]=line.split('  '),name=relative.replaceAll('\\','/');
 assert.equal(hash(path.join(baseline,relative)),expected,'Archived file changed: '+name);
 const current=name==='WORKSPACE_PROJECT_CONTEXT.md'?'../PROJECT_CONTEXT.md':relative;
 assert.ok(fs.existsSync(current),'Missing baseline source: '+name);
 if(hash(current)!==expected){assert.ok(allowed.has(name),'Unexpected change: '+name);changed.push(name);}else unchanged.push(name);
}
assert.deepEqual(changed.sort(),[...allowed].sort());
const browser=JSON.parse(fs.readFileSync(out+'/browser.json')),workbench=JSON.parse(fs.readFileSync(out+'/workbench.json')),pdf=JSON.parse(fs.readFileSync(out+'/pdf-verification.json'));
assert.equal(browser.passed,34);assert.equal(browser.total,34);assert.equal(workbench.passed,5);assert.equal(pdf.passed,true);assert.equal(pdf.reports.length,4);assert.ok(pdf.reports.every(r=>r.modelImages===3));
assert.equal(fs.readFileSync('pubspec.yaml','utf8').match(/version: (.+)/)[1],'0.4.1+14');
for(const f of ['PROJECT_CONTEXT.md','../PROJECT_CONTEXT.md'])assert.ok(fs.readFileSync(f,'utf8').startsWith('# 当前交接 · stage5_v1.1'));
const newSources=['design_preview/report-dental-snapshots.js','tools/verify-stage5-v1.1-browser.js','tools/verify-stage5-v1.1-workbench.js','tools/verify-stage5-v1.1-pdf.py','tools/verify-stage5-v1.1-scope.cjs'];
for(const f of newSources){assert.ok(fs.existsSync(f));assert.ok(!fs.existsSync(path.join(baseline,f)),'New file written into frozen baseline');}
const artifacts=pdf.reports.map(r=>({file:r.file,pages:r.pages,modelImages:r.modelImages,bytes:fs.statSync(r.file).size,sha256:hash(r.file)}));
const result={executedAt:new Date().toISOString(),version:'stage5_v1.1',baseline,archivedFilesVerified:changed.length+unchanged.length,changed,unchangedCount:unchanged.length,newSources,modelAssetsAndViewerSourcesUnchanged:true,flutterAndDependenciesUnchanged:true,previousReportsAndEvidenceUnchanged:true,artifacts,passed:true};
fs.writeFileSync(out+'/scope-verification.json',JSON.stringify(result,null,2));console.log(JSON.stringify({passed:true,archivedFilesVerified:result.archivedFilesVerified,changed:changed.length,unchanged:unchanged.length,pdfPages:pdf.reports.reduce((s,r)=>s+r.pages,0)}));
