import 'package:ai_tooth_protection_elf/ui/care_select.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/app/app.dart';
import 'package:ai_tooth_protection_elf/app/app_router.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/scan_session.dart';
import 'package:ai_tooth_protection_elf/features/models/model_surface.dart';
import 'package:ai_tooth_protection_elf/features/archive/report_page.dart';
import 'stage5_report_ui_test.dart' show ReportFixtureRepository;

void main() {
  test('member switch discards draft even with no scan or result route mounted',
      () {
    final container = ProviderContainer();
    addTearDown(container.dispose);
    final draft = DemoScanSession(familyMembers.first, '日常清洁')
        .create(DateTime(2026, 12, 11));
    container.read(scanDraftProvider.notifier).state = draft;
    container.read(memberIdProvider.notifier).state = 'you';
    expect(container.read(scanDraftProvider), null);
    container.read(memberIdProvider.notifier).state = 'lin';
    expect(container.read(scanDraftProvider), null);
  });
  testWidgets('global member switch resets manually chosen report member',
      (tester) async {
    final record = DetectionRecord(
        id: 'r',
        memberId: 'lin',
        time: DateTime(2026, 12, 11),
        teeth: const {11: 0});
    final container = ProviderContainer(overrides: [
      repositoryProvider.overrideWithValue(ReportFixtureRepository(record))
    ]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    container.read(appRouterProvider).go('/report');
    await tester.pumpAndSettle();
    tester
        .widget<CareSelect<String>>(find.descendant(
            of: find.byType(ReportPage),
            matching: find.byType(CareSelect<String>)))
        .onChanged!('chen');
    await tester.pumpAndSettle();
    container.read(memberIdProvider.notifier).state = 'you';
    await tester.pumpAndSettle();
    expect(
        tester
            .widget<CareSelect<String>>(find.descendant(
                of: find.byType(ReportPage),
                matching: find.byType(CareSelect<String>)))
            .value,
        'you');
    expect(tester.takeException(), null);
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
  });
  testWidgets(
      'unknown dentition detail keeps observed zero and unknown values without model writes',
      (tester) async {
    final record = DetectionRecord(
        id: 'mixed',
        memberId: 'lin',
        time: DateTime(2026, 12, 11),
        teeth: const {11: 0, 51: null});
    expect(record.dentition, null);
    final container = ProviderContainer(overrides: [
      repositoryProvider.overrideWithValue(ReportFixtureRepository(record))
    ]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    container.read(appRouterProvider).go('/record/mixed');
    await tester.pumpAndSettle();
    expect(find.text('FDI 11'), findsOneWidget);
    expect(find.text('FDI 51'), findsOneWidget);
    expect(find.text('已观测 0%'), findsOneWidget);
    expect(find.textContaining('完整牙列范围待核实'), findsOneWidget);
    final surface = tester.widget<ModelSurface>(find.byType(ModelSurface));
    expect(surface.teeth.values.every((v) => v == null), true);
    expect(surface.teeth.containsKey(51), false);
    expect(tester.takeException(), null);
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
  });
}
