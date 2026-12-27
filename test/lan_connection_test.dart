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
      'report'
    ]) {
      router.go('/$route');
      await tester.pump();
      await tester.pump(const Duration(seconds: 1));
      await tester.pump(const Duration(milliseconds: 400));
      expect(tester.takeException(), isNull, reason: route);
    }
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
