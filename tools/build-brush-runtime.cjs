// Offline static batching. No triangle removal; original GLB remains immutable.
const fs=require('node:fs'),crypto=require('node:crypto');
const source='assets/models/toothbrush/assembled.glb',target='assets/models/toothbrush/assembled-runtime.glb';
const b=fs.readFileSync(source),j=JSON.parse(b.subarray(20,20+b.readUInt32LE(12))),bin=28+b.readUInt32LE(12);
if(j.images?.length||j.skins?.length||j.animations?.length||j.extensionsRequired?.length)throw Error('Unsupported source');
const identity=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const mul=(a,c)=>{const o=Array(16).fill(0);for(let col=0;col<4;col++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)o[col*4+row]+=a[k*4+row]*c[col*4+k];return o;};
function matrix(n){if(n.matrix)return n.matrix;const [x,y,z,w]=n.rotation||[0,0,0,1],[sx,sy,sz]=n.scale||[1,1,1],t=n.translation||[0,0,0];return [(1-2*y*y-2*z*z)*sx,(2*x*y+2*z*w)*sx,(2*x*z-2*y*w)*sx,0,(2*x*y-2*z*w)*sy,(1-2*x*x-2*z*z)*sy,(2*y*z+2*x*w)*sy,0,(2*x*z+2*y*w)*sz,(2*y*z-2*x*w)*sz,(1-2*x*x-2*y*y)*sz,0,...t,1];}
const point=(m,v)=>[m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12],m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]];
function normal(m,v){const [a,d,g,,c0,e,h,,c1,f,i]=m,c=c1,b0=c0,det=a*(e*i-f*h)-b0*(d*i-f*g)+c*(d*h-e*g);const n=[((e*i-f*h)*v[0]+(f*g-d*i)*v[1]+(d*h-e*g)*v[2])/det,((c*h-b0*i)*v[0]+(a*i-c*g)*v[1]+(b0*g-a*h)*v[2])/det,((b0*f-c*e)*v[0]+(c*d-a*f)*v[1]+(a*e-b0*d)*v[2])/det],l=Math.hypot(...n);return n.map(x=>x/l);}
function accessor(id){const a=j.accessors[id],v=j.bufferViews[a.bufferView],size={5121:1,5123:2,5125:4,5126:4}[a.componentType],dim={SCALAR:1,VEC3:3}[a.type],stride=v.byteStride||size*dim,offset=bin+(v.byteOffset||0)+(a.byteOffset||0);if(!size||!dim||a.sparse)throw Error('Accessor unsupported');return {count:a.count,get(index){return Array.from({length:dim},(_,k)=>{const n=offset+index*stride+k*size;return a.componentType===5126?b.readFloatLE(n):size===4?b.readUInt32LE(n):size===2?b.readUInt16LE(n):b.readUInt8(n);});}};}
const groups=new Map(),bounds={min:[Infinity,Infinity,Infinity],max:[-Infinity,-Infinity,-Infinity],baseMin:[Infinity,Infinity,Infinity],baseMax:[-Infinity,-Infinity,-Infinity]};
let primitives=0,triangles=0,sourceVertices=0,checks=0,maxPositionError=0;
const keyBuffer=new ArrayBuffer(24),keyFloat=new Float32Array(keyBuffer),keyInt=new Uint32Array(keyBuffer);
function walk(id,parent,inBase=false){const node=j.nodes[id],world=mul(parent,matrix(node));inBase=inBase||!!node.name?.startsWith('19_');
 if(node.mesh!==undefined)for(const p of j.meshes[node.mesh].primitives){
  if((p.mode??4)!==4)throw Error('Non-triangle primitive');primitives++;
  const original=j.accessors[p.attributes.POSITION];
  for(const x of [original.min[0],original.max[0]])for(const y of [original.min[1],original.max[1]])for(const z of [original.min[2],original.max[2]]){const v=point(world,[x,y,z]);for(let k=0;k<3;k++){bounds.min[k]=Math.min(bounds.min[k],v[k]);bounds.max[k]=Math.max(bounds.max[k],v[k]);if(inBase){bounds.baseMin[k]=Math.min(bounds.baseMin[k],v[k]);bounds.baseMax[k]=Math.max(bounds.baseMax[k],v[k]);}}}
  const blend=j.materials[p.material]?.alphaMode==='BLEND',key=blend?'blend/'+primitives:`${p.material}/${inBase}`;
  if(!groups.has(key))groups.set(key,{material:p.material,inBase,blend,positions:[],normals:[],indices:[],vertices:new Map()});const g=groups.get(key);
  const pos=accessor(p.attributes.POSITION),norm=accessor(p.attributes.NORMAL),indices=p.indices===undefined?null:accessor(p.indices),count=indices?.count??pos.count,remap=new Uint32Array(pos.count);sourceVertices+=pos.count;triangles+=count/3;
  for(let n=0;n<pos.count;n++){
   const transformed=point(world,pos.get(n)),nv=normal(world,norm.get(n));keyFloat.set([...transformed,...nv]);
   for(let k=0;k<3;k++){maxPositionError=Math.max(maxPositionError,Math.abs(keyFloat[k]-transformed[k]));checks++;}
   const vertexKey=keyInt.join('/');let index=g.vertices.get(vertexKey);
   if(index===undefined){index=g.positions.length/3;g.positions.push(...keyFloat.subarray(0,3));g.normals.push(...keyFloat.subarray(3,6));g.vertices.set(vertexKey,index);}remap[n]=index;
  }
  for(let n=0;n<count;n++)g.indices.push(remap[indices?indices.get(n)[0]:n]);
 }
 node.children?.forEach(n=>walk(n,world,inBase));
}
j.scenes[j.scene||0].nodes.forEach(n=>walk(n,identity()));
const runtime={asset:{version:'2.0',generator:'AI Tooth Elf static batch; original triangles retained',copyright:j.asset.copyright},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:j.materials,accessors:[],bufferViews:[],buffers:[{byteLength:0}],extras:{careSourceBounds:bounds,careSourcePrimitives:primitives,careSourceTriangles:triangles}},parts=[];let offset=0,vertices=0;
function add(values,componentType,type,min,max){const typed=componentType===5126?new Float32Array(values):new Uint32Array(values),bytes=Buffer.from(typed.buffer),view=runtime.bufferViews.length;runtime.bufferViews.push({buffer:0,byteOffset:offset,byteLength:bytes.length});parts.push(bytes);offset+=bytes.length;runtime.accessors.push({bufferView:view,componentType,count:values.length/(type==='VEC3'?3:1),type,...min?{min,max}:{}});return runtime.accessors.length-1;}
for(const g of [...groups.values()].sort((a,c)=>Number(a.blend)-Number(c.blend))){
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let n=0;n<g.positions.length;n++){const k=n%3;min[k]=Math.min(min[k],g.positions[n]);max[k]=Math.max(max[k],g.positions[n]);}
 const pos=add(g.positions,5126,'VEC3',min,max),norm=add(g.normals,5126,'VEC3'),indices=add(g.indices,5125,'SCALAR');
 const id=runtime.nodes.length;runtime.scenes[0].nodes.push(id);runtime.nodes.push({name:(g.inBase?'19_':'')+'runtime_material_'+g.material,mesh:id});runtime.meshes.push({primitives:[{attributes:{POSITION:pos,NORMAL:norm},indices,material:g.material,mode:4}]});vertices+=g.positions.length/3;
 g.vertices.clear();g.positions=[];g.normals=[];g.indices=[];
}
runtime.buffers[0].byteLength=offset;let json=Buffer.from(JSON.stringify(runtime));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);const binary=Buffer.concat(parts),header=Buffer.alloc(20),bh=Buffer.alloc(8);header.writeUInt32LE(0x46546c67);header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.length+binary.length,8);header.writeUInt32LE(json.length,12);header.writeUInt32LE(0x4e4f534a,16);bh.writeUInt32LE(binary.length);bh.writeUInt32LE(0x004e4942,4);
fs.writeFileSync(target,Buffer.concat([header,json,bh,binary]));
const result={source,target,sourceBytes:b.length,runtimeBytes:fs.statSync(target).size,sourcePrimitives:primitives,runtimePrimitives:groups.size,triangles,sourceVertices,runtimeVertices:vertices,positionComponentsChecked:checks,maxPositionRoundingError:maxPositionError,sourceSha256:crypto.createHash('sha256').update(b).digest('hex'),runtimeSha256:crypto.createHash('sha256').update(fs.readFileSync(target)).digest('hex'),strategy:'Static transforms baked, exact float32 vertex welding, opaque same-material batching; transparent primitive order retained; no triangle removal'};
fs.writeFileSync('output/stage3C_v1.4/brush-asset.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
