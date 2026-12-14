import 'dart:convert';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/record_analysis.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/scan_session.dart';
import 'data_test.dart' show MemoryStore;

void main() {
  DetectionRecord row(String id, DateTime time, Map<int, double?> teeth) =>
      DetectionRecord(id: id, memberId: 'lin', time: time, teeth: teeth);
  test('same HTML thresholds; unknown and observed zero remain distinct', () {
    expect([null, 0.0, 12.0, 12.1, 24.0, 24.1].map(plaqueBand), [
      DemoPlaqueBand.unknown,
      DemoPlaqueBand.none,
      DemoPlaqueBand.low,
      DemoPlaqueBand.medium,
      DemoPlaqueBand.medium,
      DemoPlaqueBand.high
    ]);
    expect(recordMean([null, 0, 12]), 6);
    expect(recordMean([null]), null);
  });
  test(
      'calendar window excludes old and future data; daily means, gaps, denominators',
      () {
    final now = DateTime(2026, 12, 11, 12),
        a = RecordAnalysis([
          row('a', DateTime(2026, 12, 5), {11: 0, 12: null}),
          row('b', DateTime(2026, 12, 5, 8), {11: 24, 12: null}),
          row('c', DateTime(2026, 12, 11, 10), {11: 12, 12: 0}),
          row('old', DateTime(2026, 12, 4, 23, 59), {11: 100}),
          row('future', DateTime(2026, 12, 11, 13), {11: 100}),
        ], 7, now);
    expect(a.rows.map((r) => r.id), ['c', 'b', 'a']);
    expect(a.daily.length, 7);
    expect(a.daily.first.coverage, 12);
    expect(a.daily[1].coverage, null);
    expect(a.coverage, 10);
    expect(a.chartReady, true);
    final tooth = a.ranking.first;
    expect(tooth.fdi, 11);
    expect(tooth.values.length, 3);
    expect(tooth.positive, 2);
    expect(tooth.frequency, closeTo(2 / 3, .00001));
    expect(a.distribution.singleWhere((t) => t.fdi == 12).values, [0]);
  });
  test('draft locks member/age, metadata survives save and reload idempotently',
      () async {
    final draft = DemoScanSession(familyMembers[1], '轻柔呵护')
        .create(DateTime(2026, 12, 11, 9));
    expect(draft.dentition, Dentition.primary);
    expect(draft.known, 17);
    expect(draft.teeth[55], null);
    expect(draft.teeth[54], 0);
    final store = MemoryStore(), repo = MockCareRepository(store: store);
    await repo.save(draft);
    await repo.save(draft);
    final rows = await MockCareRepository(store: store).load();
    expect(rows.where((r) => r.id == draft.id).length, 1);
    final restored = rows.singleWhere((r) => r.id == draft.id);
    expect(restored.deviceId, 'v6-demo');
    expect(restored.mode, '轻柔呵护');
    expect(restored.isDemo, true);
    expect(restored.toJson()['observedStatus'], 'partial');
    expect(restored.toJson()['recordId'], draft.id);
    expect(restored.toJson()['toothStates']['55']['coverageRate'], null);
    expect(restored.toJson()['toothStates']['54']['coverageRate'], 0);
    expect(restored.teeth, draft.teeth);
    expect(jsonDecode(store.data!)['schema'], 3);
  });
  test('legacy schema 2 remains readable; corrupt storage is never overwritten',
      () async {
    final store = MemoryStore();
    store.data = jsonEncode({
      'schema': 2,
      'records': [
        {
          'id': 'old',
          'memberId': 'lin',
          'time': '2026-12-03T07:28:00',
          'teeth': {'11': null, '12': 0}
        }
      ]
    });
    final repo = MockCareRepository(store: store),
        old = (await repo.load()).single;
    expect(old.deviceId, null);
    expect(old.teeth[11], null);
    expect(old.teeth[12], 0);
    store.data = '{broken';
    final before = store.data;
    await expectLater(
        repo.save(DemoScanSession(familyMembers.first, '日常清洁')
            .create(DateTime(2026))),
        throwsFormatException);
    expect(store.data, before);
  });
}
