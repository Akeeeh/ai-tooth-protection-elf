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

import 'dart:math' as math;
import '../data/demo_store.dart';
import '../ui/care_icon.dart';
import '../features/health/health_page.dart';
import '../features/models/model_attribution.dart';
import '../data/record_analysis.dart';
import '../ui/record_charts.dart';
part 'shell.dart';
part 'preview.dart';
part 'home.dart';
part 'account.dart';
part 'history.dart';
part 'flow.dart';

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
      try {
        final raw = await DemoStore('household_style_v1').read();
        if (mounted && raw != null)
          ref.read(extras.notifier).state = jsonDecode(raw);
      } catch (_) {}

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
                          Align(
                              alignment: Alignment.centerRight,
                              child: TextButton(
                                  onPressed: busy
                                      ? null
                                      : () => ref
                                          .read(languageProvider.notifier)
                                          .state = en ? 'zh' : 'en',
                                  child: Text(en ? '简体中文' : 'English'))),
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
    if (widget.page == 'assistant' && api.paired) refresh();
  }

  @override
  void dispose() {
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
        setState(() => problem = e.toString().contains('410')
            ? t('待保存结果已过期，请重新检测。', 'Result expired. Please scan again.')
            : e.toString().contains('422')
                ? t('请检查资料或换一张清晰的恒牙图像。',
                    'Check profile or select a clearer permanent tooth image.')
                : t('操作未确认，请刷新检查。服务过期时请重新配对。',
                    'Refresh to check. Reconnect if your session expired.'));
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }

  Widget action(String title, VoidCallback fn, {bool primary = false}) =>
      pill(title, busy ? null : fn, main: primary);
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
  DateTime? selectedDate;
  bool week = false;
  int step = 0;
  String? gender, chosenLang;
  Uint8List? draftPhoto;
  bool clearPhoto = false;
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
    ];
  }

  void sendQuestion() => act(() async {
        if (input.text.trim().isEmpty) return;
        final result = await api.call('$path/chat',
            method: 'POST',
            body: {'text': input.text, 'lang': en ? 'en' : 'zh'});
        if (!mounted) return;
        snapshot = result;
        evidence = result['evidence'];
        input.clear();
      });

  List<Widget> assistant() {
    final turns = snapshot?['turns'] ?? [];
    return [
      if (evidence != null)
        panel([
          Text(t('本次回答依据 · 数据库原值', 'Sources for this answer')),
          for (final day in evidence!['brushing'])
            Text('${day[0]} · ×${day[1]} · ${day[2]} s'),
          for (final item in evidence!['images'])
            for (final tooth in (item['region'] as Map).entries)
              Text("${item['date']} · FDI ${tooth.key} · ${tooth.value}%"),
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

  void logout() {
    api.logout();
    for (final m in familyMembers) {
      ref.invalidate(previewState(m.id));
      ref.invalidate(lastResult(m.id));
      ref.invalidate(liveState(m.id));
    }
    ref.invalidate(recordsProvider);
    ref.invalidate(householdProvider);
    ref.invalidate(memberIdProvider);
    context.go('/pair');
  }

  @override
  Widget build(BuildContext context) {
    ref.watch(languageProvider);
    ref.watch(extras);
    final all = ref.watch(recordsProvider);
    return StackGap(gap: 14, children: [
      if (widget.page == 'assistant' && problem != null)
        pill(t('重试', 'Retry'),
            input.text.trim().isEmpty ? refresh : sendQuestion),
      if (all.hasError || problem != null) ...[
        Text(problem ?? t('无法读取家庭记录', 'Family records unavailable')),
        action(t('重新配对', 'Pair again'), logout)
      ],
      if (busy) const LinearProgressIndicator(),
      ...switch (widget.page) {
        'home' => board(),
        'health' => dental(),
        'archive' || 'coverage' || 'trends' => archives(),
        'welcomeLan' || 'loginLan' => welcome(),
        'result' => results(),
        _ when widget.page.startsWith('record/') => dental(),
        'brush' || 'calendar' => calendar(),
        'scan' => scanBoard(),
        'profile' => profileBoard(),
        'family' => familyBoard(),
        'settings' => settingsBoard(),
        'editProfile' => editor(),
        'devices' => devicePages(false),
        'device' => devicePages(true),
        'language' => languages(),
        'assistant' => conversation(),
        _ => [
            BrushStatus(problem == null ? (snapshot?['device']) : null, en),
            Text(t('电量与连接由牙刷网关上报。请用手机选图检测和手动计时。',
                'This version uses image uploads and manual timers.'))
          ],
      },
    ]);
  }
}
