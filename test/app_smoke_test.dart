import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/app/app.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:ai_tooth_protection_elf/app/app_router.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/ui/trend_chart.dart';
import 'package:ai_tooth_protection_elf/features/models/model_surface.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/ui/dental_action_button.dart';

class FixtureRepository implements CareRepository {
  @override
  Future<void> save(record) async {}
  @override
  load() async => MockCareRepository.fixtures();
}

void main() {
  for (final age in [11, 12]) {
    testWidgets(
        'health automatically selects by age $age and has no model picker',
        (tester) async {
      final container = ProviderContainer(overrides: [
        repositoryProvider.overrideWithValue(FixtureRepository()),
        memberProvider.overrideWithValue(FamilyMember('lin', '边界测试', '家人', age,
            age < 12 ? Dentition.permanent : Dentition.primary, 0, const []))
      ]);
      addTearDown(container.dispose);
      await tester.pumpWidget(UncontrolledProviderScope(
          container: container, child: const ToothElfApp()));
      container.read(appRouterProvider).go('/health');
      await tester.pumpAndSettle();
      final surface = tester.widget<ModelSurface>(find.byType(ModelSurface));
      expect(surface.controller.dentition,
          age < 12 ? Dentition.primary : Dentition.permanent);
      expect(find.text('牙列展示偏好'), findsNothing);
      expect(find.textContaining('按年龄自动展示'), age < 12 ? findsOneWidget : findsNothing);
      expect(tester.takeException(), isNull);
    });
  }
  testWidgets(
      'opening full model license keeps the health route and one dialog',
      (tester) async {
    final container = ProviderContainer(
        overrides: [repositoryProvider.overrideWithValue(FixtureRepository())]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    container.read(appRouterProvider).go('/health');
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('模型来源与许可'));
    await tester.tap(find.text('模型来源与许可'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('完整许可（离线）'));
    await tester.tap(find.text('完整许可（离线）'));
    await tester.pumpAndSettle();
    expect(
        container
            .read(appRouterProvider)
            .routeInformationProvider
            .value
            .uri
            .path,
        '/health');
    expect(find.byType(Dialog), findsOneWidget);
    expect(find.text('DentalVista / Three.js 完整许可'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
  testWidgets('welcome, consent login, main navigation and local timer',
      (tester) async {
    final container = ProviderContainer(
        overrides: [repositoryProvider.overrideWithValue(FixtureRepository())]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    await tester.pumpAndSettle();
    expect(find.byType(Scaffold), findsOneWidget);
    expect(find.text('Demo / 演示数据'), findsOneWidget);
    container.read(appRouterProvider).go('/login');
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.byKey(const ValueKey('login-submit')));
    await tester.tap(find.byKey(const ValueKey('login-submit')));
    await tester.pumpAndSettle();
    expect(find.text('请确认演示说明'), findsOneWidget);
    await tester.tap(find.text('关闭'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.byKey(const ValueKey('login-consent')));
    await tester.tap(find.byKey(const ValueKey('login-consent')));
    await tester.ensureVisible(find.byKey(const ValueKey('login-submit')));
    await tester.tap(find.byKey(const ValueKey('login-submit')));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('nav-home')), findsOneWidget);
    container.read(appRouterProvider).go('/brushing');
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.byKey(const ValueKey('brush-toggle')));
    await tester.tap(find.byKey(const ValueKey('brush-toggle')));
    await tester.pump(const Duration(seconds: 2));
    expect(find.text('1:58'), findsOneWidget);
    container.read(memberIdProvider.notifier).state = 'you';
    await tester.pump();
    expect(find.text('2:00'), findsOneWidget);
    container.read(appRouterProvider).go('/profile');
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  });

  for (final size in [
    const Size(360, 740),
    const Size(390, 844),
    const Size(430, 932),
    const Size(1440, 900),
    const Size(844, 390)
  ]) {
    testWidgets('all 17 routes fit ${size.width}x${size.height}',
        (tester) async {
      tester.view.physicalSize = size;
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      final container = ProviderContainer(overrides: [
        repositoryProvider.overrideWithValue(FixtureRepository())
      ]);
      addTearDown(container.dispose);
      await tester.pumpWidget(UncontrolledProviderScope(
          container: container, child: const ToothElfApp()));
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
        expect(tester.takeException(), isNull, reason: route);
        if (route == '/home') {
          expect(tester.getSize(find.byType(TrendChart).first).width,
              greaterThan(200),
              reason: 'The weekly plot must fill a readable card width');
        }
        if (route == '/health') {
          final toolbar = tester.getRect(find.byType(DentalActionRow));
          final buttons = [
            for (final name in ['capture', 'clear', 'restore', 'fit'])
              tester.getRect(find.byKey(ValueKey('dental-$name'))),
            tester.getRect(find.byKey(const ValueKey('dental-view-captures')))
          ];
          for (final b in buttons) {
            expect(b.center.dy, closeTo(buttons.first.center.dy, .1));
            expect(b.height, greaterThanOrEqualTo(44));
          }
          expect(buttons.last.right, lessThanOrEqualTo(toolbar.right + .1));
          expect(find.text('查看截图'), findsOneWidget);
          expect(find.text('查看已保存截图'), findsNothing);
          expect(find.byTooltip('适应尺寸'), findsOneWidget);
          expect(find.text('适应尺寸'), findsNothing);
          final reset = find.byKey(const ValueKey('dental-reset'));
          expect(reset, findsOneWidget);
          final button = tester.getRect(reset);
          final model = tester.getRect(find.byType(ModelSurface));
          expect(button.size, const Size(48, 48));
          expect(button.top - model.top, closeTo(12, .01));
          expect(model.right - button.right, closeTo(12, .01));
        }
      }
      container.read(memberIdProvider.notifier).state = 'you';
      container.read(appRouterProvider).go('/health');
      await tester.pumpAndSettle();
      expect(find.byType(ModelSurface), findsOneWidget);
      expect(find.textContaining('乳牙教学示意（约3岁完整乳牙列）'), findsOneWidget);
      expect(find.text('已检测 20 / 20 牙位'), findsOneWidget);
      container.read(memberIdProvider.notifier).state = 'chen';
      await tester.pumpAndSettle();
      expect(find.text('已检测 0 / 32 牙位'), findsOneWidget);
      expect(find.text('—'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  }
}
