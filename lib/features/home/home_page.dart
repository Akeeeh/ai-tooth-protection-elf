import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../data/models.dart';
import '../../ui/components.dart';
import '../../ui/care_icon.dart';
import '../../ui/trend_chart.dart';
import 'toothbrush_hero_3d.dart';

/// Same seamless surface as the local model canvas; no inner card border.
class ProductShowcase extends StatelessWidget {
  const ProductShowcase({super.key, required this.child});
  final Widget child;
  @override
  Widget build(BuildContext context) => Container(
      padding: const EdgeInsets.all(CareTokens.large),
      decoration: BoxDecoration(
          color: context.care.productBackdrop,
          borderRadius: BorderRadius.circular(CareTokens.large)),
      child: child);
}

class HomePage extends ConsumerWidget {
  const HomePage({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final m = ref.watch(memberProvider),
        rows = ref.watch(memberRecordsProvider).valueOrNull ?? [],
        connected = ref.watch(connectedProvider);
    final record = rows.firstOrNull;
    return StackGap(children: [
      PageHeading('${m.name}，微笑从今天开始',
          '${dateLabel(ref.watch(clockProvider)().toLocal())} · 本地演示数据'),
      _HomeHero(connected: connected),
      Wrap(spacing: 12, runSpacing: 12, children: [
        CareButton('开始刷牙',
            primary: true,
            icon: Icons.timer_outlined,
            onPressed: () => context.push('/brushing')),
        CareButton('牙菌斑检测',
            icon: Icons.document_scanner_outlined,
            onPressed: () => context.push('/scan'))
      ]),
      AdaptiveGrid(columns: 3, children: [
        SectionCard('今日刷牙',
            child: Row(children: [
              Expanded(child: Metric('${m.done} / 2 次', '目标 2 次 · Demo')),
              SizedBox(
                  width: 76,
                  height: 76,
                  child: Stack(alignment: Alignment.center, children: [
                    SizedBox.expand(
                        child: CircularProgressIndicator(
                            value: m.done / 2,
                            strokeWidth: 6,
                            color: context.care.green,
                            backgroundColor: context.care.mint)),
                    Text('${m.done * 50}%')
                  ]))
            ])),
        SectionCard('本周刷牙趋势',
            child:
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              TrendChart(
                  values: m.weekly,
                  labels: const ['一', '二', '三', '四', '五', '六', '日']),
              Text('每天 2 次 · 空白为无记录',
                  style: Theme.of(context).textTheme.bodySmall)
            ])),
        SectionCard('最近菌斑摘要',
            action: CareButton('详情',
                compact: true, onPressed: () => context.go('/health')),
            child: Metric(percent(record?.average),
                '${record?.known ?? 0} / ${record?.dentition?.inventory.length ?? m.inventory.length} 牙位已检测\n${record == null ? '尚无记录，未检测不代表 0%' : '${dateLabel(record.time.toLocal())} · 已检测牙位均值'}'))
      ]),
      AdaptiveGrid(columns: 3, children: [
        GlassCard(
            child: CareRow('牙齿健康', '看看每一颗牙的状态',
                icon: Icons.health_and_safety_outlined,
                onPressed: () => context.go('/health'))),
        GlassCard(
            child: CareRow('AI 口腔助手', '聊一聊日常护理',
                icon: Icons.chat_bubble_outline,
                onPressed: () => context.push('/assistant'))),
        GlassCard(
            child: CareRow('家庭关怀', '切换成员，分别查看',
                icon: Icons.people_outline,
                onPressed: () => context.push('/family')))
      ]),
      AdaptiveGrid(columns: 3, children: [
        SectionCard('当前刷牙模式',
            child: StackGap(gap: 12, children: [
              Text(ref.watch(brushModeProvider),
                  style: Theme.of(context).textTheme.titleMedium),
              const Text('中档强度 · 2 分钟演示计时'),
              CareButton('切换模式',
                  onPressed: () => showCareDialog(
                      context,
                      '选择演示模式',
                      StackGap(children: [
                        for (final mode in ['日常清洁', '轻柔呵护', '牙龈护理'])
                          CareButton(mode, onPressed: () {
                            ref.read(brushModeProvider.notifier).state = mode;
                            Navigator.pop(context);
                          })
                      ])))
            ])),
        SectionCard('早晚刷牙日记',
            child: StackGap(gap: 12, children: [
              Text('☀ 早晨    ${m.done > 0 ? '07:25 · 已完成' : '待完成'}'),
              const Text('☾ 晚间    尚未记录'),
              CareButton('全部记录', onPressed: () => context.go('/archive'))
            ])),
        SectionCard('刷头更换提醒',
            child: StackGap(gap: 12, children: [
              const Metric('58 天', '剩余使用周期 · 已使用 32 天'),
              LinearProgressIndicator(
                  value: 32 / 90,
                  color: context.care.green,
                  backgroundColor: context.care.mint),
              CareButton('管理设备', onPressed: () => context.push('/devices'))
            ]))
      ]),
    ]);
  }
}

class _HomeHero extends StatelessWidget {
  const _HomeHero({required this.connected});
  final bool connected;
  @override
  Widget build(BuildContext context) =>
      ProductShowcase(child: LayoutBuilder(builder: (context, c) {
        final compact = c.maxWidth < 600;
        final copy =
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          const Pill('日常护理伙伴'),
          const SizedBox(height: 8),
          Text('我的 AI 智能牙刷',
              style: Theme.of(context)
                  .textTheme
                  .titleMedium
                  ?.copyWith(fontSize: 22))
        ]);
        final meta = Wrap(
            spacing: 12,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Pill(connected ? '模拟已连接' : '模拟未连接'),
              const BatteryStatus(),
              Text('V6 · 概念整机', style: Theme.of(context).textTheme.bodySmall)
            ]);
        return StackGap(gap: 12, children: [
          compact
              ? StackGap(gap: 12, children: [copy, meta])
              : Row(children: [Expanded(child: copy), meta]),
          ToothbrushHero3D(height: compact ? 260 : 320),
          const Center(child: Text('给每一次微笑，多一点照顾。')),
          Text('连接、电量与护理记录均为 Demo / 演示数据',
              textAlign: TextAlign.center,
              style: Theme.of(context).textTheme.bodySmall)
        ]);
      }));
}
