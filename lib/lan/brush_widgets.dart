import 'dart:math' as math;
import 'dart:async';
import 'package:flutter/material.dart';

class BrushStatus extends StatelessWidget {
  final Map? status;
  final bool english;
  const BrushStatus(this.status, this.english, {super.key});

  @override
  Widget build(BuildContext context) {
    final connected = status?['connected'] == true;
    final percent = connected ? (status?['battery_percent'] as int?) : null;
    final charging = connected && status?['charging'] == true;
    final low = !charging && percent != null && percent < 10;
    const green = Color(0xff106144);
    const gray = Color(0xff53655e);
    final color = low
        ? const Color(0xffdc3848)
        : connected
            ? green
            : gray;
    Widget pill(Widget symbol, String text, Color color) => Expanded(
        child: Container(
            height: 30,
            decoration: BoxDecoration(
                color: connected
                    ? const Color(0xfff0faf6)
                    : const Color(0xfff4f7f7),
                borderRadius: BorderRadius.circular(20),
                boxShadow: const [
                  BoxShadow(
                      color: Color(0x14000000),
                      blurRadius: 30,
                      offset: Offset(0, 8))
                ]),
            child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
              symbol,
              const SizedBox(width: 6),
              Flexible(
                  child: Text(text,
                      style: TextStyle(fontSize: 12, color: color),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis))
            ])));
    String t(String zh, String en) => english ? en : zh;
    return Row(children: [
      pill(
          Container(
              width: 8,
              height: 8,
              decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: connected ? const Color(0xff25be80) : Colors.grey,
                  boxShadow: connected
                      ? const [
                          BoxShadow(
                              color: Color(0x8025be80),
                              blurRadius: 7,
                              spreadRadius: 2)
                        ]
                      : null)),
          connected ? t('已连接', 'Connected') : t('未连接', 'Disconnected'),
          connected ? green : gray),
      const SizedBox(width: 8),
      pill(
          SizedBox.square(
              dimension: 14,
              child: CircularProgressIndicator(
                  strokeWidth: 2,
                  backgroundColor: const Color(0xffd4e3de),
                  color: color,
                  value: charging ? null : (percent ?? 0) / 100)),
          charging
              ? t('充电中', 'Charging')
              : percent == null
                  ? t('电量未知', 'Battery N/A')
                  : low
                      ? t('需充电', 'Charge now')
                      : t('电量足', 'Battery OK'),
          color),
    ]);
  }
}

class _Tooth extends CustomPainter {
  final bool solid;
  _Tooth(this.solid);
  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 40, size.height / 42);
    final path = Path()
      ..moveTo(20, 6)
      ..cubicTo(15, 6, 13, 2, 7, 5)
      ..cubicTo(1, 8, 3, 17, 5, 22)
      ..cubicTo(7, 28, 7, 37, 12, 38)
      ..cubicTo(17, 39, 15, 23, 20, 23)
      ..cubicTo(25, 23, 23, 39, 28, 38)
      ..cubicTo(33, 37, 33, 28, 35, 22)
      ..cubicTo(37, 17, 39, 8, 33, 5)
      ..cubicTo(27, 2, 25, 6, 20, 6)
      ..close();
    canvas.drawPath(
        path,
        Paint()
          ..color = Colors.white
          ..style = solid ? PaintingStyle.fill : PaintingStyle.stroke
          ..strokeWidth = 2.1);
  }

  @override
  bool shouldRepaint(_Tooth oldDelegate) => solid != oldDelegate.solid;
}

class FloatingBrush extends StatefulWidget {
  final Map? timer;
  final bool home;
  const FloatingBrush({super.key, required this.timer, required this.home});
  @override
  State<FloatingBrush> createState() => _FloatingBrushState();
}

class _FloatingBrushState extends State<FloatingBrush>
    with SingleTickerProviderStateMixin {
  late final motion =
      AnimationController(vsync: this, duration: const Duration(seconds: 12));
  Offset? offset;
  bool moving = false, hidden = false;
  Timer? idle;
  bool get running => widget.timer?['running'] == true;
  int get ms => widget.timer?['elapsed_ms'] ?? 0;
  void arm() {
    idle?.cancel();
    if (!running)
      idle = Timer(const Duration(seconds: 60), () {
        if (mounted && !moving) setState(() => hidden = true);
      });
  }

  @override
  void initState() {
    super.initState();
    arm();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    animate();
  }

  void animate() {
    if (running && !MediaQuery.disableAnimationsOf(context)) {
      if (!motion.isAnimating) motion.repeat();
    } else {
      motion.stop();
    }
  }

  @override
  void didUpdateWidget(FloatingBrush old) {
    super.didUpdateWidget(old);
    if ((old.timer?['running'] == true) != running) {
      hidden = false;
      arm();
      animate();
    }
    final id = widget.timer?['session_id'];
    if (!running &&
        id != null &&
        widget.timer?['last_counted_id'] == id &&
        old.timer?['last_counted_id'] != id) hidden = true;
  }

  @override
  void dispose() {
    idle?.cancel();
    motion.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      Positioned.fill(child: LayoutBuilder(builder: (context, c) {
        const size = 80.0;
        final w = math.max(0.0, c.maxWidth - size),
            h = math.max(0.0, c.maxHeight - size - 70);
        final anchor = offset ?? Offset(w - 18, widget.home ? 201 : h - 22);
        final x = anchor.dx.clamp(0.0, w).toDouble(),
            y = anchor.dy.clamp(0.0, h).toDouble();
        final left = x < w / 2;
        final secs = ms ~/ 1000;
        final time =
            '${(secs ~/ 60).toString().padLeft(2, "0")}:${(secs % 60).toString().padLeft(2, "0")}';
        final d = moving || MediaQuery.disableAnimationsOf(context)
            ? Duration.zero
            : Duration(milliseconds: hidden ? 520 : 560);
        return Stack(children: [
          AnimatedPositioned(
              duration: d,
              curve: hidden ? Curves.easeOutCubic : Curves.easeOutBack,
              top: y,
              left: hidden ? (left ? -68 : w + 68) : x,
              child: GestureDetector(
                  behavior: HitTestBehavior.opaque,
                  onTap: () {
                    setState(() => hidden = false);
                    arm();
                  },
                  onPanStart: (_) {
                    idle?.cancel();
                    setState(() {
                      moving = true;
                      hidden = false;
                    });
                  },
                  onPanUpdate: (e) =>
                      setState(() => offset = Offset(x, y) + e.delta),
                  onPanCancel: () {
                    setState(() => moving = false);
                    arm();
                  },
                  onPanEnd: (_) {
                    setState(() {
                      moving = false;
                      offset = Offset(left ? 12 : w - 12, y);
                    });
                    arm();
                  },
                  child: AnimatedOpacity(
                      duration: d,
                      opacity: hidden ? .6 : 1,
                      child: RepaintBoundary(
                          child: Container(
                              width: size,
                              height: size,
                              decoration: const BoxDecoration(
                                  shape: BoxShape.circle,
                                  gradient: LinearGradient(
                                      colors: [
                                        Color(0xffc8efff),
                                        Color(0xff78b9ff),
                                        Color(0xff948aff)
                                      ],
                                      begin: Alignment.topLeft,
                                      end: Alignment.bottomRight),
                                  boxShadow: [
                                    BoxShadow(
                                        color: Color(0x463576d5),
                                        blurRadius: 16,
                                        offset: Offset(0, 4)),
                                    BoxShadow(
                                        color: Color(0x55ac9aff), blurRadius: 5)
                                  ]),
                              padding: const EdgeInsets.all(2),
                              child: ClipOval(
                                  child: Stack(fit: StackFit.expand, children: [
                                const DecoratedBox(
                                    decoration: BoxDecoration(
                                        gradient: RadialGradient(
                                            center: Alignment(.6, -.55),
                                            radius: .89,
                                            colors: [
                                      Color(0xffbcf7ef),
                                      Color(0x5597caff),
                                      Color(0xffc2b8ff)
                                    ]))),
                                TweenAnimationBuilder<double>(
                                    tween: Tween(
                                        end: (ms / 120000).clamp(0.0, 1.0)),
                                    duration: const Duration(milliseconds: 450),
                                    builder: (context, value, _) => CustomPaint(
                                        painter: _Waves(motion, value))),
                                const DecoratedBox(
                                    decoration: BoxDecoration(
                                        gradient: RadialGradient(colors: [
                                  Colors.transparent,
                                  Color(0x22ffffff),
                                  Color(0xf3ffffff)
                                ], stops: [
                                  0,
                                  .75,
                                  1
                                ]))),
                                Column(
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: [
                                      CustomPaint(
                                          size: const Size(29, 30),
                                          painter: _Tooth(!running)),
                                      Text(time,
                                          style: const TextStyle(
                                              color: Colors.white,
                                              fontWeight: FontWeight.bold,
                                              fontSize: 13,
                                              shadows: [
                                                Shadow(
                                                    color: Color(0x99153165),
                                                    blurRadius: 4,
                                                    offset: Offset(0, 1))
                                              ]))
                                    ])
                              ])))))))
        ]);
      }));
}

class _Waves extends CustomPainter {
  final Animation<double> phase;
  final double progress;
  _Waves(this.phase, this.progress) : super(repaint: phase);
  @override
  void paint(Canvas c, Size size) {
    for (var i = 0; i < 2; i++) {
      final path = Path()..moveTo(0, size.height);
      for (double x = 0; x <= size.width; x += 1) {
        path.lineTo(
            x,
            size.height * (1 - progress) +
                4 *
                    math.sin(x * .084 -
                        phase.value * math.pi * 2 * (i == 0 ? 4 : 3) +
                        i * 2));
      }
      path.lineTo(size.width, size.height);
      c.drawPath(
          path, Paint()..color = Color(i == 0 ? 0xa624daca : 0x94569afa));
    }
  }

  @override
  bool shouldRepaint(_Waves old) => progress != old.progress;
}
