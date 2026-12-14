import 'dart:convert';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'demo_store.dart';
import 'models.dart';

class DentalCapture {
  DentalCapture(
      {required this.memberId,
      this.dentition = Dentition.permanent,
      required this.recordId,
      required this.detectedAt,
      required this.capturedAt,
      required this.png});
  final String memberId, recordId, png;
  final Dentition dentition;
  final DateTime? detectedAt;
  final DateTime capturedAt;
  Map<String, dynamic> toJson() => {
        'memberId': memberId,
        'dentition': dentition.name,
        'recordId': recordId,
        'detectedAt': detectedAt?.toIso8601String(),
        'capturedAt': capturedAt.toIso8601String(),
        'png': png,
        'demo': true
      };
  factory DentalCapture.fromJson(Map<String, dynamic> value) => DentalCapture(
      memberId: value['memberId'] as String,
      dentition: value['dentition'] == null
          ? Dentition.permanent
          : Dentition.values.byName(value['dentition'] as String),
      recordId: value['recordId'] as String,
      detectedAt: DateTime.tryParse(value['detectedAt'] as String? ?? ''),
      capturedAt: DateTime.parse(value['capturedAt'] as String),
      png: value['png'] as String);
}

/// App-private JSON on Android; browser localStorage on Web. No gallery permission.
/// Retains one screenshot per member/record, at most 12 screenshots.
class DentalCaptureRepository {
  DentalCaptureRepository({DemoStore? store})
      : _store = store ?? DemoStore('stage3c_dental_captures');
  final DemoStore _store;
  Future<void> _writes = Future.value();
  Future<List<DentalCapture>> _load() async {
    final saved = await _store.read();
    if (saved == null) return [];
    final json = jsonDecode(saved) as Map<String, dynamic>;
    if (json['schema'] != 1) {
      throw const FormatException('Unknown capture schema');
    }
    return (json['captures'] as List)
        .map((e) => DentalCapture.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  Future<DentalCapture?> latest(String memberId, String recordId,
          {Dentition dentition = Dentition.permanent}) async =>
      (await _load())
          .where((e) =>
              e.memberId == memberId &&
              e.recordId == recordId &&
              e.dentition == dentition)
          .firstOrNull;
  Future<void> save(DentalCapture capture) {
    if (!capture.png.startsWith('data:image/png;base64,') ||
        capture.png.length > 8 * 1024 * 1024) {
      throw const FormatException('Invalid or oversized PNG');
    }
    final bytes =
        base64Decode(capture.png.substring('data:image/png;base64,'.length));
    const signature = [137, 80, 78, 71, 13, 10, 26, 10];
    if (bytes.length < 24 ||
        List.generate(8, (i) => bytes[i] == signature[i]).contains(false)) {
      throw const FormatException('Invalid PNG signature');
    }
    final operation = _writes.then((_) async {
      final rows = await _load();
      rows.removeWhere((e) =>
          e.memberId == capture.memberId &&
          e.recordId == capture.recordId &&
          e.dentition == capture.dentition);
      rows.insert(0, capture);
      await _store.write(jsonEncode({
        'schema': 1,
        'demo': true,
        'captures': rows.take(12).map((e) => e.toJson()).toList()
      }));
    });
    _writes = operation.catchError((Object _) {});
    return operation;
  }
}

final dentalCaptureRepositoryProvider =
    Provider((ref) => DentalCaptureRepository());
