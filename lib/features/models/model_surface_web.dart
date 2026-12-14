// Flutter owns surrounding UI; only the local model canvas uses an iframe.
// ignore_for_file: avoid_web_libraries_in_flutter
import 'dart:async';
import 'dart:convert';
import 'dart:html' as html;
import 'dart:ui_web' as ui;
import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import '../../app/app_theme.dart';
import '../../ui/components.dart';
import 'model_bridge.dart';
import '../../data/models.dart';

class ModelSurface extends StatefulWidget {
  const ModelSurface(
      {super.key,
      required this.dental,
      required this.controller,
      this.teeth = const {},
      this.snapshotId = '',
      this.memberId = '',
      this.onSelect,
      this.onCapture});
  final bool dental;
  final ModelController controller;
  final Map<int, double?> teeth;
  final String snapshotId;
  final String memberId;
  final ValueChanged<ToothSelection>? onSelect;
  final ValueChanged<ModelCapture>? onCapture;
  @override
  State<ModelSurface> createState() => _ModelSurfaceState();
}

class _ModelSurfaceState extends State<ModelSurface> {
  static int _next = 0;
  late final String _type = 'care-model-${_next++}';
  late final html.IFrameElement _frame;
  StreamSubscription<html.MessageEvent>? _messages;
  String? error;
  bool ready = false;
  int _generation = 0;
  String _channel = '';
  Timer? _timeout;
  @override
  void initState() {
    super.initState();
    _frame = html.IFrameElement()
      ..style.border = '0'
      ..style.width = '100%'
      ..style.height = '100%'
      ..title = (widget.dental
          ? '${widget.controller.dentition.label}教学模型'
          : '真实牙刷 GLB 模型');
    ui.platformViewRegistry.registerViewFactory(_type, (_) => _frame);
    _messages = html.window.onMessage.listen((event) {
      if (event.origin != html.window.location.origin ||
          event.data is! String) {
        return;
      }
      final data = decodeModelMessage(event.data as String);
      if (data == null) return;
      if (data['channel'] != _channel) return;
      if (widget.dental &&
          (data['dentition'] != widget.controller.dentition.name ||
              data['memberId'] != widget.memberId)) return;
      try {
        switch (data['type']) {
          case 'ready':
            _timeout?.cancel();
            widget.controller.setReady(true);
            _sync();
            if (mounted) setState(() => ready = true);
          case 'select':
            if (data['snapshotId'] == widget.snapshotId) {
              widget.onSelect?.call(
                  ToothSelection(data, dentition: widget.controller.dentition));
            }
          case 'capture':
            if (data['snapshotId'] == widget.snapshotId) {
              widget.onCapture?.call(ModelCapture(data));
            }
          case 'error':
            widget.controller.setReady(false);
            if (mounted) setState(() => error = data['message'] as String);
        }
      } on FormatException {
        return;
      } on TypeError {
        return;
      }
    });
    widget.controller.evaluate = (script) async {
      _frame.contentWindow
          ?.postMessage(jsonEncode({'type': 'eval', 'script': script}), '*');
      return null;
    };
    widget.controller.reload = _load;
    _load();
  }

  Future<void> _load() async {
    final generation = ++_generation;
    _channel = '$_type-$generation';
    _timeout?.cancel();
    _frame.srcdoc = '';
    widget.controller.setReady(false);
    if (mounted) {
      setState(() {
        ready = false;
        error = null;
      });
    }
    try {
      final path = widget.dental
          ? widget.controller.dentition.asset
          : 'assets/web/toothbrush/index.html';
      final raw = await rootBundle.loadString(path);
      final adapter = widget.dental
          ? await rootBundle.loadString('assets/web/dental/care-bridge.js')
          : '';
      final base = Uri.base.resolve('assets/assets/web/toothbrush/').toString();
      final script =
          '''<script>window.__careChannel=${jsonEncode(_channel)};window.__careDentalConfig=${jsonEncode({
            'dentition': widget.controller.dentition.name,
            'memberId': widget.memberId
          })};$adapter ${bridgeScript(widget.dental)}
      addEventListener('message',event=>{if(event.source!==parent||typeof event.data!=='string')return;try {const msg=JSON.parse(event.data);if(msg.type==='eval')(0,eval)(msg.script);} catch(e) {window.__carePost({type:'error',message:'模型操作失败，请重新加载'});}});</script>''';
      if (mounted && generation == _generation) {
        _frame.srcdoc = raw
            .replaceFirst('<head>', '<head><base href="$base">')
            .replaceFirst('</body>', '$script</body>');
        _timeout = Timer(const Duration(seconds: 35), () {
          if (mounted && generation == _generation && !ready) {
            setState(() => error = '本地模型初始化超时，请重试');
          }
        });
      }
    } catch (e) {
      if (mounted && generation == _generation) {
        setState(() => error = '本地模型加载失败：$e');
      }
    }
  }

  void _sync() {
    if (widget.dental) {
      widget.controller.evaluate?.call(snapshotScript(
          widget.teeth, widget.snapshotId,
          dentition: widget.controller.dentition, memberId: widget.memberId));
      widget.controller.restoreView();
    }
  }

  @override
  void didUpdateWidget(covariant ModelSurface old) {
    super.didUpdateWidget(old);
    if (ready &&
        (old.snapshotId != widget.snapshotId ||
            !mapEquals(old.teeth, widget.teeth))) _sync();
  }

  @override
  void dispose() {
    ++_generation;
    _timeout?.cancel();
    _messages?.cancel();
    _frame.remove();
    widget.controller.evaluate = null;
    widget.controller.reload = null;
    widget.controller.setReady(false);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Stack(fit: StackFit.expand, children: [
        HtmlElementView(viewType: _type),
        if (error != null)
          widget.dental
              ? ColoredBox(
                  color: Theme.of(context).scaffoldBackgroundColor,
                  child: StackGap(children: [
                    Notice(error!),
                    CareButton('重新加载模型', onPressed: _load)
                  ]))
              : Positioned.fill(
                  child: ColoredBox(
                      color: context.care.productBackdrop,
                      child: Center(
                          child: Padding(
                              padding: const EdgeInsets.all(CareTokens.large),
                              child: Notice(error!)))))
        else if (!ready)
          const Center(child: Pill('正在初始化本地真实 3D 模型…'))
      ]);
}
