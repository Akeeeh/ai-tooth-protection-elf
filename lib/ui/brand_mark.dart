import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../app/app_theme.dart';

/// Vector counterpart of the approved mark.svg.
class BrandMark extends StatelessWidget {
  const BrandMark({super.key, this.size = 48});
  final double size;
  @override
  Widget build(BuildContext context) => Semantics(
      label: 'AI 护牙精灵',
      image: true,
      child: CustomPaint(
          size: Size.square(size),
          painter: _BrandPainter(context.care.green, context.care.surface)));
}

class _BrandPainter extends CustomPainter {
  _BrandPainter(this.green, this.white);
  final Color green, white;
  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 48);
    canvas.drawRRect(
        RRect.fromRectAndRadius(
            const Rect.fromLTWH(0, 0, 48, 48), const Radius.circular(15)),
        Paint()..color = green);
    final tooth = Path()
      ..moveTo(14, 13)
      ..cubicTo(19, 10, 21, 13, 24, 13)
      ..cubicTo(27, 13, 29, 10, 34, 13)
      ..cubicTo(41, 18, 34, 36, 30, 36)
      ..cubicTo(27, 36, 28, 26, 24, 26)
      ..cubicTo(20, 26, 21, 36, 18, 36)
      ..cubicTo(14, 36, 7, 18, 14, 13)
      ..close();
    canvas.drawPath(
        tooth,
        Paint()
          ..color = white
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2.5
          ..strokeJoin = StrokeJoin.round);
  }

  @override
  bool shouldRepaint(covariant _BrandPainter old) =>
      old.green != green || old.white != white;
}

class ModelLineIcon extends StatelessWidget {
  const ModelLineIcon(this.name, {super.key});
  final String name;
  @override
  Widget build(BuildContext context) => Center(
      child: CustomPaint(
          size: const Size.square(24),
          painter: _LinePainter(name, context.care.green)));
}

class _LinePainter extends CustomPainter {
  _LinePainter(this.name, this.color);
  final String name;
  final Color color;
  @override
  void paint(Canvas canvas, Size size) {
    final p = Paint()
      ..color = color
      ..strokeWidth = 1.5
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round
      ..style = PaintingStyle.stroke;
    if (name == 'left' || name == 'right') {
      canvas.save();
      if (name == 'right') {
        canvas.translate(24, 0);
        canvas.scale(-1, 1);
      }
      canvas.drawArc(
          const Rect.fromLTWH(4, 6, 16, 16), math.pi, math.pi, false, p);
      canvas.drawPath(
          Path()
            ..moveTo(4, 5)
            ..lineTo(4, 12)
            ..lineTo(10, 12),
          p);
      canvas.restore();
    } else if (name == 'in' || name == 'out') {
      canvas.drawLine(const Offset(5, 12), const Offset(19, 12), p);
      if (name == 'in') {
        canvas.drawLine(const Offset(12, 5), const Offset(12, 19), p);
      }
    } else if (name == 'zoomOut' || name == 'zoomIn') {
      canvas.drawCircle(const Offset(10.5, 10.5), 6.5, p);
      canvas.drawLine(const Offset(15.5, 15.5), const Offset(21, 21), p);
      canvas.drawLine(const Offset(7.5, 10.5), const Offset(13.5, 10.5), p);
      if (name == 'zoomIn') {
        canvas.drawLine(const Offset(10.5, 7.5), const Offset(10.5, 13.5), p);
      }
    } else if (name == 'reset') {
      canvas.drawArc(const Rect.fromLTWH(4, 4, 16, 16), -.25 * math.pi,
          1.7 * math.pi, false, p);
      canvas.drawPath(
          Path()
            ..moveTo(20, 3)
            ..lineTo(20, 8)
            ..lineTo(15, 8),
          p);
    } else if (name == 'resize') {
      for (final points in [
        [4.0, 9.0, 4.0, 4.0, 9.0, 4.0],
        [15.0, 4.0, 20.0, 4.0, 20.0, 9.0],
        [20.0, 15.0, 20.0, 20.0, 15.0, 20.0],
        [9.0, 20.0, 4.0, 20.0, 4.0, 15.0]
      ]) {
        canvas.drawPath(
            Path()
              ..moveTo(points[0], points[1])
              ..lineTo(points[2], points[3])
              ..lineTo(points[4], points[5]),
            p);
      }
    } else {
      canvas.drawPath(
          Path()
            ..moveTo(4, 8)
            ..lineTo(7, 8)
            ..lineTo(9, 5)
            ..lineTo(15, 5)
            ..lineTo(17, 8)
            ..lineTo(20, 8)
            ..lineTo(20, 20)
            ..lineTo(4, 20)
            ..close(),
          p);
      canvas.drawCircle(const Offset(12, 13), 3.5, p);
    }
  }

  @override
  bool shouldRepaint(covariant _LinePainter old) =>
      old.name != name || old.color != color;
}
