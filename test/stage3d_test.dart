import 'dart:convert';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/dentition_preferences.dart';
import 'package:ai_tooth_protection_elf/data/dental_capture_repository.dart';
import 'stage3c_data_test.dart' show png;
import 'package:ai_tooth_protection_elf/features/models/model_bridge.dart';
import 'data_test.dart' show MemoryStore;

void main() {
  test('primary commands reject permanent FDI and invalid coverage', () async {
    final c = ModelController(dentition: Dentition.primary);
    final scripts = <String>[];
    c.evaluate = (s) async {
      scripts.add(s);
      return true;
    };
    c.setReady(true);
    await c.selectTooth(51);
    expect(scripts.single, contains('t.tooth.primary'));
    await expectLater(c.selectTooth(26), throwsArgumentError);
    expect(
        () => snapshotScript({51: 101}, 'you/primary/r1',
            dentition: Dentition.primary),
        throwsRangeError);
    final script = snapshotScript(
        {51: 80, 52: 0, 53: null, 26: 45}, 'you/primary/r1',
        dentition: Dentition.primary, memberId: 'you');
    expect(script, contains('"51":0.8'));
    expect(script, contains('"52":0.0'));
    expect(script, contains('"53":null'));
    expect(script, contains('unsupported:[26]'));
    c.dispose();
  });
  test('same member keeps two dentitions and ambiguous legacy remains unknown',
      () async {
    final store = MemoryStore(),
        repo = MockCareRepository(store: MemoryStore());
    final r = MockCareRepository(store: store);
    await r.save(DetectionRecord(
        id: 'primary',
        memberId: 'you',
        time: DateTime(2026),
        dentition: Dentition.primary,
        teeth: const {51: 80, 52: null, 53: 0}));
    await r.save(DetectionRecord(
        id: 'permanent',
        memberId: 'you',
        time: DateTime(2026),
        dentition: Dentition.permanent,
        teeth: const {26: 45}));
    final rows = await MockCareRepository(store: store).load();
    expect(rows.singleWhere((r) => r.id == 'primary').dentition,
        Dentition.primary);
    expect(rows.singleWhere((r) => r.id == 'permanent').teeth, {26: 45});
    expect(
        DetectionRecord.fromJson(const {
          'id': 'unknown',
          'memberId': 'you',
          'time': '2026-12-06',
          'teeth': <String, dynamic>{}
        }).dentition,
        isNull);
    expect(
        DetectionRecord.fromJson(const {
          'id': 'old',
          'memberId': 'you',
          'time': '2026-12-06',
          'teeth': {'26': 45}
        }).dentition,
        Dentition.permanent);
    expect(
        () => DetectionRecord(
            id: 'bad',
            memberId: 'you',
            time: DateTime(2026),
            dentition: Dentition.primary,
            teeth: const {26: 45}),
        throwsArgumentError);
    expect(await repo.load(), isNotEmpty);
  });
  test('display preferences persist independently and never rewrite records',
      () async {
    final store = MemoryStore();
    final prefs = DentitionPreferences(store: store);
    await prefs.loaded;
    await prefs.select('you', Dentition.permanent);
    await prefs.select('lin', Dentition.primary);
    final restored = DentitionPreferences(store: store);
    await restored.loaded;
    expect(restored.state['you'], Dentition.permanent);
    expect(restored.state['lin'], Dentition.primary);
    expect(jsonDecode(store.data!)['preferences']['you'], 'permanent');
    prefs.dispose();
    restored.dispose();
  });
  test('legacy dentition uses FDI provenance, preserving ambiguous records',
      () async {
    final store = MemoryStore();
    store.data = jsonEncode({
      'schema': 1,
      'records': [
        {
          'id': 'legacy',
          'memberId': 'you',
          'time': '2026-12-06',
          'teeth': {'26': 45, '27': null}
        },
        {
          'id': 'unconfirmed',
          'memberId': 'you',
          'time': '2026-12-06',
          'teeth': {'26': null, '51': null}
        }
      ]
    });
    final rows = await MockCareRepository(store: store).load();
    expect(rows.first.dentition, Dentition.permanent);
    expect(rows.last.dentition, isNull);
    expect(rows.last.known, 0);
    expect(rows.last.teeth, const {26: null, 51: null});
  });
  test('same member and record screenshot cannot cross dentition', () async {
    final store = MemoryStore(), now = DateTime(2026, 12, 6);
    final repo = DentalCaptureRepository(store: store);
    for (final d in Dentition.values) {
      await repo.save(DentalCapture(
          memberId: 'you',
          recordId: 'unknown',
          dentition: d,
          detectedAt: null,
          capturedAt: now,
          png: png));
    }
    final restored = DentalCaptureRepository(store: store);
    expect(
        (await restored.latest('you', 'unknown', dentition: Dentition.primary))
            ?.dentition,
        Dentition.primary);
    expect((await restored.latest('you', 'unknown'))?.dentition,
        Dentition.permanent);
    expect(
        await restored.latest('lin', 'unknown', dentition: Dentition.primary),
        isNull);
  });
}
