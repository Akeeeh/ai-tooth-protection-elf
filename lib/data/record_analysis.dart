import 'models.dart';

double? recordMean(Iterable<double?> values) {
  final known = values.whereType<double>().toList();
  return known.isEmpty
      ? null
      : double.parse(
          (known.reduce((a, b) => a + b) / known.length).toStringAsFixed(1));
}

List<DetectionRecord> selectRecords(
    List<DetectionRecord> records, int days, DateTime now) {
  if (![7, 30, 90].contains(days)) throw ArgumentError.value(days);
  final local = now.toLocal(),
      start = DateTime(now.toLocal().year, now.toLocal().month,
          now.toLocal().day - days + 1);
  return records
      .where((r) => !r.time.isBefore(start) && !r.time.isAfter(local))
      .toList()
    ..sort((a, b) {
      final order = b.time.compareTo(a.time);
      return order == 0 ? a.id.compareTo(b.id) : order;
    });
}

class DailyObservation {
  DailyObservation(this.day, this.records);
  final DateTime day;
  final List<DetectionRecord> records;
  double? get coverage =>
      recordMean(records.map((r) => recordMean(r.observed)));
  int count(DemoPlaqueBand band) => records.fold(
      0,
      (n, r) =>
          n +
          (r.dentition?.inventory ?? r.teeth.keys)
              .where((fdi) => r.band(fdi) == band)
              .length);
}

class ToothFrequency {
  ToothFrequency(this.fdi, this.dentition, this.values);
  final int fdi;
  final Dentition? dentition;
  final List<double> values;
  int get positive => values.where((v) => v > 0).length;
  double get frequency => positive / values.length;
  double? get coverage => recordMean(values);
}

class RecordAnalysis {
  RecordAnalysis(List<DetectionRecord> input, this.days, this.now)
      : rows = selectRecords(input, days, now) {
    final local = now.toLocal();
    start = DateTime(local.year, local.month, local.day - days + 1);
    daily = List.generate(days, (i) {
      final d = DateTime(start.year, start.month, start.day + i);
      return DailyObservation(
          d,
          rows
              .where((r) => dateLabel(r.time.toLocal()) == dateLabel(d))
              .toList());
    });
    final positions = <String, ToothFrequency>{};
    for (final r in rows) {
      for (final fdi in r.dentition?.inventory ?? r.teeth.keys) {
        final value = r.teeth[fdi];
        if (value == null) continue;
        final key = '${r.dentition?.name}:$fdi';
        positions
            .putIfAbsent(key, () => ToothFrequency(fdi, r.dentition, []))
            .values
            .add(value);
      }
    }
    distribution = positions.values.toList()
      ..sort((a, b) => a.fdi.compareTo(b.fdi));
    ranking = distribution.where((p) => p.positive > 0).toList()
      ..sort((a, b) {
        final f = b.frequency.compareTo(a.frequency);
        if (f != 0) return f;
        final p = b.positive.compareTo(a.positive);
        return p != 0 ? p : a.fdi.compareTo(b.fdi);
      });
  }
  final List<DetectionRecord> rows;
  final int days;
  final DateTime now;
  late final DateTime start;
  late final List<DailyObservation> daily;
  late final List<ToothFrequency> distribution, ranking;
  bool get chartReady => daily.where((d) => d.coverage != null).length >= 2;
  int get validRecords => rows.where((r) => r.known > 0).length;
  double? get coverage => recordMean(rows.map((r) => recordMean(r.observed)));
  List<String> get devices => rows
      .map((r) => r.deviceId ?? '历史未记录 / Legacy unrecorded')
      .toSet()
      .toList();
}

String focusLabel(DetectionRecord r) {
  final positive = r.teeth.entries.where((e) => (e.value ?? 0) > 0).toList()
    ..sort((a, b) {
      final v = b.value!.compareTo(a.value!);
      return v == 0 ? a.key.compareTo(b.key) : v;
    });
  return positive.isEmpty
      ? '无阳性观测；未观测另列'
      : positive.take(3).map((e) => 'FDI ${e.key}').join('、');
}
