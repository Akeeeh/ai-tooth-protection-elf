const fs=require('node:fs'),crypto=require('node:crypto');
const source=fs.readFileSync(process.argv[2],'utf8'),d=source.match(/<path\s+d="([^"]+)"/)[1];
const tokens=d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:e[-+]?\d+)?/g),ops=[];let n=0,x=0,y=0,qx=null,qy=null,sx=0,sy=0,cmd;
const num=()=>Number(tokens[n++]);const fmt=v=>Number(v.toFixed(9));
while(n<tokens.length){if(/^[a-z]$/i.test(tokens[n]))cmd=tokens[n++];const rel=cmd===cmd.toLowerCase(),kind=cmd.toUpperCase(),px=x,py=y;
 if(kind==='Z'){ops.push('..close()');x=sx;y=sy;qx=qy=null;cmd=null;continue;}
 if(kind==='M'||kind==='L'){x=num()+(rel?px:0);y=num()+(rel?py:0);ops.push(`..${kind==='M'?'moveTo':'lineTo'}(${fmt(x)}, ${fmt(y)})`);if(kind==='M'){sx=x;sy=y;cmd=rel?'l':'L';}}
 else if(kind==='H'){x=num()+(rel?px:0);ops.push(`..lineTo(${fmt(x)}, ${fmt(y)})`);}
 else if(kind==='V'){y=num()+(rel?py:0);ops.push(`..lineTo(${fmt(x)}, ${fmt(y)})`);}
 else if(kind==='Q'||kind==='T'){
  const cx=kind==='Q'?num()+(rel?px:0):qx===null?px:2*px-qx,cy=kind==='Q'?num()+(rel?py:0):qy===null?py:2*py-qy;
  x=num()+(rel?px:0);y=num()+(rel?py:0);ops.push(`..quadraticBezierTo(${fmt(cx)}, ${fmt(cy)}, ${fmt(x)}, ${fmt(y)})`);qx=cx;qy=cy;
 }else if(kind==='A'){const rx=num(),ry=num(),rotation=num(),large=num(),sweep=num();x=num()+(rel?px:0);y=num()+(rel?py:0);ops.push(`..arcToPoint(const Offset(${fmt(x)}, ${fmt(y)}), radius: const Radius.elliptical(${rx}, ${ry}), rotation: ${rotation}, largeArc: ${!!large}, clockwise: ${!!sweep})`);}
 else throw Error('Unsupported SVG command '+cmd);
 if(kind!=='Q'&&kind!=='T')qx=qy=null;
}
fs.mkdirSync('assets/icons',{recursive:true});
fs.writeFileSync('assets/icons/reset.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="currentColor" d="${d}"/></svg>\n`);
fs.writeFileSync('lib/ui/reset_icon.dart',`// Generated from user-provided 复位.svg. Same filled path/viewBox as assets/icons/reset.svg.\n// Regenerate with tools/import-reset-vector.cjs; no font glyph or runtime SVG dependency.\nimport 'package:flutter/material.dart';\nimport '../app/app_theme.dart';\n\nclass ResetVectorIcon extends StatelessWidget {\n const ResetVectorIcon({super.key});\n @override\n Widget build(BuildContext context) => CustomPaint(size: const Size.square(28), painter: _ResetVectorPainter(context.care.green));\n}\nclass _ResetVectorPainter extends CustomPainter {\n _ResetVectorPainter(this.color);\n final Color color;\n static final Path shape = Path()\n ${ops.join('\n ')};\n @override\n void paint(Canvas canvas, Size size) {\n canvas.save(); canvas.scale(size.width/1024, size.height/1024); canvas.drawPath(shape, Paint()..color=color..style=PaintingStyle.fill); canvas.restore();\n }\n @override\n bool shouldRepaint(covariant _ResetVectorPainter old) => old.color != color;\n}\n`);
fs.writeFileSync('output/stage3C_v1.4/reset-vector.json',JSON.stringify({source:'user-provided 复位.svg',sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),viewBox:[0,0,1024,1024],path:d,operations:ops.length,rendering:'same filled vector path in HTML and Flutter; 28px box; brand green'},null,2)+'\n');
console.log('Imported same SVG path into HTML asset and generated Dart filled vector: '+ops.length+' operations');
