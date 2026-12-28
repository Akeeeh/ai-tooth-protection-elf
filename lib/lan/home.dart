part of 'pages.dart';

class TextWithChevron extends StatelessWidget {
  const TextWithChevron(this.text, {super.key});
  final String text;
  @override
  Widget build(BuildContext context) =>
      Row(mainAxisSize: MainAxisSize.min, children: [
        Flexible(child: Text(text)),
        const Icon(Icons.arrow_drop_down, size: 16)
      ]);
}

int area(int id) => ((id ~/ 10 - 1) % 4) * 2 + (id % 10 <= 3 ? 0 : 1);

extension HomeDesign on _DashboardState {
  Json get prefs => ref.read(extras);
  FamilyMember get person => widget.member;
  List<DetectionRecord> get records =>
      ref.watch(memberRecordsProvider).valueOrNull ?? [];
  DetectionRecord? get latest =>
      records.where((r) => r.dentition == person.modelDentition).firstOrNull;
  Widget back(String route, String title) =>
      pill(title, () => context.go(route),
          icon: Icons.chevron_left, quiet: true);
  String get brushName =>
      prefs['brushName'] ?? t('AI 护牙精灵 V6', 'AI Tooth Elf V6');
  int get used => prefs['headStart'] == null
      ? 32
      : DateTime.now()
          .difference(DateTime.parse(prefs['headStart']))
          .inDays
          .clamp(0, 90)
          .toInt();
  void hint(String text) => ScaffoldMessenger.of(context)
    ..hideCurrentSnackBar()
    ..showSnackBar(SnackBar(content: Text(text)));
  Future<void> sheet(String title, List<Widget> children) =>
      showModalBottomSheet<void>(
          context: context,
          showDragHandle: true,
          isScrollControlled: true,
          builder: (ctx) => SafeArea(
              child: SingleChildScrollView(
                  padding: EdgeInsets.fromLTRB(
                      20, 0, 20, 24 + MediaQuery.viewInsetsOf(ctx).bottom),
                  child: group([Text(title, style: h2), ...children]))));
  Widget manual(Json? data) {
    final preview = ref.watch(previewState(person.id));
    if (preview.enabled)
      return pill(
          preview.running
              ? t('暂停模拟', 'Pause demo')
              : preview.pending
                  ? t('继续模拟', 'Resume demo')
                  : t('模拟刷牙', 'Simulate brushing'),
          preview.toggle,
          main: true);
    final s = data?['timer'], running = s?['running'] == true;
    return pill(
        running
            ? t('暂停', 'Pause')
            : s?['pending'] == true && s?['stop_required'] != true
                ? t('继续', 'Resume')
                : t('开始手动计时', 'Start manual timer'),
        busy
            ? null
            : () => act(() async {
                  final r = await api.call(
                      '$path/brush/${running ? "pause" : "start"}',
                      method: 'POST');
                  if (!mounted) return;
                  snapshot = r;
                  ref.invalidate(liveState(person.id));
                }),
        main: true,
        icon: running ? Icons.pause : Icons.timer_outlined);
  }

  Widget focus() {
    final r = latest;
    final Map<int, int> best = {};
    for (final id in person.modelDentition.inventory) {
      final v = r?.teeth[id];
      if (v == null || v <= 0) continue;
      final prev = best[area(id)];
      if (prev == null ||
          v > r!.teeth[prev]! ||
          v == r.teeth[prev] && id < prev) best[area(id)] = id;
    }
    final sorted = best.values.toList()
      ..sort((a, b) {
        final d = r!.teeth[b]!.compareTo(r.teeth[a]!);
        return d == 0 ? a - b : d;
      });
    final peaks = sorted.take(3).toList();
    String zone(int id) =>
        (en
            ? ['Upper right', 'Upper left', 'Lower left', 'Lower right']
            : ['右上', '左上', '左下', '右下'])[area(id) ~/ 2] +
        (area(id).isEven ? t('前牙区', ' front') : t('后牙区', ' back'));
    return surface([
      tap(
          Row(children: [
            Expanded(child: Text(t('重点护理区域', 'Focus areas'), style: h2)),
            Text(t('详情', 'Details'), style: label.copyWith(color: green)),
            const Icon(Icons.chevron_right, color: green, size: 18)
          ]),
          () => context.go('/health')),
      Text(peaks.isEmpty
          ? (r == null
              ? t('暂无检测记录', 'No observations')
              : t('已观测区域未见阳性', 'No positive areas observed'))
          : peaks
              .where((id) => r!.teeth[id] == r.teeth[peaks.first])
              .map(zone)
              .join(t('和', ' & '))),
      Row(children: [
        for (final upper in [true, false])
          Expanded(
              child: AspectRatio(
                  aspectRatio: 1,
                  child: CustomPaint(
                      painter: _Jaw(upper, person.modelDentition, peaks, r),
                      child: Center(
                          child: Text(
                              upper ? t('上牙', 'Upper') : t('下牙', 'Lower'),
                              style: label.copyWith(color: green)))))),
        const SizedBox(width: 10),
        Expanded(
            child: group([
          for (final id in peaks)
            tap(
                Row(children: [
                  Expanded(child: Text(zone(id), style: label)),
                  Text(percent(r!.teeth[id]),
                      style: label.copyWith(color: berry))
                ]),
                () => showTooth(context, id, r))
        ], gap: 14))
      ])
    ], padding: 14, gap: 9);
  }

  List<Widget> board() {
    final data = displayState(ref, person.id) ?? snapshot;
    final day = (data?['days'] as List? ?? [])
        .where((d) => d['date'] == dateLabel(DateTime.now()))
        .firstOrNull;
    final count = day?['count'] ?? 0;
    final modes = en
        ? ['Daily clean', 'Gentle care', 'Gum care']
        : ['日常清洁', '轻柔呵护', '牙龈护理'];
    final int mode = prefs['mode'] ?? 0;
    Widget modeCard(bool head) => tap(
        surface([
          Row(children: [
            Icon(
                head
                    ? Icons.battery_charging_full_outlined
                    : Icons.auto_awesome_outlined,
                size: 17,
                color: green),
            const SizedBox(width: 4),
            Expanded(
                child: Text(head ? t('刷头状态', 'Brush head') : t('当前模式', 'Mode'),
                    style: label)),
            const Icon(Icons.chevron_right, size: 18, color: green)
          ]),
          Text(
              head
                  ? t('剩余 ${90 - used} 天', '${90 - used} days left')
                  : modes[mode],
              style: h2),
          if (head)
            Padding(
                padding: const EdgeInsets.symmetric(vertical: 5),
                child: ClipRRect(
                    borderRadius: BorderRadius.circular(6),
                    child: LinearProgressIndicator(
                        value: (90 - used) / 90,
                        color: green,
                        backgroundColor: line,
                        minHeight: 7)))
          else
            Row(children: [
              const Icon(Icons.schedule, size: 15, color: soft),
              const SizedBox(width: 6),
              Text(t('2 分钟', '2 min'), style: muted)
            ])
        ], padding: 15, gap: 6),
        () => head
            ? context.push('/device')
            : sheet(t('当前模式', 'Cleaning mode'), [
                for (final (i, title) in modes.indexed)
                  ListTile(
                      title: Text(title),
                      trailing: i == mode
                          ? const Icon(Icons.check, color: green)
                          : null,
                      onTap: () {
                        Navigator.pop(context);
                        act(() => savePrefs(ref, {'mode': i}));
                      }),
                Text(
                    t('保存本机偏好，未向牙刷发送指令。',
                        'Local preference only. No command sent.'),
                    style: muted)
              ]));
    final ratio = (count / 2).clamp(0.0, 1.0).toDouble();
    return [
      group([
        Container(
            padding: const EdgeInsets.fromLTRB(16, 11, 16, 6),
            decoration: BoxDecoration(
                color: const Color(0xfff9fbfc),
                borderRadius: BorderRadius.circular(21)),
            child: group([
              Text(t('我的 AI 智能牙刷', 'My AI smart toothbrush'),
                  style:
                      h1.copyWith(fontFamily: en ? 'NotoSerif' : 'NotoSansSC')),
              Align(
                  alignment: Alignment.centerLeft,
                  child: SizedBox(
                      width: en ? 228 : 172,
                      child: BrushStatus(data?['device'], en))),
              if (ref.watch(previewState(person.id)).enabled)
                Text(
                    t('模拟设备 · 切换刷牙、电量和连接状态',
                        'Simulation · Brushing, battery and connection'),
                    style: muted),
              const SizedBox(
                  width: double.infinity,
                  child: ToothbrushHero3D(height: 210, swipeOnly: true)),
            ], gap: 6)),
        tap(
            surface([
              Row(children: [
                TweenAnimationBuilder<double>(
                    duration: Duration(
                        milliseconds:
                            MediaQuery.disableAnimationsOf(context) ? 0 : 700),
                    curve: Curves.easeOutCubic,
                    tween: Tween(begin: 0, end: ratio),
                    builder: (c, v, _) => SizedBox.square(
                        dimension: 60,
                        child: Stack(fit: StackFit.expand, children: [
                          Padding(
                              padding: const EdgeInsets.all(3),
                              child: CircularProgressIndicator(
                                  value: v,
                                  color: green,
                                  backgroundColor: const Color(0xffe8eff1),
                                  strokeWidth: 5)),
                          Center(
                              child: Text(
                                  data?['days'] == null
                                      ? '—'
                                      : '${(v * 100).round()}%',
                                  style: const TextStyle(
                                      color: green,
                                      fontWeight: FontWeight.bold)))
                        ]))),
                const SizedBox(width: 14),
                Expanded(
                    child: group([
                  Text(t('今日刷牙', 'Today'), style: h2),
                  Row(
                      crossAxisAlignment: CrossAxisAlignment.baseline,
                      textBaseline: TextBaseline.alphabetic,
                      children: [
                        Text(data?['days'] == null ? '—' : '$count',
                            style: big),
                        Text(t('  / 2 次', '  / 2'), style: muted)
                      ])
                ], gap: 0)),
                SizedBox(
                    width: en ? 52 : 56,
                    child: group([
                      for (int i = 0; i < 2; i++)
                        Row(children: [
                          Icon(
                              i == 0
                                  ? Icons.wb_sunny_outlined
                                  : Icons.nightlight_outlined,
                              color: day?['slots'][i] == null ? soft : green,
                              size: 17),
                          const SizedBox(width: 7),
                          Text(i == 0 ? t('早晨', 'AM') : t('晚间', 'PM'),
                              style: label)
                        ])
                    ], gap: 7))
              ])
            ], padding: 12),
            () => context.push('/calendar')),
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Expanded(child: modeCard(false)),
          const SizedBox(width: 10),
          Expanded(child: modeCard(true))
        ]),
        focus(),
        Row(children: [
          Expanded(child: manual(data)),
          const SizedBox(width: 8),
          Expanded(child: link(t('图像检测', 'Scan'), '/scan'))
        ]),
        simulation(),
      ], gap: 10)
    ];
  }

  List<Widget> calendar() {
    final data = displayState(ref, person.id) ?? snapshot;
    final list = (data?['days'] as List? ?? []);
    final now = DateUtils.dateOnly(DateTime.now()),
        cursor = selectedDate ?? now;
    final first = week
        ? cursor.subtract(Duration(days: cursor.weekday - 1))
        : DateTime(cursor.year, cursor.month);
    final start = week ? 0 : first.weekday - 1;
    final n = week ? 7 : DateUtils.getDaysInMonth(cursor.year, cursor.month);
    final last = DateTime(first.year, first.month, first.day + n - 1);
    DateTime shift(int k) => week
        ? DateTime(cursor.year, cursor.month, cursor.day + k * 7)
        : DateTime(cursor.year, cursor.month + k);
    final count = list
        .where((d) =>
            d['date'].compareTo(dateLabel(first)) >= 0 &&
            d['date'].compareTo(dateLabel(last)) <= 0)
        .fold<int>(0, (sum, d) => sum + (d['count'] as int));
    return [
      surface([
        Row(children: [
          IconButton(
              onPressed: () => context.go('/home'),
              icon: const Icon(Icons.chevron_left, color: green)),
          Expanded(
              child: Text(t('刷牙日历', 'Brushing calendar'),
                  textAlign: TextAlign.center, style: h1)),
          const SizedBox(width: 40)
        ]),
        Container(
            padding: const EdgeInsets.all(4),
            decoration: BoxDecoration(
                color: line, borderRadius: BorderRadius.circular(14)),
            child: Row(children: [
              for (final w in [true, false])
                Expanded(
                    child: tap(
                        AnimatedContainer(
                            duration: const Duration(milliseconds: 200),
                            decoration: BoxDecoration(
                                color: w == week ? green : Colors.transparent,
                                borderRadius: BorderRadius.circular(12)),
                            padding: const EdgeInsets.all(10),
                            child: Text(w ? t('周', 'Week') : t('月', 'Month'),
                                style: TextStyle(
                                    color: w == week ? Colors.white : ink),
                                textAlign: TextAlign.center)),
                        () => setState(() => week = w)))
            ])),
        Row(children: [
          IconButton.filledTonal(
              onPressed: () => setState(() => selectedDate = shift(-1)),
              icon: const Icon(Icons.chevron_left)),
          Expanded(
              child: TextButton(
                  onPressed: () async {
                    final day = await showDatePicker(
                        context: context,
                        initialDate: cursor,
                        firstDate: DateTime(2000),
                        lastDate: now);
                    if (day != null && mounted)
                      setState(() => selectedDate = day);
                  },
                  child: TextWithChevron(week
                      ? '${dateLabel(first)} — ${dateLabel(last)}'
                      : t('${first.year}年${first.month}月',
                          '${first.year} / ${first.month}')))),
          if (last.isBefore(now))
            IconButton(
                onPressed: () => setState(() => selectedDate = shift(1)),
                icon: const Icon(Icons.chevron_right))
          else
            const SizedBox(width: 48)
        ]),
        Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text(t('总计', 'Total '), style: muted),
              Text('$count', style: big),
              Text(t(' 次', ' sessions'), style: muted)
            ]),
        if (count == 0)
          Text(t('此时段暂无刷牙记录', 'No sessions during this period'), style: muted),
        Row(children: [
          for (final s in en
              ? ['M', 'T', 'W', 'T', 'F', 'S', 'S']
              : ['周一', '周二', '周三', '周四', '周五', '周六', '周日'])
            Expanded(child: Text(s, textAlign: TextAlign.center, style: label))
        ]),
        LayoutBuilder(
            builder: (c, box) => Wrap(runSpacing: 8, children: [
                  for (int i = -start; i < n; i++)
                    SizedBox(
                        width: box.maxWidth / 7,
                        child: i < 0
                            ? null
                            : Builder(builder: (_) {
                                final day = DateTime(
                                    first.year, first.month, first.day + i);
                                final d = list
                                    .where((item) =>
                                        item['date'] == dateLabel(day))
                                    .firstOrNull;
                                return tap(
                                    Container(
                                        margin: const EdgeInsets.symmetric(
                                            horizontal: 4),
                                        padding: const EdgeInsets.symmetric(
                                            vertical: 7),
                                        decoration: BoxDecoration(
                                            color: mist,
                                            borderRadius:
                                                BorderRadius.circular(24),
                                            border: day == now
                                                ? Border.all(color: green)
                                                : null),
                                        child: Column(children: [
                                          for (int k = 0; k < 2; k++)
                                            Padding(
                                                padding: const EdgeInsets.only(
                                                    bottom: 5),
                                                child: Icon(
                                                    k == 0
                                                        ? Icons
                                                            .wb_sunny_outlined
                                                        : Icons
                                                            .nightlight_outlined,
                                                    size: 15,
                                                    color:
                                                        d?['slots'][k] == null
                                                            ? soft
                                                            : green)),
                                          Text('${day.day}', style: muted)
                                        ])),
                                    () => sheet(dateLabel(day), [
                                          if (d == null)
                                            Text(t('暂无记录', 'No records'))
                                          else
                                            for (final s in d['sessions'])
                                              ListTile(
                                                  leading: const Icon(
                                                      Icons.timer_outlined),
                                                  title: Text(s['start']),
                                                  trailing: Text(
                                                      "${s['duration_sec']} s"))
                                        ]));
                              }))
                ]))
      ]),
      manual(data),
      simulation(),
      Text(
          t('满 30 秒计入日历，暂停 2.5 秒后结算，最长 2 分钟。',
              '30 s minimum · settles after a 2.5 s pause · 2 min maximum.'),
          style: muted)
    ];
  }
}

class _Jaw extends CustomPainter {
  final bool upper;
  final Dentition dentition;
  final List<int> peaks;
  final DetectionRecord? record;
  _Jaw(this.upper, this.dentition, this.peaks, this.record);
  @override
  void paint(Canvas c, Size s) {
    final primary = dentition == Dentition.primary;
    final slots = primary
        ? [
            [10, 12, 10],
            [28, 19, 35],
            [41, 33, 60],
            [49, 53, 76],
            [53, 77, 85]
          ]
        : [
            [9, 11, 8],
            [25, 16, 28],
            [38, 26, 50],
            [47, 39, 65],
            [53, 54, 75],
            [57, 72, 82],
            [59, 93, 88],
            [59, 114, 92]
          ];
    c.translate(s.width / 2, upper ? 5 : s.height - 5);
    c.scale(s.width / 144, (upper ? 1 : -1) * s.width / 144);
    for (final id in dentition.inventory) {
      final q = (id ~/ 10 - 1) % 4;
      if ((q < 2) != upper) continue;
      final v = slots[id % 10 - 1], sign = q == 1 || q == 2 ? -1 : 1;
      c.save();
      c.translate(sign * v[0].toDouble(), v[1].toDouble());
      c.rotate(sign * v[2] * math.pi / 180);
      final peak = peaks.contains(id),
          zone = peaks.any((i) => area(i) == area(id));
      final r = RRect.fromRectAndRadius(
          Rect.fromCenter(
              center: Offset.zero,
              width: id % 10 < 4 ? 15 : 17,
              height: id % 10 < 3 ? 12 : 18),
          const Radius.circular(6));
      c.drawRRect(
          r,
          Paint()
            ..color = peak
                ? berry
                : zone
                    ? const Color(0xfff4d6e6)
                    : Colors.white);
      final pen = Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.3
        ..color = zone
            ? berry
            : record?.teeth[id] == null
                ? const Color(0xffc5d1d7)
                : const Color(0xff87bd9d);
      c.drawRRect(r, pen);
      c.drawPath(
          Path()
            ..moveTo(-4, -2)
            ..quadraticBezierTo(0, 1, 4, -2)
            ..moveTo(0, -1)
            ..lineTo(0, 3),
          pen);
      c.restore();
    }
  }

  @override
  bool shouldRepaint(_Jaw old) =>
      old.record != record || old.dentition != dentition;
}
