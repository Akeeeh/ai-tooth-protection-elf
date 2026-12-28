import '../../l10n/localized_text.dart';
import '../../l10n/care_localizations.dart';
import '../../ui/care_select.dart';
import 'dart:typed_data';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:printing/printing.dart';
import 'package:pdf/pdf.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../data/models.dart';
import '../../data/record_analysis.dart';
import '../../ui/components.dart';
import '../../ui/record_charts.dart';
import 'report_model_views.dart';
import 'report_pdf.dart';

class ReportPage extends ConsumerStatefulWidget {
  const ReportPage({super.key, this.initialRange = 30});
  final int initialRange;
  @override
  ConsumerState<ReportPage> createState() => _ReportPageState();
}

class _ReportPageState extends ConsumerState<ReportPage> {
  String? reportLanguage;
  bool get english => (reportLanguage ?? ref.read(languageProvider)) == 'en';
  bool busy = false;
  late int range = widget.initialRange;
  int generation = 0;
  String? selectedMember, error, viewsKey;
  String currentScope = '';
  List<ReportModelView> views = [];
  Future<void> export(String action, FamilyMember member, RecordAnalysis a,
      List<ReportModelView> images, String scope) async {
    if (busy) return;
    final operation = ++generation, language = english;
    setState(() {
      busy = true;
      error = null;
    });
    try {
      final Uint8List bytes = await buildReportPdf(
          member: member, analysis: a, views: images, english: language);
      if (!mounted || operation != generation || currentScope != scope) return;
      final filename =
          'AI-Tooth-Elf-${member.id}-${dateLabel(a.now)}-${language ? 'en' : 'zh'}.pdf';
      if (action == 'share') {
        await Printing.sharePdf(bytes: bytes, filename: filename);
      } else if (action == 'print') {
        await Printing.layoutPdf(
            name: filename,
            format: PdfPageFormat.a4,
            dynamicLayout: false,
            onLayout: (_) => bytes);
      } else {
        await showDialog<void>(
            context: context,
            builder: (dialogContext) => Dialog(
                insetPadding: const EdgeInsets.all(12),
                child: SizedBox(
                    width: 900,
                    height: MediaQuery.sizeOf(dialogContext).height * .85,
                    child: Column(children: [
                      Padding(
                          padding: const EdgeInsets.all(12),
                          child: Row(children: [
                            Expanded(child: CareText(filename)),
                            IconButton(
                                tooltip: context.tr('关闭预览'),
                                onPressed: () => Navigator.pop(dialogContext),
                                icon: const Icon(Icons.close))
                          ])),
                      Expanded(
                          child: PdfPreview(
                              build: (_) => bytes,
                              initialPageFormat: PdfPageFormat.a4,
                              allowPrinting: false,
                              allowSharing: false,
                              canChangeOrientation: false,
                              canChangePageFormat: false,
                              canDebug: false)),
                    ]))));
      }
    } catch (_) {
      if (mounted && currentScope == scope) {
        setState(() => error = 'PDF生成或系统操作失败，请重试。未声称已保存或打印成功。');
      }
    } finally {
      if (mounted && operation == generation) setState(() => busy = false);
    }
  }

  @override
  void dispose() {
    generation++;
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    ref.watch(languageProvider);
    ref.listen(memberIdProvider, (_, __) {
      generation++;
      setState(() {
        selectedMember = null;
        viewsKey = null;
        views = [];
        error = null;
        busy = false;
        currentScope = '';
      });
    });
    final id = selectedMember ?? ref.watch(memberIdProvider),
        member = ref.watch(householdProvider).firstWhere((m) => m.id == id);
    String t(String zh, String en) =>
        CareLocalizations.translate(zh, english ? 'en' : 'zh');
    final uiEn = ref.watch(languageProvider) == 'en';
    Widget option(String title, Widget field) => Row(children: [
          Expanded(
              flex: 35,
              child: Text(title,
                  style:
                      const TextStyle(fontSize: 12, color: Color(0xff566b72)))),
          Expanded(flex: 65, child: field)
        ]);
    final loaded = ref.watch(recordsProvider).asData?.value;
    final analysis = loaded == null
        ? null
        : RecordAnalysis(loaded.where((r) => r.memberId == id).toList(), range,
            ref.watch(clockProvider)());
    final matching = analysis == null
        ? ''
        : '$id/$range/${analysis.rows.map((r) => r.toJson().toString()).join('|')}';
    final pictures = viewsKey == matching ? views : <ReportModelView>[];
    return StackGap(children: [
      if (lanMode) ...[
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Expanded(
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                Text(uiEn ? 'An objective observation report' : '一份客观的观测报告',
                    style: const TextStyle(
                        fontSize: 24,
                        height: 1.15,
                        fontWeight: FontWeight.w400)),
                const SizedBox(height: 8),
                Text(uiEn ? 'System print / Save PDF' : '系统打印 / 另存为 PDF',
                    style:
                        const TextStyle(fontSize: 12, color: Color(0xff64736f)))
              ])),
          const SizedBox(width: 12),
          CareButton(uiEn ? 'Print / Save PDF' : '打印 / 另存为 PDF',
              primary: true,
              onPressed: busy ||
                      analysis == null ||
                      analysis.rows.firstOrNull?.dentition != null &&
                          pictures.length != 3
                  ? null
                  : () => export('print', member, analysis, pictures, matching))
        ]),
        GlassCard(
            child: StackGap(gap: 10, children: [
          option(
              uiEn ? 'Member' : '报告成员',
              CareSelect<String>(
                  value: id,
                  items: [
                    for (final m in ref.watch(householdProvider))
                      DropdownMenuItem(value: m.id, child: Text(m.name))
                  ],
                  onChanged:
                      busy ? null : (v) => setState(() => selectedMember = v))),
          option(
              uiEn ? 'Period' : '报告范围',
              CareSelect<int>(
                  value: range,
                  items: [
                    for (final n in [7, 30, 90])
                      DropdownMenuItem(
                          value: n,
                          child: Text(uiEn ? 'Last $n days' : '最近 $n 天'))
                  ],
                  onChanged:
                      busy ? null : (v) => setState(() => range = v ?? range))),
          option(
              uiEn ? 'Language' : '报告语言',
              CareSelect<String>(
                  value: english ? 'en' : 'zh',
                  items: const [
                    DropdownMenuItem(value: 'zh', child: Text('简体中文')),
                    DropdownMenuItem(value: 'en', child: Text('English'))
                  ],
                  onChanged:
                      busy ? null : (v) => setState(() => reportLanguage = v)))
        ])),
      ] else
        const PageHeading(
            '一份可以回看的护理摘要',
            lanMode
                ? '手选牙位的图像估算 · 不用于诊断'
                : '客观数据报告 · Demo / 演示数据 · 不生成护理建议或诊断'),
      if (!lanMode)
        GlassCard(
            child: StackGap(gap: 16, children: [
          CareSelect<String>(
              value: id,
              decoration: careInputDecoration(context, labelText: '报告成员'),
              items: [
                for (final m in ref.watch(householdProvider))
                  DropdownMenuItem(value: m.id, child: CareText(m.name))
              ],
              onChanged:
                  busy ? null : (v) => setState(() => selectedMember = v)),
          Wrap(spacing: 8, runSpacing: 8, children: [
            for (final days in [7, 30, 90])
              CareButton('最近 $days 天',
                  compact: true,
                  primary: range == days,
                  onPressed: busy ? null : () => setState(() => range = days)),
            CareButton(english ? '简体中文' : 'English',
                onPressed: busy
                    ? null
                    : () =>
                        setState(() => reportLanguage = english ? 'zh' : 'en')),
            CareButton('刷新记录',
                onPressed: busy ? null : () => ref.invalidate(recordsProvider))
          ]),
        ])),
      ref.watch(recordsProvider).when(
          loading: () => const Notice('读取报告记录…'),
          error: (e, s) => const Notice('记录读取失败，未生成报告；原数据保留。'),
          data: (all) {
            final a = RecordAnalysis(
                    all.where((r) => r.memberId == id).toList(),
                    range,
                    ref.watch(clockProvider)()),
                latest = a.rows.firstOrNull;
            final scope =
                '$id/$range/${a.rows.map((r) => r.toJson().toString()).join('|')}';
            currentScope = scope;
            final images = viewsKey == scope ? views : <ReportModelView>[];
            final requiresModel = latest?.dentition != null,
                ready = !requiresModel || images.length == 3;
            return StackGap(children: [
              CareLocaleScope(
                  language: english ? 'en' : 'zh',
                  child: GlassCard(
                      child: StackGap(children: [
                    if (lanMode) ...[
                      Text(
                          english
                              ? 'Plaque observation data report'
                              : '牙菌斑观测数据报告',
                          style: const TextStyle(
                              fontSize: 18, fontWeight: FontWeight.w500)),
                      const Text('AI Tooth Care Elf',
                          style: TextStyle(fontSize: 12))
                    ] else
                      CareText(t('口腔护理数据报告', 'Oral care data report'),
                          style: TextStyle(
                              fontSize: CareTokens.titleCompact,
                              color: context.care.deep,
                              fontWeight: FontWeight.w400)),
                    if (lanMode)
                      const Divider(color: Color(0xff128674), thickness: 2)
                    else
                      const Pill('Demo / 演示数据'),
                    CareText(
                        '${t('成员', 'Member')}: ${member.name} · ${member.age} ${t('岁', 'years')}'),
                    CareText(
                        '${t('报告时间范围', 'Report period')}: ${dateLabel(a.start)} — ${dateLabel(a.now.toLocal())}'),
                    CareText(
                        '${t('设备', 'Devices')}: ${a.devices.isEmpty ? '—' : a.devices.map((value) => CareLocalizations.translate(value, english ? 'en' : 'zh')).join(', ')}'),
                    CareText(
                        '${t('检测次数 / 有效检测', 'Records / valid records')}: ${a.rows.length} / ${a.validRecords}'),
                    Metric(
                        percent(a.coverage),
                        t('有效记录均值的等权平均',
                            'Equal-weight mean of valid record means')),
                    CoverageChart(a),
                    if (latest == null)
                      Notice(t('当前范围暂无记录，不生成模型图。未观测不代表0%。',
                          'No records; model views are not generated. Unknown does not mean zero.')),
                    if (latest != null && latest.dentition == null)
                      const Notice('最新记录牙列待核实，模型截图不可生成；不按当前年龄补号。'),
                    const Notice(lanMode
                        ? 'PDF 包含各次估算、趋势和未观测区域，不代表临床诊断。'
                        : 'PDF包含全部所选记录的逐牙位数值、演示分档、趋势、未观测区域和Demo边界；不生成护理建议或诊断。'),
                  ]))),
              if (requiresModel)
                SectionCard('牙齿模型三视角',
                    child: ReportModelViews(
                        key: ValueKey(scope),
                        record: latest!,
                        onReady: (result) {
                          if (mounted && currentScope == scope) {
                            setState(() {
                              viewsKey = scope;
                              views = result;
                            });
                          }
                        })),
              if (error != null) Notice(error!),
              if (busy) const Notice('正在生成报告或等待系统操作，请稍候…'),
              Wrap(spacing: 12, runSpacing: 12, children: [
                if (lanMode)
                  CareButton(uiEn ? 'Refresh' : '刷新记录',
                      onPressed:
                          busy ? null : () => ref.invalidate(recordsProvider)),
                CareButton('预览 PDF',
                    key: const ValueKey('pdf-preview'),
                    primary: true,
                    onPressed: busy || !ready
                        ? null
                        : () => export('preview', member, a, images, scope)),
                CareButton('分享 / 保存 PDF',
                    key: const ValueKey('pdf-share'),
                    onPressed: busy || !ready
                        ? null
                        : () => export('share', member, a, images, scope)),
                CareButton('打印 PDF',
                    onPressed: busy || !ready
                        ? null
                        : () => export('print', member, a, images, scope)),
              ]),
              Notice(ready
                  ? '分享后通过系统选择保存位置或目标应用；取消操作不代表已保存。仅供参考，不替代专业牙医检查。'
                  : '三张模型截图全部就绪后才能导出。截图失败时请重新进入报告重试；数值仍可查看。'),
            ]);
          }),
    ]);
  }
}
