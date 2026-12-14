/* Generate matching native filled paths and optically centered inline web SVGs. */
const fs=require('node:fs'),crypto=require('node:crypto');
const bounds=JSON.parse(fs.readFileSync('output/stage5_v1.3/svg-bounds.log','utf8').match(/### Result\r?\n([^\r\n]+)/)[1]);
const fmt=n=>Number(n.toFixed(9));
function dartPath(d){
 const ts=d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:e[-+]?\d+)?/g),ops=[];let i=0,x=0,y=0,sx=0,sy=0,qx=null,qy=null,cx=null,cy=null,cmd;
 const number=()=>{const n=Number(ts[i++]);if(!Number.isFinite(n))throw Error('Invalid path');return n;};
 while(i<ts.length){
  if(/^[a-z]$/i.test(ts[i]))cmd=ts[i++];if(!cmd)throw Error('Missing command');
  const kind=cmd.toUpperCase(),rel=cmd===cmd.toLowerCase(),px=x,py=y;
  if(kind==='Z'){ops.push('..close()');x=sx;y=sy;qx=qy=cx=cy=null;cmd=null;continue;}
  if(kind==='M'||kind==='L'){x=number()+(rel?px:0);y=number()+(rel?py:0);ops.push(`..${kind==='M'?'moveTo':'lineTo'}(${fmt(x)}, ${fmt(y)})`);if(kind==='M'){sx=x;sy=y;cmd=rel?'l':'L';}}
  else if(kind==='H'){x=number()+(rel?px:0);ops.push(`..lineTo(${fmt(x)}, ${fmt(y)})`);}
  else if(kind==='V'){y=number()+(rel?py:0);ops.push(`..lineTo(${fmt(x)}, ${fmt(y)})`);}
  else if(kind==='C'||kind==='S'){
   const ax=kind==='C'?number()+(rel?px:0):cx===null?px:2*px-cx,ay=kind==='C'?number()+(rel?py:0):cy===null?py:2*py-cy;
   const bx=number()+(rel?px:0),by=number()+(rel?py:0);x=number()+(rel?px:0);y=number()+(rel?py:0);
   ops.push(`..cubicTo(${fmt(ax)}, ${fmt(ay)}, ${fmt(bx)}, ${fmt(by)}, ${fmt(x)}, ${fmt(y)})`);cx=bx;cy=by;
  }else if(kind==='Q'||kind==='T'){
   const ax=kind==='Q'?number()+(rel?px:0):qx===null?px:2*px-qx,ay=kind==='Q'?number()+(rel?py:0):qy===null?py:2*py-qy;x=number()+(rel?px:0);y=number()+(rel?py:0);
   ops.push(`..quadraticBezierTo(${fmt(ax)}, ${fmt(ay)}, ${fmt(x)}, ${fmt(y)})`);qx=ax;qy=ay;
  }else if(kind==='A'){
   const rx=number(),ry=number(),rotation=number(),large=number(),sweep=number();x=number()+(rel?px:0);y=number()+(rel?py:0);
   if(rotation!==0)throw Error('Nonzero arc rotation requires radians conversion');
   ops.push(`..arcToPoint(const Offset(${fmt(x)}, ${fmt(y)}), radius: const Radius.elliptical(${rx}, ${ry}), rotation: 0, largeArc: ${!!large}, clockwise: ${!!sweep})`);
  }else throw Error('Unsupported SVG command '+cmd);
  if(!['C','S'].includes(kind))cx=cy=null;if(!['Q','T'].includes(kind))qx=qy=null;
 }
 return 'Path()\n'+ops.map(s=>'    '+s).join('\n');
}
const records=[],web={},native=[];
for(const name of ['capture','clear','restore']){
 const raw=fs.readFileSync('assets/icons/dental/'+name+'.svg','utf8'),paths=[...raw.matchAll(/<path[^>]*\sd="([^"]+)"[^>]*>/g)].map(m=>m[1]);if(!paths.length)throw Error('No paths');
 const b=bounds[name],center={x:fmt(b.x+b.width/2),y:fmt(b.y+b.height/2)},viewBox=[fmt(center.x-512),fmt(center.y-512),1024,1024];
 web[name]='<svg class="dental-action-icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox.join(' ')+'" fill="currentColor">'+paths.map(d=>'<path d="'+d+'"/>').join('')+'</svg>';
 native.push(`    DentalAction.${name}: [${paths.map(dartPath).join(',\n')}],`);
 records.push({name,sha256:crypto.createHash('sha256').update(raw).digest('hex'),paths,center,viewBox});
}
let app=fs.readFileSync('design_preview/app.js','utf8');app=app.replace(/const dentalActionIcons=.*;\r?\n/,'const dentalActionIcons='+JSON.stringify(web)+';\n');app=app.replace('screenshot icon traced from the supplied PNG.','all three paths match the supplied SVG sources.');fs.writeFileSync('design_preview/app.js',app);
const dart=`// Generated from assets/icons/dental/*.svg; exact filled paths, no runtime SVG dependency.
// Regenerate with node tools/import-dental-action-vectors.cjs.
import 'package:flutter/material.dart';
import '../app/app_theme.dart';

enum DentalAction { capture, clear, restore }

class DentalActionVectorIcon extends StatelessWidget {
  const DentalActionVectorIcon(this.action, {super.key});
  final DentalAction action;
  @override
  Widget build(BuildContext context) => CustomPaint(
      size: const Size.square(CareTokens.dentalActionIconSize),
      painter: _DentalActionPainter(action, context.care.deep));
}

class _DentalActionPainter extends CustomPainter {
  _DentalActionPainter(this.action, this.color);
  final DentalAction action;
  final Color color;
  static final shapes = <DentalAction, List<Path>>{
${native.join('\n')}
  };
  static const centers = <DentalAction, Offset>{
${records.map(r=>`    DentalAction.${r.name}: Offset(${r.center.x}, ${r.center.y}),`).join('\n')}
  };
  @override
  void paint(Canvas canvas, Size size) {
    final center = centers[action]!;
    canvas.save();
    canvas.translate(size.width / 2, size.height / 2);
    canvas.scale(size.width / 1024, size.height / 1024);
    canvas.translate(-center.dx, -center.dy);
    final paint = Paint()..color = color..style = PaintingStyle.fill;
    for (final shape in shapes[action]!) { canvas.drawPath(shape, paint); }
    canvas.restore();
  }
  @override
  bool shouldRepaint(covariant _DentalActionPainter old) => old.action != action || old.color != color;
}
`;
fs.writeFileSync('lib/ui/dental_action_icon.dart',dart);
fs.writeFileSync('output/stage5_v1.3/vector-import.json',JSON.stringify({iconSize:22,buttonSize:44,records},null,2));
console.log('Generated identical three SVG paths and bounding centers for HTML / native Flutter');
