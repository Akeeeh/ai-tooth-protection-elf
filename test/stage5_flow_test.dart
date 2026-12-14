import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:ai_tooth_protection_elf/app/app.dart';
import 'package:ai_tooth_protection_elf/app/app_router.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/scan_session.dart';
import 'data_test.dart' show MemoryStore;

void main() {
  testWidgets(
      'six steps create a draft; only explicit save persists; member changes isolate',
      (tester) async {
    final repo = MockCareRepository(store: MemoryStore()),
        container = ProviderContainer(
            overrides: [repositoryProvider.overrideWithValue(repo)]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    final router = container.read(appRouterProvider);
    router.go('/scan');
    await tester.pumpAndSettle();
    for (var i = 0; i < 5; i++) {
      await tester.ensureVisible(find.byKey(const ValueKey('scan-next')));
      await tester.tap(find.byKey(const ValueKey('scan-next')));
      await tester.pumpAndSettle();
      if (i == 3) {
        await tester.pump(const Duration(milliseconds: 1700));
        await tester.pumpAndSettle();
      }
    }
    final draft = container.read(scanDraftProvider)!;
    expect((await repo.load()).where((r) => r.id == draft.id), isEmpty);
    await tester.ensureVisible(find.byKey(const ValueKey('scan-next')));
    await tester.tap(find.byKey(const ValueKey('scan-next')));
    await tester.pumpAndSettle();
    final save = find.byKey(const ValueKey('save-demo-record'));
    await tester.ensureVisible(save);
    await tester.tap(save);
    await tester.pumpAndSettle();
    expect((await repo.load()).where((r) => r.id == draft.id).length, 1);
    expect(find.text('已保存'), findsOneWidget);
    container.read(memberIdProvider.notifier).state = 'chen';
    await tester.pumpAndSettle();
    expect(find.textContaining('暂无当前成员的检测草稿'), findsOneWidget);
    expect((await repo.load()).where((r) => r.memberId == 'chen'), isEmpty);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
  });
  testWidgets('changing member during animation cancels old callback',
      (tester) async {
    final container = ProviderContainer(overrides: [
      repositoryProvider
          .overrideWithValue(MockCareRepository(store: MemoryStore()))
    ]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    container.read(appRouterProvider).go('/scan');
    await tester.pumpAndSettle();
    for (var i = 0; i < 4; i++) {
      await tester.ensureVisible(find.byKey(const ValueKey('scan-next')));
      await tester.tap(find.byKey(const ValueKey('scan-next')));
      await tester.pump();
    }
    container.read(memberIdProvider.notifier).state = 'you';
    await tester.pump();
    await tester.pump(const Duration(seconds: 2));
    expect(find.text('第 1 / 6 步'), findsOneWidget);
    expect(container.read(scanDraftProvider), null);
    expect(tester.takeException(), null);
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
  });
}
