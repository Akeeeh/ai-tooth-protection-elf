/* Native JavaScript/WebGL viewer of the supplied DentalVista GLB.
 * Only permanent enamel crowns and gingiva are rendered. No framework/runtime.
 * Plaque is a procedural visual illustration, never a calibrated area measure.
 */
(() => {
'use strict';
const canvas=document.querySelector('canvas'),status=document.querySelector('[role="status"]');
const I=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function mul(a,b){const c=new Float32Array(16);for(let col=0;col<4;col++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)c[col*4+row]+=a[k*4+row]*b[col*4+k];return c;}
function nodeMatrix(n){if(n.matrix)return new Float32Array(n.matrix);const[x,y,z,w]=n.rotation||[0,0,0,1],[sx,sy,sz]=n.scale||[1,1,1],t=n.translation||[0,0,0];return new Float32Array([(1-2*y*y-2*z*z)*sx,(2*x*y+2*z*w)*sx,(2*x*z-2*y*w)*sx,0,(2*x*y-2*z*w)*sy,(1-2*x*x-2*z*z)*sy,(2*y*z+2*x*w)*sy,0,(2*x*z+2*y*w)*sz,(2*y*z-2*x*w)*sz,(1-2*x*x-2*y*y)*sz,0,...t,1]);}
function point(m,x,y,z){return[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];}
function normals(m){const a=m[0],b=m[4],c=m[8],d=m[1],e=m[5],f=m[9],g=m[2],h=m[6],i=m[10],det=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);return new Float32Array([(e*i-f*h)/det,(c*h-b*i)/det,(b*f-c*e)/det,(f*g-d*i)/det,(a*i-c*g)/det,(c*d-a*f)/det,(d*h-e*g)/det,(b*g-a*h)/det,(a*e-b*d)/det]);}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),unit=a=>{const n=Math.hypot(...a);return a.map(v=>v/n);},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function camera(){const eye=[Math.sin(yaw)*distance,elevation*distance,Math.cos(yaw)*distance],z=unit(eye),x=unit(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);}
function jawMatrix(){const a=jaw*24*Math.PI/180,c=Math.cos(a),s=Math.sin(a),m=I();m[5]=m[10]=c;m[6]=s;m[9]=-s;m[13]=11-jaw*1.5-c*11-s*90;m[14]=-90+jaw*7-s*11+c*90;return m;}
const inventory=[11,12,13,14,15,16,17,18,21,22,23,24,25,26,27,28,31,32,33,34,35,36,37,38,41,42,43,44,45,46,47,48];
let gl,program,uniforms,attrs,doc,bytes,binOffset,normalize,ro,raf=0,disposed=false,active=true,snapshot=null,drawable=[],buffers=[],shaders=[],region='all',jaw=.16,yaw=.38,elevation=.32,distance=3.5,selected=null,drag=null;
const states=new Map(inventory.map(id=>[id,null]));
const emit=(name,detail)=>window.dispatchEvent(new CustomEvent(name,{detail}));
function fail(message){if(disposed)return;status.hidden=false;status.textContent='牙齿 3D 暂未加载。'+message;if(window.__dentalEmbed)window.__dentalEmbed.ready=false;emit('dental-error',{message});}
function requestDraw(){if(!disposed&&!raf)raf=requestAnimationFrame(()=>{raf=0;if(program&&active)render();});}
function visible(p){if(region==='all')return true;if(region==='upper')return!p.lower;if(region==='lower')return p.lower;if(!p.fdi)return true;const n=p.fdi%10;return region==='anterior'?n<=3:n>=4;}
function projection(){const f=1/Math.tan(40*Math.PI/360),near=.1,far=100,m=new Float32Array(16);m[0]=f/(canvas.width/canvas.height);m[5]=f;m[10]=(far+near)/(near-far);m[11]=-1;m[14]=2*far*near/(near-far);return m;}
function render(picking=false){
 if(disposed||!gl||gl.isContextLost())return;
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const ratio=Math.min(devicePixelRatio||1,1.5),w=Math.round(rect.width*ratio),h=Math.round(rect.height*ratio);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 gl.viewport(0,0,w,h);gl.useProgram(program);gl.clearColor(0,0,0,picking?1:0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(picking){gl.disable(gl.DITHER);gl.disable(gl.BLEND);}else gl.enable(gl.DITHER);
 const view=camera(),proj=projection(),open=jawMatrix();
 gl.uniform1f(uniforms.pick,picking?1:0);
 for(const p of drawable){if(!visible(p))continue;const model=mul(normalize,p.lower?mul(open,p.world):p.world),mv=mul(view,model);
  gl.uniformMatrix4fv(uniforms.mvp,false,mul(proj,mv));gl.uniformMatrix3fv(uniforms.normal,false,normals(mv));gl.uniform3fv(uniforms.color,p.fdi?[.94,.94,.90]:[.64,.31,.39]);
  gl.uniform1f(uniforms.fdi,p.fdi||0);gl.uniform1f(uniforms.coverage,p.fdi?(states.get(p.fdi)??0)/100:0);gl.uniform1f(uniforms.selected,p.fdi===selected?1:0);
  for(const [a,b,location]of[[p.pos,p.position,attrs.pos],[p.norm,p.normal,attrs.norm]]){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(location,3,gl.FLOAT,!!a.normalized,doc.bufferViews[a.bufferView].byteStride||0,a.byteOffset||0);}
  if(p.idx){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,p.index);gl.drawElements(gl.TRIANGLES,p.idx.count,p.idx.componentType,p.idx.byteOffset||0);}else gl.drawArrays(gl.TRIANGLES,0,p.pos.count);
 }
 if(!picking){const error=gl.getError();if(error!==gl.NO_ERROR)fail('WebGL 绘制错误。');}
}
function pick(x,y){if(!program||disposed)return null;render(true);const rect=canvas.getBoundingClientRect(),pixel=new Uint8Array(4);gl.readPixels(Math.min(canvas.width-1,Math.max(0,Math.floor(x/rect.width*canvas.width))),Math.min(canvas.height-1,Math.max(0,Math.floor((rect.height-y)/rect.height*canvas.height))),1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);render();return inventory.includes(pixel[0])?pixel[0]:null;}
function applySnapshot(next){
 if(!next||next.mode!=='plaque'||!Array.isArray(next.teeth)||next.teeth.length!==32)throw Error('A complete adult plaque snapshot is required');
 const ids=next.teeth.map(t=>Number(t.fdi));if(new Set(ids).size!==32||ids.some(id=>!inventory.includes(id)))throw Error('Unsupported FDI inventory');
 if(next.teeth.some(t=>t.coverage!==null&&(!Number.isFinite(t.coverage)||t.coverage<0||t.coverage>100)))throw Error('Coverage must be null or 0–100');
 snapshot=structuredClone(next);for(const t of snapshot.teeth)states.set(Number(t.fdi),t.coverage);selected=null;requestDraw();
}
function diagnostics(){return {renderer:'native-webgl',revision:document.querySelector('meta[name="preview-revision"]').content,teethCount:32,gums:2,primitives:drawable.length,unknownCount:[...states.values()].filter(v=>v===null).length,positiveCount:[...states.values()].filter(v=>v>0).length,region,jaw,yaw,elevation,distance,active,selected,visibleFDI:[...new Set(drawable.filter(p=>p.fdi&&visible(p)).map(p=>p.fdi))]};}
function reset(){region='all';jaw=.16;yaw=.38;elevation=.32;distance=3.5;selected=null;requestDraw();}
function selectFDI(id){id=Number(id);if(inventory.includes(id)){selected=id;requestDraw();}}
function setRegion(value){if(['all','upper','lower','anterior','posterior'].includes(value)){region=value;requestDraw();}}
function setJaw(value){if(Number.isFinite(value)&&value>=0&&value<=1){jaw=value;requestDraw();}}
function rotate(direction){if(direction===-1||direction===1){yaw+=direction*.22;requestDraw();}}
function zoom(factor){if(factor===.82||factor===1.22){distance=Math.min(7,Math.max(1.8,distance*factor));requestDraw();}}
function setActive(value){active=!!value;if(active)requestDraw();}
function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);ro?.disconnect();if(gl){buffers.forEach(b=>gl.deleteBuffer(b));shaders.forEach(s=>gl.deleteShader(s));if(program)gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext();}drawable=[];if(window.__dentalEmbed)window.__dentalEmbed.ready=false;}
canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;if(drag.moved){yaw+=(e.clientX-drag.lastX)*.01;elevation=Math.max(-.7,Math.min(1.1,elevation+(e.clientY-drag.lastY)*.006));requestDraw();}drag.lastX=e.clientX;drag.lastY=e.clientY;});
canvas.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId&&!drag.moved){const r=canvas.getBoundingClientRect(),fdi=pick(e.clientX-r.left,e.clientY-r.top);if(fdi){selectFDI(fdi);emit('dental-select',{fdi});}}drag=null;});
canvas.addEventListener('pointercancel',()=>{drag=null;});
canvas.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-1:1);}if(e.key==='Home'){e.preventDefault();reset();}});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('WebGL 上下文已丢失，请刷新。');});
window.addEventListener('pagehide',dispose);
(async()=>{try{
 if(location.protocol==='file:')throw Error('请通过本地 HTTP 预览服务打开。');
 const response=await fetch('../dentalvista.glb');if(!response.ok)throw Error('无法读取本地 GLB。');bytes=await response.arrayBuffer();if(disposed)return;
 const header=new DataView(bytes);if(header.getUint32(0,true)!==0x46546c67||header.getUint32(4,true)!==2||header.getUint32(16,true)!==0x4e4f534a)throw Error('GLB 2.0 格式错误。');
 const jsonLength=header.getUint32(12,true);doc=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,jsonLength)));binOffset=28+jsonLength;
 if(header.getUint32(24+jsonLength,true)!==0x004e4942||doc.extensionsRequired?.length||doc.images?.length||doc.skins?.length||doc.buffers?.some(b=>b.uri))throw Error('GLB 含未支持的外部或压缩依赖。');
 gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!gl)throw Error('浏览器不支持 WebGL。');const uint=gl.getExtension('OES_element_index_uint');
 function shader(type,code){const s=gl.createShader(type);shaders.push(s);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
 program=gl.createProgram();
 gl.attachShader(program,shader(gl.VERTEX_SHADER,`attribute vec3 aPosition;attribute vec3 aNormal;uniform mat4 uMVP;uniform mat3 uNormal;varying vec3 vLocal;varying vec3 vNormal;void main(){vLocal=aPosition;vNormal=normalize(uNormal*aNormal);gl_Position=uMVP*vec4(aPosition,1.0);}`));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 vLocal;varying vec3 vNormal;uniform vec3 uColor;uniform float uCoverage,uSelected,uFDI,uPick;
 float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){if(uPick>0.5){gl_FragColor=vec4(uFDI/255.0,0,0,1);return;}vec3 col=uColor;if(uFDI>0.0&&uCoverage>0.0){float n=noise(vLocal*.48+vec3(uFDI*.37));float cerv=1.0-smoothstep(.2,7.0,vLocal.y);float field=.55*n+.45*cerv;float mask=smoothstep(.72-.35*sqrt(uCoverage)-.035,.72-.35*sqrt(uCoverage)+.035,field)*smoothstep(0.0,.02,uCoverage);col=mix(col,vec3(.366,.014,.188),mask*.92);}if(uSelected>0.5)col=mix(col,vec3(.27,.55,.35),.18);vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;vec3 l=normalize(vec3(-.5,.9,1.5));float key=max(dot(n,l),0.0);float fill=max(dot(n,normalize(vec3(.7,-.5,1.0))),0.0);float light=uFDI>0.0?.88+.10*key+.06*fill:.58+.42*key+.08*fill;float spec=pow(max(dot(n,normalize(l+vec3(0,0,1))),0.0),32.0);gl_FragColor=vec4(pow(max(col*light+vec3(.10)*spec,vec3(0)),vec3(.4545)),1);}`));
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('渲染程序链接失败。');
 attrs={pos:gl.getAttribLocation(program,'aPosition'),norm:gl.getAttribLocation(program,'aNormal')};uniforms={};for(const[k,n]of Object.entries({mvp:'uMVP',normal:'uNormal',color:'uColor',coverage:'uCoverage',selected:'uSelected',fdi:'uFDI',pick:'uPick'}))uniforms[k]=gl.getUniformLocation(program,n);
 const uploads=new Map(),min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 function upload(id,target){const key=id+'/'+target;if(uploads.has(key))return uploads.get(key);const v=doc.bufferViews[id],b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,new Uint8Array(bytes,binOffset+(v.byteOffset||0),v.byteLength),gl.STATIC_DRAW);buffers.push(b);uploads.set(key,b);return b;}
 function walk(id,parent,lower=false){const n=doc.nodes[id],world=mul(parent,nodeMatrix(n));lower=lower||n.name==='lowerJaw';const match=/^t([1-4][1-8])_enamel$/.exec(n.name||''),gum=/^gum_(upper|lower)$/.test(n.name||'');if(n.mesh!==undefined&&(match||gum)){for(const p of doc.meshes[n.mesh].primitives){
  if((p.mode??4)!==4||p.attributes.NORMAL===undefined)throw Error('不支持的网格。');const pos=doc.accessors[p.attributes.POSITION],norm=doc.accessors[p.attributes.NORMAL],idx=p.indices===undefined?null:doc.accessors[p.indices];if(pos.componentType!==5126||norm.componentType!==5126||pos.sparse||norm.sparse||idx?.sparse||(idx?.componentType===5125&&!uint))throw Error('不支持的顶点格式。');
  for(const x of[pos.min[0],pos.max[0]])for(const y of[pos.min[1],pos.max[1]])for(const z of[pos.min[2],pos.max[2]]){const v=point(world,x,y,z);for(let k=0;k<3;k++){min[k]=Math.min(min[k],v[k]);max[k]=Math.max(max[k],v[k]);}}
  drawable.push({fdi:match?Number(match[1]):null,lower,world,pos,norm,idx,position:upload(pos.bufferView,gl.ARRAY_BUFFER),normal:upload(norm.bufferView,gl.ARRAY_BUFFER),index:idx?upload(idx.bufferView,gl.ELEMENT_ARRAY_BUFFER):null});
 }}n.children?.forEach(c=>walk(c,world,lower));}
 doc.scenes[doc.scene||0].nodes.forEach(n=>walk(n,I()));if(new Set(drawable.filter(p=>p.fdi).map(p=>p.fdi)).size!==32||drawable.filter(p=>!p.fdi).length!==2)throw Error('牙列与牙龈结构不完整。');
 const scale=1.85/Math.max(...max.map((v,k)=>v-min[k]));normalize=I();normalize[0]=normalize[5]=normalize[10]=scale;for(let k=0;k<3;k++)normalize[12+k]=-(min[k]+max[k])*.5*scale;
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.enableVertexAttribArray(attrs.pos);gl.enableVertexAttribArray(attrs.norm);
 window.__dentalEmbed={ready:true,applySnapshot,getSnapshot:()=>snapshot?structuredClone(snapshot):null,getDiagnostics:diagnostics,setRegion,setJaw,zoom,rotate,reset,selectFDI,setActive,capture:()=>{render();return canvas.toDataURL('image/png');},pick,dispose};
 ro=new ResizeObserver(requestDraw);ro.observe(canvas);status.hidden=true;render();emit('dental-ready',{});
}catch(error){fail(error.message);}})();
})();
