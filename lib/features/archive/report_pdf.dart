import '../../l10n/care_localizations.dart';
import 'package:flutter/services.dart';
import 'package:pdf/pdf.dart';
import 'package:pdf/widgets.dart' as pw;
import '../../data/models.dart';
import '../../data/record_analysis.dart';
import 'report_model_views.dart';

Future<Uint8List> buildReportPdf(
    {required FamilyMember member,
    required RecordAnalysis analysis,
    required List<ReportModelView> views,
    bool english = false}) async {
  String t(String zh, String en) =>
      CareLocalizations.translate(zh, english ? 'en' : 'zh');
  final latest = analysis.rows.firstOrNull;
  if (latest?.dentition != null) {
    if (views.length != 3 ||
        views.map((v) => v.name).join(',') != 'front,left,right' ||
        views.any((v) => v.snapshotId != 'report/${member.id}/${latest!.id}')) {
      throw StateError(
          'Report model views do not match selected member and latest record');
    }
  }
  final font =
      pw.Font.ttf(await rootBundle.load('assets/fonts/NotoSansSC-Regular.ttf'));
  final doc = pw.Document(
      title: t('口腔护理数据报告', 'Oral care data report'),
      author: lanMode ? 'AI Tooth Elf · U-Net' : 'AI Tooth Elf · Demo',
      subject: lanMode
          ? 'Image estimates only'
          : 'Objective demonstration data only');

  String timestamp(DateTime d) =>
      '${dateLabel(d.toLocal())} ${d.toLocal().hour.toString().padLeft(2, '0')}:${d.toLocal().minute.toString().padLeft(2, '0')}';
  const green = PdfColor.fromInt(0xff3f7d58),
      ink = PdfColor.fromInt(0xff1f2b24),
      line = PdfColor.fromInt(0xffe6eee8);
  pw.Widget text(String value) => pw.Padding(
      padding: const pw.EdgeInsets.only(bottom: 6), child: pw.Text(value));
  pw.Widget heading(String zh, String en) => pw.Padding(
      padding: const pw.EdgeInsets.only(top: 16, bottom: 8),
      child: pw.Text(t(zh, en),
          style: pw.TextStyle(
              fontSize: 15, color: green, fontWeight: pw.FontWeight.bold)));
  pw.Widget table(List<String> headers, List<List<String>> data) =>
      pw.TableHelper.fromTextArray(
        headers: headers,
        data: data,
        headerDecoration:
            const pw.BoxDecoration(color: PdfColor.fromInt(0xffe8f5ea)),
        headerStyle: pw.TextStyle(
            font: font,
            fontSize: 8,
            fontWeight: pw.FontWeight.bold,
            color: ink),
        cellStyle: pw.TextStyle(font: font, fontSize: 8, color: ink),
        cellPadding: const pw.EdgeInsets.all(5),
        border: pw.TableBorder.all(color: line, width: .5),
        headerAlignment: pw.Alignment.centerLeft,
        cellAlignment: pw.Alignment.centerLeft,
      );
  final content = <pw.Widget>[
    pw.Text(t('口腔护理数据报告', 'Oral care data report'),
        style: const pw.TextStyle(fontSize: 24, color: green)),
    text(t(lanMode ? 'U-Net 图像估算' : 'Demo / 演示数据',
        lanMode ? 'U-Net image estimates' : 'Demo / Sample data')),
    heading('用户基本信息', 'Member information'),
    text(
        '${t('成员', 'Member')}: ${member.name} (${member.id}) · ${t('年龄', 'Age')}: ${member.age}'),
    text(
        '${t('报告时间范围', 'Report period')}: ${dateLabel(analysis.start)} — ${timestamp(analysis.now)}'),
    text(
        '${t('生成时间与时区', 'Generated / timezone')}: ${analysis.now.toLocal().toIso8601String()} / UTC${analysis.now.timeZoneOffset.isNegative ? '-' : '+'}${analysis.now.timeZoneOffset.inHours.abs()}:${(analysis.now.timeZoneOffset.inMinutes.abs() % 60).toString().padLeft(2, '0')}'),
    text(
        '${t('设备信息', 'Devices')}: ${analysis.devices.isEmpty ? t('无设备记录', 'No device record') : analysis.devices.map((value) => CareLocalizations.translate(value, english ? 'en' : 'zh')).join(', ')}'),
    text(
        '${t('检测次数 / 有效检测', 'Records / valid records')}: ${analysis.rows.length} / ${analysis.validRecords}'),
    text(
        '${t('牙菌斑覆盖参数均值', 'Plaque coverage parameter mean')}: ${percent(analysis.coverage)}'),
    text(t('口径：各次有效牙位均值等权平均；未观测不进入分母。覆盖参数不是实测牙面面积或疾病诊断。',
        'Method: equal-weight mean of valid record means; unobserved teeth excluded. Parameters are not measured tooth-surface area or a diagnosis.')),
    text(t('历史设备元数据未保存时如实标为“历史未记录”；不按当前设备回填。',
        'Legacy device metadata remains unrecorded; never inferred from the current device.')),
    heading('检测历史', 'Detection history'),
    if (analysis.rows.isEmpty)
      text(t('当前范围暂无记录。未检测不代表0%或健康。',
          'No records in this period. Unobserved does not mean 0% or healthy.'))
    else
      table([
        t('检测时间', 'Time'),
        t('牙列', 'Dentition'),
        t('覆盖率', 'Mean'),
        t('有效观测', 'Observed'),
        t('演示分档', 'Demo band')
      ], [
        for (final r in analysis.rows)
          [
            timestamp(r.time),
            r.dentition == null
                ? t('待核实', 'Unknown')
                : r.dentition == Dentition.primary
                    ? t('20乳牙', '20 primary')
                    : t('32恒牙', '32 permanent'),
            percent(recordMean(r.observed)),
            '${r.known}/${r.dentition?.inventory.length ?? r.teeth.length}',
            english
                ? plaqueBand(recordMean(r.observed)).english
                : plaqueBand(recordMean(r.observed)).label
          ]
      ]),
    heading('趋势图与每日数据', 'Trend and daily data'),
    if (analysis.chartReady) ...[
      pw.SizedBox(
          height: 190,
          child: pw.Chart(
              grid: pw.CartesianGrid(
                  xAxis: pw.FixedAxis(
                      [0, (analysis.days - 1) / 2, analysis.days - 1],
                      format: (v) {
                    final d = analysis
                        .daily[v.round().clamp(0, analysis.days - 1)].day;
                    return '${d.month}/${d.day}';
                  }, textStyle: const pw.TextStyle(fontSize: 8)),
                  yAxis: pw.FixedAxis([0, 25, 50, 75, 100],
                      format: (v) => '${v.toInt()}%',
                      divisions: true,
                      textStyle: const pw.TextStyle(fontSize: 8))),
              datasets: _segments(analysis)
                  .map((segment) => pw.LineDataSet(
                      data: segment,
                      color: green,
                      lineWidth: 1.5,
                      pointSize: 2,
                      drawLine: segment.length > 1,
                      drawPoints: true))
                  .toList())),
      text(t('按当地日历聚合，每日点是当日有效记录均值的等权平均；缺失日期留断点。',
          'Local-calendar daily means of valid record means. Missing days break the line.')),
    ] else
      text(t('至少两个有效观测日期才绘制变化图；当前数据不足。',
          'At least two valid observation dates are required; insufficient data.')),
    if (analysis.rows.isNotEmpty)
      table([
        t('日期', 'Date'),
        t('次数', 'Count'),
        t('均值', 'Mean'),
        t('0 / 轻 / 中 / 高 / 未观测', 'Zero / Low / Med / High / Unknown')
      ], [
        for (final d in analysis.daily.where((d) => d.records.isNotEmpty))
          [
            dateLabel(d.day),
            '${d.records.length}',
            percent(d.coverage),
            [
              DemoPlaqueBand.none,
              DemoPlaqueBand.low,
              DemoPlaqueBand.medium,
              DemoPlaqueBand.high,
              DemoPlaqueBand.unknown
            ].map((b) => d.count(b)).join(' / ')
          ]
      ]),
    heading('高频残留牙位', 'Frequent positive tooth observations'),
    text(t('频率=阳性次数/有效观测次数，未观测不计分母。乳牙和恒牙分开；这是演示统计，不是疾病风险。',
        'Frequency = positive / observed samples, excluding unknowns. Dentitions are separated. Demo statistics, not disease risk.')),
    if (analysis.ranking.isEmpty)
      text(t('无阳性观测记录。未观测另列。',
          'No positive observations; unknowns are listed separately.'))
    else
      table([
        'FDI',
        t('牙列', 'Dentition'),
        t('阳性 / 观测', 'Positive / observed'),
        t('频率', 'Frequency')
      ], [
        for (final p in analysis.ranking.take(10))
          [
            '${p.fdi}',
            p.dentition?.name ?? 'unknown',
            '${p.positive}/${p.values.length}',
            '${(p.frequency * 100).toStringAsFixed(1)}%'
          ]
      ]),
    heading('牙齿模型截图', 'Dental model views'),
    if (latest == null || latest.dentition == null)
      text(t('无可确认牙列的最新记录，不生成模型截图。',
          'No latest record with confirmed dentition; model views not generated.'))
    else ...[
      text(
          '${t('对应最新记录', 'Latest record')}: ${latest.id} · ${timestamp(latest.time)} · ${latest.dentition!.name}'),
      pw.Row(crossAxisAlignment: pw.CrossAxisAlignment.start, children: [
        for (final v in views)
          pw.Expanded(
              child: pw.Padding(
                  padding: const pw.EdgeInsets.all(4),
                  child: pw.Column(children: [
                    pw.Image(pw.MemoryImage(v.png),
                        height: 122, fit: pw.BoxFit.contain),
                    pw.SizedBox(height: 5),
                    pw.Text(
                        english
                            ? (v.name == 'front'
                                ? 'Front'
                                : v.name == 'left'
                                    ? 'Left anterior 60°'
                                    : 'Right anterior 60°')
                            : v.label,
                        style: const pw.TextStyle(fontSize: 9))
                  ])))
      ]),
      text(t('左右按模型自身方向；三图同距离、俯仰与缩放。教学示意并非个人扫描。默认白色不能区分未观测和已观测0%，以表格为准。',
          'Left/right refer to model orientation, with equal camera distance, elevation and zoom. Teaching illustration, not a personal scan. White does not distinguish unknown from observed zero; consult the tables.')),
    ],
    heading('牙位分布与严重程度（演示分档）', 'Tooth distribution and severity (demo bands)'),
    text(t('分档：0%=零；(0,12]%轻；(12,24]%中；>24%高。仅客观演示分类，不是临床严重程度。',
        'Bands: 0%=zero; (0,12]%=low; (12,24]%=medium; >24%=high. Objective demo categories, not clinical severity.')),
    for (final r in analysis.rows) ...[
      text(
          '${timestamp(r.time)} · ${r.id} · ${r.dentition?.name ?? 'unknown'} · ${r.deviceId ?? t('设备历史未记录', 'Legacy device unrecorded')}'),
      table([
        'FDI',
        t('覆盖率', 'Coverage'),
        t('观测状态', 'Observation'),
        t('演示分档', 'Demo band')
      ], [
        for (final fdi in r.dentition?.inventory ?? r.teeth.keys)
          [
            '$fdi',
            percent(r.teeth[fdi]),
            r.teeth[fdi] == null
                ? t('未观测', 'Unobserved')
                : t('已观测', 'Observed'),
            english ? r.band(fdi).english : r.band(fdi).label
          ]
      ]),
    ],
    heading('未观测区域说明', 'Unobserved regions'),
    text(t('未观测不计入覆盖参数均值，不能解释为0%或健康。未观测与已观测0%分别保存。',
        'Unobserved teeth are excluded from means, never interpreted as 0% or healthy. Unknown and observed zero are stored separately.')),
    for (final r in analysis.rows)
      text(
          '${r.id}: ${t('未观测FDI', 'Unobserved FDI')} ${(r.dentition?.inventory ?? r.teeth.keys).where((fdi) => r.teeth[fdi] == null).join(', ')}${(r.dentition?.inventory ?? r.teeth.keys).every((fdi) => r.teeth[fdi] != null) ? t('无（本次全部有观测）', 'None (all observed in this record)') : ''}${r.dentition == null ? t('；牙列不明确，完整范围待核实', '; dentition unknown, full inventory unconfirmed') : ''}'),
    heading('数据边界', 'Data boundaries'),
    text(t(
        'Demo / 演示数据。未调用摄像头、真实设备、后端或AI服务，不生成护理建议或诊断。模型是程序化教学示意；菌斑Shader为视觉模拟，不持久化业务数据。儿童教学模型为约3岁完整20乳牙，不代表所有儿童，暂不支持混合牙列。',
        'Demo data only. No camera, real device, backend or AI service. No care advice or diagnosis is generated. Procedural teaching model with simulated plaque shader, not persistent business storage. The 20-primary-tooth model illustrates about age three, not every child; mixed dentition is unsupported.')),
    text(t('仅供参考，不替代专业牙医检查。',
        'For reference only; does not replace a professional dental examination.')),
  ];
  doc.addPage(pw.MultiPage(
      pageTheme: pw.PageTheme(
          pageFormat: PdfPageFormat.a4,
          margin: const pw.EdgeInsets.all(32),
          theme: pw.ThemeData.withFont(base: font, bold: font, italic: font, boldItalic: font).copyWith(
              defaultTextStyle:
                  pw.TextStyle(font: font, fontSize: 10, color: ink))),
      maxPages: 1000,
      header: (c) => pw.Padding(
          padding: const pw.EdgeInsets.only(bottom: 8),
          child: pw.Text(t('AI Tooth Elf | Demo / 演示数据', 'AI Tooth Elf | Demo / Sample data'),
              style: const pw.TextStyle(fontSize: 8, color: green))),
      footer: (c) => pw.Padding(
          padding: const pw.EdgeInsets.only(top: 8),
          child: pw.Text('Demo | ${member.id} | ${c.pageNumber} / ${c.pagesCount}',
              style: const pw.TextStyle(fontSize: 8))),
      build: (c) => content));
  return doc.save();
}

List<List<pw.PointChartValue>> _segments(RecordAnalysis analysis) {
  final groups = <List<pw.PointChartValue>>[];
  var current = <pw.PointChartValue>[];
  for (var i = 0; i < analysis.daily.length; i++) {
    final value = analysis.daily[i].coverage;
    if (value == null) {
      if (current.isNotEmpty) groups.add(current);
      current = [];
    } else {
      current.add(pw.PointChartValue(i.toDouble(), value));
    }
  }
  if (current.isNotEmpty) groups.add(current);
  return groups;
}
