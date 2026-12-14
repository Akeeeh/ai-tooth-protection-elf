// Export only: original runtime files, CSS, GLB bytes and business data remain untouched.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const revision=read('design_preview/index.html').match(/name="preview-revision" content="([^"]+)"/)[1];
if(revision.startsWith('stage3C_')) { require('./export-stage3c-single.cjs'); return; }
const js=s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';
const style=s=>'<style>'+s+'</style>';
const mark='data:image/svg+xml;base64,'+Buffer.from(read('design_preview/assets/mark.svg')).toString('base64');
const shared=`window.__offlineAppHtml=top.__offlineAppHtml;window.__offlineDentalHtml=top.__offlineDentalHtml;
window.fetch=async function(url){const key=String(url).includes('dentalvista.glb')?'dental':String(url).includes('assembled.glb')?'toothbrush':null;if(!key)throw Error('Offline asset unavailable: '+url);let b=top.__offlineBuffers[key];if(!b){const raw=atob(top.__offlineFiles[key]),a=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);b=top.__offlineBuffers[key]=a.buffer;}return new Response(b);};`;
let app=read('design_preview/app.js');
app=app.replace("if (!params.has('app'))", "if (!params.has('app')&&!window.__offlineApp)");
app=app.replaceAll('history.replaceState(',"if(location.protocol!=='about:')history.replaceState(");
app=app.replaceAll("location.protocol==='file:'?'*':location.origin","(window.__offlineApp||location.protocol==='file:')?'*':location.origin");
app=app.replace("(location.protocol!=='file:'&&e.origin!==location.origin)","(!window.__offlineApp&&location.protocol!=='file:'&&e.origin!==location.origin)");
app=app.replaceAll('assets/mark.svg',mark);
app=app.replace('src="assets/dental/viewer/index.html?v=${encodeURIComponent(previewRevision)}"','srcdoc="${esc(window.__offlineDentalHtml)}"');
app=app.replaceAll('src="index.html?app=1&rev=${encodeURIComponent(previewRevision)}#home"','srcdoc="${esc(window.__offlineAppHtml)}"');
app=app.replace('href="index.html?app=1&rev=${encodeURIComponent(previewRevision)}#home"','href="${location.href.split(\'#\')[0]}#offline-app"');
app=app.replace("if(location.protocol==='file:')$('.bench-note').insertAdjacentHTML", "if(false)$('.bench-note').insertAdjacentHTML");
const brush=read('design_preview/model-viewer.js').replace("if(location.protocol==='file:'){fail();return;}",'');
const adapter=read('design_preview/dental-viewer.js').replace("if(location.protocol==='file:'){clearInterval(poll);fail();}",'');
const embed=read('design_preview/assets/dental/viewer/embed.js').replace("if(location.protocol==='file:')throw Error('请通过本地 HTTP 预览服务打开。');",'');
let dental=read('design_preview/assets/dental/viewer/index.html').replace(/<link rel="stylesheet"[^>]+>/,style(read('design_preview/assets/dental/viewer/embed.css'))).replace(/<script src=[^>]+><\/script>/,'');
dental=dental.replace('</body>',js(shared)+js(embed)+'</body>');
const head='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="color-scheme" content="light"><meta name="preview-revision" content="'+revision+'"><title>AI 护牙精灵 · 双形态预览 · '+revision+'</title><link rel="icon" href="'+mark+'">'+['styles.css','mobile.css','polished.css','glass.css','typography.css','dental-controls.css','product-stage.css','interaction-motion.css'].map(f=>style(read('design_preview/'+f))).join('');
const product='<!doctype html><html lang="zh-CN"><head>'+head+'</head><body><div id="root"></div>'+js('window.__offlineApp=true;'+shared)+js(brush)+js(adapter)+js(read('design_preview/interaction-motion.js'))+js(app)+'</body></html>';
const files={},models=[];
for(const [key,p]of Object.entries({dental:'design_preview/assets/dental/dentalvista.glb',toothbrush:'assets/models/toothbrush/assembled.glb'})){const b=fs.readFileSync(path.join(root,p));files[key]=b.toString('base64');models.push({path:p,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')});}
const boot='window.__offlineBuffers={};window.__offlineFiles='+JSON.stringify(files)+';window.__offlineAppHtml='+JSON.stringify(product)+';window.__offlineDentalHtml='+JSON.stringify(dental)+';window.__offlineApp=location.hash===\'#offline-app\';';
const license='<!-- Dental model license and source (base64 UTF-8): '+Buffer.from(read('design_preview/assets/dental/LICENSE')+'\n'+read('design_preview/assets/dental/SOURCE.md')+'\n'+read('design_preview/assets/RESOURCE_NOTES.md')).toString('base64')+' -->';
const html='<!doctype html><html lang="zh-CN"><head>'+head+'</head><body><div id="root"></div>'+license+js(boot)+js(shared)+js(brush)+js(adapter)+js(read('design_preview/interaction-motion.js'))+js(app)+'</body></html>';
const out=path.join(root,'deliveries','AI-Tooth-Elf-'+revision+'-single.html');
if(fs.existsSync(out))throw Error('Refusing to overwrite frozen export');
fs.writeFileSync(out,html);
fs.writeFileSync(out+'.json',JSON.stringify({revision,file:path.basename(out),bytes:Buffer.byteLength(html),sha256:crypto.createHash('sha256').update(html).digest('hex'),models,css:'All eight current CSS layers embedded verbatim; desktop60/mobile56 unchanged',adaptation:'Only offline asset lookup, srcdoc frames and local-file guards adapted in export copies'},null,2));
console.log(JSON.stringify({out,bytes:Buffer.byteLength(html),revision}));
