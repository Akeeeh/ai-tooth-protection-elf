import 'dart:convert';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/dental_capture_repository.dart';
import 'package:ai_tooth_protection_elf/features/models/model_bridge.dart';
import 'data_test.dart' show MemoryStore;

const png =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=';
DetectionRecord record(String id, String member, Map<int, double?> teeth) =>
    DetectionRecord(
        id: id, memberId: member, time: DateTime(2026, 12, 6), teeth: teeth);
void main() {
  test('strict percentage units, unknown and unsupported teeth stay distinct',
      () {
    expect(normalizedCoverage(45), .45);
    for (final value in [-1.0, 100.1, double.nan, double.infinity]) {
      expect(() => normalizedCoverage(value), throwsRangeError);
      expect(() => record('a', 'lin', {26: value}), throwsRangeError);
    }
    final r = record('partial', 'lin', {26: 45, 11: 0, 12: null});
    expect(r.observation(12), ObservationState.unobserved);
    expect(r.observation(11), ObservationState.observed);
    expect(r.band(26), DemoPlaqueBand.high);
    expect(r.band(11), DemoPlaqueBand.none);
    expect(r.band(12), DemoPlaqueBand.unknown);
    final script =
        snapshotScript({26: 45, 11: 0, 12: null, 51: 18}, 'lin/partial');
    expect(script, contains('"26":0.45'));
    expect(script, contains('unsupported:[51]'));
    expect(script, isNot(contains('"51":0.18')));
    expect(decodeModelMessage('not json'), isNull);
    expect(decodeModelMessage('[]'), isNull);
  });
  test(
      'repository saves partial and zero records without cross-member or lost concurrent writes',
      () async {
    final store = MemoryStore(),
        repo = MockCareRepository(store: MemoryStore());
    expect(() => repo.save(record('bad', 'missing-member', {26: 45})),
        throwsArgumentError);
    final r = MockCareRepository(store: store);
    await Future.wait([
      r.save(record('adult', 'lin', {26: 45, 11: 0, 12: null})),
      r.save(record('child', 'you', {51: 20}))
    ]);
    final restored = await MockCareRepository(store: store).load();
    final adult = restored.singleWhere((r) => r.id == 'adult');
    expect(adult.teeth, {26: 45, 11: 0, 12: null});
    expect(adult.average, 22.5);
    expect(restored.singleWhere((r) => r.id == 'child').teeth, {51: 20});
    final states = (jsonDecode(store.data!)['records'] as List)
        .singleWhere((r) => r['id'] == 'adult')['toothStates'];
    expect(states['26']['demoBand'], 'high');
    expect(states['12']['observedAt'], isNull);
    await expectLater(
        r.save(record('adult', 'chen', {26: 0})), throwsArgumentError);
  });
  test('capture persists member and record metadata and rejects non-PNG',
      () async {
    final store = MemoryStore(), now = DateTime(2026, 12, 6);
    final repo = DentalCaptureRepository(store: store);
    await repo.save(DentalCapture(
        memberId: 'lin',
        recordId: 'r1',
        detectedAt: now,
        capturedAt: now,
        png: png));
    final restored =
        await DentalCaptureRepository(store: store).latest('lin', 'r1');
    expect(restored?.png, png);
    expect(restored?.detectedAt, now);
    expect(await repo.latest('chen', 'r1'), isNull);
    expect(await repo.latest('lin', 'r2'), isNull);
    expect(
        () => repo.save(DentalCapture(
            memberId: 'lin',
            recordId: 'r1',
            detectedAt: now,
            capturedAt: now,
            png: 'data:image/png;base64,AAAA')),
        throwsFormatException);
    expect((await repo.latest('lin', 'r1'))?.png, png);
  });
  test(
      'view preferences replay after readiness and detached controllers reject work',
      () async {
    final c = ModelController(), scripts = <String>[];
    c.evaluate = (s) async {
      scripts.add(s);
      return true;
    };
    await c.region('lower');
    await c.jaw(.6);
    expect(scripts, isEmpty);
    c.setReady(true);
    await c.restoreView();
    expect(scripts.length, 3);
    expect(scripts[0], contains('lower'));
    expect(scripts[1], contains('0.6'));
    c.dispose();
    c.setReady(false);
    await c.capture();
    expect(scripts.length, 3);
  });
}
