import '../l10n/localized_text.dart';
import '../l10n/care_localizations.dart';
import 'package:flutter/material.dart';
import '../app/app_theme.dart';

enum CareGlyph { home, tooth, archive, user, battery, chevronDown }

/// Exact 24-unit paths from design_preview/app.js; CSS stroke width is 1.65.
class CareIcon extends StatelessWidget {
  const CareIcon(this.glyph, {super.key, this.size = 21, this.color});
  final CareGlyph glyph;
  final double size;
  final Color? color;
  @override
  Widget build(BuildContext context) => ExcludeSemantics(
      child: CustomPaint(
          size: Size.square(size),
          painter: _CareIconPainter(glyph, color ?? context.care.green)));
}

class _CareIconPainter extends CustomPainter {
  _CareIconPainter(this.glyph, this.color);
  final CareGlyph glyph;
  final Color color;
  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 24, size.height / 24);
    final stroke = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = CareTokens.iconStroke
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    final p = Path();
    switch (glyph) {
      case CareGlyph.home:
        p
          ..moveTo(3, 10)
          ..lineTo(12, 3)
          ..lineTo(21, 10)
          ..lineTo(21, 20)
          ..lineTo(15, 20)
          ..lineTo(15, 14)
          ..lineTo(9, 14)
          ..lineTo(9, 20)
          ..lineTo(3, 20)
          ..close();
      case CareGlyph.tooth:
        p
          ..moveTo(5, 4)
          ..cubicTo(8, 2, 10, 4, 12, 4)
          ..cubicTo(14, 4, 16, 2, 19, 4)
          ..cubicTo(24, 8, 18, 20, 15, 20)
          ..cubicTo(13, 20, 14, 12, 12, 12)
          ..cubicTo(10, 12, 11, 20, 9, 20)
          ..cubicTo(6, 20, 0, 8, 5, 4)
          ..close();
      case CareGlyph.archive:
        p
          ..addRect(const Rect.fromLTRB(5, 5, 19, 21))
          ..moveTo(9, 5)
          ..lineTo(9, 2)
          ..lineTo(15, 2)
          ..lineTo(15, 5)
          ..moveTo(8, 10)
          ..lineTo(16, 10)
          ..moveTo(8, 14)
          ..lineTo(16, 14)
          ..moveTo(8, 18)
          ..lineTo(13, 18);
      case CareGlyph.user:
        p
          ..addOval(const Rect.fromLTRB(8, 3, 16, 11))
          ..moveTo(4, 21)
          ..lineTo(4, 19)
          ..arcToPoint(const Offset(20, 19), radius: const Radius.circular(8))
          ..lineTo(20, 21);
      case CareGlyph.battery:
        p
          ..addRect(const Rect.fromLTRB(2, 7, 20, 17))
          ..moveTo(22, 10)
          ..lineTo(22, 14)
          ..addRect(const Rect.fromLTRB(5, 10, 15, 14));
      case CareGlyph.chevronDown:
        p
          ..moveTo(6, 9)
          ..lineTo(12, 15)
          ..lineTo(18, 9);
    }
    canvas.drawPath(p, stroke);
  }

  @override
  bool shouldRepaint(covariant _CareIconPainter old) =>
      old.glyph != glyph || old.color != color;
}

class BatteryStatus extends StatelessWidget {
  const BatteryStatus({super.key, this.percentage = 86});
  final int percentage;
  @override
  Widget build(BuildContext context) => Semantics(
      label: context.tr('牙刷电量 $percentage%，Demo / 演示数据'),
      excludeSemantics: true,
      child: Row(mainAxisSize: MainAxisSize.min, children: [
        CareIcon(CareGlyph.battery, color: context.care.muted),
        const SizedBox(width: 5),
        CareText('$percentage%', style: Theme.of(context).textTheme.bodySmall),
      ]));
}
