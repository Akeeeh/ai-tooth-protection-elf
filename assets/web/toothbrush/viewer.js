/* Minimal, dependency-free GLB 2.0 viewer for the inspected local V6 asset.
 * Native WebGL only. Static triangle meshes; simple lighting approximates PBR.
 * No textures/animation/skins/Draco support; unsupported inputs fail visibly.
 */
window.ToothbrushViewer = (() => {
 'use strict';
 let cachedAsset;
 const identity=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
 function mul(a,b){const c=new Float32Array(16);for(let col=0;col<4;col++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)c[col*4+row]+=a[k*4+row]*b[col*4+k];return c;}
 function point(m,x,y,z){return [m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];}
 function nodeMatrix(n){
  if(n.matrix)return new Float32Array(n.matrix);
  const [x,y,z,w]=n.rotation||[0,0,0,1],[sx,sy,sz]=n.scale||[1,1,1],t=n.translation||[0,0,0];
  return new Float32Array([(1-2*y*y-2*z*z)*sx,(2*x*y+2*z*w)*sx,(2*x*z-2*y*w)*sx,0,(2*x*y-2*z*w)*sy,(1-2*x*x-2*z*z)*sy,(2*y*z+2*x*w)*sy,0,(2*x*z+2*y*w)*sz,(2*y*z-2*x*w)*sz,(1-2*x*x-2*y*y)*sz,0,...t,1]);
 }
 function normalMatrix(m){
  const a=m[0],b=m[4],c=m[8],d=m[1],e=m[5],f=m[9],g=m[2],h=m[6],i=m[10];
  const det=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);if(Math.abs(det)<1e-18)throw Error('Invalid model transform');
  return new Float32Array([(e*i-f*h)/det,(c*h-b*i)/det,(b*f-c*e)/det,(f*g-d*i)/det,(a*i-c*g)/det,(c*d-a*f)/det,(d*h-e*g)/det,(b*g-a*h)/det,(a*e-b*d)/det]);
 }
 function rotation(yaw,tilt){const y=identity(),x=identity();y[0]=Math.cos(yaw);y[2]=-Math.sin(yaw);y[8]=Math.sin(yaw);y[10]=Math.cos(yaw);x[5]=Math.cos(tilt);x[6]=Math.sin(tilt);x[9]=-Math.sin(tilt);x[10]=Math.cos(tilt);return mul(x,y);}
 async function asset(){
  if(!cachedAsset)cachedAsset=fetch('../../models/toothbrush/assembled-runtime.glb').then(r=>{if(!r.ok)throw Error(`GLB HTTP ${r.status}`);return r.arrayBuffer();}).then(buffer=>{
   const view=new DataView(buffer);if(view.getUint32(0,true)!==0x46546c67||view.getUint32(4,true)!==2)throw Error('Expected GLB 2.0');
   if(view.getUint32(16,true)!==0x4e4f534a)throw Error('Missing GLB JSON');
   const jsonSize=view.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,jsonSize)));
   if(j.extensionsRequired?.length||j.images?.length||j.skins?.length)throw Error('Unsupported GLB feature');
   if(j.buffers?.some(b=>b.uri))throw Error('Unexpected external dependency');
   const binHeader=20+jsonSize;if(view.getUint32(binHeader+4,true)!==0x004e4942)throw Error('Missing GLB binary');
   return {j,buffer,binOffset:binHeader+8};
  }).catch(err=>{cachedAsset=null;throw err;});
  return cachedAsset;
 }
 function mount(stage){
  let disposed=false,gl=null,program=null,buffers=[],shaders=[],ro=null,reflectionTimer=0,vaos=[],scheduled=0,yaw=0,tilt=0,zoom=1,drag=null,pinch=null,lastTap=null,draw=null,drawable=[];
  const swipeOnly=stage.hasAttribute('data-swipe-only');
  const pointers=new Map();
  const canvas=stage.querySelector('canvas'),status=stage.querySelector('.model-status');
  // Mirror the current GPU-rendered model, never a replacement image or extra GLB.
  const base=document.createElement('div');base.className='model-base';base.setAttribute('aria-hidden','true');
  const reflection=document.createElement('canvas');reflection.className='model-reflection';reflection.setAttribute('aria-hidden','true');
  stage.append(base,reflection);const mirror=reflection.getContext('2d');
  function reflect(planeRatio){if(!mirror)return;const w=canvas.width,h=canvas.height;if(reflection.width!==w||reflection.height!==h){reflection.width=w;reflection.height=h;}
   mirror.setTransform(1,0,0,1,0,0);mirror.clearRect(0,0,w,h);mirror.save();const plane=h*planeRatio;
   mirror.translate(0,plane*1.28);mirror.scale(1,-.28);mirror.drawImage(canvas,0,0);mirror.restore();
   mirror.globalCompositeOperation='destination-in';const fade=mirror.createLinearGradient(0,plane,0,h*.99);fade.addColorStop(0,'rgba(0,0,0,.8)');fade.addColorStop(1,'rgba(0,0,0,0)');mirror.fillStyle=fade;mirror.fillRect(0,0,w,h);mirror.globalCompositeOperation='source-over';
  }
  stage.dataset.modelState='loading';status.hidden=false;
  const fail=()=>{if(disposed)return;status.hidden=false;status.className='model-status error';status.innerHTML='牙刷 3D 模型暂时无法显示<br><small>请检查浏览器图形支持后重试。<br>页面其他功能仍可使用。</small>';stage.dataset.modelState='error';};
  const requestDraw=()=>{if(!disposed&&!scheduled)scheduled=requestAnimationFrame(()=>{scheduled=0;if(draw)draw();});};
  const setZoom=value=>{zoom=Math.max(.8,Math.min(1.15,value));requestDraw();};
  const reset=()=>{yaw=0;tilt=0;zoom=1;drag=null;pinch=null;lastTap=null;requestDraw();};
  function rebase(){
   if(swipeOnly){
    // Ignore the remainder of a multi-touch gesture, even after one finger lifts.
    const [first]=pointers.entries();
    drag=pointers.size===1&&!first[1].multi?{id:first[0],x:first[1].x,yaw}:null;
    return;
   }
   const list=[...pointers.entries()];drag=list.length===1?{id:list[0][0],x:list[0][1].x,yaw}:null;pinch=list.length>=2?{distance:Math.max(1,Math.hypot(list[0][1].x-list[1][1].x,list[0][1].y-list[1][1].y)),zoom}:null;}
  const pointerDown=e=>{if(e.button!==0)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,time:performance.now(),multi:false});if(pointers.size>1){lastTap=null;for(const p of pointers.values())p.multi=true;}rebase();canvas.setPointerCapture(e.pointerId);};
  const pointerMove=e=>{const p=pointers.get(e.pointerId);if(!p)return;
   if(swipeOnly){
    if(drag?.id!==e.pointerId)return;
    const dx=e.clientX-p.startX,dy=e.clientY-p.startY;
    if(!drag.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=4)drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
    if(drag.axis!=='x')return;
   }
   p.x=e.clientX;p.y=e.clientY;if(pinch&&pointers.size>=2){const [a,b]=[...pointers.values()];setZoom(pinch.zoom*Math.hypot(a.x-b.x,a.y-b.y)/pinch.distance);}else if(drag?.id===e.pointerId){yaw=drag.yaw+(e.clientX-drag.x)*.012;requestDraw();}};
  const pointerUp=e=>{const p=pointers.get(e.pointerId);if(!p)return;pointers.delete(e.pointerId);rebase();if(pointers.size===0)requestDraw();if(swipeOnly||e.type!=='pointerup'){lastTap=null;return;}if(p&&!p.multi&&e.pointerType==='touch'&&performance.now()-p.time<350&&Math.hypot(e.clientX-p.startX,e.clientY-p.startY)<6){const now=performance.now();if(lastTap&&now-lastTap.time<300&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<24)reset();else lastTap={time:now,x:e.clientX,y:e.clientY};}else lastTap=null;};
  const wheel=e=>{if(stage.dataset.modelState!=='ready')return;const previous=zoom;setZoom(zoom*Math.exp(-Math.max(-200,Math.min(200,e.deltaY))*.001));if(zoom!==previous||e.ctrlKey)e.preventDefault();};
  const key=e=>{if(['ArrowLeft','ArrowRight','Home','+','=','-','_'].includes(e.key)){e.preventDefault();if(e.key==='Home')reset();else if(['+','='].includes(e.key))setZoom(zoom*1.08);else if(['-','_'].includes(e.key))setZoom(zoom/1.08);else{yaw+=e.key==='ArrowLeft'?-.2:.2;requestDraw();}}};
  const controls=e=>{const b=e.target.closest('[data-model]');if(!b)return;if(b.dataset.model==='reset')reset();else{yaw+=b.dataset.model==='left'?-.35:.35;requestDraw();}};
  canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);canvas.addEventListener('pointerup',pointerUp);canvas.addEventListener('pointercancel',pointerUp);canvas.addEventListener('lostpointercapture',pointerUp);
  if(!swipeOnly){
   canvas.addEventListener('wheel',wheel,{passive:false});
   canvas.addEventListener('dblclick',reset);
   canvas.addEventListener('keydown',key);
   stage.addEventListener('click',controls);
  }
  canvas.addEventListener('webglcontextlost',fail);
  (async()=>{
   try{
    if(location.protocol==='file:'){fail();return;}
    const data=await asset();if(disposed)return;const {j,buffer,binOffset}=data;
    gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!gl)throw Error('WebGL unavailable');
    const uint=gl.getExtension('OES_element_index_uint');
    function shader(type,source){const s=gl.createShader(type);shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
    program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec3 aPosition;attribute vec3 aNormal;uniform mat4 uMVP;uniform mat3 uNormal;varying vec3 vNormal;void main(){vNormal=normalize(uNormal*aNormal);gl_Position=uMVP*vec4(aPosition,1.0);}'));
    gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 vNormal;uniform vec4 uColor;uniform float uRoughness;void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;vec3 l=normalize(vec3(-0.5,0.8,1.5));float diffuse=max(dot(n,l),0.0);float rim=max(dot(n,normalize(vec3(1.0,0.3,-0.8))),0.0);float spec=pow(max(dot(n,normalize(l+vec3(0.0,0.0,1.0))),0.0),mix(70.0,12.0,uRoughness));vec3 color=uColor.rgb*(0.55+0.6*diffuse+0.2*rim)+vec3(0.18)*spec;gl_FragColor=vec4(pow(max(color,vec3(0.0)),vec3(0.4545)),uColor.a);}'));
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link failed');gl.useProgram(program);
    const loc={pos:gl.getAttribLocation(program,'aPosition'),norm:gl.getAttribLocation(program,'aNormal'),mvp:gl.getUniformLocation(program,'uMVP'),normal:gl.getUniformLocation(program,'uNormal'),color:gl.getUniformLocation(program,'uColor'),rough:gl.getUniformLocation(program,'uRoughness')};
    const uploaded=new Map(),min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity],baseMin=[Infinity,Infinity,Infinity],baseMax=[-Infinity,-Infinity,-Infinity];
    function upload(id,target){const k=`${id}/${target}`;if(uploaded.has(k))return uploaded.get(k);const v=j.bufferViews[id],b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,new Uint8Array(buffer,binOffset+(v.byteOffset||0),v.byteLength),gl.STATIC_DRAW);buffers.push(b);uploaded.set(k,b);return b;}
    function walk(id,parent,inBase=false){const node=j.nodes[id],world=mul(parent,nodeMatrix(node));inBase=inBase||node.name?.startsWith('19_');if(node.mesh!==undefined){for(const p of j.meshes[node.mesh].primitives){
     if((p.mode??4)!==4||p.attributes.NORMAL===undefined)throw Error('Unsupported mesh');
     const pos=j.accessors[p.attributes.POSITION],norm=j.accessors[p.attributes.NORMAL],idx=p.indices===undefined?null:j.accessors[p.indices];
     if(pos.componentType!==5126||norm.componentType!==5126||pos.sparse||norm.sparse||idx?.sparse)throw Error('Unsupported accessor');
     if(idx?.componentType===5125&&!uint)throw Error('32-bit indices unavailable');
     for(const x of [pos.min[0],pos.max[0]])for(const y of [pos.min[1],pos.max[1]])for(const z of [pos.min[2],pos.max[2]]){const v=point(world,x,y,z);for(let k=0;k<3;k++){min[k]=Math.min(min[k],v[k]);max[k]=Math.max(max[k],v[k]);if(inBase){baseMin[k]=Math.min(baseMin[k],v[k]);baseMax[k]=Math.max(baseMax[k],v[k]);}}}
     const mat=j.materials?.[p.material]||{},pbr=mat.pbrMetallicRoughness||{};
     drawable.push({world,pos,norm,idx,position:upload(pos.bufferView,gl.ARRAY_BUFFER),normal:upload(norm.bufferView,gl.ARRAY_BUFFER),index:idx?upload(idx.bufferView,gl.ELEMENT_ARRAY_BUFFER):null,color:pbr.baseColorFactor||[1,1,1,1],rough:pbr.roughnessFactor??.5,blend:mat.alphaMode==='BLEND'});
    }}node.children?.forEach(c=>walk(c,world,inBase));}
    j.scenes[j.scene||0].nodes.forEach(n=>walk(n,identity()));
    if(j.extras?.careSourceBounds){const b=j.extras.careSourceBounds;for(let k=0;k<3;k++){min[k]=b.min[k];max[k]=b.max[k];baseMin[k]=b.baseMin[k];baseMax[k]=b.baseMax[k];}}
    const scale=1.45/Math.max(...max.map((v,k)=>v-min[k])),normalize=identity();normalize[0]=normalize[5]=normalize[10]=scale;for(let k=0;k<3;k++)normalize[12+k]=-(min[k]+max[k])*.5*scale;
    const baseCenter=baseMin.map((v,k)=>(v+baseMax[k])*.5);
    if(!baseCenter.every(Number.isFinite))throw Error('Brush support base missing');
    drawable.sort((a,b)=>Number(a.blend)-Number(b.blend));
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.enableVertexAttribArray(loc.pos);gl.enableVertexAttribArray(loc.norm);gl.clearColor(0,0,0,0);
    function attrib(accessor,gpu,location){const view=j.bufferViews[accessor.bufferView];gl.bindBuffer(gl.ARRAY_BUFFER,gpu);gl.vertexAttribPointer(location,3,gl.FLOAT,!!accessor.normalized,view.byteStride||0,accessor.byteOffset||0);}
    const vao=gl.getExtension('OES_vertex_array_object');
    if(vao)for(const p of drawable){p.vao=vao.createVertexArrayOES();vaos.push(p.vao);vao.bindVertexArrayOES(p.vao);gl.enableVertexAttribArray(loc.pos);gl.enableVertexAttribArray(loc.norm);attrib(p.pos,p.position,loc.pos);attrib(p.norm,p.normal,loc.norm);if(p.idx)gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,p.index);}if(vao)vao.bindVertexArrayOES(null);
    let checked=false;
    draw=()=>{
     if(disposed||gl.isContextLost())return;const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;const ratio=Math.min(window.devicePixelRatio||1,1.5),w=Math.round(r.width*ratio),h=Math.round(r.height*ratio);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);
     const projection=identity();projection[0]=zoom/(1.12*w/h);projection[5]=zoom/1.12;projection[10]=-.1;
     // Anchor the actual support-base center to the visible ellipse, including after zoom/rotation.
     const ring=base.getBoundingClientRect(),centerX=(ring.left+ring.width*.5-r.left)/r.width,centerY=(ring.top+ring.height*.5-r.top)/r.height;
     const rotated=mul(rotation(yaw,tilt),normalize),anchor=point(rotated,...baseCenter),lift=identity();
     lift[12]=(centerX*2-1)/projection[0]-anchor[0];lift[13]=(1-centerY*2)/projection[5]-anchor[1];const view=mul(lift,rotated);
     for(const p of drawable){const world=mul(view,p.world);gl.uniformMatrix4fv(loc.mvp,false,mul(projection,world));gl.uniformMatrix3fv(loc.normal,false,normalMatrix(world));gl.uniform4fv(loc.color,p.color);gl.uniform1f(loc.rough,p.rough);gl.depthMask(!p.blend);if(vao)vao.bindVertexArrayOES(p.vao);else{attrib(p.pos,p.position,loc.pos);attrib(p.norm,p.normal,loc.norm);if(p.idx)gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,p.index);}if(p.idx){gl.drawElements(gl.TRIANGLES,p.idx.count,p.idx.componentType,p.idx.byteOffset||0);}else gl.drawArrays(gl.TRIANGLES,0,p.pos.count);}
     if(vao)vao.bindVertexArrayOES(null);gl.depthMask(true);if(!checked){checked=true;if(gl.getError()!==gl.NO_ERROR){fail();return;}}
     clearTimeout(reflectionTimer);reflectionTimer=setTimeout(()=>{if(!disposed&&pointers.size===0)reflect(centerY);},120);
     status.hidden=true;stage.dataset.modelState='ready';stage.dataset.primitives=drawable.length;stage.dataset.sourcePrimitives=j.extras?.careSourcePrimitives||drawable.length;stage.dataset.triangles=j.extras?.careSourceTriangles||0;stage.dataset.renderMode="static-batch-idle-reflection";stage.dataset.modelZoom=zoom;stage.dataset.modelYaw=yaw;
    };
    ro=new ResizeObserver(requestDraw);ro.observe(stage);requestDraw();
   }catch(error){if(!disposed){console.warn('Local GLB viewer:',error.message);fail();}}
  })();
  return ()=>{base.remove();reflection.remove();disposed=true;clearTimeout(reflectionTimer);pointers.clear();cancelAnimationFrame(scheduled);ro?.disconnect();canvas.removeEventListener('pointerdown',pointerDown);canvas.removeEventListener('pointermove',pointerMove);canvas.removeEventListener('pointerup',pointerUp);canvas.removeEventListener('pointercancel',pointerUp);canvas.removeEventListener('lostpointercapture',pointerUp);canvas.removeEventListener('wheel',wheel);canvas.removeEventListener('dblclick',reset);canvas.removeEventListener('keydown',key);canvas.removeEventListener('webglcontextlost',fail);stage.removeEventListener('click',controls);if(gl){const vao=gl.getExtension('OES_vertex_array_object');if(vao)vaos.forEach(v=>vao.deleteVertexArrayOES(v));buffers.forEach(b=>gl.deleteBuffer(b));shaders.forEach(s=>gl.deleteShader(s));if(program)gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext();}drawable=[];};
 }
 return {mount};
})();

