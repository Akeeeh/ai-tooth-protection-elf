import 'dart:io';
import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/app/app_theme.dart';
import 'package:ai_tooth_protection_elf/ui/dental_action_button.dart';
import 'package:ai_tooth_protection_elf/ui/dental_action_icon.dart';

void main() {
  testWidgets(
      'five-action row keeps normal targets and press scale respects reduced motion',
      (tester) async {
    for (final reduced in [false, true]) {
      var views = 0;
      await tester.pumpWidget(MaterialApp(
          theme: AppTheme.light,
          home: MediaQuery(
              data: MediaQueryData(disableAnimations: reduced),
              child: Scaffold(
                  body: Align(
                      alignment: Alignment.topLeft,
                      child: SizedBox(
                          width: 280,
                          child: DentalActionRow(actions: {
                            for (final a in DentalAction.values) a: () {}
                          }, onView: () => views++)))))));
      final control = find.byKey(const ValueKey('dental-view-captures'));
      final gesture = await tester.startGesture(tester.getCenter(control));
      await tester.pump(const Duration(milliseconds: 180));
      final scale = find
          .ancestor(of: control, matching: find.byType(AnimatedScale))
          .first;
      expect(tester.widget<AnimatedScale>(scale).scale, reduced ? 1 : .95);
      await gesture.up();
      await tester.pumpAndSettle();
      expect(views, 1);
      expect(tester.widget<AnimatedScale>(scale).scale, 1);
      expect(tester.getRect(control).right, lessThanOrEqualTo(280));
      expect(
          tester.widget<Container>(control).decoration, isA<BoxDecoration>());
    }
  });
  testWidgets('four small vectors stay centered in accessible circular targets',
      (tester) async {
    final repaintKey = GlobalKey();
    final taps = <DentalAction>[];
    await tester.pumpWidget(MaterialApp(
        theme: AppTheme.light,
        home: Scaffold(
            body: Align(
                alignment: Alignment.topLeft,
                child: RepaintBoundary(
                    key: repaintKey,
                    child: ColoredBox(
                        color: Colors.white,
                        child: Padding(
                            padding: const EdgeInsets.all(8),
                            child:
                                Row(mainAxisSize: MainAxisSize.min, children: [
                              for (final action in DentalAction.values) ...[
                                if (action != DentalAction.capture)
                                  const SizedBox(width: 8),
                                DentalActionButton(action,
                                    key: ValueKey(action),
                                    onPressed: () => taps.add(action)),
                              ]
                            ]))))))));
    for (final action in DentalAction.values) {
      final button = find.byKey(ValueKey(action));
      final glyph = find.descendant(
          of: button, matching: find.byType(DentalActionVectorIcon));
      expect(tester.getSize(button), const Size.square(44));
      expect(tester.getSize(glyph), const Size.square(22));
      expect(tester.getCenter(glyph), tester.getCenter(button));
      await tester.tap(button);
    }
    expect(taps, DentalAction.values);
    await tester.pumpAndSettle();
    await tester.runAsync(() async {
      final boundary = repaintKey.currentContext!.findRenderObject()
          as RenderRepaintBoundary;
      final image = await boundary.toImage(pixelRatio: 3);
      final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
      const artifactDir = String.fromEnvironment('TEST_ARTIFACT_DIR',
          defaultValue: 'output/test-artifacts');
      Directory(artifactDir).createSync(recursive: true);
      File('$artifactDir/native-toolbar.png')
          .writeAsBytesSync(bytes!.buffer.asUint8List());
      image.dispose();
    });
    expect(tester.takeException(), isNull);
  });

  testWidgets('loading controls retain names and cannot invoke actions',
      (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(MaterialApp(
        theme: AppTheme.light,
        home: const Scaffold(body: DentalActionButton(DentalAction.capture))));
    expect(find.bySemanticsLabel('截图预览'), findsOneWidget);
    final button =
        tester.widget<DentalActionButton>(find.byType(DentalActionButton));
    expect(button.onPressed, isNull);
    expect(find.text('截图预览'), findsNothing);
    semantics.dispose();
  });
}
