const fs=require('node:fs'),out='output/stage3C_v1.4',version='stage3C_v1.4';
for(const kind of ['package','single']){
 fs.mkdirSync(`${out}/${kind}`,{recursive:true});fs.mkdirSync(`output/web-versions/${version}/${kind}`,{recursive:true});
 const base=kind==='package'?'http://127.0.0.1:4197/design_preview/index.html':`file:///F:/GPTworkplace/re_develop_app/ai_tooth_protection_elf/deliveries/AI-Tooth-Elf-${version}-offline.html`;
 let dual=fs.readFileSync(`${out}/verify-dual.js`,'utf8').replaceAll('http://127.0.0.1:4196/design_preview/index.html',base).replaceAll('http://127.0.0.1:4196/',kind==='package'?'http://127.0.0.1:4197/':base).replace("out='output/web-versions/'+revision+'/'","out='output/web-versions/'+revision+'/${kind}/'");fs.writeFileSync(`${out}/verify-${kind}-dual.js`,dual);
 let dental=fs.readFileSync(`${out}/verify-dental.js`,'utf8').replaceAll('http://127.0.0.1:4196/design_preview/index.html',base).replace(`out='${out}/'`,`out='${out}/${kind}/'`);fs.writeFileSync(`${out}/verify-${kind}-dental.js`,dental);
}
