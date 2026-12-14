import 'dart:convert';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/demo_store.dart';

class MemoryStore extends DemoStore {
  String? data;
  @override
  Future<String?> read() async => data;
  @override
  Future<void> write(String value) async {
    data = value;
  }
}

void main() {
  test('null is unknown; observed zeros are counted and averaged', () {
    final r = DetectionRecord(
        id: 'partial',
        memberId: 'lin',
        time: DateTime(2026),
        teeth: const {11: null, 12: 20, 13: 0});
    expect(r.known, 2);
    expect(r.average, 10);
    expect(r.positive, 1);
    expect(
        DetectionRecord(
            id: 'unknown',
            memberId: 'chen',
            time: DateTime(2026),
            teeth: const {11: null}).average,
        isNull);
  });
  test('mock records persist by member, FDI and time; empty member stays empty',
      () async {
    final store = MemoryStore();
    final first = await MockCareRepository(store: store).load();
    final restored = await MockCareRepository(store: store).load();
    expect(restored.map((r) => jsonEncode(r.toJson())),
        first.map((r) => jsonEncode(r.toJson())));
    expect(restored.where((r) => r.memberId == 'chen'), isEmpty);
    expect(restored.first.known, 32);
    expect(restored.first.average, closeTo(11.625, .0001));
    expect(restored.firstWhere((r) => r.memberId == 'you').known, 20);
  });
}
