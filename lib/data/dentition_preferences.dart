import 'dart:convert';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'demo_store.dart';
import 'models.dart';

/// Presentation only. Neither age nor this preference rewrites observations.
class DentitionPreferences extends StateNotifier<Map<String, Dentition>> {
  DentitionPreferences({DemoStore? store})
      : _store = store ?? DemoStore('stage3d_dentition_preferences'),
        super({}) {
    loaded = _load();
  }
  final DemoStore _store;
  late final Future<void> loaded;
  Future<void> _writes = Future.value();
  String? error;
  Future<void> _load() async {
    try {
      final raw = await _store.read();
      if (raw == null || !mounted) return;
      final json = jsonDecode(raw) as Map<String, dynamic>;
      if (json['schema'] != 1) {
        throw const FormatException('Unknown preferences');
      }
      final values = (json['preferences'] as Map<String, dynamic>).map(
          (id, value) =>
              MapEntry(id, Dentition.values.byName(value as String)));
      if (mounted) state = values;
    } catch (_) {
      if (mounted) {
        error = '展示偏好读取失败，当前使用预设示意。';
        state = {...state};
      }
    }
  }

  Future<void> select(String memberId, Dentition value) async {
    await loaded;
    if (!mounted) return;
    state = {...state, memberId: value};
    final snapshot = {...state};
    final operation = _writes.then((_) => _store.write(jsonEncode({
          'schema': 1,
          'preferences': snapshot.map((id, d) => MapEntry(id, d.name))
        })));
    _writes = operation.catchError((Object _) {});
    try {
      await operation;
      if (mounted) error = null;
    } catch (_) {
      if (mounted) {
        error = '展示偏好未能保存，下次启动可能恢复默认。';
        state = {...state};
      }
    }
  }
}

final dentitionPreferencesProvider =
    StateNotifierProvider<DentitionPreferences, Map<String, Dentition>>(
        (ref) => DentitionPreferences());
