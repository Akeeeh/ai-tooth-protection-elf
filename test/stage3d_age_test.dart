import 'dart:convert';
import 'dart:io';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/features/models/model_bridge.dart';

void main() {
  const artifactDir = String.fromEnvironment('TEST_ARTIFACT_DIR',
      defaultValue: 'output/test-artifacts');
  test('age rule switches at12 without rewriting recorded dentition', () {
    for (final age in [0, 3, 11, 12, 13, 22]) {
      final recorded = age < 12 ? Dentition.permanent : Dentition.primary;
      final m = FamilyMember('test', '测试', '家人', age, recorded, 0, const []);
      expect(
          m.modelDentition, age < 12 ? Dentition.primary : Dentition.permanent);
      expect(m.dentition, recorded);
    }
  });
  test('export actual native checks for real canvas regression', () {
    Directory(artifactDir).createSync(recursive: true);
    File('$artifactDir/native-compatibility.json')
        .writeAsStringSync(jsonEncode({
      'brush': modelCompatibilityScript(false),
      'dental': modelCompatibilityScript(true)
    }));
  });
}
