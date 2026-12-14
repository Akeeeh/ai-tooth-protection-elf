import 'dart:convert';
import 'dart:io';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/record_analysis.dart';
import 'package:ai_tooth_protection_elf/features/archive/report_model_views.dart';
import 'package:ai_tooth_protection_elf/features/archive/report_pdf.dart';

void main() {
  const artifactDir = String.fromEnvironment('TEST_ARTIFACT_DIR',
      defaultValue: 'output/test-artifacts');
  TestWidgetsFlutterBinding.ensureInitialized();
  final now = DateTime(2026, 12, 11, 12);
  test('PDF rejects model views from another member or record', () async {
    final r = DetectionRecord(
        id: 'new', memberId: 'lin', time: now, teeth: const {11: 0});
    await expectLater(
        buildReportPdf(
            member: familyMembers.first,
            analysis: RecordAnalysis([r], 7, now),
            views: []),
        throwsStateError);
  });
  for (final entry in [
    ('native-report-zh', 'lin', false, 3),
    ('native-report-en', 'lin', true, 3),
    ('native-child-zh', 'you', false, 3),
    ('native-pagination-50', 'lin', false, 50)
  ]) {
    test('pdf generates offline Chinese/English/multipage: ${entry.$1}',
        () async {
      final fixture = jsonDecode(
          File('test/fixtures/stage5/${entry.$2}-views.json')
              .readAsStringSync()) as Map<String, dynamic>;
      final config = Map<String, dynamic>.from(fixture['config'] as Map)
        ..['deviceId'] = 'v6-demo'
        ..['mode'] = '日常清洁'
        ..['isDemo'] = true;
      final latest = DetectionRecord.fromJson(config), records = [latest];
      for (var i = 1; i < entry.$4; i++) {
        records.add(DetectionRecord(
            id: 'sample-${entry.$2}-$i',
            memberId: entry.$2,
            time: latest.time.subtract(Duration(hours: i * 4)),
            dentition: latest.dentition,
            deviceId: 'v6-demo',
            mode: '日常清洁',
            teeth: latest.teeth));
      }
      // Ensure two non-adjacent valid calendar dates and an explicit gap.
      if (entry.$4 == 3) {
        records.removeLast();
        records.add(DetectionRecord(
            id: 'older-${entry.$2}',
            memberId: entry.$2,
            time: latest.time.subtract(const Duration(days: 3)),
            dentition: latest.dentition,
            teeth: latest.teeth));
      }
      final views = (fixture['views'] as List).map((raw) {
        final v = raw as Map<String, dynamic>;
        return ReportModelView(
            v['view'] as String,
            File('test/fixtures/stage5/${entry.$2}-${v['view']}.png')
                .readAsBytesSync(),
            Map<String, dynamic>.from(v['metadata'] as Map),
            v['snapshotId'] as String);
      }).toList();
      final analysis = RecordAnalysis(records, 30, now);
      expect(analysis.chartReady, true);
      final bytes = await buildReportPdf(
          member: familyMembers.firstWhere((m) => m.id == entry.$2),
          analysis: analysis,
          views: views,
          english: entry.$3);
      expect(String.fromCharCodes(bytes.take(5)), '%PDF-');
      expect(bytes.length, greaterThan(100000));
      if (const bool.fromEnvironment('STAGE5_EXPORT_PDF')) {
        Directory(artifactDir).createSync(recursive: true);
        File('$artifactDir/${entry.$1}.pdf').writeAsBytesSync(bytes);
      }
    });
  }
  test('empty member exports objective empty report without fabricated views',
      () async {
    final bytes = await buildReportPdf(
        member: familyMembers.last,
        analysis: RecordAnalysis([], 7, now),
        views: [],
        english: true);
    expect(String.fromCharCodes(bytes.take(5)), '%PDF-');
    if (const bool.fromEnvironment('STAGE5_EXPORT_PDF')) {
      Directory(artifactDir).createSync(recursive: true);
      File('$artifactDir/native-empty-en.pdf').writeAsBytesSync(bytes);
    }
  });
}
