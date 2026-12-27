import 'dart:convert';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'demo_store.dart';
import 'models.dart';
export 'locale_preferences.dart'
    show
        languageProvider,
        languageWarningProvider,
        localeStoreProvider,
        LanguageController;

const demoToday = '2026-12-03';
const familyMembers = [
  FamilyMember('lin', '林沐', '我', 22, Dentition.permanent, 1,
      [2, 2, 2, 1, null, null, null]),
  FamilyMember('you', '悠悠', '孩子', 6, Dentition.primary, 0,
      [2, 1, 2, 0, null, null, null]),
  FamilyMember('chen', '陈宇', '家人', 28, Dentition.permanent, 0,
      [null, null, null, null, null, null, null]),
];
const _adult = [
  0,
  0,
  12,
  24,
  36,
  12,
  0,
  0,
  24,
  36,
  12,
  0,
  24,
  36,
  24,
  12,
  0,
  0,
  24,
  36,
  24,
  12,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
];
const _child = [
  0,
  12,
  24,
  0,
  12,
  36,
  0,
  24,
  12,
  0,
  24,
  12,
  0,
  36,
  12,
  0,
  0,
  0,
  0,
  0
];

abstract class CareRepository {
  Future<List<DetectionRecord>> load();
  Future<void> save(DetectionRecord record);
}

class MockCareRepository implements CareRepository {
  MockCareRepository({DemoStore? store}) : _store = store ?? DemoStore();
  final DemoStore _store;
  Future<void> _writes = Future.value();

  void _validate(DetectionRecord record) {
    final member =
        familyMembers.where((m) => m.id == record.memberId).firstOrNull;
    if (member == null ||
        (record.dentition != null &&
            record.teeth.keys
                .any((fdi) => !record.dentition!.inventory.contains(fdi)))) {
      throw ArgumentError('Record does not match member dentition');
    }
  }

  @override
  Future<void> save(DetectionRecord record) {
    _validate(record);
    final operation = _writes.then((_) async {
      final records = await load();
      final index = records.indexWhere((r) => r.id == record.id);
      if (index >= 0 &&
          (records[index].memberId != record.memberId ||
              records[index].dentition != record.dentition ||
              records[index].time != record.time)) {
        throw ArgumentError('Record identity cannot change');
      }
      if (index >= 0) {
        records[index] = record;
      } else {
        records.add(record);
      }
      await _store.write(jsonEncode({
        'schema': 3,
        'demo': true,
        'records': records.map((r) => r.toJson()).toList()
      }));
    });
    _writes = operation.catchError((Object _) {});
    return operation;
  }

  @override
  Future<List<DetectionRecord>> load() async {
    final saved = await _store.read();
    if (saved != null) {
      final json = jsonDecode(saved) as Map<String, dynamic>;
      if (![1, 2, 3].contains(json['schema'])) {
        throw const FormatException('Unknown demo schema');
      }
      final records = (json['records'] as List)
          .map((v) => DetectionRecord.fromJson(v as Map<String, dynamic>))
          .toList();
      for (final record in records) {
        _validate(record);
      }
      return records;
    }
    final records = fixtures();
    await _store.write(jsonEncode({
      'schema': 3,
      'demo': true,
      'records': records.map((r) => r.toJson()).toList()
    }));
    return records;
  }

  static List<DetectionRecord> fixtures() => [
        for (final member in familyMembers.where((m) => m.id != 'chen'))
          for (final pair in [0, 1, 3, 9, 25, 55].asMap().entries)
            DetectionRecord(
                id: '${member.id}-${pair.key}',
                memberId: member.id,
                dentition: member.dentition,
                time: DateTime(2026, 12, 3 - pair.value, pair.key == 0 ? 7 : 21,
                    pair.key == 0 ? 28 : 10),
                teeth: {
                  for (final entry in member.inventory.asMap().entries)
                    entry.value:
                        (((member.id == 'lin' ? _adult : _child)[entry.key] *
                                    (1 + pair.key * .08))
                                .round()
                                .clamp(0, 100))
                            .toDouble()
                }),
      ];
}

final repositoryProvider =
    Provider<CareRepository>((ref) => MockCareRepository());
final recordsProvider = FutureProvider<List<DetectionRecord>>(
    (ref) => ref.watch(repositoryProvider).load());
final memberIdProvider = StateProvider<String>((ref) => 'lin');
final householdProvider =
    StateProvider<List<FamilyMember>>((ref) => familyMembers);
final memberProvider = Provider<FamilyMember>((ref) => ref
    .watch(householdProvider)
    .firstWhere((m) => m.id == ref.watch(memberIdProvider)));
final memberRecordsProvider =
    Provider<AsyncValue<List<DetectionRecord>>>((ref) {
  final id = ref.watch(memberIdProvider);
  return ref.watch(recordsProvider).whenData((rows) =>
      rows.where((r) => r.memberId == id).toList()
        ..sort((a, b) => b.time.compareTo(a.time)));
});

final connectedProvider = StateProvider<bool>((ref) => true);
final brushModeProvider = StateProvider<String>((ref) => '日常清洁');
final archiveRangeProvider = StateProvider<int>((ref) => 30);
final clockProvider = Provider<DateTime Function()>((ref) => DateTime.now);
