const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const web=path.resolve(__dirname,'../design_preview');
const read=file=>fs.readFileSync(path.join(web,file),'utf8');
const sheets=fs.readdirSync(web).filter(f=>f.endsWith('.css'));
const linked=[...read('index.html').matchAll(/href="([^"?]+\.css)(?:\?[^"]*)?"/g)].map(m=>m[1]);
assert.equal(linked.at(-1),'typography.css','Load typography after component styles');
assert.deepEqual([...linked].sort(),sheets);
const tokens=read('typography.css');
let count=0;
for(const file of sheets){
 const css=read(file).replace(/\/\*[\s\S]*?\*\//g,'');
 if(file!=='typography.css')assert.doesNotMatch(css,/--(?:fs|fw|lh|font)-[\w-]+\s*:/,file);
 for(const [,key,value] of css.matchAll(/(?:^|[;{])\s*(font(?:-size|-weight|-family)?|line-height)\s*:\s*([^;}]+)/g)){
  assert.match(value.trim(),/^(?:inherit|(?:var\(--[\w-]+\)(?:[\s/]+|$))+)$/,file+' '+key+' '+value);
  for(const [,name] of value.matchAll(/var\((--[\w-]+)\)/g))assert.ok(tokens.includes(name+':'),name);
  count++;
 }
}
console.log('PASS',sheets.length,'stylesheets,',count,'tokenized or inherited type declarations');