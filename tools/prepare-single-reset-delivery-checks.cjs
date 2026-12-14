const fs=require('node:fs');
const version='stage3C_v1.3',out='output/'+version;
for(const kind of ['package','single']){
 fs.mkdirSync(`${out}/${kind}`,{recursive:true});
 fs.mkdirSync(`output/web-versions/${version}/${kind}`,{recursive:true});
 const base=kind==='package'?'http://127.0.0.1:4194/design_preview/index.html':`file:///F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/deliveries/AI-Tooth-Elf-${version}-single.html`;
 let dual=fs.readFileSync(`${out}/verify-dual.js`,'utf8').replaceAll('http://127.0.0.1:4189/design_preview/index.html',base).replaceAll('http://127.0.0.1:4189/',kind==='package'?'http://127.0.0.1:4194/':base).replace("out='output/web-versions/'+revision+'/'","out='output/web-versions/'+revision+'/${kind}/'");
 fs.writeFileSync(`${out}/verify-${kind}-dual.js`,dual);
 let dental=fs.readFileSync('tools/verify-platform-single-reset.js','utf8').replaceAll('http://127.0.0.1:4189/design_preview/index.html',base).replace(`out='${out}/'`,`out='${out}/${kind}/'`);
 fs.writeFileSync(`${out}/verify-${kind}-dental.js`,dental);
}
let apk=fs.readFileSync('tools/verify-acceptance-apk.ps1','utf8').replaceAll('stage3C_v1.2','CURRENT').replaceAll('stage3C_v1.1','stage3C_v1.2').replaceAll('CURRENT',version).replaceAll('0.3.3+10','0.3.4+11').replaceAll('versionCode10/versionName0.3.3','versionCode11/versionName0.3.4').replace("versionCode='10' versionName='0.3.3'","versionCode='11' versionName='0.3.4'");
fs.writeFileSync('tools/verify-single-reset-apk.ps1',apk);
let integrity=fs.readFileSync('tools/verify-stage3c-platform-integrity.ps1','utf8').replaceAll('stage3C_v1.1',version).replaceAll('stage3C_v1.0','stage3C_v1.2');
fs.writeFileSync('tools/verify-single-reset-platform.ps1',integrity);
fs.writeFileSync('tools/verify-single-reset-export.cjs',fs.readFileSync('tools/verify-stage3c-export.cjs','utf8').replaceAll('stage3C_v1.1',version));
