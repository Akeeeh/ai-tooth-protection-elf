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
    const green = Color(0xff237556);
    const gray = Color(0xff53655e);
    final color = low
        ? const Color(0xffb52a32)
        : connected
            ? green
            : gray;
    Widget pill(Widget symbol, String text, Color color) => Expanded(
        child: Container(
            height: 36,
            decoration: BoxDecoration(
                color: const Color(0xffeffaf6),
                borderRadius: BorderRadius.circular(20),
                boxShadow: const [
                  BoxShadow(
                      color: Color(0x19295045),
                      blurRadius: 15,
                      offset: Offset(0, 6))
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
      const SizedBox(width: 12),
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

class ToothTimer extends StatelessWidget {
  final String duration;
  final bool running;
  const ToothTimer(this.duration, this.running, {super.key});
  @override
  Widget build(BuildContext context) => Container(
      width: 76,
      height: 76,
      decoration: const BoxDecoration(
          shape: BoxShape.circle,
          boxShadow: [
            BoxShadow(
                color: Color(0x403254a1), offset: Offset(0, 6), blurRadius: 15)
          ],
          gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [Color(0xff4ccfd1), Color(0xff486dc6)])),
      child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
        CustomPaint(size: const Size(28, 30), painter: _Tooth(!running)),
        Text(duration,
            style: const TextStyle(
                fontSize: 13, color: Colors.white, fontWeight: FontWeight.bold))
      ]));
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

class BrushStage extends StatefulWidget {
  final Widget child;
  final ToothTimer timer;
  const BrushStage({required this.child, required this.timer, super.key});
  @override
  State<BrushStage> createState() => _BrushStageState();
}

class _BrushStageState extends State<BrushStage> {
  Offset? position;
  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, c) {
        final w = (c.maxWidth - 76).clamp(0.0, double.infinity).toDouble();
        final p = position ?? Offset(w, 6);
        final x = p.dx.clamp(0.0, w).toDouble(),
            y = p.dy.clamp(0.0, 134.0).toDouble();
        return Stack(children: [
          widget.child,
          Positioned(
              left: x,
              top: y,
              child: GestureDetector(
                  onPanUpdate: (d) =>
                      setState(() => position = Offset(x, y) + d.delta),
                  onPanEnd: (_) =>
                      setState(() => position = Offset(x < w / 2 ? 0 : w, y)),
                  child: widget.timer))
        ]);
      });
}
