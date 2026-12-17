import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/app/app_theme.dart';
import 'package:ai_tooth_protection_elf/ui/care_select.dart';

void main() {
  testWidgets(
      'Branded native selector supports touch targets, keyboard selection and back dismissal',
      (tester) async {
    var selected = 'a', changes = 0;
    await tester.pumpWidget(MaterialApp(
        theme: AppTheme.light,
        home: Scaffold(
            body: Center(
                child: SizedBox(
                    width: 220,
                    child: StatefulBuilder(
                        builder: (context, setState) => CareSelect<String>(
                            value: selected,
                            decoration:
                                const InputDecoration(labelText: '示例选择'),
                            items: const [
                              DropdownMenuItem(
                                  value: 'a', child: Text('Alpha')),
                              DropdownMenuItem(value: 'b', child: Text('Beta')),
                              DropdownMenuItem(
                                  value: 'c',
                                  enabled: false,
                                  child: Text('Disabled'))
                            ],
                            onChanged: (value) => setState(() {
                                  selected = value!;
                                  changes++;
                                }))))))));
    await tester.tap(find.byKey(const ValueKey('select-trigger')));
    await tester.pumpAndSettle();
    expect(tester.getSize(find.byKey(const ValueKey('select-option-b'))).height,
        greaterThanOrEqualTo(44));
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowDown);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pumpAndSettle();
    expect(selected, 'b');
    expect(changes, 1);
    await tester.tap(find.byKey(const ValueKey('select-trigger')));
    await tester.pumpAndSettle();
    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('select-option-a')), findsNothing);
    expect(selected, 'b');
    expect(changes, 1);
    expect(tester.takeException(), isNull);
  });
}
