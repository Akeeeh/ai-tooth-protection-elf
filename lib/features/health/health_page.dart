import '../../l10n/localized_text.dart';
import '../../l10n/care_localizations.dart';
import '../../ui/care_select.dart';
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../data/models.dart';
import '../../data/dental_capture_repository.dart';
import '../../ui/components.dart';
import '../../ui/reset_icon.dart';
import '../../ui/dental_action_button.dart';
import '../../ui/dental_action_icon.dart';
import '../models/model_bridge.dart';
import '../models/model_surface.dart';
import '../models/model_attribution.dart';

class HealthPage extends ConsumerWidget {
  const HealthPage({super.key, this.recordId});
  final String? recordId;
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final m = ref.watch(memberProvider),
        rows = ref.watch(memberRecordsProvider);
    return rows.when(
        loading: () => const Notice(lanMode ? '正在读取家庭记录…' : '正在读取本地演示记录…'),
        error: (e, s) => StackGap(children: [
              const Notice(
                  lanMode ? '网络读取失败，请检查配对状态。' : '本地演示记录读取失败，未将错误当作无菌斑。'),
              CareButton('重试读取',
                  onPressed: () => ref.invalidate(recordsProvider))
            ]),
        data: (items) {
          final historical = recordId == null
              ? null
              : items.where((r) => r.id == recordId).firstOrNull;
          final dentition = historical?.dentition ?? m.modelDentition;
          final inventory = dentition.inventory;
          final matching =
              items.where((r) => r.dentition == dentition).toList();
          final record = recordId == null
              ? matching.firstOrNull
              : matching.where((r) => r.id == recordId).firstOrNull;
          final summary = historical ?? record;
          final unknownDentition =
              historical != null && historical.dentition == null;
          return StackGap(children: [
            PageHeading(
                recordId == null ? '每一颗牙，都值得关心' : '单次检测详情',
                '${m.name} · ${summary == null ? lanMode ? '暂无检测记录' : '暂无演示记录' : dateLabel(summary.time)}'),
            AdaptiveGrid(columns: 2, children: [
              SectionCard('牙菌斑分布示意',
                  child: StackGap(children: [
                    if (dentition == Dentition.primary ||
                        (historical != null && !unknownDentition))
                      Pill(
                          '${dentition.label} · ${historical == null || unknownDentition ? '按年龄自动展示' : '按记录原牙列展示'}'),
                    if (unknownDentition)
                      const Notice('该记录牙列待核实：仅展示空教学模板，不向模型写入记录；原始数值保留在下方。'),
                    if (dentition == Dentition.primary)
                      const Notice(
                          '乳牙教学示意（约3岁完整乳牙列）· 20颗乳牙。暂不支持混合牙列；不代表个人实际牙齿状态。'),
                    if (m.age >= 6 && m.age <= 12)
                      const Notice(
                          '6–12岁可能处于混合牙列。当前按年龄选择教学模型，不代表实际牙列；暂不支持混合牙列。'),
                    if (items.any((r) => r.dentition == null))
                      const Notice('存在牙列待核实的历史记录，未向模型写入。'),
                    if (record == null && items.isNotEmpty)
                      const Notice('当前牙列/记录暂无匹配数据；其他牙列记录保留，未改号或转为0%。'),
                    DentalModelWebView(
                        key: ValueKey(
                            'dental-${m.id}-${dentition.name}-${record?.id}'),
                        record: record,
                        member: m,
                        dentition: dentition),
                    const CareText('教学示意，不用于临床诊断或治疗。'),
                    CareButton('模型来源与许可',
                        compact: true,
                        onPressed: () => showDentalAttribution(context))
                  ])),
              SectionCard('牙齿护理摘要',
                  child: StackGap(gap: 16, children: [
                    Metric(percent(summary?.average), '已检测牙位覆盖参数均值'),
                    CareText(unknownDentition
                        ? '有效观测 ${summary!.known} 牙位 · 完整牙列范围待核实'
                        : '已检测 ${summary?.known ?? 0} / ${inventory.length} 牙位'),
                    CareText(unknownDentition
                        ? '${lanMode ? "模型阳性区域" : "有演示菌斑"} ${summary!.positive} 牙位；不推算完整未观测数'
                        : '${lanMode ? "模型阳性区域" : "有演示菌斑"} ${summary?.positive ?? 0} 牙位 · 未检测 ${inventory.length - (summary?.known ?? 0)} 牙位'),
                    const Notice(
                        '菌斑覆盖参数属于模拟指标，不是龋齿、牙周炎等疾病诊断。未检测牙位与已检测 0% 分别记录，不能从模型颜色反推数值。'),
                    CareButton(lanMode ? '上传图像检测' : '开始检测演示',
                        primary: true, onPressed: () => context.push('/scan')),
                    CareButton('查看健康档案',
                        onPressed: () => context.go('/archive'))
                  ]))
            ]),
            if (unknownDentition)
              SectionCard('原记录数值 · 牙列待核实',
                  child: Column(children: [
                    for (final e in historical.teeth.entries)
                      CareRow(
                          'FDI ${e.key}',
                          e.value == null
                              ? '未观测'
                              : e.value == 0
                                  ? '已观测 0%'
                                  : percent(e.value),
                          onPressed: () =>
                              showTooth(context, e.key, historical))
                  ])),
            const Notice(
                '模型为程序化教学示意，不是个体口腔扫描。紫红色 #a32178 为牙冠局部模拟斑块，100% 参数仍可能保留白色牙尖；覆盖参数不等于真实牙面面积。'),
          ]);
        });
  }
}

void showTooth(BuildContext context, int fdi, DetectionRecord? record,
        {ToothSelection? selection}) =>
    showCareDialog(
        context,
        'FDI $fdi · 牙位详情',
        StackGap(gap: 12, children: [
          if (selection != null)
            CareText(
                '${(CareLocalizations.languageOf(context) == 'en' ? selection.nameEn : selection.nameZh)}\nUniversal ${selection.universal} · Palmer ${selection.palmer}'),
          Pill(record?.teeth[fdi] == null
              ? '未检测'
              : record!.teeth[fdi] == 0
                  ? '已检测 0%'
                  : lanMode
                      ? '模型阳性区域'
                      : '有演示菌斑'),
          Metric(
              percent(record?.teeth[fdi]), lanMode ? '手选牙位图像估算' : '该牙位演示覆盖参数'),
          const Notice('数据来自当前成员、当前记录。未检测不代表 0% 或健康；本信息不是医学诊断。')
        ]));

class DentalModelWebView extends ConsumerStatefulWidget {
  const DentalModelWebView(
      {super.key,
      required this.record,
      required this.member,
      this.focus = false,
      this.dentition = Dentition.permanent});
  final bool focus;
  final DetectionRecord? record;
  final FamilyMember member;
  final Dentition dentition;
  @override
  ConsumerState<DentalModelWebView> createState() => _DentalModelWebViewState();
}

class _DentalModelWebViewState extends ConsumerState<DentalModelWebView> {
  late final controller = ModelController(dentition: widget.dentition);
  String region = 'all';
  double jaw = .25;
  String get snapshotId =>
      '${widget.focus ? 'focus/' : ''}${widget.member.id}/${widget.dentition.name}/${widget.record?.id ?? 'unknown'}';

  Future<void> _capture(ModelCapture data) async {
    if (data.snapshotId != snapshotId) return;
    final capture = DentalCapture(
        memberId: widget.member.id,
        dentition: widget.dentition,
        recordId: widget.record?.id ?? 'unknown',
        detectedAt: widget.record?.time,
        capturedAt: DateTime.now(),
        png: data.png);
    try {
      await ref.read(dentalCaptureRepositoryProvider).save(capture);
      if (!mounted || data.snapshotId != snapshotId) return;
      showCareDialog(
          context,
          lanMode ? '截图已保存' : '截图已保存 · Demo',
          StackGap(children: [
            const CareText('已保存到应用本地存储，关联当前成员和记录。'),
            Image.memory(base64Decode(data.png.split(',').last))
          ]));
    } catch (_) {
      if (mounted) {
        showCareDialog(
            context, '截图保存失败', const Notice('本地存储不可用或空间不足，未声称保存成功。请重试。'));
      }
    }
  }

  Future<void> _showSaved() async {
    final id = snapshotId;
    try {
      final capture = await ref.read(dentalCaptureRepositoryProvider).latest(
          widget.member.id, widget.record?.id ?? 'unknown',
          dentition: widget.dentition);
      if (!mounted || id != snapshotId) return;
      showCareDialog(
          context,
          '已保存的模型截图',
          capture == null
              ? const Notice('当前成员、当前记录还没有已保存截图。')
              : StackGap(children: [
                  CareText(
                      '${lanMode ? "U-Net" : "Demo"} · ${capture.capturedAt.toLocal()}'),
                  Image.memory(base64Decode(capture.png.split(',').last))
                ]));
    } catch (_) {
      if (mounted) {
        showCareDialog(context, '读取失败', const Notice('无法读取本地截图，请检查存储后重试。'));
      }
    }
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  Widget _resetControl() => ValueListenableBuilder<bool>(
      valueListenable: controller.ready,
      builder: (context, ready, _) => Pressable(
          key: const ValueKey('dental-reset'),
          label: '复位视角',
          onPressed: !ready
              ? null
              : () {
                  setState(() {
                    region = 'all';
                    jaw = .25;
                  });
                  controller.control('reset');
                },
          child: CareTooltip(
              message: '复位视角',
              child: Container(
                  width: CareTokens.dentalResetSize,
                  height: CareTokens.dentalResetSize,
                  decoration: BoxDecoration(
                      color: context.care.surface.withOpacity(.94),
                      shape: BoxShape.circle,
                      border: Border.all(color: context.care.line),
                      boxShadow: [
                        BoxShadow(
                            color: context.care.shadow,
                            blurRadius: 10,
                            offset: const Offset(0, 3))
                      ]),
                  child: const Center(child: ResetVectorIcon())))));

  @override
  Widget build(BuildContext context) =>
      LayoutBuilder(builder: (context, constraints) {
        final wide = constraints.maxWidth >= 500;
        Widget regionRow(Widget field) => lanMode
            ? Row(children: [
                const Expanded(child: CareText('显示范围')),
                SizedBox(width: 125, child: field)
              ])
            : field;
        return StackGap(gap: lanMode ? 10 : CareTokens.gap, children: [
          ValueListenableBuilder<bool>(
              valueListenable: controller.ready,
              builder: (context, ready, _) =>
                  StackGap(gap: CareTokens.small, children: [
                    regionRow(CareSelect<String>(
                        key: ValueKey('dental-region-$region'),
                        value: region,
                        isExpanded: true,
                        decoration: lanMode
                            ? const InputDecoration()
                            : careInputDecoration(context, labelText: '显示范围'),
                        items: const [
                          DropdownMenuItem(value: 'all', child: CareText('全口')),
                          DropdownMenuItem(
                              value: 'upper', child: CareText('上颌')),
                          DropdownMenuItem(
                              value: 'lower', child: CareText('下颌')),
                          DropdownMenuItem(
                              value: 'anterior', child: CareText('前牙')),
                          DropdownMenuItem(
                              value: 'posterior', child: CareText('后牙')),
                        ],
                        onChanged: !ready
                            ? null
                            : (value) {
                                if (value == null) return;
                                setState(() => region = value);
                                controller.region(value);
                              })),
                  ])),
          SizedBox(
              height: lanMode && !wide
                  ? 262
                  : wide
                      ? CareTokens.dentalViewportExpanded
                      : CareTokens.dentalViewportCompact,
              child: ClipRRect(
                  borderRadius: BorderRadius.circular(CareTokens.large),
                  child: Stack(fit: StackFit.expand, children: [
                    ModelSurface(
                        key: ValueKey(snapshotId),
                        dental: true,
                        memberId: widget.member.id,
                        controller: controller,
                        teeth: {
                          for (final fdi in widget.dentition.inventory)
                            fdi: widget.record?.teeth[fdi]
                        },
                        snapshotId: snapshotId,
                        onSelect: (selection) => showTooth(
                            context, selection.fdi, widget.record,
                            selection: selection),
                        onCapture: _capture),
                    Positioned(
                        top: CareTokens.dentalResetInset,
                        right: CareTokens.dentalResetInset,
                        child: _resetControl())
                  ]))),
          ValueListenableBuilder<bool>(
              valueListenable: controller.ready,
              builder: (context, ready, _) =>
                  StackGap(gap: CareTokens.small, children: [
                    Row(children: [
                      const CareText('张口示意'),
                      Expanded(
                          child: Slider(
                              value: jaw,
                              activeColor: context.care.green,
                              onChanged: !ready
                                  ? null
                                  : (value) {
                                      setState(() => jaw = value);
                                      controller.jaw(value);
                                    })),
                      if (!lanMode) CareText('${(jaw * 100).round()}%')
                    ]),
                    DentalActionRow(actions: {
                      DentalAction.capture:
                          !ready ? null : () => controller.capture(),
                      if (!widget.focus)
                        DentalAction.clear:
                            !ready ? null : () => controller.clear(),
                      if (!widget.focus)
                        DentalAction.restore:
                            !ready ? null : () => controller.reload?.call(),
                      if (!widget.focus)
                        DentalAction.fit:
                            !ready ? null : () => controller.resize(),
                    }, onView: _showSaved),
                  ])),
          if (widget.record?.teeth.keys
                  .any((fdi) => !widget.dentition.inventory.contains(fdi)) ??
              false)
            const Notice('记录包含当前牙列模型不支持的牙位；这些牙位没有按 0% 写入模型。'),
          if (lanMode)
            Wrap(spacing: 12, runSpacing: 6, children: [
              for (final item in [
                (0xffa02e70, '> 0%'),
                (0xff9ec6af, '0%'),
                if (widget.focus && (widget.record?.known ?? 0) > 0)
                  (
                    0xff399af0,
                    CareLocalizations.languageOf(context) == 'en'
                        ? 'Locate'
                        : '定位'
                  )
              ])
                Row(mainAxisSize: MainAxisSize.min, children: [
                  Icon(Icons.circle, size: 10, color: Color(item.$1)),
                  const SizedBox(width: 5),
                  Text(item.$2, style: const TextStyle(fontSize: 12))
                ])
            ]),
          CareSelect<int>(
              key: ValueKey('tooth-picker-${widget.member.id}'),
              isExpanded: true,
              decoration: careInputDecoration(context, labelText: '选择牙位查看详情'),
              items: [
                for (final fdi in widget.dentition.inventory)
                  DropdownMenuItem(
                      value: fdi,
                      child: CareText(
                          'FDI $fdi · ${widget.record?.teeth[fdi] == null ? "未检测" : percent(widget.record?.teeth[fdi])}'))
              ],
              onChanged: (fdi) {
                if (fdi == null) return;
                if (controller.ready.value) {
                  controller.selectTooth(fdi);
                } else {
                  showTooth(context, fdi, widget.record);
                }
              }),
          const CareText('模型内拖动旋转、双指缩放；在模型外滚动页面。清除仅影响显示，重载后恢复已存记录。'),
        ]);
      });
}

class PrimaryDentition extends StatelessWidget {
  const PrimaryDentition(
      {super.key, required this.record, required this.member});
  final DetectionRecord? record;
  final FamilyMember member;
  @override
  Widget build(BuildContext context) {
    final highest = record == null || record!.known == 0
        ? null
        : record!.observed.reduce((a, b) => a > b ? a : b);
    return StackGap(gap: 16, children: [
      const Notice('当前是 20 乳牙位二维模板，非儿童真实 3D 牙列。成人 32 恒牙模型未用于冒充乳牙。'),
      for (final row in [primaryFdi.take(10), primaryFdi.skip(10)])
        LayoutBuilder(
            builder: (context, c) => Wrap(
                    spacing: 6,
                    runSpacing: 10,
                    alignment: WrapAlignment.center,
                    children: [
                      for (final fdi in row)
                        Pressable(
                            key: ValueKey('primary-$fdi'),
                            label: '牙位 $fdi',
                            onPressed: () => showTooth(context, fdi, record),
                            child: Container(
                                width: (c.maxWidth - 24) / 5,
                                height: 56,
                                decoration: BoxDecoration(
                                    color: (record?.teeth[fdi] ?? 0) > 0
                                        ? context.care.plaque.withOpacity(.15)
                                        : context.care.surface,
                                    borderRadius: BorderRadius.circular(16),
                                    border:
                                        Border.all(color: context.care.line)),
                                child: Center(
                                    child: CareText(
                                        '$fdi\n${record?.teeth[fdi] == null ? '未检测' : percent(record?.teeth[fdi])}',
                                        textAlign: TextAlign.center,
                                        style: TextStyle(
                                            fontSize: CareTokens.captionSize,
                                            color: context.care.ink)))))
                    ])),
      Notice(highest == null
          ? lanMode
              ? '暂无该成员的匹配记录。'
              : '护理小伙伴：还没有演示检测记录。'
          : '护理小伙伴：最高演示参数为 ${percent(highest)}，一起看看需要关注的牙位吧。分档不代表临床严重程度。'),
    ]);
  }
}
