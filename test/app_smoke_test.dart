import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/app/app.dart';

void main() {
  testWidgets('Stage 0 shell opens', (tester) async {
    await tester.pumpWidget(const ToothElfApp());
    await tester.pumpAndSettle();
    expect(find.byType(Scaffold), findsOneWidget);
    expect(find.textContaining('Demo /'), findsOneWidget);
  });
}
