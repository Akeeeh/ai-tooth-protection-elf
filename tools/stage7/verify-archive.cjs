const fs=require('node:fs'),crypto=require('node:crypto');
const root='archive/project_v1.10/';
const lines=fs.readFileSync(root+'SHA256SUMS.txt','utf8').trim().split(/\r?\n/);
const bad=[];
for(const line of lines){const file=line.slice(66),want=line.slice(0,64),got=crypto.createHash('sha256').update(fs.readFileSync(root+file)).digest('hex');if(got!==want)bad.push(file);}
const result={executedAt:new Date().toISOString(),archive:root,files:lines.length,mismatched:bad,passed:bad.length===0};
fs.writeFileSync('output/stage7_v1.0/archive-final-integrity.json',JSON.stringify(result,null,2));
if(bad.length)throw Error(JSON.stringify(bad));
console.log(JSON.stringify(result));
