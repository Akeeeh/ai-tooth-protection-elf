import '../../l10n/localized_text.dart';
import '../../l10n/care_localizations.dart';
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../data/models.dart';
import '../../data/scan_session.dart';
import '../health/health_page.dart';
import '../../ui/components.dart';

class BrushingPage extends ConsumerStatefulWidget {
  const BrushingPage({super.key});
  @override
  ConsumerState<BrushingPage> createState() => _BrushingPageState();
}

class _BrushingPageState extends ConsumerState<BrushingPage>
    with WidgetsBindingObserver {
  int seconds = 120;
  bool done = false;
  Timer? timer;
  bool get running => timer?.isActive ?? false;
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
  }

  void pause() {
    timer?.cancel();
    timer = null;
  }

  void toggle() {
    setState(() {
      if (running) {
        pause();
      } else {
        timer = Timer.periodic(const Duration(seconds: 1), (_) {
          if (!mounted) return;
          setState(() {
            seconds--;
            if (seconds <= 0) {
              pause();
              done = true;
            }
          });
        });
      }
    });
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state != AppLifecycleState.resumed) {
      pause();
      if (mounted) setState(() {});
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    pause();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    ref.listen(memberIdProvider, (_, __) {
      pause();
      setState(() {
        seconds = 120;
        done = false;
      });
    });
    return StackGap(children: [
      PageHeading('两分钟，认真照顾自己',
          '${ref.watch(memberProvider).name} · ${ref.watch(brushModeProvider)} · 本地演示计时'),
      GlassCard(
          child: StackGap(children: [
        const Pill('Demo / 演示数据'),
        Center(
            child: SizedBox(
                width: 220,
                height: 220,
                child: Stack(alignment: Alignment.center, children: [
                  SizedBox.expand(
                      child: CircularProgressIndicator(
                          value: (120 - seconds) / 120,
                          strokeWidth: 10,
                          color: context.care.green,
                          backgroundColor: context.care.mint)),
                  Column(mainAxisSize: MainAxisSize.min, children: [
                    CareText(
                        '${seconds ~/ 60}:${(seconds % 60).toString().padLeft(2, '0')}',
                        key: const ValueKey('brush-clock'),
                        style: TextStyle(
                            fontSize: CareTokens.titleDesktop,
                            color: context.care.green)),
                    CareText(done
                        ? '演示已结束'
                        : running
                            ? '正在计时'
                            : '准备开始')
                  ])
                ]))),
        const Center(child: CareText('轻轻移动，让每一侧都被照顾')),
        Wrap(
            spacing: 12,
            runSpacing: 12,
            alignment: WrapAlignment.center,
            children: [
              CareButton(running ? '暂停' : '开始',
                  key: const ValueKey('brush-toggle'),
                  primary: true,
                  onPressed: done ? null : toggle),
              CareButton('结束演示', onPressed: () {
                pause();
                setState(() => done = true);
              }),
              CareButton('重新开始', onPressed: () {
                pause();
                setState(() {
                  seconds = 120;
                  done = false;
                });
              }),
              CareButton('进入检测演示', onPressed: () {
                pause();
                context.push('/scan');
              })
            ]),
        const Notice('未控制真实牙刷，不读取刷牙姿态，不生成刷牙质量评分，也不写入真实刷牙记录。离开此页或进入后台会暂停计时。')
      ]))
    ]);
  }
}

class ScanPage extends ConsumerStatefulWidget {
  const ScanPage({super.key});
  @override
  ConsumerState<ScanPage> createState() => _ScanPageState();
}

class _ScanPageState extends ConsumerState<ScanPage> {
  int step = 0;
  bool busy = false;
  Timer? analysisTimer;
  DemoScanSession? session;
  static const steps = [
    ('模拟设备状态检查', '模拟连接与固定电量86%，不访问蓝牙。'),
    ('图像采集演示', '上牙定位 → 取出翻转 → 下牙定位；不调用摄像头或保存照片。'),
    ('有效帧筛选演示', '固定 Mock：24帧选18帧，不是实际图像质量评价。'),
    ('AI 分析动画', '仅播放本地等待动画，不调用 AI 或图像识别。'),
    ('加载 Mock 检测结果', '按会话成员牙列加载固定模板，包含未观测与已观测0%。'),
    ('展示检测结果', '草稿已生成，在结果页显式保存才写入档案。')
  ];
  void reset() {
    analysisTimer?.cancel();
    ref.read(scanDraftProvider.notifier).state = null;
    setState(() {
      step = 0;
      busy = false;
      session = null;
    });
  }

  void next() {
    if (busy || (step == 0 && !ref.read(connectedProvider))) return;
    session ??=
        DemoScanSession(ref.read(memberProvider), ref.read(brushModeProvider));
    if (step == 3) {
      setState(() => busy = true);
      analysisTimer = Timer(const Duration(milliseconds: 1600), () {
        if (!mounted || ref.read(memberIdProvider) != session?.member.id) {
          return;
        }
        setState(() {
          busy = false;
          step = 4;
        });
      });
    } else if (step == 5) {
      context.push('/result');
    } else {
      if (step == 0) ref.read(scanDraftProvider.notifier).state = null;
      if (step == 4) {
        ref.read(scanDraftProvider.notifier).state =
            session!.create(ref.read(clockProvider)());
      }
      setState(() => step++);
    }
  }

  @override
  void dispose() {
    analysisTimer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    ref.listen(memberIdProvider, (_, __) {
      if (mounted) reset();
    });
    final s = steps[step];
    return StackGap(children: [
      PageHeading(
          '了解自己的牙齿，从这里开始', '${ref.watch(memberProvider).name} · 检测流程演示'),
      GlassCard(
          child: StackGap(children: [
        Pill('第 ${step + 1} / 6 步'),
        Icon(Icons.document_scanner_outlined,
            size: 96, color: context.care.green),
        CareText(s.$1,
            style: Theme.of(context).textTheme.titleLarge,
            textAlign: TextAlign.center),
        CareText(s.$2, textAlign: TextAlign.center),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final e
              in ['设备', '采集', '筛帧', '分析', 'Mock', '结果'].asMap().entries)
            Pill(
                '${e.key + 1}. ${context.tr(e.value)} ${e.key < step ? '✓' : e.key == step ? context.tr('· 当前') : ''}')
        ]),
        if (step == 0 && !ref.watch(connectedProvider))
          CareButton('模拟连接',
              primary: true,
              onPressed: () =>
                  ref.read(connectedProvider.notifier).state = true),
        CareButton(
            busy
                ? '分析动画中…'
                : step == 5
                    ? '查看检测结果'
                    : step == 3
                        ? '播放分析动画'
                        : '继续演示',
            key: const ValueKey('scan-next'),
            primary: true,
            onPressed: busy || (step == 0 && !ref.watch(connectedProvider))
                ? null
                : next),
        CareButton('重新开始', onPressed: reset),
        CareButton('取消检测', onPressed: () {
          reset();
          context.go('/health');
        })
      ])),
      const Notice('Demo / 演示数据 · 不采集照片、不调用 AI；切换成员或重新开始会丢弃未保存草稿。覆盖率不是疾病诊断。')
    ]);
  }
}

class ResultPage extends ConsumerStatefulWidget {
  const ResultPage({super.key});
  @override
  ConsumerState<ResultPage> createState() => _ResultPageState();
}

class _ResultPageState extends ConsumerState<ResultPage> {
  bool saving = false;
  String? savedId, error;
  Future<void> save(DetectionRecord draft) async {
    if (saving || savedId == draft.id) return;
    setState(() {
      saving = true;
      error = null;
    });
    try {
      await ref.read(repositoryProvider).save(draft);
      if (!mounted) return;
      ref.invalidate(recordsProvider);
      if (ref.read(memberIdProvider) == draft.memberId) {
        setState(() => savedId = draft.id);
      }
    } catch (_) {
      if (mounted) setState(() => error = '保存失败，草稿仍保留；未覆盖损坏的历史数据，请检查存储后重试。');
    } finally {
      if (mounted) setState(() => saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final member = ref.watch(memberProvider),
        draft = ref.watch(scanDraftProvider);
    final r = draft?.memberId == member.id ? draft : null;
    return StackGap(children: [
      PageHeading(
          '这一刻的牙齿护理摘要', '${member.name} · ${r == null ? '暂无草稿' : 'Mock 检测草稿'}'),
      if (r == null)
        GlassCard(
            child: StackGap(children: [
          const Notice('暂无当前成员的检测草稿。请先完成六步演示，未检测不代表0%。'),
          CareButton('开始检测演示',
              primary: true, onPressed: () => context.go('/scan'))
        ]))
      else ...[
        AdaptiveGrid(children: [
          SectionCard('牙位分布 · Demo',
              child: DentalModelWebView(
                  key: ValueKey(r.id),
                  record: r,
                  member: member,
                  dentition: r.dentition!)),
          SectionCard('检测摘要',
              child: StackGap(children: [
                Pill(savedId == r.id ? '已保存到本地档案' : '未保存草稿'),
                Metric(percent(r.average), '有效观测牙位覆盖参数均值'),
                CareText(
                    '已观测 ${r.known} / ${r.dentition!.inventory.length} 牙位；未观测 ${r.dentition!.inventory.length - r.known}'),
                CareText('${r.deviceId} · ${r.mode} · ${r.time.toLocal()}'),
                if (error != null) Notice(error!),
                CareButton(
                    saving
                        ? '正在保存…'
                        : savedId == r.id
                            ? '已保存'
                            : '保存演示记录',
                    key: const ValueKey('save-demo-record'),
                    primary: true,
                    onPressed:
                        saving || savedId == r.id ? null : () => save(r)),
                if (savedId == r.id)
                  CareButton('查看牙位详情',
                      onPressed: () => context.push('/record/${r.id}')),
                CareButton('查看健康档案', onPressed: () => context.go('/archive')),
              ])),
        ]),
        const Notice('Demo / 演示数据 · 未保存草稿不会进入档案或趋势。模型为教学示意，覆盖参数不是实测面积或疾病诊断。'),
      ],
    ]);
  }
}
