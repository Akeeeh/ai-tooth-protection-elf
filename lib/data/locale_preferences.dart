import 'dart:async';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'demo_store.dart';

final localeStoreProvider =
    Provider<DemoStore>((ref) => DemoStore('stage6_language_v1'));
final languageWarningProvider = StateProvider<String?>((ref) => null);

class LanguageController extends StateController<String> {
  LanguageController(this.store, {this.onPreferenceError}) : super('zh') {
    ready = _load();
  }
  final DemoStore store;
  final void Function()? onPreferenceError;
  late final Future<void> ready;
  Future<void> _writes = Future.value();
  int _revision = 0;
  Future<void> _load() async {
    final revision = _revision;
    try {
      final saved = await store.read();
      if (mounted && revision == _revision && ['zh', 'en'].contains(saved)) {
        super.state = saved!;
      }
    } catch (_) {
      if (mounted) onPreferenceError?.call();
    }
  }

  @override
  set state(String language) {
    if (!['zh', 'en'].contains(language)) return;
    _revision++;
    super.state = language;
    _writes = _writes.then((_) => store.write(language)).catchError((Object _) {
      if (mounted) onPreferenceError?.call();
    });
  }

  Future<void> flush() => _writes;
}

final languageProvider = StateNotifierProvider<LanguageController, String>(
    (ref) => LanguageController(ref.watch(localeStoreProvider),
            onPreferenceError: () {
          ref.read(languageWarningProvider.notifier).state =
              '语言偏好未能保存，本次切换仍有效。';
        }));
