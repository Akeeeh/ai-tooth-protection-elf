import 'package:flutter/foundation.dart';

const lanMode=bool.hasEnvironment('ELF_CERT');
const permanentFdi = [
  18,
  17,
  16,
  15,
  14,
  13,
  12,
  11,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  48,
  47,
  46,
  45,
  44,
  43,
  42,
  41,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38
];
const primaryFdi = [
  55,
  54,
  53,
  52,
  51,
  61,
  62,
  63,
  64,
  65,
  85,
  84,
  83,
  82,
  81,
  71,
  72,
  73,
  74,
  75
];

enum Dentition { permanent, primary }

extension DentitionModel on Dentition {
  List<int> get inventory =>
      this == Dentition.primary ? primaryFdi : permanentFdi;
  String get asset =>
      'assets/web/dental/${this == Dentition.primary ? '牙齿乳牙' : '牙齿牙龈'}_精简交互预览.html';
  String get label => this == Dentition.primary ? '乳牙示意' : '恒牙示意';
}

Dentition? inferDentition(Iterable<int> teeth) {
  if (teeth.isEmpty) return null;
  if (teeth.every(primaryFdi.contains)) return Dentition.primary;
  if (teeth.every(permanentFdi.contains)) return Dentition.permanent;
  return null;
}

enum ObservationState { unobserved, observed }

enum DemoPlaqueBand { unknown, none, low, medium, high }

DemoPlaqueBand plaqueBand(double? v) => v == null
    ? DemoPlaqueBand.unknown
    : v == 0
        ? DemoPlaqueBand.none
        : v <= 12
            ? DemoPlaqueBand.low
            : v <= 24
                ? DemoPlaqueBand.medium
                : DemoPlaqueBand.high;

extension PlaqueBandLabel on DemoPlaqueBand {
  String get wireName =>
      ['unknown', 'none', 'mild', 'moderate', 'severe'][index];
  String get label => ['未观测', '已观测 0%', '轻', '中', '高'][index];
  String get english =>
      ['Unobserved', 'Observed 0%', 'Low', 'Medium', 'High'][index];
}

double normalizedCoverage(double percentage) {
  if (!percentage.isFinite || percentage < 0 || percentage > 100) {
    throw RangeError('Coverage must be a finite percentage in 0–100');
  }
  return percentage / 100;
}

@immutable
class FamilyMember {
  const FamilyMember(this.id, this.name, this.role, this.age, this.dentition,
      this.done, this.weekly);
  final String id, name, role;
  final int age, done;
  final Dentition dentition;

  /// Automatic teaching-model policy. Recorded dentition remains independent.
  Dentition get modelDentition =>
      age < 12 ? Dentition.primary : Dentition.permanent;
  final List<double?> weekly;
  List<int> get inventory =>
      dentition == Dentition.permanent ? permanentFdi : primaryFdi;
  String get dentitionLabel =>
      dentition == Dentition.permanent ? '恒牙演示记录' : '乳牙演示记录';
}

/// Percentage unit: 0–100. Missing/null is unobserved, never a measured zero.
@immutable
class DetectionRecord {
  DetectionRecord(
      {required this.id,
      required this.memberId,
      required this.time,
      this.deviceId,
      this.mode,
      this.isDemo = true,
      Dentition? dentition,
      required Map<int, double?> teeth})
      : dentition = dentition ?? inferDentition(teeth.keys),
        teeth = Map.unmodifiable(teeth) {
    for (final entry in teeth.entries) {
      if (dentition != null && !dentition.inventory.contains(entry.key)) {
        throw ArgumentError('FDI does not match record dentition');
      }
      if (!permanentFdi.contains(entry.key) &&
          !primaryFdi.contains(entry.key)) {
        throw ArgumentError('Unsupported FDI ${entry.key}');
      }
      if (entry.value != null) normalizedCoverage(entry.value!);
    }
  }
  final String id, memberId;
  final Dentition? dentition;
  final DateTime time;
  final String? deviceId, mode;
  final bool isDemo;
  final Map<int, double?> teeth;
  ObservationState observation(int fdi) => teeth[fdi] == null
      ? ObservationState.unobserved
      : ObservationState.observed;
  // Demonstration bands, never clinical severity or a model-derived diagnosis.
  DemoPlaqueBand band(int fdi) => plaqueBand(teeth[fdi]);

  Iterable<double> get observed => teeth.values.whereType<double>();
  int get known => observed.length;
  int get positive => observed.where((v) => v > 0).length;
  double? get average =>
      known == 0 ? null : observed.reduce((a, b) => a + b) / known;
  double? get coverageRate =>
      average == null ? null : double.parse(average!.toStringAsFixed(1));
  String get observedStatus => known == 0
      ? 'unobserved'
      : known == (dentition?.inventory.length ?? teeth.length)
          ? 'observed'
          : 'partial';
  Map<String, dynamic> toJson() => {
        'id': id,
        'recordId': id,
        'memberId': memberId,
        'dentition': dentition?.name,
        'time': time.toIso8601String(),
        'detectionTime': time.toIso8601String(),
        'deviceId': deviceId,
        'mode': mode,
        'isDemo': isDemo,
        'demo': isDemo,
        'inventory': (dentition?.inventory ?? teeth.keys).toList(),
        'coverageRate': coverageRate,
        'severity': plaqueBand(coverageRate).wireName,
        'observedStatus': observedStatus,
        'teeth': teeth.map((k, v) => MapEntry('$k', v)),
        'toothStates': teeth.map((k, v) => MapEntry('$k', {
              'observation': observation(k).name,
              'observedStatus': observation(k).name,
              'coverageRate': v,
              'severity': band(k).wireName,
              'demoBand': band(k).name,
              'observedAt': v == null ? null : time.toIso8601String(),
            }))
      };
  factory DetectionRecord.fromJson(Map<String, dynamic> json) =>
      DetectionRecord(
        id: json['id'] as String,
        memberId: json['memberId'] as String,
        deviceId: json['deviceId'] as String?,
        mode: json['mode'] as String?,
        isDemo: json['isDemo'] as bool? ?? true,
        dentition: json['dentition'] == null
            ? null
            : Dentition.values.byName(json['dentition'] as String),
        time: DateTime.parse(json['time'] as String),
        teeth: (json['teeth'] as Map<String, dynamic>).map((k, v) {
          final value = (v as num?)?.toDouble();
          if (value != null && (!value.isFinite || value < 0 || value > 100)) {
            throw const FormatException('Invalid coverage percentage');
          }
          return MapEntry(int.parse(k), value);
        }),
      );
}

String percent(double? value) => value == null
    ? '—'
    : '${value.toStringAsFixed(value == value.roundToDouble() ? 0 : 1)}%';
String dateLabel(DateTime time) =>
    '${time.year}-${time.month.toString().padLeft(2, '0')}-${time.day.toString().padLeft(2, '0')}';
