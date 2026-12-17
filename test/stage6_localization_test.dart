import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:ai_tooth_protection_elf/app/app.dart';
import 'package:ai_tooth_protection_elf/app/app_router.dart';
import 'package:ai_tooth_protection_elf/data/demo_store.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/features/assistant/assistant_controller.dart';
import 'package:ai_tooth_protection_elf/features/assistant/assistant_service.dart';
import 'package:ai_tooth_protection_elf/l10n/care_localizations.dart';

class MemoryLocaleStore extends DemoStore {
  MemoryLocaleStore([this.value]) : super('stage6_test_locale');
  String? value;
  Completer<String?>? pendingRead;
  @override
  Future<String?> read() => pendingRead?.future ?? Future.value(value);
  @override
  Future<void> write(String data) async {
    value = data;
  }
}

class Stage6FixtureRepository implements CareRepository {
  final records = MockCareRepository.fixtures();
  @override
  Future<List<dynamic>> noSuchMethod(Invocation invocation) =>
      super.noSuchMethod(invocation);
  @override
  Future<void> save(record) async {
    records.add(record);
  }

  @override
  load() async => records;
}

void main() {
  test(
      'Locale preference persists separately and a late read cannot undo a user choice',
      () async {
    final store = MemoryLocaleStore('en'),
        controller = LanguageController(store);
    await controller.ready;
    expect(controller.state, 'en');
    controller.state = 'zh';
    await controller.flush();
    expect(store.value, 'zh');
    controller.dispose();
    final delayed = MemoryLocaleStore()..pendingRead = Completer<String?>();
    final next = LanguageController(delayed);
    next.state = 'en';
    delayed.pendingRead!.complete('zh');
    await next.ready;
    await next.flush();
    expect(next.state, 'en');
    expect(delayed.value, 'en');
    next.dispose();
  });
  test('Generated localization keeps unknown and observed zero distinct', () {
    expect(CareLocalizations.translate('未检测', 'en'), 'Unobserved');
    expect(CareLocalizations.translate('已检测 0%', 'en'), contains('0%'));
    expect(CareLocalizations.translate('最近 90 天', 'en'), 'Last 90 days');
    expect(CareLocalizations.translate('有演示菌斑 3 牙位 · 未检测 2 牙位', 'en'),
        '3 demo-positive positions · 2 untested positions');
  });
  testWidgets(
      'Language switching preserves repository, selected member, device and draft chat',
      (tester) async {
    await tester.binding.setSurfaceSize(const Size(390, 844));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final repository = Stage6FixtureRepository();
    final container = ProviderContainer(overrides: [
      repositoryProvider.overrideWithValue(repository),
      localeStoreProvider.overrideWithValue(MemoryLocaleStore()),
      assistantServiceProvider.overrideWithValue(
          const MockAssistantService(delay: Duration(milliseconds: 400)))
    ]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    container.read(appRouterProvider).go('/assistant');
    await tester.pumpAndSettle();
    container.read(connectedProvider.notifier).state = false;
    container.read(brushModeProvider.notifier).state = '轻柔呵护';
    final controller = container.read(assistantControllerProvider);
    controller.setDraft('lin', '原始输入 <b>safe</b>');
    await tester.pump();
    await tester.tap(find.byKey(const ValueKey('language-toggle')));
    await tester.pumpAndSettle();
    expect(container.read(languageProvider), 'en');
    expect(identical(container.read(repositoryProvider), repository), true);
    expect(container.read(memberIdProvider), 'lin');
    expect(container.read(connectedProvider), false);
    expect(container.read(brushModeProvider), '轻柔呵护');
    expect(find.text('原始输入 <b>safe</b>'), findsOneWidget);
    expect(find.textContaining('For reference only; not a substitute'),
        findsOneWidget);
    controller.setDraft('lin', '');
    await tester.pump();
    await tester.ensureVisible(find.byKey(const ValueKey('questionUnknown')));
    await tester.tap(find.byKey(const ValueKey('questionUnknown')));
    await tester.pump();
    expect(controller.session('lin').pending, true);
    container.read(languageProvider.notifier).state = 'zh';
    await tester.pump();
    expect(controller.session('lin').pending, true);
    await tester.pump(const Duration(milliseconds: 500));
    await tester.pumpAndSettle();
    expect(controller.session('lin').messages.last.key, 'replyUnknownAdult');
    expect(controller.session('lin').messages.first.text,
        'How is unobserved different from 0%?');
    container.read(languageProvider.notifier).state = 'en';
    await tester.pumpAndSettle();
    container.read(memberIdProvider.notifier).state = 'you';
    await tester.pumpAndSettle();
    expect(controller.session('you').messages, isEmpty);
    expect(find.textContaining('tooth-care buddy'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
  });
  testWidgets(
      'All native routes expose English UI with no untranslated captions',
      (tester) async {
    final container = ProviderContainer(overrides: [
      repositoryProvider.overrideWithValue(Stage6FixtureRepository()),
      localeStoreProvider.overrideWithValue(MemoryLocaleStore('en'))
    ]);
    addTearDown(container.dispose);
    await tester.binding.setSurfaceSize(const Size(1440, 900));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    await tester.pumpAndSettle();
    final leftovers = <String, List<String>>{};
    for (final viewport in [
      const Size(1440, 900),
      const Size(390, 844),
      const Size(360, 740),
      const Size(430, 932),
      const Size(844, 390)
    ]) {
      await tester.binding.setSurfaceSize(viewport);
      for (final route in [
        '/welcome',
        '/login',
        '/home',
        '/health',
        '/archive',
        '/record/lin-0',
        '/trends',
        '/devices',
        '/device',
        '/profile',
        '/family',
        '/language',
        '/brushing',
        '/scan',
        '/result',
        '/assistant',
        '/report'
      ]) {
        container.read(appRouterProvider).go(route);
        await tester.pumpAndSettle();
        final texts = tester
            .widgetList<Text>(find.byType(Text, skipOffstage: true))
            .map((w) => w.data ?? w.textSpan?.toPlainText() ?? '');
        final remaining = texts
            .where((s) => RegExp(r'[\u3400-\u9fff]').hasMatch(
                s.replaceAll(RegExp(r'林沐|悠悠|陈宇|简体中文|中文|沐|悠|宇|自由动脉'), '')))
            .toSet()
            .toList();
        if (remaining.isNotEmpty) {
          leftovers['${viewport.width}/$route'] = remaining;
        }
        expect(tester.takeException(), isNull, reason: '$viewport $route');
      }
    }
    expect(leftovers, isEmpty, reason: leftovers.toString());
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
  });
}
