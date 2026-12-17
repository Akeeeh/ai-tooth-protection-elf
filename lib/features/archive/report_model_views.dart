import '../../l10n/localized_text.dart';
import 'dart:async';
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../data/models.dart';
import '../../ui/components.dart';
import '../models/model_bridge.dart';
import '../models/model_surface.dart';

class ReportModelView {
  ReportModelView(this.name, this.png, this.metadata, this.snapshotId);
  final String name;
  final Uint8List png;
  final Map<String, dynamic> metadata;
  final String snapshotId;
  String get label => name == 'front'
      ? '正前'
      : name == 'left'
          ? '左前60°'
          : '右前60°';
}

class ReportModelViews extends StatefulWidget {
  const ReportModelViews(
      {super.key, required this.record, required this.onReady});
  final DetectionRecord record;
  final ValueChanged<List<ReportModelView>> onReady;
  @override
  State<ReportModelViews> createState() => _ReportModelViewsState();
}

class _ReportModelViewsState extends State<ReportModelViews> {
  late final controller = ModelController(dentition: widget.record.dentition!);
  final views = <String, ReportModelView>{};
  Timer? timeout;
  bool started = false;
  String? error;
  String get snapshotId =>
      'report/${widget.record.memberId}/${widget.record.id}';
  @override
  void initState() {
    super.initState();
    controller.ready.addListener(start);
    armTimeout();
  }

  void armTimeout() {
    timeout?.cancel();
    timeout = Timer(const Duration(seconds: 40), () {
      if (mounted && views.length < 3) {
        setState(() => error = '模型截图尚未就绪，请检查WebView后重试。报告数值仍可查看。');
      }
    });
  }

  Future<void> retry() async {
    setState(() {
      started = false;
      error = null;
      views.clear();
    });
    armTimeout();
    await controller.reload?.call();
  }

  Future<void> start() async {
    if (!controller.ready.value || started || !mounted) return;
    started = true;
    try {
      final script =
          await rootBundle.loadString('assets/web/dental/report-capture.js');
      if (!mounted) return;
      await controller.run(
          '$script;window.__careCaptureReport(${jsonEncode(snapshotId)});');
    } catch (_) {
      if (mounted) setState(() => error = '无法生成模型截图，请重新进入报告重试。');
    }
  }

  void capture(ModelCapture capture) {
    if (capture.snapshotId != snapshotId ||
        !['front', 'left', 'right'].contains(capture.view) ||
        views.containsKey(capture.view)) return;
    final name = capture.view!,
        data = base64Decode(capture.png.split(',').last);
    final expected = name == 'front'
        ? 0
        : name == 'left'
            ? 60
            : -60;
    if (data.length < 8 ||
        base64Encode(data.sublist(0, 8)) != 'iVBORw0KGgo=' ||
        capture.metadata['degrees'] != expected ||
        capture.metadata['width'] != 960 ||
        capture.metadata['height'] != 720) return;
    setState(() => views[name] =
        ReportModelView(name, data, capture.metadata, capture.snapshotId));
    if (views.length == 3) {
      timeout?.cancel();
      widget.onReady(['front', 'left', 'right'].map((n) => views[n]!).toList());
    }
  }

  @override
  void dispose() {
    timeout?.cancel();
    controller.ready.removeListener(start);
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => StackGap(gap: 12, children: [
        CareText(
            '最新记录 ${dateLabel(widget.record.time.toLocal())} · ${widget.record.dentition!.label}'),
        if (views.length < 3)
          SizedBox(
              height: 230,
              child: ModelSurface(
                  dental: true,
                  controller: controller,
                  teeth: widget.record.teeth,
                  memberId: widget.record.memberId,
                  snapshotId: snapshotId,
                  onCapture: capture)),
        if (error != null)
          Notice(error!)
        else if (views.length < 3)
          CareText('正在生成三视角截图（${views.length}/3）…'),
        if (views.length < 3) CareButton('重试截图', onPressed: retry),
        if (views.length == 3)
          AdaptiveGrid(columns: 3, children: [
            for (final name in ['front', 'left', 'right'])
              Column(children: [
                Image.memory(views[name]!.png, fit: BoxFit.contain),
                const SizedBox(height: 8),
                CareText(views[name]!.label)
              ])
          ]),
        const Notice(
            '三图来自所选范围最新记录的独立教学模型，左右按模型自身方向。未观测和已观测0%均可能显示白色，以数值表为准。不是个人扫描或检测原图。'),
      ]);
}
