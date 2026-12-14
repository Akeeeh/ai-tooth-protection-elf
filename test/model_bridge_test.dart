import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/features/models/model_bridge.dart';

void main() {
  test(
      'acceptance controls preserve gating and reset persisted view preferences',
      () async {
    final controller = ModelController(), scripts = <String>[];
    controller.evaluate = (script) async {
      scripts.add(script);
      return true;
    };
    await controller.region('lower');
    await controller.jaw(.8);
    await controller.control('left');
    await controller.selectTooth(26);
    expect(scripts, isEmpty);
    controller.setReady(true);
    await controller.control('reset');
    expect(controller.regionValue, 'all');
    expect(controller.jawValue, .25);
    await controller.restoreView();
    expect(scripts.any((s) => s.contains('"lower"')), isFalse);
    expect(scripts.any((s) => s.contains('0.8')), isFalse);
    expect(() => controller.selectTooth(51), throwsArgumentError);
    controller.dispose();
  });
  test('snapshot preserves unknown and converts percent only at model boundary',
      () {
    final script =
        snapshotScript({11: 100, 12: 0, 13: null, 14: 24}, 'lin/lin-0');
    expect(script, contains('"11":1.0'));
    expect(script, contains('"12":0.0'));
    expect(script, contains('"13":null'));
    expect(script, contains('"14":0.24'));
    expect(script.indexOf('clearAll()'), lessThan(script.indexOf('setFDI(')));
    expect(script, contains('window.__lite?.ready'));
  });
  test('commands wait for readiness; capture synchronously forwards data',
      () async {
    final controller = ModelController();
    final scripts = <String>[];
    controller.evaluate = (s) async {
      scripts.add(s);
      return true;
    };
    await controller.region('upper');
    expect(scripts, isEmpty);
    controller.ready.value = true;
    await controller.capture();
    expect(scripts.single, contains("data:window.__lite.viewer.capture()"));
    controller.dispose();
  });
}
