// Align the existing native dental card with the current approved HTML surface.
const fs=require('node:fs'),path=require('node:path');process.chdir(path.resolve(__dirname,'..'));
let health=fs.readFileSync('lib/features/health/health_page.dart','utf8');
health=health.replace("recordId == null ? '每一颗牙，都值得被照顾' : '这一次的牙位记录'","recordId == null ? '每一颗牙，都值得关心' : '单次检测详情'");
health=health.replace("? '成人恒牙 · 32 颗教学示意'","? '牙菌斑分布示意'");
const stateStart=health.indexOf('class _DentalModelWebViewState');
const start=health.indexOf('  @override\n  Widget build(BuildContext context)',stateStart);
const end=health.indexOf('\nclass PrimaryDentition',start);
if(start<0||end<0)throw Error('Dart dental widget anchors missing');
const widget=String.raw`  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, constraints) {
    final wide = constraints.maxWidth >= 500;
    final controlSize = wide ? CareTokens.dentalControlExpanded : CareTokens.dentalControlCompact;
    return StackGap(gap: CareTokens.gap, children: [
      ValueListenableBuilder<bool>(valueListenable: controller.ready,
        builder: (context, ready, _) => StackGap(gap: CareTokens.small, children: [
          DropdownButtonFormField<String>(
            key: ValueKey('dental-region-$region'), value: region, isExpanded: true,
            decoration: const InputDecoration(labelText: '显示范围'),
            items: const [
              DropdownMenuItem(value:'all',child:Text('全口')),
              DropdownMenuItem(value:'upper',child:Text('上颌')),
              DropdownMenuItem(value:'lower',child:Text('下颌')),
              DropdownMenuItem(value:'anterior',child:Text('前牙')),
              DropdownMenuItem(value:'posterior',child:Text('后牙')),
            ],
            onChanged: !ready ? null : (value) {if(value==null)return;setState(()=>region=value);controller.region(value);}),
          Center(child: SizedBox(width: constraints.maxWidth < 304 ? controlSize*3+CareTokens.gap*2 : constraints.maxWidth,
            child: Wrap(alignment:WrapAlignment.spaceBetween,spacing:6,runSpacing:CareTokens.small,children:[
              for(final item in [('left','向左旋转'),('right','向右旋转'),('in','放大'),('out','缩小'),('reset','复位视角')])
                Pressable(key:ValueKey('dental-__DOLLAR__{item.$1}'),label:item.$2,
                  onPressed:!ready?null:(){if(item.$1=='reset'){setState((){region='all';jaw=.25;});}controller.control(item.$1);},
                  child:Tooltip(message:item.$2,child:Container(
                    width:controlSize,height:controlSize,
                    decoration:BoxDecoration(color:context.care.surface.withOpacity(.9),shape:BoxShape.circle,
                      border:Border.all(color:context.care.line),
                      boxShadow:[BoxShadow(color:context.care.shadow,blurRadius:10,offset:const Offset(0,3))]),
                    child:ModelLineIcon(item.$1))))
            ])))
        ])),
      SizedBox(height:wide?CareTokens.dentalViewportExpanded:CareTokens.dentalViewportCompact,
        child:ClipRRect(borderRadius:BorderRadius.circular(CareTokens.large),
          child:ModelSurface(dental:true,controller:controller,
            teeth:{for(final fdi in permanentFdi) fdi:widget.record?.teeth[fdi]},
            snapshotId:snapshotId,
            onSelect:(selection)=>showTooth(context,selection.fdi,widget.record,selection:selection),
            onCapture:_capture))),
      ValueListenableBuilder<bool>(valueListenable:controller.ready,
        builder:(context,ready,_)=>StackGap(gap:CareTokens.small,children:[
          Row(children:[const Text('张口示意'),Expanded(child:Slider(value:jaw,activeColor:context.care.green,
            onChanged:!ready?null:(value){setState(()=>jaw=value);controller.jaw(value);})),Text('__DOLLAR__{(jaw*100).round()}%')]),
          Wrap(spacing:CareTokens.small,runSpacing:CareTokens.small,children:[
            CareButton('截图预览',key:const ValueKey('dental-capture'),compact:true,onPressed:!ready?null:()=>controller.capture()),
            CareButton('适应尺寸',compact:true,onPressed:!ready?null:()=>controller.resize()),
            CareButton('清除当前显示',compact:true,onPressed:!ready?null:()=>controller.clear()),
            CareButton('重载并恢复记录',compact:true,onPressed:()=>controller.reload?.call()),
            CareButton('查看已保存截图',compact:true,onPressed:_showSaved),
          ])
        ])),
      if(widget.record?.teeth.keys.any((fdi)=>!permanentFdi.contains(fdi))??false)
        const Notice('记录包含当前成人模型不支持的牙位；这些牙位没有按 0% 写入模型。'),
      DropdownButtonFormField<int>(key:ValueKey('tooth-picker-__DOLLAR__{widget.member.id}'),isExpanded:true,
        decoration:const InputDecoration(labelText:'选择牙位查看详情'),
        items:[for(final fdi in widget.member.inventory) DropdownMenuItem(value:fdi,
          child:Text('FDI $fdi · __DOLLAR__{widget.record?.teeth[fdi]==null?"未检测":percent(widget.record?.teeth[fdi])}'))],
        onChanged:(fdi){if(fdi==null)return;if(controller.ready.value){controller.selectTooth(fdi);}else{showTooth(context,fdi,widget.record);}}),
      const Text('Demo / 演示数据 · 成人恒牙 32 颗 · 模型内拖动旋转、双指缩放；在模型外滚动页面。清除仅影响显示，重载后恢复已存记录。'),
    ]);
  });
}
`;
health=health.slice(0,start)+widget.replaceAll('__DOLLAR__','$')+health.slice(end);
fs.writeFileSync('lib/features/health/health_page.dart',health);
let settings=fs.readFileSync('lib/features/settings/settings_pages.dart','utf8');
settings="import '../../app/build_info.dart';\n"+settings;
settings=settings.replace("'Stage 1B · Flutter UI'","'${BuildInfo.stage} · ${BuildInfo.version}'")
 .replace('当前为 Stage 1B Flutter UI。','当前为 Stage 3C 安卓验收演示版 ${BuildInfo.version}（${BuildInfo.stage}），对应网页 ${BuildInfo.htmlBaseline}。')
 .replace("const Notice(\n                      '当前为 Stage 3C","Notice(\n                      '当前为 Stage 3C")
 .replace("applicationVersion: 'stage1B_v1.4'","applicationVersion: BuildInfo.version");
// Const interpolation is valid because every BuildInfo field is compile-time const.
fs.writeFileSync('lib/features/settings/settings_pages.dart',settings);
console.log('Prepared native Stage3C acceptance UI');
