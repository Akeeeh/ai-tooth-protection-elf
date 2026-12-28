import 'dart:io';
import 'dart:ui' as ui;
import 'package:ai_tooth_protection_elf/app/app.dart';
import 'package:ai_tooth_protection_elf/app/app_router.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/lan/pages.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('20 native phone views with isolated fixtures', (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    tester.view.padding = const FakeViewPadding(top: 28);
    debugDisableShadows = false;
    addTearDown(() {
      debugDisableShadows = true;
    });
    addTearDown(tester.view.reset);
    await tester.runAsync(() async {
      for (final family in ['NotoSansSC', 'NotoSerif', 'MaterialIcons']) {
        final font = family == 'MaterialIcons'
            ? 'fonts/MaterialIcons-Regular.otf'
            : 'assets/fonts/$family-Regular.ttf';
        await (FontLoader(family)..addFont(rootBundle.load(font))).load();
      }
    });
    final now = DateTime.now();
    final fixtures = MockCareRepository.fixtures();
    final records = List.generate(
        30,
        (i) => DetectionRecord(
            id: 'demo$i',
            memberId: 'lin',
            time: now.subtract(Duration(days: i)),
            teeth: fixtures[i % 6].teeth,
            dentition: Dentition.permanent));
    final container = ProviderContainer(overrides: [
      recordsProvider.overrideWith((ref) async => records),
      liveState.overrideWith((ref, id) => Stream.value({
            'days': [],
            'device': {
              'connected': true,
              'charging': false,
              'battery_percent': 86
            }
          }))
    ]);
    addTearDown(container.dispose);
    final key = GlobalKey();
    await tester.pumpWidget(RepaintBoundary(
        key: key,
        child: UncontrolledProviderScope(
            container: container, child: const ToothElfApp())));
    final router = container.read(appRouterProvider);
    final folder = Directory('output/playwright/parity')
      ..createSync(recursive: true);
    const redirects = {
      'record': 'record/demo0',
      'welcome': 'welcomeLan',
      'login': 'loginLan'
    };
    for (final page
        in 'home calendar health coverage profile editProfile devices device settings family language assistant archive trends report record scan result welcome login'
            .split(' ')) {
      router.go('/${redirects[page] ?? page}');
      await tester.pump();
      await tester.pump(const Duration(seconds: 1));
      await tester.pump(const Duration(milliseconds: 800));
      final err = tester.takeException();
      if (err != null) fail('$page $err');
      final boundary =
          key.currentContext!.findRenderObject()! as RenderRepaintBoundary;
      await tester.runAsync(() async {
        final image = await boundary.toImage();
        final data = await image.toByteData(format: ui.ImageByteFormat.png);
        File('${folder.path}/flutter-$page.png')
            .writeAsBytesSync(data!.buffer.asUint8List());
        image.dispose();
      });
      debugPrint('captured $page');
    }
    debugDisableShadows = true;
    await tester.pumpWidget(const SizedBox());
    await tester.pump();
  }, skip: !lanMode, timeout: const Timeout(Duration(minutes: 3)));
}
