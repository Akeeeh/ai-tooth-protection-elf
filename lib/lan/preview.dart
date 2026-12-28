part of 'pages.dart';

// Device previews never call the household client. Sessions are scoped to this
// phone and member, independently of the real timer and Qwen history.
final previewState = ChangeNotifierProvider.family<PreviewBrush, String>(
    (ref, id) => PreviewBrush(id));

class PreviewBrush extends ChangeNotifier {
  PreviewBrush(this.id);
  final String id;
  bool enabled = false, connected = true, running = false, pending = false;
  int battery = 0, elapsed = 0, prior = 0, serial = 0;
  int? counted;
  DateTime? started;
  Timer? pulse, settle;
  final watch = Stopwatch();
  List<dynamic> days = [];
  bool closed = false;
  int epoch = 0;
  DemoStore get storage => DemoStore('preview_brush_v1_$id');
  Future<void> enter() async {
    final request = ++epoch;
    try {
      final raw = await storage.read();
      if (closed || request != epoch) return;
      if (raw != null) days = jsonDecode(raw) as List;
    } catch (_) {}
    if (!closed && request == epoch) {
      enabled = true;
      notifyListeners();
    }
  }

  void changeBattery() {
    battery = (battery + 1) % 3;
    notifyListeners();
  }

  void connection() {
    connected = !connected;
    notifyListeners();
  }

  void toggle() {
    if (!enabled) return;
    if (running) {
      update();
      if (running) pause();
      return;
    }
    if (pending && elapsed >= 120000) finish();
    if (!pending) {
      prior = elapsed = 0;
      started = DateTime.now();
      serial++;
    }
    settle?.cancel();
    pending = false;
    running = true;
    watch
      ..reset()
      ..start();
    pulse = Timer.periodic(const Duration(milliseconds: 200), (_) => update());
    notifyListeners();
  }

  void update() {
    elapsed = math.min(120000, prior + watch.elapsedMilliseconds);
    if (elapsed == 120000) {
      pause();
      return;
    }
    notifyListeners();
  }

  void pause() {
    pulse?.cancel();
    watch.stop();
    prior = elapsed;
    running = false;
    pending = true;
    settle = Timer(const Duration(milliseconds: 2500), finish);
    notifyListeners();
  }

  void finish() {
    settle?.cancel();
    pending = false;
    if (elapsed >= 30000 && started != null) {
      counted = serial;
      final day = started!,
          key = dateLabel(day),
          time = day.toString().substring(11, 16);
      final item = days.where((e) => e['date'] == key).firstOrNull ??
          <String, dynamic>{
            'date': key,
            'count': 0,
            'sessions': <dynamic>[],
            'slots': <String?>[null, null]
          };
      if (!days.contains(item)) days.insert(0, item);
      item['count']++;
      item['slots'][day.hour < 12 ? 0 : 1] ??= time;
      item['sessions'].add({'start': time, 'duration_sec': elapsed ~/ 1000});
      unawaited(storage.write(jsonEncode(days)).catchError((_) {}));
    }
    started = null;
    elapsed = prior = 0;
    notifyListeners();
  }

  Json get data => {
        'days': days,
        'device': {
          'connected': connected,
          'battery_percent': [86, 48, 6][battery],
          'charging': battery == 1
        },
        'timer': {
          'running': running,
          'pending': pending,
          'elapsed_ms': elapsed,
          'session_id': serial,
          'last_counted_id': counted
        }
      };
  void exit() {
    epoch++;
    pulse?.cancel();
    settle?.cancel();
    watch.stop();
    enabled = running = pending = false;
    prior = elapsed = 0;
    started = null;
    notifyListeners();
  }

  @override
  void dispose() {
    closed = true;
    pulse?.cancel();
    settle?.cancel();
    super.dispose();
  }
}

Json? displayState(WidgetRef ref, String id) {
  final preview = ref.watch(previewState(id));
  final live = ref.watch(liveState(id)).valueOrNull;
  return preview.enabled ? preview.data : live;
}

extension PreviewControls on _DashboardState {
  Widget simulation() {
    final p = ref.watch(previewState(person.id));
    if (!p.enabled)
      return pill(t('模拟刷牙与设备状态', 'Simulate brushing and device'), p.enter,
          quiet: true);
    return surface([
      Text(
          t('模拟设备 · 只写本机模拟日历，不同步家庭记录。',
              'Simulation · Local preview calendar only.'),
          style: muted),
      Wrap(spacing: 6, runSpacing: 6, children: [
        pill(t('切换电量', 'Battery'), p.changeBattery),
        pill(p.connected ? t('模拟断开', 'Disconnect') : t('模拟连接', 'Connect'),
            p.connection),
        pill(t('退出模拟', 'End simulation'), p.exit, quiet: true)
      ])
    ]);
  }
}
