import '../l10n/localized_text.dart';
import '../l10n/care_localizations.dart';
import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import '../data/models.dart';
import '../data/record_analysis.dart';
import '../app/app_theme.dart';
import 'components.dart';

Color bandColor(DemoPlaqueBand band) => const [
      Color(0xffadb9b0),
      Color(0xffbad7c2),
      Color(0xff80ad8d),
      Color(0xffb5a4bc),
      Color(0xffa32178)
    ][band.index];

class CoverageChart extends StatelessWidget {
  const CoverageChart(this.analysis, {super.key});
  final RecordAnalysis analysis;
  @override
  Widget build(BuildContext context) {
    if (!analysis.chartReady) {
      return const Notice('至少两个有效观测日期才显示变化曲线。缺失日期及全未观测记录不补零。');
    }
    return Semantics(
        label: context.tr('覆盖参数每日均值变化，0至100%。缺失日期留断点。'),
        child: SizedBox(
            height: lanMode ? 180 : 230,
            child: Padding(
                padding: const EdgeInsets.only(right: 14, top: 12),
                child: LineChart(
                    LineChartData(
                      minX: 0,
                      maxX: (analysis.days - 1).toDouble(),
                      minY: 0,
                      maxY: 100,
                      gridData: const FlGridData(
                          horizontalInterval: 25, drawVerticalLine: false),
                      borderData: FlBorderData(show: false),
                      titlesData: FlTitlesData(
                          topTitles: const AxisTitles(
                              sideTitles: SideTitles(showTitles: false)),
                          rightTitles: const AxisTitles(
                              sideTitles: SideTitles(showTitles: false)),
                          leftTitles: AxisTitles(
                              sideTitles: SideTitles(
                                  showTitles: true,
                                  reservedSize: 42,
                                  interval: 25,
                                  getTitlesWidget: (v, m) => CareText(
                                      '${v.toInt()}%',
                                      style: const TextStyle(
                                          fontSize: CareTokens.tabSize)))),
                          bottomTitles: AxisTitles(
                              sideTitles: SideTitles(
                                  showTitles: true,
                                  reservedSize: 32,
                                  interval: (analysis.days - 1) / 2,
                                  getTitlesWidget: (v, m) {
                                    final i = v
                                            .round()
                                            .clamp(0, analysis.days - 1),
                                        d = analysis.daily[i].day;
                                    return Padding(
                                        padding: const EdgeInsets.only(top: 8),
                                        child: CareText('${d.month}/${d.day}',
                                            style: const TextStyle(
                                                fontSize: CareTokens.tabSize)));
                                  }))),
                      lineBarsData: [
                        LineChartBarData(
                            spots: [
                              for (var i = 0; i < analysis.daily.length; i++)
                                analysis.daily[i].coverage == null
                                    ? FlSpot.nullSpot
                                    : FlSpot(i.toDouble(),
                                        analysis.daily[i].coverage!)
                            ],
                            isCurved: false,
                            color: lanMode
                                ? const Color(0xff9c3971)
                                : context.care.green,
                            barWidth: lanMode ? 1.2 : 2,
                            dotData: lanMode
                                ? FlDotData(
                                    getDotPainter: (spot, percent, bar, i) =>
                                        FlDotCirclePainter(
                                            radius: analysis.days > 7 ? 2 : 1.6,
                                            color: const Color(0xff9c3971),
                                            strokeWidth: 0))
                                : const FlDotData(show: true))
                      ],
                    ),
                    duration: MediaQuery.disableAnimationsOf(context)
                        ? Duration.zero
                        : const Duration(milliseconds: 180)))));
  }
}

class FrequencyChart extends StatelessWidget {
  const FrequencyChart(this.analysis, {super.key});
  final RecordAnalysis analysis;
  @override
  Widget build(BuildContext context) {
    final ranking = analysis.ranking.take(8).toList();
    if (ranking.isEmpty) return const Notice('当前区间没有阳性牙位观测。未观测不表示0%。');
    return StackGap(gap: 12, children: [
      SizedBox(
          height: 190,
          child: BarChart(
              BarChartData(
                maxY: 100,
                gridData: const FlGridData(
                    horizontalInterval: 25, drawVerticalLine: false),
                borderData: FlBorderData(show: false),
                titlesData: FlTitlesData(
                    topTitles: const AxisTitles(
                        sideTitles: SideTitles(showTitles: false)),
                    rightTitles: const AxisTitles(
                        sideTitles: SideTitles(showTitles: false)),
                    leftTitles: const AxisTitles(
                        sideTitles: SideTitles(
                            showTitles: true, reservedSize: 30, interval: 50)),
                    bottomTitles: AxisTitles(
                        sideTitles: SideTitles(
                            showTitles: true,
                            reservedSize: 26,
                            getTitlesWidget: (v, m) => CareText(
                                v.toInt() < ranking.length
                                    ? '${ranking[v.toInt()].fdi}'
                                    : '',
                                style: const TextStyle(
                                    fontSize: CareTokens.tabSize))))),
                barGroups: [
                  for (var i = 0; i < ranking.length; i++)
                    BarChartGroupData(x: i, barRods: [
                      BarChartRodData(
                          toY: ranking[i].frequency * 100,
                          width: 14,
                          color: lanMode
                              ? const Color(0xff9c3971)
                              : context.care.green,
                          borderRadius: BorderRadius.circular(4))
                    ])
                ],
              ),
              duration: Duration.zero)),
      for (final p in ranking)
        CareText(
            'FDI ${p.fdi} · ${p.dentition?.label ?? '牙列待核实'} · ${p.positive}/${p.values.length} 次有效观测阳性 · ${(p.frequency * 100).toStringAsFixed(1)}%'),
      const CareText('频率 = 阳性次数 / 有效观测次数。未观测不计分母，不代表患病风险。',
          style: TextStyle(fontSize: CareTokens.captionSize)),
    ]);
  }
}

class SeverityChart extends StatelessWidget {
  const SeverityChart(this.analysis, {super.key});
  final RecordAnalysis analysis;
  @override
  Widget build(BuildContext context) {
    final daily = analysis.daily.where((d) => d.records.isNotEmpty).toList();
    return StackGap(gap: 12, children: [
      if (daily.isNotEmpty)
        SizedBox(
            height: 190,
            child: BarChart(
                BarChartData(
                  maxY: 100,
                  gridData: const FlGridData(
                      horizontalInterval: 50, drawVerticalLine: false),
                  borderData: FlBorderData(show: false),
                  titlesData: FlTitlesData(
                      topTitles: const AxisTitles(
                          sideTitles: SideTitles(showTitles: false)),
                      rightTitles: const AxisTitles(
                          sideTitles: SideTitles(showTitles: false)),
                      leftTitles: const AxisTitles(
                          sideTitles: SideTitles(
                              showTitles: true,
                              reservedSize: 30,
                              interval: 50)),
                      bottomTitles: AxisTitles(
                          sideTitles: SideTitles(
                              showTitles: true,
                              reservedSize: 26,
                              interval: 1,
                              getTitlesWidget: (v, m) {
                                final i = v.toInt();
                                if (i >= daily.length ||
                                    daily.length > 7 &&
                                        i != 0 &&
                                        i != daily.length - 1) {
                                  return const SizedBox();
                                }
                                final d = daily[i].day;
                                return CareText('${d.month}/${d.day}',
                                    style: const TextStyle(
                                        fontSize: CareTokens.tabSize));
                              }))),
                  barGroups: [
                    for (var i = 0; i < daily.length; i++) _group(i, daily[i])
                  ],
                ),
                duration: Duration.zero)),
      Wrap(spacing: 12, runSpacing: 8, children: [
        for (final band in DemoPlaqueBand.values)
          Row(mainAxisSize: MainAxisSize.min, children: [
            Icon(Icons.circle, size: 10, color: bandColor(band)),
            const SizedBox(width: 4),
            CareText(band.label)
          ])
      ]),
      const CareText('每日牙位观测比例；重复检测分别计数。轻≤12%，中≤24%，高>24%，仅演示分档，非临床严重程度。',
          style: TextStyle(fontSize: CareTokens.captionSize)),
    ]);
  }

  BarChartGroupData _group(int index, DailyObservation day) {
    final total = DemoPlaqueBand.values.fold(0, (n, b) => n + day.count(b));
    var from = 0.0;
    final stacks = <BarChartRodStackItem>[];
    for (final band in DemoPlaqueBand.values) {
      final to = from + (total == 0 ? 0 : day.count(band) * 100 / total);
      stacks.add(BarChartRodStackItem(from, to, bandColor(band)));
      from = to;
    }
    return BarChartGroupData(x: index, barRods: [
      BarChartRodData(
          toY: 100,
          width: 14,
          rodStackItems: stacks,
          borderRadius: BorderRadius.circular(3))
    ]);
  }
}
