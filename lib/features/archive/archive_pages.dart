import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../data/mock_repository.dart';
import '../../data/models.dart';
import '../../data/record_analysis.dart';
import '../../ui/components.dart';
import '../../ui/record_charts.dart';
export 'report_page.dart';

List<DetectionRecord> withinDays(List<DetectionRecord> records, int days,
        {DateTime? now}) =>
    selectRecords(records, days, now ?? DateTime.now());

class ArchivePage extends ConsumerWidget {
  const ArchivePage({super.key, this.trends = false});
  final bool trends;
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final m = ref.watch(memberProvider),
        range = ref.watch(archiveRangeProvider);
    return StackGap(children: [
      PageHeading(trends ? '看看护理的每一点变化' : '把日常护理，慢慢积累',
          lanMode ? '${m.name} · 家庭电脑记录' : '${m.name} · 本地演示历史，不代表真实检测'),
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final days in [7, 30, 90])
          CareButton('最近 $days 天',
              compact: true,
              primary: range == days,
              onPressed: () =>
                  ref.read(archiveRangeProvider.notifier).state = days),
        CareButton(trends ? '记录列表' : '趋势分析',
            onPressed: () => context.push(trends ? '/archive' : '/trends')),
        CareButton('报告预览', onPressed: () => context.push('/report')),
        CareButton('刷新记录', onPressed: () => ref.invalidate(recordsProvider)),
      ]),
      ref.watch(memberRecordsProvider).when(
          loading: () => const Notice(lanMode ? '读取家庭档案…' : '读取本地演示档案…'),
          error: (e, s) => StackGap(children: [
                const Notice('读取失败，原数据保留；未将错误当作无菌斑。'),
                CareButton('重试',
                    onPressed: () => ref.invalidate(recordsProvider))
              ]),
          data: (all) {
            final a = RecordAnalysis(all, range, ref.watch(clockProvider)()),
                rows = a.rows;
            if (rows.isEmpty) {
              return const GlassCard(
                  child: Notice(lanMode
                      ? '当前区间暂无记录。完成图像检测后可在此查看。'
                      : '当前区间暂无记录。可选择90天查看旧样例，或完成一次检测演示并保存。未观测不代表0%。'));
            }
            final recent = rows.first;
            return StackGap(children: [
              AdaptiveGrid(columns: 3, children: [
                SectionCard(lanMode ? '图像检测' : '演示检测',
                    child:
                        Metric('${rows.length} 次', '有效数据 ${a.validRecords} 次')),
                SectionCard('区间均值',
                    child: Metric(percent(a.coverage), '各次有效牙位均值等权平均')),
                SectionCard('最近观测',
                    child: Metric(
                        '${recent.known}/${recent.dentition?.inventory.length ?? recent.teeth.length}',
                        '${dateLabel(recent.time.toLocal())} · 最近一次'))
              ]),
              SectionCard(lanMode ? '图像区域估算变化' : '覆盖参数变化 · Demo',
                  child: CoverageChart(a)),
              if (trends) ...[
                SectionCard(lanMode ? '高频阳性牙位' : '高频残留牙位 · Demo',
                    child: FrequencyChart(a)),
                SectionCard(lanMode ? '估算分档变化' : '演示分档变化',
                    child: SeverityChart(a))
              ] else
                SectionCard('检测记录 · 按时间倒序',
                    child: Column(children: [
                      for (final r in rows)
                        CareRow(
                            '${dateLabel(r.time.toLocal())} ${r.time.toLocal().hour.toString().padLeft(2, '0')}:${r.time.toLocal().minute.toString().padLeft(2, '0')}',
                            '${percent(recordMean(r.observed))} · 有效观测 ${r.known}/${r.dentition?.inventory.length ?? r.teeth.length}\n演示分档：${plaqueBand(recordMean(r.observed)).label} · 重点：${focusLabel(r)}\n${r.deviceId ?? '历史设备未记录'} · ${lanMode ? "U-Net" : "Demo"}',
                            icon: Icons.article_outlined,
                            onPressed: () => context.push('/record/${r.id}'))
                    ])),
              const Notice(lanMode
                  ? '仅统计手选牙位的图像估算，未观测不计入均值。不同牙位的估算不代表全口变化。'
                  : '图表只计算有效观测；缺日和全未观测留断点，已观测0%保留。旧样例日期不自动变成今日。覆盖参数不等于临床检测或疾病诊断。'),
            ]);
          }),
    ]);
  }
}
