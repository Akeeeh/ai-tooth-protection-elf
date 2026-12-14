const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const baseline='archive/stage5_v1.2',out='output/stage5_v1.3';
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const allowed=new Set(['.flutter-plugins','.flutter-plugins-dependencies','android/local.properties','design_preview/app.js','design_preview/assets/icons/dental/capture.svg','design_preview/dental-controls.css','design_preview/index.html','design_preview/serve.cjs','lib/app/app_theme.dart','lib/app/build_info.dart','lib/features/health/health_page.dart','pubspec.lock','pubspec.yaml','PROJECT_CONTEXT.md','WORKSPACE_PROJECT_CONTEXT.md','CHANGELOG.md','AGENTS.md','design_preview/DESIGN_SYSTEM.md','design_preview/README.md','docs/3d_asset_inventory.md','docs/STAGE5.md']);
const changed=[],unchanged=[];
for(const line of fs.readFileSync(baseline+'/SHA256SUMS.txt','utf8').trim().split('\n')){
 const [expected,relative]=line.split('  '),name=relative.replaceAll('\\','/');
 assert.equal(hash(path.join(baseline,relative)),expected,'Archived file changed: '+name);
 const current=name==='WORKSPACE_PROJECT_CONTEXT.md'?'../PROJECT_CONTEXT.md':relative;
 assert.ok(fs.existsSync(current),'Existing source missing: '+name);
 if(hash(current)!==expected){assert.ok(allowed.has(name),'Unexpected modification: '+name);changed.push(name);}else unchanged.push(name);
}
assert.deepEqual(changed.sort(),[...allowed].sort());
function versions(file){const s=fs.readFileSync(file,'utf8'),result={};for(const m of s.matchAll(/^  ([a-zA-Z0-9_]+):\r?\n([\s\S]*?)(?=^  [a-zA-Z0-9_]+:|^sdks:|$(?![\s\S]))/gm)){const v=m[2].match(/version: "([^"]+)"/);if(v)result[m[1]]=v[1];}return result;}
assert.deepEqual(versions('pubspec.lock'),versions(baseline+'/pubspec.lock'),'Dependency versions drifted');
const webManifest=JSON.parse(fs.readFileSync('design_preview/assets/icons/dental/release-info.json')),nativeManifest=JSON.parse(fs.readFileSync('assets/icons/dental/release-info.json'));
assert.deepEqual(webManifest,nativeManifest);
for(const name of ['capture','clear','restore']){
 const native='assets/icons/dental/'+name+'.svg',web='design_preview/'+native;
 assert.equal(hash(web),hash(native),'Web/native source mismatch');
 assert.equal(hash(native),nativeManifest.icons.find(i=>i.name===name).sha256);
}
assert.equal(hash('assets/icons/dental/capture.svg'),hash('docs/sources/stage5_v1.3/screenshot-fill.svg'));
assert.ok(fs.readFileSync('lib/app/build_info.dart','utf8').includes("'stage5_v1.3'"));
assert.ok(fs.readFileSync('pubspec.yaml','utf8').includes('version: 0.4.2+15'));
const apk=JSON.parse(fs.readFileSync(out+'/apk-integrity.json')),download=JSON.parse(fs.readFileSync(out+'/download-check.json')),browser=JSON.parse(fs.readFileSync(out+'/browser.json'));
assert.equal(hash(apk.apk),apk.sha256.toLowerCase());assert.equal(download.sha256,apk.sha256.toLowerCase());assert.equal(download.status,200);assert.equal(download.privateArchiveStatus,403);
assert.equal(browser.passed,20);assert.equal(browser.total,20);assert.ok(apk.signatureVerified&&apk.previousSignatureMatched&&apk.assets.length===12&&apk.assets.every(a=>a.pass));
assert.ok(fs.readFileSync(out+'/flutter-test-final.log','utf8').includes('+28: All tests passed!'));assert.ok(fs.readFileSync(out+'/flutter-analyze.log','utf8').includes('No issues found!'));assert.ok(fs.readFileSync(out+'/android-build-release.log','utf8').includes('BUILD SUCCESSFUL'));
for(const f of ['PROJECT_CONTEXT.md','../PROJECT_CONTEXT.md'])assert.ok(fs.readFileSync(f,'utf8').startsWith('# 当前交接 · stage5_v1.3'));
const result={executedAt:new Date().toISOString(),version:'stage5_v1.3',appVersion:'0.4.2+15',syncScope:'dental-model-toolbar',baseline,archivedFilesVerified:changed.length+unchanged.length,changed,unchangedCount:unchanged.length,modelsAndPreviousApkUnchanged:true,dependencyVersionsUnchanged:true,webNativeSvgAndReleaseManifestIdentical:true,apkSha256:apk.sha256,browserDownloadMatchesApk:true,htmlChecks:20,flutterTests:28,nativeDeviceInstallationTested:false,passed:true};
fs.writeFileSync(out+'/scope-verification.json',JSON.stringify(result,null,2));console.log(JSON.stringify({passed:true,baselineFiles:result.archivedFilesVerified,changed:changed.length,unchanged:unchanged.length,apk:apk.apk}));
