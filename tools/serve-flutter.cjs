const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../build/web');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.wasm':'application/wasm','.png':'image/png','.svg':'image/svg+xml','.css':'text/css','.glb':'model/gltf-binary'};
http.createServer((req,res)=>{
  let target;try{target=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));}catch{res.writeHead(400).end();return;}
  if(!target.startsWith(root+path.sep)&&target!==root){res.writeHead(403).end();return;}
  if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
  if(!fs.existsSync(target)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',types[path.extname(target)]||'application/octet-stream');
  res.setHeader('Cache-Control','no-store');
  fs.createReadStream(target).pipe(res);
}).listen(4180,'127.0.0.1',()=>console.log('Flutter Stage 1B: http://127.0.0.1:4180'));
