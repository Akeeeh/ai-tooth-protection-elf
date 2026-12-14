const fs=require('node:fs'),path=require('node:path');process.chdir(path.resolve(__dirname,'..'));
let app=fs.readFileSync('design_preview/app.js','utf8');
const begin=app.indexOf('<div class="dental-view-buttons">',app.indexOf('function dental3D'));
const end=app.indexOf('</div></div><div class="dental-viewport">',begin);
if(begin<0||end<0)throw Error('HTML camera controls not found');
app=app.slice(0,begin)+app.slice(end+'</div>'.length);
const marker='<div class="dental-status" role="status">正在载入真实牙齿与牙龈模型…</div></div><label class="dental-jaw">';
const overlay='<button type="button" class="dental-reset" data-dental-control="reset" aria-label="复位视角" title="复位视角"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/></svg></button>';
if(!app.includes(marker))throw Error('HTML model viewport not found');
app=app.replace(marker,marker.replace('</div></div><label','</div>'+overlay+'</div><label'));
fs.writeFileSync('design_preview/app.js',app);
const index=fs.readFileSync('design_preview/index.html','utf8').replaceAll('stage3C_v1.1','stage3C_v1.3');fs.writeFileSync('design_preview/index.html',index);
let health=fs.readFileSync('lib/features/health/health_page.dart','utf8');
const state=health.indexOf('class _DentalModelWebViewState');
const center=health.indexOf('                    Center(',state),centerEnd=health.indexOf('\n                  ])),',center);
if(center<0||centerEnd<0)throw Error('Flutter camera toolbar not found');
health=health.slice(0,center)+health.slice(centerEnd);
health=health.replace(/        final controlSize = wide\s*\? CareTokens\.dentalControlExpanded\s*: CareTokens\.dentalControlCompact;\n/,'');
const model=health.indexOf('                  child: ModelSurface(',state);
const capture=health.indexOf('                      onCapture: _capture))),',model);
if(model<0||capture<0)throw Error('Flutter model frame not found');
health=health.slice(0,capture)+health.slice(capture).replace('                      onCapture: _capture))),','                      onCapture: _capture), Positioned(top:CareTokens.dentalResetInset,right:CareTokens.dentalResetInset,child:_resetControl())]))),');
health=health.slice(0,model)+health.slice(model).replace('                  child: ModelSurface(','                  child: Stack(fit:StackFit.expand,children:[ModelSurface(');
const helper=String.raw`
  Widget _resetControl() => ValueListenableBuilder<bool>(
    valueListenable:controller.ready,
    builder:(context,ready,_)=>Pressable(key:const ValueKey('dental-reset'),label:'复位视角',
      onPressed:!ready?null:(){setState((){region='all';jaw=.25;});controller.control('reset');},
      child:Tooltip(message:'复位视角',child:Container(
        width:CareTokens.dentalResetSize,height:CareTokens.dentalResetSize,
        decoration:BoxDecoration(color:context.care.surface.withOpacity(.94),shape:BoxShape.circle,
          border:Border.all(color:context.care.line),
          boxShadow:[BoxShadow(color:context.care.shadow,blurRadius:10,offset:const Offset(0,3))]),
        child:const ModelLineIcon('reset')))));

`;
const build=health.indexOf('  @override\n  Widget build(BuildContext context)',state);health=health.slice(0,build)+helper+health.slice(build);
fs.writeFileSync('lib/features/health/health_page.dart',health);
let info=fs.readFileSync('lib/app/build_info.dart','utf8').replaceAll('stage3C_v1.2','stage3C_v1.3').replaceAll('stage3C_v1.1','stage3C_v1.3').replaceAll('0.3.3+10','0.3.4+11');fs.writeFileSync('lib/app/build_info.dart',info);
fs.writeFileSync('pubspec.yaml',fs.readFileSync('pubspec.yaml','utf8').replace('version: 0.3.3+10','version: 0.3.4+11'));
let local=fs.readFileSync('android/local.properties','utf8').replace('flutter.versionName=0.3.3','flutter.versionName=0.3.4').replace('flutter.versionCode=10','flutter.versionCode=11');fs.writeFileSync('android/local.properties',local);
console.log('Prepared single reset overlay: stage3C_v1.3 / 0.3.4+11');
