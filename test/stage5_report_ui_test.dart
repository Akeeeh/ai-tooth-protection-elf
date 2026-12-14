import 'dart:convert';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:ai_tooth_protection_elf/app/app.dart';
import 'package:ai_tooth_protection_elf/app/app_router.dart';
import 'package:ai_tooth_protection_elf/data/mock_repository.dart';
import 'package:ai_tooth_protection_elf/data/models.dart';
import 'package:ai_tooth_protection_elf/features/models/model_surface.dart';
import 'package:ai_tooth_protection_elf/features/models/model_bridge.dart';
import 'package:ai_tooth_protection_elf/ui/components.dart';

class ReportFixtureRepository implements CareRepository {
  ReportFixtureRepository(this.record);
  final DetectionRecord record;
  @override
  Future<List<DetectionRecord>> load() async => [record];
  @override
  Future<void> save(DetectionRecord record) async {}
}

void main() {
  testWidgets(
      'export stays disabled until three matching views; shares actual Dart PDF through printing',
      (tester) async {
    final fixture = jsonDecode(
            File('test/fixtures/stage5/lin-views.json').readAsStringSync())
        as Map<String, dynamic>;
    final config = Map<String, dynamic>.from(fixture['config'] as Map)
      ..['deviceId'] = 'v6-demo';
    final record = DetectionRecord.fromJson(config), calls = <MethodCall>[];
    const channel = MethodChannel('net.nfet.printing');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMethodCallHandler(channel, (call) async {
      calls.add(call);
      return 1;
    });
    addTearDown(() => TestDefaultBinaryMessengerBinding
        .instance.defaultBinaryMessenger
        .setMockMethodCallHandler(channel, null));
    final container = ProviderContainer(overrides: [
      repositoryProvider.overrideWithValue(ReportFixtureRepository(record)),
      clockProvider.overrideWithValue(() => DateTime(2026, 12, 11, 12))
    ]);
    addTearDown(container.dispose);
    await tester.pumpWidget(UncontrolledProviderScope(
        container: container, child: const ToothElfApp()));
    container.read(appRouterProvider).go('/report');
    await tester.pumpAndSettle();
    CareButton share() =>
        tester.widget<CareButton>(find.byKey(const ValueKey('pdf-share')));
    expect(share().onPressed, isNull);
    final surface = tester.widget<ModelSurface>(find.byType(ModelSurface));
    surface.onCapture!(ModelCapture({
      'data':
          'data:image/png;base64,${base64Encode(File('test/fixtures/stage5/lin-front.png').readAsBytesSync())}',
      'snapshotId': 'wrong-record',
      'view': 'front',
      'metadata': (fixture['views'] as List).first['metadata']
    }));
    await tester.pump();
    expect(share().onPressed, isNull);
    for (final raw in fixture['views'] as List) {
      final v = Map<String, dynamic>.from(raw as Map);
      v['data'] =
          'data:image/png;base64,${base64Encode(File('test/fixtures/stage5/lin-${v['view']}.png').readAsBytesSync())}';
      surface.onCapture!(ModelCapture(v));
      await tester.pump();
    }
    await tester.pumpAndSettle();
    expect(share().onPressed, isNotNull);
    expect(find.byType(ModelSurface), findsNothing);
    await tester.ensureVisible(find.byKey(const ValueKey('pdf-share')));
    await tester.tap(find.byKey(const ValueKey('pdf-share')));
    for (var i = 0; i < 100 && !calls.any((c) => c.method == 'sharePdf'); i++) {
      await tester.runAsync(
          () => Future<void>.delayed(const Duration(milliseconds: 30)));
      await tester.pump(const Duration(milliseconds: 30));
    }
    final call = calls.singleWhere((c) => c.method == 'sharePdf'),
        arguments = Map<String, dynamic>.from(call.arguments as Map);
    final bytes = arguments['doc'] as Uint8List;
    await tester.pumpAndSettle();
    expect(String.fromCharCodes(bytes.take(5)), '%PDF-');
    expect(arguments['name'], contains('lin'));
    expect(find.textContaining('PDF生成或系统操作失败'), findsNothing);
    expect(tester.takeException(), null);
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
  });
}
