import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../app/app_theme.dart';
import '../l10n/care_localizations.dart';

class TrendChart extends StatelessWidget {
  const TrendChart(
      {super.key,
      required this.values,
      required this.labels,
      this.plaque = false,
      this.height = 125});
  final List<double?> values;
  final List<String> labels;
  final bool plaque;
  final double height;
  @override
  Widget build(BuildContext context) => Semantics(
      label: context.tr(
          '演示趋势：${labels.asMap().entries.map((e) => '${e.value} ${values[e.key] ?? '无数据'}').join('，')}'),
      child: SizedBox(
          width: double.infinity,
          height: height,
          child: CustomPaint(
              painter: _ChartPainter(
                  values,
                  labels.map(context.tr).toList(),
                  plaque ? context.care.plaque : context.care.green,
                  context.care.line,
                  context.care.muted))));
}

class _ChartPainter extends CustomPainter {
  _ChartPainter(
      this.values, this.labels, this.color, this.grid, this.textColor);
  final List<double?> values;
  final List<String> labels;
  final Color color, grid, textColor;
  @override
  void paint(Canvas canvas, Size size) {
    const pad = 16.0, bottom = 26.0;
    final max =
        math.max(2.0, values.whereType<double>().fold<double>(0, math.max)) *
            1.2;
    final paint = Paint()
      ..color = grid
      ..strokeWidth = 1;
    for (final f in [.2, .6, 1.0]) {
      final y = (size.height - bottom) * f;
      canvas.drawLine(Offset(pad, y), Offset(size.width - pad, y), paint);
    }
    Offset? previous;
    for (var i = 0; i < values.length; i++) {
      final x =
          pad + i * (size.width - 2 * pad) / math.max(1, values.length - 1);
      final value = values[i];
      if (value != null) {
        final point = Offset(x,
            size.height - bottom - (value / max) * (size.height - bottom - 8));
        if (previous != null) {
          canvas.drawLine(
              previous,
              point,
              Paint()
                ..color = color
                ..strokeWidth = 2);
        }
        canvas.drawCircle(point, 3, Paint()..color = color);
        previous = point;
      } else {
        previous = null;
      }
      final tp = TextPainter(
          text: TextSpan(
              text: labels[i],
              style: TextStyle(fontSize: CareTokens.tabSize, color: textColor)),
          textDirection: TextDirection.ltr)
        ..layout();
      tp.paint(canvas, Offset(x - tp.width / 2, size.height - 18));
    }
  }

  @override
  bool shouldRepaint(covariant _ChartPainter old) =>
      old.values != values || old.labels != labels || old.color != color;
}
