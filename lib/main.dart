import 'dart:async';
import 'package:flutter/widgets.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'app/app.dart';

import 'data/models.dart';
import 'data/mock_repository.dart';
import 'lan/stub.dart' if (dart.library.io) 'lan/pages.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  // Warm the asset-bundle cache before users take the Web demo offline.
  // Native builds read these same complete texts directly from the APK.
  for (final asset in [
    'assets/licenses/DentalVista-LICENSE.txt',
    'assets/licenses/Threejs-LICENSE.txt'
  ]) {
    unawaited(rootBundle
        .loadString(asset)
        .then<void>((_) {}, onError: (Object _, StackTrace __) {}));
  }
  LicenseRegistry.addLicense(() async* {
    yield LicenseEntryWithLineBreaks(['DentalVista'],
        await rootBundle.loadString('assets/licenses/DentalVista-LICENSE.txt'));
  });
  LicenseRegistry.addLicense(() async* {
    yield LicenseEntryWithLineBreaks(['Three.js'],
        await rootBundle.loadString('assets/licenses/Threejs-LICENSE.txt'));
  });
  LicenseRegistry.addLicense(() async* {
    yield LicenseEntryWithLineBreaks(['Noto Sans SC'],
        await rootBundle.loadString('assets/licenses/NotoSansSC-OFL.txt'));
  });
  LicenseRegistry.addLicense(() async* {
    yield LicenseEntryWithLineBreaks(['Noto Serif'],
        await rootBundle.loadString('assets/licenses/NotoSerif-OFL.txt'));
  });
  runApp(ProviderScope(overrides: [
    if (lanMode) repositoryProvider.overrideWithValue(lanRepository)
  ], child: const ToothElfApp()));
}
