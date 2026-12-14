const fs=require('node:fs');
for(const name of process.argv.slice(2)) {
  const p='output/stage7_v1.0/'+name;
  const s=fs.readFileSync(p+'.log','utf8');
  const match=s.match(/### Result\s*\n([\s\S]*?)\n### /);
  if(!match) {console.log(name+': '+s.slice(0,1200));continue;}
  const result=JSON.parse(match[1]);
  fs.writeFileSync(p+'.json',JSON.stringify(result,null,2));
  console.log(JSON.stringify({suite:name,passed:result.passed,total:result.total,samples:result.samples?.length,failure:result.failure,failed:(result.checks??result.results??[]).filter(x=>!x.pass),errors:result.errors}));
}
