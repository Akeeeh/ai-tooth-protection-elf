import 'dart:async';
import 'dart:io';
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter/gestures.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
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
  WebViewController? _web;
  HttpServer? _assetServer;
  String? error;
  bool ready = false;
  int _generation = 0;
  String _channel = '';
  Timer? _timeout;
  @override
  void initState() {
    super.initState();
    if (WebViewPlatform.instance != null) _load();
  }

  Future<void> _load() async {
    final generation = ++_generation;
    final channel = 'native-model-$generation';
    _channel = channel;
    _timeout?.cancel();
    widget.controller.setReady(false);
    if (mounted) {
      setState(() {
        ready = false;
        error = null;
      });
    }
    try {
      if (_web != null && widget.dental) {
        try {
          await _web!.runJavaScript('window.__careDispose?.();');
        } catch (_) {}
      }
      if (_assetServer != null) {
        await _assetServer!.close(force: true);
        _assetServer = null;
      }
      if (!mounted || generation != _generation) return;
      final web = WebViewController();
      _web = web;
      if (web.platform is AndroidWebViewController) {
        await AndroidWebViewController.enableDebugging(kDebugMode);
      }
      widget.controller.evaluate = web.runJavaScriptReturningResult;
      widget.controller.reload = _load;
      _timeout = Timer(const Duration(seconds: 35), () {
        if (mounted && generation == _generation && !ready) {
          setState(() => error = '本地模型初始化超时，请重试');
        }
      });
      await web.setJavaScriptMode(JavaScriptMode.unrestricted);
      await web.addJavaScriptChannel('CareBridge', onMessageReceived: (m) {
        if (generation == _generation) _message(m.message, channel);
      });
      await web.setNavigationDelegate(NavigationDelegate(
        onNavigationRequest: (request) => request.url.startsWith('file:') ||
                request.url == 'about:blank' ||
                (_assetServer != null &&
                    Uri.tryParse(request.url)?.origin ==
                        'http://127.0.0.1:${_assetServer!.port}')
            ? NavigationDecision.navigate
            : NavigationDecision.prevent,
        onPageStarted: (_) {
          if (!mounted || generation != _generation) return;
          widget.controller.setReady(false);
          setState(() => ready = false);
        },
        onPageFinished: (_) async {
          if (!mounted || generation != _generation) return;
          final compatible = await web.runJavaScriptReturningResult(
              modelCompatibilityScript(widget.dental));
          if (!mounted || generation != _generation) return;
          await web
              .runJavaScript('window.__careChannel=${jsonEncode(channel)};');
          if (compatible != true && compatible.toString() != 'true') {
            if (mounted) {
              setState(() => error =
                  '当前系统 WebView 缺少模型所需的 JavaScript 或 WebGL2。请更新 Android System WebView 后重试；牙位数据仍可在下方查看。');
            }
            return;
          }
          if (widget.dental) {
            await web.runJavaScript(
                'window.__careChannel=${jsonEncode(channel)};window.__careDentalConfig=${jsonEncode({
                  'dentition': widget.controller.dentition.name,
                  'memberId': widget.memberId
                })};');
            await web.runJavaScript(await rootBundle
                .loadString('assets/web/dental/care-bridge.js'));
          }
          if (!mounted || generation != _generation) return;
          await web.runJavaScript(bridgeScript(widget.dental));
        },
        onWebResourceError: (e) {
          if (e.isForMainFrame == true &&
              mounted &&
              generation == _generation) {
            setState(() => error = e.description);
          }
        },
      ));
      if (widget.dental) {
        // Flutter percent-encodes non-ASCII asset filenames in APKs. The asset
        // bundle resolves that correctly; avoid plugin filename lookup mismatch.
        final raw =
            await rootBundle.loadString(widget.controller.dentition.asset);
        if (!mounted || generation != _generation) return;
        await web.loadHtmlString(raw);
      } else {
        // Android restricts file:// fetch. This read-only loopback asset host
        // serves exactly three bundled files, without an external backend.
        final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
        if (!mounted || generation != _generation) {
          await server.close(force: true);
          return;
        }
        _assetServer = server;
        server.listen((request) async {
          const files = {
            '/assets/web/toothbrush/index.html': (
              'assets/web/toothbrush/index.html',
              'text/html; charset=utf-8'
            ),
            '/assets/web/toothbrush/viewer.js': (
              'assets/web/toothbrush/viewer.js',
              'text/javascript; charset=utf-8'
            ),
            '/assets/models/toothbrush/assembled-runtime.glb': (
              'assets/models/toothbrush/assembled-runtime.glb',
              'model/gltf-binary'
            ),
          };
          final file = files[request.uri.path];
          if (request.method != 'GET' || file == null) {
            request.response.statusCode = 404;
            await request.response.close();
            return;
          }
          try {
            final data = await rootBundle.load(file.$1);
            request.response.headers.set('Content-Type', file.$2);
            request.response.contentLength = data.lengthInBytes;
            request.response.headers
                .set('Cache-Control', 'private, max-age=3600');
            request.response.add(data.buffer
                .asUint8List(data.offsetInBytes, data.lengthInBytes));
            await request.response.close();
          } catch (_) {
            try {
              request.response.statusCode = 500;
              await request.response.close();
            } catch (_) {}
          }
        });
        await web.loadRequest(Uri.parse(
            'http://127.0.0.1:${server.port}/assets/web/toothbrush/index.html${widget.snapshotId == 'home-brush' ? '?swipe=1' : ''}'));
      }
    } catch (e) {
      if (mounted && generation == _generation) {
        setState(() => error = '本地模型未能启动：$e');
      }
    }
  }

  Future<void> _message(String raw, String channel) async {
    if (!mounted) return;
    final data = decodeModelMessage(raw);
    if (data == null) return;
    if (data['channel'] != channel) return;
    if (widget.dental &&
        (data['dentition'] != widget.controller.dentition.name ||
            data['memberId'] != widget.memberId)) return;
    try {
      switch (data['type']) {
        case 'ready':
          widget.controller.setReady(true);
          if (widget.dental) await _sync();
          if (mounted && _channel == channel) {
            _timeout?.cancel();
            setState(() => ready = true);
          }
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
          setState(() => error = data['message'] as String);
      }
    } on FormatException {
      return;
    } on TypeError {
      return;
    } catch (_) {
      if (mounted && channel == _channel) {
        widget.controller.setReady(false);
        setState(() => error = '模型数据恢复失败，请重试；未将不支持牙位当作0%。');
      }
    }
  }

  Future<void> _sync() async {
    await _web?.runJavaScript(snapshotScript(widget.teeth, widget.snapshotId,
        dentition: widget.controller.dentition, memberId: widget.memberId));
    await widget.controller.restoreView();
    if (widget.snapshotId.startsWith('focus/')) {
      final script =
          await rootBundle.loadString('assets/web/dental/native-focus.js');
      final teeth = [
        for (final e in widget.teeth.entries)
          {'fdi': e.key, 'coverage': e.value}
      ];
      if (mounted)
        await _web?.runJavaScript(
            '$script\nwindow.__careShowPins(${jsonEncode(teeth)});');
    }
  }

  @override
  void didUpdateWidget(covariant ModelSurface old) {
    super.didUpdateWidget(old);
    if (widget.controller.ready.value &&
        widget.dental &&
        (old.snapshotId != widget.snapshotId ||
            !mapEquals(old.teeth, widget.teeth))) _sync();
  }

  @override
  void dispose() {
    ++_generation;
    _timeout?.cancel();
    if (widget.dental) {
      unawaited(_web
          ?.runJavaScript('window.__careDispose?.();')
          .catchError((Object _) {}));
    }
    if (_assetServer != null) unawaited(_assetServer!.close(force: true));
    widget.controller.evaluate = null;
    widget.controller.reload = null;
    widget.controller.setReady(false);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (WebViewPlatform.instance == null) {
      return const Notice(
          '此平台尚无 WebView 实现。请在 Android App 或 Flutter Web 中查看本地真实 3D 模型。');
    }
    return Stack(fit: StackFit.expand, children: [
      if (_web != null && error == null)
        WebViewWidget(
            controller: _web!,
            gestureRecognizers: widget.dental
                ? {
                    Factory<OneSequenceGestureRecognizer>(
                        () => EagerGestureRecognizer())
                  }
                : widget.snapshotId == 'home-brush'
                    ? {
                        Factory<OneSequenceGestureRecognizer>(() =>
                            HorizontalDragGestureRecognizer()
                              ..onUpdate = (_) {})
                      }
                    : const {}),
      if (error != null)
        ColoredBox(
            color: Theme.of(context).scaffoldBackgroundColor,
            child: Center(
                child: StackGap(children: [
              Notice(error!),
              CareButton('重新加载模型', onPressed: () {
                setState(() => error = null);
                widget.controller.reload?.call();
              })
            ])))
      else if (!ready)
        const Center(child: Pill('正在初始化本地真实 3D 模型…'))
    ]);
  }
}
