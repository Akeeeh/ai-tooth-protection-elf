const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict');
const sourceRoot='F:\\WorkBuddy_workplace\\AI_smart_toothbrush\\智能牙刷牙齿模型搜集';
const files=['牙齿乳牙_精简交互预览.html','牙齿牙龈_精简交互预览.html','交接文件.md',
 'DentalVista/lite-child.html','DentalVista/lite-child.js','DentalVista/lite-child.css',
 'DentalVista/vite.lite-child.config.js','DentalVista/verify_child.mjs','DentalVista/LICENSE','DentalVista/README.md',
 'DentalVista/lite.html','DentalVista/lite.js','DentalVista/lite.css','DentalVista/vite.lite.config.js',
 'DentalVista/node_modules/three/LICENSE'];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const rows=files.map(relative=>{const source=path.join(sourceRoot,relative),bytes=fs.readFileSync(source);return {relative,source,accessible:true,bytes:bytes.length,sha256:hash(bytes)};});
for(const directory of ['DentalVista/dist-lite-child','DentalVista/dist-lite']){
 assert.ok(fs.statSync(path.join(sourceRoot,directory)).isDirectory());
 rows.push({relative:directory,source:path.join(sourceRoot,directory),accessible:true,directory:true});
}
const checks=[];
for(const [source,target]of [
 ['牙齿乳牙_精简交互预览.html','assets/web/dental/牙齿乳牙_精简交互预览.html'],
 ['牙齿牙龈_精简交互预览.html','assets/web/dental/牙齿牙龈_精简交互预览.html'],
 ['DentalVista/LICENSE','third_party_licenses/DentalVista_LICENSE.txt'],
 ['DentalVista/LICENSE','assets/licenses/DentalVista-LICENSE.txt'],
 ['DentalVista/node_modules/three/LICENSE','assets/licenses/Threejs-LICENSE.txt']]){
 const a=fs.readFileSync(path.join(sourceRoot,source)),b=fs.readFileSync(target);
 assert.ok(a.equals(b),target+' differs from source');
 checks.push({source,target,bytes:b.length,sha256:hash(b),exactCopy:true});
}
const copyright='Copyright (c) 2026 FreedomAI 自由动脉 / FreedomIntelligence';
const license=fs.readFileSync(path.join(sourceRoot,'DentalVista/LICENSE'),'utf8');
assert.ok(license.includes(copyright)&&license.includes('must not be')&&license.includes('clinical diagnosis or treatment'));
const originalHtmlNotices=files.slice(0,2).map(f=>({relative:f,copyrightPresent:fs.readFileSync(path.join(sourceRoot,f),'utf8').includes(copyright),
  inlineLicenseMarker:fs.readFileSync(path.join(sourceRoot,f),'utf8').includes('@license')}));
const report={executedAt:new Date().toISOString(),sourceRoot,repository:'https://github.com/FreedomIntelligence/DentalVista',
 authority:'User-provided attribution, local README/LICENSE/source checked; no claim of online upstream authorization.',
 handoff:'交接文件(2).md not found; user approved using original 交接文件.md section15 and actual source.',
 files:rows,copies:checks,originalHtmlNotices,
 noticeStatus:'Original supplied single files lack searchable copyright/@license headers. HTML bytes retained; complete DentalVista and Three.js original notices are bundled separately and readable offline. No upstream build/inline changes made.'};
fs.writeFileSync('output/stage3D_v1.0/asset-audit.json',JSON.stringify(report,null,2));
console.log(`${rows.length} source locations readable; ${checks.length} byte-exact copies; full licenses verified`);
