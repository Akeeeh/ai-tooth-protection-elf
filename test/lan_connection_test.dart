import 'dart:io';
import 'package:ai_tooth_protection_elf/app/app.dart';
import 'package:ai_tooth_protection_elf/app/app_router.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/lan/client.dart';
import 'package:ai_tooth_protection_elf/lan/pages.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('LAN phone routes remain usable with an unavailable PC',
      (tester) async {
    tester.view.physicalSize = const Size(360, 740);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final container = ProviderContainer(overrides: [
      recordsProvider.overrideWith((ref) async => <DetectionRecord>[])
    ]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    final router = container.read(appRouterProvider);
    await tester.pump();
    expect(find.byType(PairPage), findsOneWidget);
    for (final lang in ['zh', 'en']) {
      container.read(languageProvider.notifier).state = lang;
      for (final route in [
        'home',
        'brushing',
        'scan',
        'profile',
        'devices',
        'assistant',
        'language',
        'health',
        'archive',
        'trends',
        'settings',
        'coverage',
        'family',
        'device',
        'editProfile',
        'calendar',
        'welcomeLan',
        'loginLan',
        'result',
        'report'
      ]) {
        router.go('/$route');
        await tester.pump();
        await tester.pump(const Duration(seconds: 1));
        await tester.pump(const Duration(milliseconds: 400));
        final exception = tester.takeException();
        expect(exception, isNull, reason: '$lang/$route');
      }
    }
    await tester.pumpWidget(const SizedBox());
  }, skip: !lanMode);
  testWidgets('Local preview status, timer and member separation',
      (tester) async {
    final a = PreviewBrush('fixtureA')..enabled = true;
    final b = PreviewBrush('fixtureB')..enabled = true;
    addTearDown(a.dispose);
    addTearDown(b.dispose);
    a.changeBattery();
    expect(a.data['device']['charging'], true);
    a.changeBattery();
    expect(a.data['device']['battery_percent'], lessThan(10));
    a.connection();
    expect(a.data['device']['connected'], false);
    a.connection();
    a.toggle();
    a.toggle();
    await tester.pump(const Duration(milliseconds: 2499));
    expect(a.pending, true);
    a.toggle();
    expect(a.serial, 1);
    a.toggle();
    await tester.pump(const Duration(milliseconds: 2500));
    expect(a.days, isEmpty);
    a.toggle();
    a.prior = 120000;
    a.update();
    expect(a.pending, true);
    expect(a.elapsed, 120000);
    await tester.pump(const Duration(milliseconds: 2500));
    expect(a.days.single['count'], 1);
    expect(b.days, isEmpty);
    expect(a.days.single['sessions'].single['duration_sec'], 120);
    a.exit();
    expect(a.enabled, false);
  });
  testWidgets('LAN native interactions and member filter', (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final state = ProviderContainer(overrides: [
      recordsProvider.overrideWith((ref) async => <DetectionRecord>[]),
      liveState.overrideWith((ref, id) => Stream.value({'days': []}))
    ]);
    addTearDown(state.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: state, child: const ToothElfApp()));
    final router = state.read(appRouterProvider);
    Future<void> render() async {
      await tester.pump();
      await tester.pump(const Duration(seconds: 1));
      await tester.pump(const Duration(milliseconds: 500));
      expect(tester.takeException(), isNull);
    }

    Future<void> tap(String label) async {
      final target = find.text(label).first;
      await tester.ensureVisible(target);
      await tester.pump();
      await tester.tap(target);
      await render();
    }

    router.go('/home');
    await render();
    await tap('今日刷牙');
    expect(find.text('刷牙日历'), findsOneWidget);
    await tap('周');
    await tap('月');
    router.go('/trends');
    await render();
    await tap('最近 90 天');
    await tap('报告预览');
    expect(find.text('最近 90 天'), findsOneWidget);
    router.go('/scan');
    await render();
    await tap('继续');
    expect(find.text('从相册选图'), findsOneWidget);
    await tap('重新开始');
    expect(find.text('第 1 / 6 步'), findsOneWidget);
    router.go('/family');
    await render();
    await tap('切换到此成员');
    expect(state.read(memberIdProvider), 'you');
    expect(find.text('我的 AI 智能牙刷'), findsOneWidget);
    router.go('/scan');
    await render();
    expect(find.textContaining('当前模型只支持恒牙'), findsOneWidget);
    await tester.pumpWidget(const SizedBox());
  }, skip: !lanMode);
  testWidgets('Pairing screen accepts a phone layout', (tester) async {
    tester.view.physicalSize = const Size(360, 740);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester
        .pumpWidget(const ProviderScope(child: MaterialApp(home: PairPage())));
    await tester.pump();
    expect(find.byType(TextField), findsNWidgets(2));
  });
  test('Pinned connection to the local household service', () async {
    final overrides = HttpOverrides.current;
    HttpOverrides.global = null;
    try {
      final lines =
          await File('server/data/household/connection.txt').readAsLines();
      final client = LanClient();
      final profiles = await client.pair(Uri.parse(lines.first).host, lines[1]);
      expect(profiles.map((p) => p.id), ['lin', 'you', 'chen']);
      expect((await client.load()).every((r) => !r.isDemo), isTrue);
      final detail = await client.call('/member/lin');
      expect(detail.keys, containsAll(['timer', 'days', 'turns', 'device']));
    } finally {
      HttpOverrides.global = overrides;
    }
  }, skip: !const bool.hasEnvironment('ELF_CERT'));
}
