import 'dart:convert';
import 'package:flutter/foundation.dart';
import '../../data/models.dart';

class ToothSelection {
  ToothSelection(Map<String, dynamic> data,
      {Dentition dentition = Dentition.permanent})
      : fdi = int.parse('${data['fdi']}'),
        nameZh = data['nameZh'] as String,
        nameEn = data['nameEn'] as String? ?? 'FDI ${data['fdi']}',
        universal = data['universal'] as String,
        palmer = data['palmer'] as String {
    if (!dentition.inventory.contains(fdi)) {
      throw const FormatException('Unsupported model tooth');
    }
  }
  final int fdi;
  final String nameZh, nameEn, universal, palmer;
}

class ModelCapture {
  ModelCapture(Map<String, dynamic> data)
      : png = data['data'] as String,
        view = data['view'] as String?,
        metadata = Map<String, dynamic>.from(data['metadata'] as Map? ?? {}),
        snapshotId = data['snapshotId'] as String {
    if (!png.startsWith('data:image/png;base64,')) {
      throw const FormatException('Invalid capture');
    }
  }
  final String png, snapshotId;
  final String? view;
  final Map<String, dynamic> metadata;
}

Map<String, dynamic>? decodeModelMessage(String raw) {
  try {
    final data = jsonDecode(raw);
    return data is Map<String, dynamic> ? data : null;
  } on FormatException {
    return null;
  }
}

class ModelController {
  ModelController({this.dentition = Dentition.permanent});
  final Dentition dentition;
  Future<Object?> Function(String)? evaluate;
  Future<void> Function()? reload;
  String regionValue = 'all';
  double jawValue = .25;
  final ready = ValueNotifier(false);
  bool _disposed = false;
  void setReady(bool value) {
    if (!_disposed) ready.value = value;
  }

  Future<Object?> run(String expression) async => !_disposed && ready.value
      ? evaluate?.call('(() => {$expression; return true;})()')
      : null;
  Future<void> region(String value) async {
    if (!['all', 'upper', 'lower', 'anterior', 'posterior'].contains(value)) {
      throw ArgumentError.value(value);
    }
    regionValue = value;
    await run('window.__lite.setRegion(${jsonEncode(value)});');
  }

  Future<void> jaw(double value) async {
    if (!value.isFinite || value < 0 || value > 1) {
      throw RangeError.value(value);
    }
    jawValue = value;
    await run('window.__lite.model.setJawOpen($value);');
  }

  Future<void> resize() async {
    await run('window.__lite.viewer.resize();');
  }

  Future<void> control(String id) async {
    if (id == 'reset') {
      regionValue = 'all';
      jawValue = .25;
      await run(
          'window.__careReset();window.__lite.setRegion("all");window.__lite.model.setJawOpen(.25);');
      return;
    }
    if (id == 'left' || id == 'right') {
      final angle = id == 'left' ? -.22 : .22;
      await run(
          'const m=window.__lite;const v=m.viewer.camera.position.clone().sub(m.viewer.controls.target);v.applyAxisAngle(v.clone().set(0,1,0),$angle);m.viewer.camera.position.copy(m.viewer.controls.target).add(v);m.viewer.controls.update();');
      return;
    }
    if (id == 'in' || id == 'out') {
      await run('window.__lite.zoom(${id == 'in' ? .82 : 1.22});');
      return;
    }
    if (!['zoomIn', 'zoomOut'].contains(id)) throw ArgumentError.value(id);
    await run('document.getElementById(${jsonEncode(id)})?.click();');
  }

  Future<void> selectTooth(int fdi) async {
    if (!dentition.inventory.contains(fdi)) throw ArgumentError.value(fdi);
    await run(
        'const m=window.__lite;const entry=m.model.teeth.find(t=>t.fdi===$fdi&&${dentition == Dentition.primary ? 't.tooth.primary' : '!t.tooth.primary'});if(entry)m.interact.select(entry);');
  }

  Future<void> clear() async => run('window.__lite.plaque.clearAll();');

  Future<void> restoreView() async {
    await region(regionValue);
    await jaw(jawValue);
    await resize();
  }

  Future<void> capture() async {
    await run(
        "window.__carePost({type:'capture',snapshotId:window.__careSnapshot?.id ?? '',data:window.__lite.viewer.capture()});");
  }

  void dispose() {
    _disposed = true;
    evaluate = null;
    reload = null;
    ready.dispose();
  }
}

String snapshotScript(Map<int, double?> teeth, String snapshotId,
    {Dentition dentition = Dentition.permanent, String memberId = ''}) {
  final values = <String, double?>{};
  final unsupported = <int>[];
  for (final entry in teeth.entries) {
    final normalized =
        entry.value == null ? null : normalizedCoverage(entry.value!);
    if (!dentition.inventory.contains(entry.key)) {
      unsupported.add(entry.key);
      continue;
    }
    values['${entry.key}'] = normalized;
  }
  return '''(() => {
    if (!window.__lite?.ready) return false;
    if (!window.__careDentalConfig || window.__careDentalConfig.dentition !== ${jsonEncode(dentition.name)}) return false;
    const teeth=${jsonEncode(values)};
    window.__lite.plaque.clearAll();
    for (const [fdi,value] of Object.entries(teeth)) {
      if(value !== null) {
        if(window.__lite.plaque.getFDI(fdi) === null) throw Error('Unsupported model FDI');
        window.__lite.plaque.setFDI(Number(fdi),value);
        if(Math.abs(window.__lite.plaque.getFDI(fdi)-value)>1e-8) throw Error('Model write failed');
      }
    }
    window.__careSnapshot={id:${jsonEncode(snapshotId)},memberId:${jsonEncode(memberId)},dentition:${jsonEncode(dentition.name)},teeth,unsupported:${jsonEncode(unsupported)}};
    return true;
  })()''';
}

/// Restyles the embedded presentation at runtime; source HTML stays identical.
/// Never acquire a context on the display canvas before its renderer starts.
/// The renderer/ready bridge remains authoritative for actual GPU availability.
String modelCompatibilityScript(bool dental) => '''
(function(){try {
  new Function('return window.__lite?.ready');
  return typeof WebGLRenderingContext !== 'undefined' &&
    ${dental ? "typeof WebGL2RenderingContext !== 'undefined'" : 'true'};
} catch(e) { return false; }})()
''';

String bridgeScript(bool dental) => '''
(() => {
 window.__carePost = message => {
   message.channel=window.__careChannel;
   message.memberId=window.__careSnapshot?.memberId ?? window.__careDentalConfig?.memberId;
   message.dentition=window.__careDentalConfig?.dentition;
   message.snapshotId ??= window.__careSnapshot?.id;
   const data=JSON.stringify(message);
   if(window.CareBridge) window.CareBridge.postMessage(data);
   else window.parent.postMessage(data,'*');
 };
 ${dental ? 'window.__careInstallDentalBridge(window.__carePost); return;' : ''}
 const start=Date.now();
 const timer=setInterval(() => {
   const ready=${dental ? 'window.__lite?.ready === true' : 'document.querySelector(\'.model-stage\')?.dataset.modelState === \'ready\''};
   if(!ready) {
     ${dental ? '' : '''if(document.querySelector('.model-stage')?.dataset.modelState === 'error') {
       clearInterval(timer);
       window.__carePost({type:'error',message:'牙刷 3D 模型暂时无法显示'});
       return;
     }'''}
     if(Date.now()-start>30000) {clearInterval(timer);window.__carePost({type:'error',message:'本地模型初始化超时，请重试'});}
     return;
   }
   clearInterval(timer);
   window.__carePost({type:'ready',webgl:!!document.querySelector('canvas'),pointer:typeof PointerEvent==='function',module:true});
 },80);
})();
''';
