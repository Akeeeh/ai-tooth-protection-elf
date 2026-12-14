/* One authorized typography revision. Geometry and copy are left intact. */
const fs=require('node:fs');
if(!fs.existsSync('archive/stage6_v1.0/ARCHIVE_MANIFEST.md'))throw Error('Archive before modifying source');
if(fs.readFileSync('design_preview/index.html','utf8').includes('content="stage6_v1.1"'))throw Error('Typography migration already applied; edit the canonical stylesheet for later revisions');
const out='output/stage6_v1.1',changes=[];
function role(selector){
 if(/\bh1\b/.test(selector))return 'hero';
 if(/bottom-nav.*button/.test(selector))return 'tab';
 if(/nav-item/.test(selector))return 'nav';
 if((/\bmetric\b|\bclock\b/.test(selector)&&!selector.includes('small'))||/stat-block.*strong|report-stats strong|s5-record-top b/.test(selector))return 'data';
 if(/\bh[23]\b|brand strong|topbar:before|flow-title|mode-name/.test(selector))return 'section';
 if(/button|\.btn\b|text-btn|language-option|scale-btn|phone-orientation/.test(selector))return 'button';
 if(/select|textarea|\binput\b|\.bubble\b|companion-bubble p|list-row/.test(selector)&&!selector.includes('small'))return 'body';
 return null;
}
for(const name of fs.readdirSync('design_preview').filter(n=>n.endsWith('.css')&&n!=='typography.css')){
 const file='design_preview/'+name,original=fs.readFileSync(file,'utf8');
 const result=original.replace(/([^{}]+)\{([^{}]*)\}/g,(block,selector,declarations)=>{
  const type=role(selector);
  const converted=declarations.replace(/(^|;)\s*(font-size|font-family|font-weight|line-height|letter-spacing|font|stroke-width)\s*:\s*([^;}]*)/g,(match,start,property,raw)=>{
   const value=raw.replace(/\s*!important\s*$/,'').trim();let next=value;
   if(property==='font-size'&&!value.startsWith('var(')){
    const n=parseFloat(value)*(value.endsWith('pt')?4/3:1);
    const tier=type||(n>=34?'data':n>=16?'section':n>=14?'body':n>=13?'note':'caption');next='var(--fs-'+tier+')';
   }else if(property==='font-family'&&!value.startsWith('var(')&&value!=='inherit')next='var(--font-zh)';
   else if(property==='font-weight'&&!value.startsWith('var(')&&value!=='inherit')next='var(--fw-'+(type==='data'||/\.active|\.selected|aria-pressed/.test(selector)?'bold':type==='section'&&!/brand|topbar/.test(selector)?'medium':'regular')+')';
   else if(property==='line-height'&&!value.startsWith('var(')&&value!=='inherit')next='var(--lh-'+(type==='hero'?'hero':type==='data'?'data':type==='section'?'section':type==='button'||type==='nav'||type==='tab'?'control':'body')+')';
   else if(property==='letter-spacing'&&!value.startsWith('var(')&&value!=='inherit')next='var(--ls-'+(type==='hero'?'title':'normal')+')';
   else if(property==='font'&&value!=='inherit'&&!value.startsWith('var('))next='var(--fw-regular) var(--fs-body)/var(--lh-body) var(--font-zh)';
   else if(property==='stroke-width'&&selector.includes('.icon'))next='var(--icon-stroke)';
   if(next!==raw.trim())changes.push({file,selector:selector.trim(),property,before:raw.trim(),after:next});
   return start+property+':'+next;
  });
  return selector+'{'+converted+'}';
 });
 if(result!==original)fs.writeFileSync(file,result);
}
fs.copyFileSync(out+'/typography.css','design_preview/typography.css');
let index=fs.readFileSync('design_preview/index.html','utf8');
index=index.replace(/<link rel="stylesheet" href="typography\.css[^\"]*">\s*/,'').replaceAll('stage6_v1.0','stage6_v1.1').replace('</head>','<link rel="stylesheet" href="typography.css?v=stage6_v1.1"></head>');
fs.writeFileSync('design_preview/index.html',index);
const legacyFile='design_preview/stage3c.html',legacy=fs.readFileSync(legacyFile,'utf8');
if(!legacy.includes('href="typography.css'))fs.writeFileSync(legacyFile,legacy.replace('</head>','<link rel="stylesheet" href="typography.css?v=stage6_v1.1"></head>'));
const appFile='design_preview/app.js',app=fs.readFileSync(appFile,'utf8');
if(!app.includes('font-weight:500'))throw Error('Expected inline type style missing');
fs.writeFileSync(appFile,app.replace('font-weight:500','font-weight:var(--fw-regular)'));
fs.writeFileSync(out+'/type-migration.json',JSON.stringify({changes:changes.length,files:[...new Set(changes.map(c=>c.file))],declarations:changes},null,2));
console.log(JSON.stringify({declarations:changes.length,cssFiles:[...new Set(changes.map(c=>c.file))],canonical:'design_preview/typography.css',version:'stage6_v1.1'}));
