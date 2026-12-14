import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/app/app_theme.dart';
import 'package:ai_tooth_protection_elf/ui/page_transition.dart';

void main() {
  for (final backwards in [false, true]) {
    testWidgets('opaque slide hides old page, backwards=$backwards',
        (tester) async {
      final nav = GlobalKey<NavigatorState>();
      final boundary = GlobalKey();
      var next = false;
      await tester.pumpWidget(MaterialApp(
          theme: AppTheme.light,
          home: RepaintBoundary(
              key: boundary,
              child: StatefulBuilder(builder: (context, setState) {
                return Navigator(
                    key: nav,
                    pages: [
                      if (!next)
                        const MaterialPage<void>(
                            child: ColoredBox(color: Colors.red)),
                      if (next)
                        CareSlidePage(
                            key: const ValueKey('target'),
                            backwards: backwards,
                            child: const Center(child: Text('当前页面'))),
                    ],
                    onDidRemovePage: (page) {});
              }))));
      await tester.pumpAndSettle();
      next = true;
      (tester.element(find.byType(StatefulBuilder)) as StatefulElement)
          .markNeedsBuild();
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 55));
      // Old red page must never bleed through the transparent incoming content.
      await tester.runAsync(() async {
        final image = await (boundary.currentContext!.findRenderObject()
                as RenderRepaintBoundary)
            .toImage();
        final pixels =
            (await image.toByteData(format: ui.ImageByteFormat.rawRgba))!;
        final bytes = pixels.buffer.asUint8List();
        var oldRed = 0;
        for (var i = 0; i < bytes.length; i += 4) {
          if (bytes[i] > 240 && bytes[i + 1] < 20 && bytes[i + 2] < 20) {
            oldRed++;
          }
        }
        image.dispose();
        expect(oldRed, 0,
            reason: 'Outgoing content must be masked during slide');
      });
      await tester.pumpAndSettle();
      expect(find.text('当前页面'), findsOneWidget);
    });
  }
}
