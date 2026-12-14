const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const root='F:/WorkBuddy_workplace/AI_smart_toothbrush/智能牙刷牙齿模型搜集';
const pairs=[
 [root+'/牙齿牙龈_精简交互预览.html','assets/web/dental/牙齿牙龈_精简交互预览.html'],
 [root+'/牙齿乳牙_精简交互预览.html','assets/web/dental/牙齿乳牙_精简交互预览.html'],
 [root+'/DentalVista/LICENSE','assets/licenses/DentalVista-LICENSE.txt'],
 [root+'/DentalVista/LICENSE','third_party_licenses/DentalVista_LICENSE.txt'],
 ['E:/工作 temp/teeth/AI护牙精灵-模型离线网站/AI护牙精灵-V6离线网站/models/assembled.glb','assets/models/toothbrush/assembled.glb']
];
const assets=pairs.map(([source,copy])=>({source,copy,bytes:fs.statSync(copy).size,sha256:sha(copy),sourceSha256:sha(source),pass:sha(copy)===sha(source)}));
const productFiles=[];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);e.isDirectory()?walk(p):productFiles.push(p);}}
for(const dir of ['lib','assets','design_preview'])walk(dir);
productFiles.push('pubspec.yaml','pubspec.lock');
const changedProductFiles=productFiles.filter(p=>!fs.existsSync('archive/project_v1.10/'+p)||sha(p)!==sha('archive/project_v1.10/'+p));
const result={executedAt:new Date().toISOString(),stage:'stage7_v1.0',html:'stage6_v1.1',flutter:'stage5_v2.3',app:'0.5.3+19',assets,sourceDirectoryReadable:fs.statSync(root+'/DentalVista').isDirectory(),productFilesChecked:productFiles.length,changedProductFiles,oldReleaseSha256:sha('deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk'),passed:assets.every(x=>x.pass)&&changedProductFiles.length===0};
fs.writeFileSync('output/stage7_v1.0/source-audit.json',JSON.stringify(result,null,2));
if(!result.passed)throw Error(JSON.stringify(result));
console.log(JSON.stringify({assets:assets.length,productFiles:productFiles.length,changedProductFiles,passed:result.passed}));
