// Generated from user-provided 复位.svg. Same filled path/viewBox as assets/icons/reset.svg.
// Regenerate with tools/import-reset-vector.cjs; no font glyph or runtime SVG dependency.
import 'package:flutter/material.dart';
import '../app/app_theme.dart';

class ResetVectorIcon extends StatelessWidget {
  const ResetVectorIcon({super.key});
  @override
  Widget build(BuildContext context) => CustomPaint(
      size: const Size.square(28),
      painter: _ResetVectorPainter(context.care.green));
}

class _ResetVectorPainter extends CustomPainter {
  _ResetVectorPainter(this.color);
  final Color color;
  static final Path shape = Path()
    ..moveTo(349.137455, 363.287273)
    ..lineTo(290.583273, 363.287273)
    ..quadraticBezierTo(304.616728, 342.434909, 322.56, 324.189091)
    ..quadraticBezierTo(359.726545, 286.417455, 407.808, 265.751273)
    ..quadraticBezierTo(457.541818, 244.363636, 512, 244.363636)
    ..quadraticBezierTo(566.458182, 244.363636, 616.192, 265.751273)
    ..quadraticBezierTo(664.273455, 286.417455, 701.44, 324.189091)
    ..quadraticBezierTo(738.629818, 362.030546, 759.04, 411.089455)
    ..lineTo(823.505455, 384.279273)
    ..quadraticBezierTo(797.905455, 322.722909, 751.197091, 275.246545)
    ..quadraticBezierTo(704.465455, 227.700363, 643.770182, 201.611636)
    ..quadraticBezierTo(580.864, 174.545455, 512, 174.545455)
    ..quadraticBezierTo(443.136, 174.545455, 380.229818, 201.611636)
    ..quadraticBezierTo(319.534545, 227.700363, 272.802909, 275.246545)
    ..quadraticBezierTo(257.442909, 290.839272, 244.386909, 307.968)
    ..lineTo(244.363636, 256)
    ..lineTo(174.545455, 256)
    ..lineTo(174.615273, 433.152)
    ..lineTo(349.160727, 433.105455)
    ..lineTo(349.137455, 363.287273)
    ..close()
    ..moveTo(512, 581.818182)
    ..arcToPoint(const Offset(512, 442.181818),
        radius: const Radius.elliptical(69.818182, 69.818182),
        rotation: 0,
        largeArc: true,
        clockwise: false)
    ..arcToPoint(const Offset(512, 581.818182),
        radius: const Radius.elliptical(69.818182, 69.818182),
        rotation: 0,
        largeArc: false,
        clockwise: false)
    ..close()
    ..moveTo(669.090909, 595.758545)
    ..lineTo(843.543273, 589.754182)
    ..lineTo(849.431273, 766.789818)
    ..lineTo(779.659636, 769.210182)
    ..lineTo(778.309818, 729.018182)
    ..quadraticBezierTo(765.789091, 745.216, 751.197091, 760.040727)
    ..quadraticBezierTo(704.465455, 807.586909, 643.770182, 833.675636)
    ..quadraticBezierTo(580.864, 860.741818, 512, 860.741818)
    ..quadraticBezierTo(443.136, 860.741818, 380.229818, 833.675636)
    ..quadraticBezierTo(319.534545, 807.586909, 272.802909, 760.040727)
    ..quadraticBezierTo(226.094545, 712.564363, 200.494545, 651.008)
    ..lineTo(264.96, 624.197818)
    ..quadraticBezierTo(285.370182, 673.256727, 322.583273, 711.074909)
    ..quadraticBezierTo(359.726546, 748.846545, 407.808, 769.536)
    ..quadraticBezierTo(457.518545, 790.923636, 512, 790.923636)
    ..quadraticBezierTo(566.458182, 790.923636, 616.192, 769.536)
    ..quadraticBezierTo(664.273455, 748.846545, 701.44, 711.074909)
    ..quadraticBezierTo(723.083636, 689.058909, 739.072, 663.202909)
    ..lineTo(671.418182, 665.530182)
    ..lineTo(669.090909, 595.758545)
    ..close();
  @override
  void paint(Canvas canvas, Size size) {
    canvas.save();
    canvas.scale(size.width / 1024, size.height / 1024);
    canvas.drawPath(
        shape,
        Paint()
          ..color = color
          ..style = PaintingStyle.fill);
    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant _ResetVectorPainter old) => old.color != color;
}
