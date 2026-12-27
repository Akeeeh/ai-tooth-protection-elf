import 'dart:async';
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../data/models.dart';
import '../data/mock_repository.dart';
import '../features/home/toothbrush_hero_3d.dart';
import '../ui/components.dart';
import 'client.dart';
import 'brush_widgets.dart';

final api = LanClient.instance;
CareRepository get lanRepository => api;
Widget lanPage(String page) => page == 'pair'
    ? const PairPage()
    : Consumer(builder: (context, ref, _) {
        final m = ref.watch(memberProvider);
        return Dashboard(key: ValueKey('$page-${m.id}'), member: m, page: page);
      });

class PairPage extends ConsumerStatefulWidget {
  const PairPage({super.key});
  @override
  ConsumerState<PairPage> createState() => _PairState();
}

class _PairState extends ConsumerState<PairPage> {
  final host = TextEditingController(text: api.address),
      code = TextEditingController();
  bool busy = false, failed = false;
  @override
  void dispose() {
    host.dispose();
    code.dispose();
    super.dispose();
  }

  Future<void> connect() async {
    setState(() {
      busy = true;
      failed = false;
    });
    try {
      final members = await api.pair(host.text, code.text);
      if (!mounted) return;
      ref.read(householdProvider.notifier).state = members;
      ref.invalidate(recordsProvider);
      context.go('/home');
    } catch (_) {
      if (mounted)
        setState(() {
          busy = false;
          failed = true;
        });
    }
  }

  @override
  Widget build(BuildContext context) {
    final en = ref.watch(languageProvider) == 'en';
    return Scaffold(
        body: SafeArea(
            child: Center(
                child: SingleChildScrollView(
                    padding: const EdgeInsets.all(26),
                    child: ConstrainedBox(
                        constraints: const BoxConstraints(maxWidth: 480),
                        child: StackGap(children: [
                          const Icon(Icons.shield_outlined,
                              size: 54, color: Color(0xff39765d)),
                          Text(en ? 'Connect to your computer' : '连接家庭电脑',
                              style:
                                  Theme.of(context).textTheme.headlineMedium),
                          Text(en
                              ? 'Join the same Wi-Fi and enter the code displayed by the PC. A paired phone can access all family profiles.'
                              : '连接同一 Wi-Fi，输入电脑上的配对码。配对后可访问本家庭所有成员，请只在可信手机上操作。'),
                          TextField(
                              controller: host,
                              keyboardType:
                                  const TextInputType.numberWithOptions(
                                      decimal: true),
                              decoration: InputDecoration(
                                  labelText:
                                      en ? 'Computer IPv4' : '电脑 IPv4 地址')),
                          TextField(
                              controller: code,
                              autocorrect: false,
                              obscureText: true,
                              decoration: InputDecoration(
                                  labelText: en ? 'Pairing code' : '配对码'),
                              onSubmitted: (_) {
                                if (!busy) connect();
                              }),
                          if (failed)
                            Text(en
                                ? 'Check the server, Wi-Fi, certificate and code.'
                                : '连接失败，请核对服务、网络、证书和配对码。'),
                          FilledButton(
                              onPressed: busy ? null : connect,
                              child: Text(busy
                                  ? '…'
                                  : en
                                      ? 'Connect'
                                      : '配对并进入')),
                        ]))))));
  }
}

class Dashboard extends ConsumerStatefulWidget {
  final FamilyMember member;
  final String page;
  const Dashboard({super.key, required this.member, required this.page});
  @override
  ConsumerState<Dashboard> createState() => _DashboardState();
}

class _DashboardState extends ConsumerState<Dashboard> {
  final input = TextEditingController();
  late final name = TextEditingController(text: widget.member.name);
  late final age = TextEditingController(text: widget.member.age.toString());
  Timer? tick;
  Json? snapshot, evidence;
  String? problem;
  bool busy = false, reading = false;
  int fdi = 11;
  Uint8List? image, mask;
  double? rate;
  String get path => '/member/${widget.member.id}';
  bool get en => ref.read(languageProvider) == 'en';
  String t(String zh, String english) => en ? english : zh;
  @override
  void initState() {
    super.initState();
    refresh();
    if (['home', 'brush', 'device'].contains(widget.page)) {
      tick = Timer.periodic(const Duration(seconds: 1), (timer) {
        if (!mounted || ModalRoute.of(context)?.isCurrent != true) return;
        final state = snapshot?['timer'];
        if (state?['running'] == true ||
            state?['pending'] == true ||
            timer.tick % 4 == 0) refresh();
      });
    }
  }

  @override
  void dispose() {
    tick?.cancel();
    input.dispose();
    name.dispose();
    age.dispose();
    super.dispose();
  }

  int revision = 0;
  Future<void> refresh() async {
    if (reading || busy) return;
    reading = true;
    final version = revision;
    try {
      final data = await api.call(path);
      if (mounted && version == revision)
        setState(() {
          snapshot = data;
          problem = null;
        });
    } catch (_) {
      if (mounted && version == revision)
        setState(() {
          problem = t('服务不可用，请检查电脑或重新配对。',
              'Service unavailable. Check the PC or reconnect.');
        });
    } finally {
      reading = false;
    }
  }

  Future<void> act(Future<void> Function() work) async {
    if (busy) return;
    revision++;
    setState(() {
      busy = true;
      problem = null;
    });
    try {
      await work();
    } catch (e) {
      if (mounted)
        setState(() => problem = e.toString().contains('422')
            ? t('请检查资料或换一张清晰的恒牙图像。',
                'Check profile or select a clearer permanent tooth image.')
            : t('操作未确认，请刷新检查。服务过期时请重新配对。',
                'Refresh to check. Reconnect if your session expired.'));
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }

  Widget action(String title, VoidCallback fn, {bool primary = false}) =>
      primary
          ? FilledButton(onPressed: busy ? null : fn, child: Text(title))
          : OutlinedButton(onPressed: busy ? null : fn, child: Text(title));
  Widget link(String label, String route) =>
      action(label, () => context.push(route));
  Widget panel(List<Widget> children) => Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(22)),
      child: Padding(
          padding: const EdgeInsets.all(16),
          child: StackGap(gap: 10, children: children)));
  Widget heading(String title) =>
      Text(title, style: Theme.of(context).textTheme.titleLarge);
  List<Widget> home(bool calendar) {
    final timer = snapshot?['timer'];
    final running = timer?['running'] == true;
    final seconds = (timer?['elapsed_ms'] as int? ?? 0) ~/ 1000;
    final duration =
        '${(seconds ~/ 60).toString().padLeft(2, "0")}:${(seconds % 60).toString().padLeft(2, "0")}';
    final days = (snapshot?['days'] as List? ?? []).reversed.toList();
    final today = DateTime.now().toIso8601String().split('T').first;
    final count =
        days.where((d) => d['date'] == today).firstOrNull?['count'] ?? 0;
    return [
      if (!calendar) ...[
        heading(t('我的 AI 智能牙刷', 'My smart toothbrush')),
        panel([
          BrushStatus(problem == null ? (snapshot?['device']) : null, en),
          BrushStage(
              timer: ToothTimer(duration, running),
              child: const SizedBox(
                  width: double.infinity,
                  child: ToothbrushHero3D(height: 210))),
        ]),
      ],
      panel([
        Row(children: [
          Expanded(child: heading(t('今日刷牙', 'Today'))),
          Text(snapshot == null ? '—' : '$count / 2',
              style: Theme.of(context).textTheme.headlineSmall)
        ]),
        Row(children: [
          if (calendar) ...[
            ToothTimer(duration, running),
            const SizedBox(width: 14)
          ],
          Expanded(
              child: action(
                  running
                      ? t('暂停', 'Pause')
                      : timer?['pending'] == true && seconds < 120
                          ? t('继续', 'Resume')
                          : t('开始手动计时', 'Start manual timer'),
                  () => act(() async {
                        final data = await api.call(
                            '$path/brush/${running ? "pause" : "start"}',
                            method: 'POST');
                        if (mounted) snapshot = data;
                      }),
                  primary: true)),
        ]),
        Text(t('手动记录，满 30 秒计入日历。暂停 2.5 秒后结算，最长 2 分钟。',
            'Manual log. Minimum 30 s. Finalizes after 2.5 s paused. Max 2 min.')),
      ]),
      if (calendar) ...[
        heading(t('刷牙日历', 'Brushing calendar')),
        if (days.isEmpty) Text(t('暂无已结算记录', 'No completed sessions')),
        for (final d in days)
          panel([
            heading(d['date']),
            for (final s in d['sessions'])
              Text("${s['start']} · ${s['duration_sec']} s")
          ])
      ] else ...[
        action(
            t('上传牙齿图像检测', 'Analyze a tooth image'), () => context.push('/scan'),
            primary: true),
        Wrap(spacing: 8, runSpacing: 4, children: [
          link(t('刷牙日历', 'Calendar'), '/brushing'),
          link(t('口腔助手', 'Assistant'), '/assistant'),
          link(t('趋势', 'Trends'), '/trends'),
          link(t('健康报告', 'Report'), '/report')
        ]),
      ],
    ];
  }

  List<Widget> scan() {
    if (widget.member.age < 12)
      return [
        Text(t('当前模型只支持恒牙，未生成乳牙检测数据。', 'Only permanent teeth are supported.'))
      ];
    return [
      heading(t('图像检测', 'Image analysis')),
      Text(t('选择仅包含目标牙位的同类荧光图像，并手动指定 FDI 编号。模型估算图像区域，不会自动识别牙位，不能当作临床测量。',
          'Select a single-tooth fluorescence image and specify the FDI tooth. This is an image-region estimate, not a clinical measurement.')),
      DropdownButtonFormField<int>(
          value: fdi,
          decoration: const InputDecoration(labelText: 'FDI'),
          items: [
            for (final id in permanentFdi)
              DropdownMenuItem(value: id, child: Text('$id'))
          ],
          onChanged: busy
              ? null
              : (id) {
                  if (id != null)
                    setState(() {
                      fdi = id;
                      mask = null;
                      rate = null;
                    });
                }),
      action(
          t('从相册选图', 'Choose image'),
          () => act(() async {
                final bytes = await const MethodChannel('elf/local_image')
                    .invokeMethod<Uint8List>('pick');
                if (bytes != null && mounted) {
                  image = bytes;
                  mask = null;
                  rate = null;
                }
              })),
      if (image != null) ...[
        Image.memory(image!, height: 170),
        action(
            t('发送至家庭电脑并保存结果', 'Send to PC and save result'),
            () => act(() async {
                  final result = await api.call('$path/scan?fdi=$fdi',
                      method: 'POST', image: image);
                  if (!mounted) return;
                  ref.invalidate(recordsProvider);
                  mask = base64Decode(result['mask']);
                  rate = (result['record']['coverageRate'] as num).toDouble();
                }),
            primary: true)
      ],
      if (mask != null) ...[
        panel([
          heading('FDI $fdi · $rate%'),
          Image.memory(mask!, height: 170),
          Text(t(
              '仅保存估算数据，原图未写入数据库。', 'Estimate saved. Source image not stored.'))
        ]),
        link(t('查看健康档案', 'Archive'), '/archive')
      ],
    ];
  }

  List<Widget> assistant() {
    final turns = snapshot?['turns'] ?? [];
    return [
      heading(t('口腔助手', 'Care assistant')),
      Text(t('本机 Qwen · 根据该成员的近期记录与最近 4 轮对话回答，可能出错，不用于诊断。',
          'Local Qwen uses recent records and four previous turns. It may make mistakes. Not for diagnosis.')),
      for (final row in turns)
        panel([
          Text(row['question'],
              style: const TextStyle(fontWeight: FontWeight.bold)),
          SelectableText(row['answer'])
        ]),
      if (evidence != null)
        panel([
          Text(t('本次回答依据 · 数据库原值', 'Sources for this answer')),
          for (final day in evidence!['brushing'])
            Text('${day[0]} · ×${day[1]} · ${day[2]} s'),
          for (final item in evidence!['images'])
            Text("${item['date']} · FDI ${item['region']} %"),
          if (evidence!['images'].isEmpty && evidence!['brushing'].isEmpty)
            Text(t('暂无记录', 'No records')),
        ]),
      TextField(
          controller: input,
          maxLength: 300,
          maxLines: 3,
          minLines: 1,
          enabled: !busy,
          decoration: InputDecoration(
              hintText: t('我今天刷了几次牙？', 'How many times did I brush today?'))),
      action(
          t('发送', 'Send'),
          () => act(() async {
                if (input.text.trim().isEmpty) return;
                final result = await api.call('$path/chat',
                    method: 'POST',
                    body: {'text': input.text, 'lang': en ? 'en' : 'zh'});
                if (!mounted) return;
                snapshot = result;
                evidence = result['evidence'];
                input.clear();
              }),
          primary: true),
      if (turns.isNotEmpty)
        action(
            t('清除该成员对话', 'Clear conversation'),
            () => act(() async {
                  final yes = await showDialog<bool>(
                      context: context,
                      builder: (c) => AlertDialog(
                              title: Text(t('从家庭电脑永久删除该成员的对话？',
                                  'Delete these messages from the PC?')),
                              actions: [
                                TextButton(
                                    onPressed: () => Navigator.pop(c, false),
                                    child: Text(t('取消', 'Cancel'))),
                                TextButton(
                                    onPressed: () => Navigator.pop(c, true),
                                    child: Text(t('删除', 'Delete')))
                              ]));
                  if (yes == true && mounted) {
                    snapshot = await api.call('$path/chat', method: 'DELETE');
                    evidence = null;
                  }
                })),
    ];
  }

  List<Widget> profile() => [
        heading(t('家庭成员', 'Family')),
        Text(t('从右上角切换成员。资料和对话保存在家庭电脑上。',
            'Switch members at the top. Profiles and chats are saved on your computer.')),
        TextField(
            controller: name,
            maxLength: 24,
            decoration: InputDecoration(labelText: t('姓名', 'Name'))),
        TextField(
            controller: age,
            keyboardType: TextInputType.number,
            decoration: InputDecoration(labelText: t('年龄', 'Age'))),
        action(
            t('保存资料', 'Save profile'),
            () => act(() async {
                  final data = await api.call(path, method: 'PUT', body: {
                    'name': name.text.trim(),
                    'age': int.tryParse(age.text)
                  });
                  if (mounted) {
                    ref.read(householdProvider.notifier).state =
                        api.profiles(data);
                    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
                        content: Text(t('已保存到家庭电脑', 'Saved to your PC'))));
                  }
                }),
            primary: true),
        link(t('语言设置', 'Language'), '/language'),
        link(t('助手与对话记忆', 'Assistant and memory'), '/assistant'),
        link(t('设备', 'Device'), '/devices'),
        action(t('断开并重新配对', 'Disconnect and pair again'), logout),
      ];
  void logout() {
    api.logout();
    ref.invalidate(recordsProvider);
    ref.invalidate(householdProvider);
    ref.invalidate(memberIdProvider);
    context.go('/pair');
  }

  @override
  Widget build(BuildContext context) {
    ref.watch(languageProvider);
    return StackGap(children: [
      if (problem != null) ...[
        Text(problem!),
        action(t('重新配对', 'Pair again'), logout)
      ],
      if (busy || snapshot == null && problem == null)
        const LinearProgressIndicator(),
      ...switch (widget.page) {
        'home' => home(false),
        'brush' => home(true),
        'scan' => scan(),
        'profile' => profile(),
        'assistant' => assistant(),
        _ => [
            BrushStatus(problem == null ? (snapshot?['device']) : null, en),
            Text(t('电量与连接由牙刷网关上报。请用手机选图检测和手动计时。',
                'This version uses image uploads and manual timers.'))
          ],
      },
    ]);
  }
}
