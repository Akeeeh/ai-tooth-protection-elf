// Generated from assets/icons/dental/*.svg; exact filled paths, no runtime SVG dependency.
// Regenerate with node tools/import-dental-action-vectors.cjs.
import 'package:flutter/material.dart';
import '../app/app_theme.dart';

enum DentalAction { capture, clear, restore, fit }

class DentalActionVectorIcon extends StatelessWidget {
  const DentalActionVectorIcon(this.action, {super.key});
  final DentalAction action;
  @override
  Widget build(BuildContext context) => CustomPaint(
      size: const Size.square(CareTokens.dentalActionIconSize),
      painter: _DentalActionPainter(action, context.care.deep));
}

class _DentalActionPainter extends CustomPainter {
  _DentalActionPainter(this.action, this.color);
  final DentalAction action;
  final Color color;
  static final shapes = <DentalAction, List<Path>>{
    DentalAction.fit: [
      Path()
        ..moveTo(128, 704)
        ..lineTo(127.936, 876.8)
        ..lineTo(128.448, 881.216)
        ..arcToPoint(const Offset(147.136, 896),
            radius: const Radius.elliptical(19.2, 19.2),
            rotation: 0,
            largeArc: false,
            clockwise: false)
        ..lineTo(320, 896)
        ..lineTo(320, 960)
        ..lineTo(128, 960)
        ..arcToPoint(const Offset(64, 896),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(64, 704)
        ..lineTo(128, 704)
        ..close()
        ..moveTo(960, 704)
        ..lineTo(960, 896)
        ..arcToPoint(const Offset(896, 960),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(704, 960)
        ..lineTo(704, 896)
        ..lineTo(876.864, 896)
        ..arcToPoint(const Offset(896.064, 876.8),
            radius: const Radius.elliptical(19.2, 19.2),
            rotation: 0,
            largeArc: false,
            clockwise: false)
        ..lineTo(896, 704)
        ..lineTo(960, 704)
        ..close()
        ..moveTo(704, 256)
        ..arcToPoint(const Offset(768, 320),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(768, 704)
        ..arcToPoint(const Offset(704, 768),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(320, 768)
        ..arcToPoint(const Offset(256, 704),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(256, 320)
        ..arcToPoint(const Offset(320, 256),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(704, 256)
        ..close()
        ..moveTo(704, 320)
        ..lineTo(320, 320)
        ..lineTo(320, 704)
        ..lineTo(704, 704)
        ..lineTo(704, 320)
        ..close()
        ..moveTo(320, 64)
        ..lineTo(320, 128)
        ..lineTo(147.136, 128)
        ..arcToPoint(const Offset(128.448, 142.784),
            radius: const Radius.elliptical(19.2, 19.2),
            rotation: 0,
            largeArc: false,
            clockwise: false)
        ..lineTo(127.936, 147.2)
        ..lineTo(128, 320)
        ..lineTo(64, 320)
        ..lineTo(64, 128)
        ..arcToPoint(const Offset(128, 64),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(320, 64)
        ..close()
        ..moveTo(896, 64)
        ..arcToPoint(const Offset(960, 128),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(960, 320)
        ..lineTo(896, 320)
        ..lineTo(896.064, 147.2)
        ..arcToPoint(const Offset(876.864, 128),
            radius: const Radius.elliptical(19.2, 19.2),
            rotation: 0,
            largeArc: false,
            clockwise: false)
        ..lineTo(704, 128)
        ..lineTo(704, 64)
        ..close()
    ],
    DentalAction.capture: [
      Path()
        ..moveTo(511.701333, 614.698667)
        ..lineTo(445.482667, 680.917333)
        ..arcToPoint(const Offset(384.981333, 620.757333),
            radius: const Radius.elliptical(170.666667, 170.666667),
            rotation: 0,
            largeArc: true,
            clockwise: true)
        ..lineTo(451.328, 554.368)
        ..lineTo(318.037333, 421.034667)
        ..arcToPoint(const Offset(318.037333, 330.538667),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(333.141333, 315.434667)
        ..lineTo(511.701333, 493.994667)
        ..lineTo(690.432, 315.264)
        ..lineTo(705.493333, 330.368)
        ..arcToPoint(const Offset(705.493333, 420.821333),
            radius: const Radius.elliptical(64, 64),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(572.032, 554.368)
        ..lineTo(638.634667, 620.928)
        ..arcToPoint(const Offset(578.304, 681.258667),
            radius: const Radius.elliptical(170.666667, 170.666667),
            rotation: 0,
            largeArc: true,
            clockwise: true)
        ..lineTo(511.701333, 614.698667)
        ..close()
        ..moveTo(810.666667, 554.666667)
        ..lineTo(810.666667, 213.333333)
        ..lineTo(213.333333, 213.333333)
        ..lineTo(213.333333, 554.666667)
        ..lineTo(128, 554.666667)
        ..lineTo(128, 170.666667)
        ..arcToPoint(const Offset(170.666667, 128),
            radius: const Radius.elliptical(42.666667, 42.666667),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(853.333333, 128)
        ..arcToPoint(const Offset(896, 170.666667),
            radius: const Radius.elliptical(42.666667, 42.666667),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..lineTo(896, 554.666667)
        ..lineTo(810.666667, 554.666667)
        ..close()
        ..moveTo(298.666667, 853.333333)
        ..arcToPoint(const Offset(298.666667, 682.666667),
            radius: const Radius.elliptical(85.333333, 85.333333),
            rotation: 0,
            largeArc: true,
            clockwise: false)
        ..arcToPoint(const Offset(298.666667, 853.333333),
            radius: const Radius.elliptical(85.333333, 85.333333),
            rotation: 0,
            largeArc: false,
            clockwise: false)
        ..close()
        ..moveTo(725.333333, 853.333333)
        ..arcToPoint(const Offset(725.333333, 682.666667),
            radius: const Radius.elliptical(85.333333, 85.333333),
            rotation: 0,
            largeArc: true,
            clockwise: false)
        ..arcToPoint(const Offset(725.333333, 853.333333),
            radius: const Radius.elliptical(85.333333, 85.333333),
            rotation: 0,
            largeArc: false,
            clockwise: false)
        ..close()
    ],
    DentalAction.clear: [
      Path()
        ..moveTo(953.2, 374.9)
        ..lineTo(700.2, 121.9)
        ..cubicTo(660.4, 82.1, 595.4, 82.1, 555.6, 121.9)
        ..lineTo(447.2, 230.3)
        ..lineTo(302.6, 85.7)
        ..cubicTo(243, 26.1, 145.4, 26.1, 85.7, 85.7)
        ..cubicTo(26.1, 145.3, 26.1, 242.9, 85.7, 302.6)
        ..lineTo(230.3, 447.2)
        ..lineTo(121.8, 555.6)
        ..cubicTo(82, 595.4, 82, 660.4, 121.8, 700.2)
        ..lineTo(374.8, 953.2)
        ..cubicTo(414.6, 993, 479.6, 993, 519.4, 953.2)
        ..lineTo(953.2, 519.4)
        ..cubicTo(993, 479.7, 993, 414.6, 953.2, 374.9)
        ..close()
        ..moveTo(194.4, 598.9)
        ..lineTo(288.2, 505.1)
        ..lineTo(317.2, 476.1)
        ..cubicTo(333.2, 460.1, 333.2, 434.2, 317.2, 418.2)
        ..lineTo(288.2, 389.2)
        ..lineTo(143.6, 244.6)
        ..cubicTo(115.7, 216.7, 115.7, 171.4, 143.6, 143.6)
        ..cubicTo(171.5, 115.7, 216.8, 115.7, 244.6, 143.6)
        ..lineTo(389.2, 288.2)
        ..lineTo(418.2, 317.2)
        ..cubicTo(434.2, 333.2, 460.1, 333.2, 476.1, 317.2)
        ..lineTo(505.1, 288.2)
        ..lineTo(598.9, 194.4)
        ..cubicTo(614.8, 178.5, 640.9, 178.5, 656.8, 194.4)
        ..lineTo(699.1, 236.7)
        ..lineTo(236.7, 699.2)
        ..lineTo(194.4, 656.9)
        ..cubicTo(178.4, 640.9, 178.4, 614.9, 194.4, 598.9)
        ..close()
        ..moveTo(880.7, 476.1)
        ..lineTo(778.8, 578)
        ..lineTo(698.7, 497.9)
        ..cubicTo(682.8, 482, 656.7, 482, 640.8, 497.9)
        ..cubicTo(624.9, 513.8, 624.9, 539.9, 640.8, 555.8)
        ..lineTo(720.9, 635.9)
        ..lineTo(634, 722.9)
        ..lineTo(553.9, 642.8)
        ..cubicTo(538, 626.9, 511.9, 626.9, 496, 642.8)
        ..cubicTo(480.1, 658.7, 480.1, 684.8, 496, 700.7)
        ..lineTo(576.1, 780.8)
        ..lineTo(476.2, 880.7)
        ..cubicTo(460.3, 896.6, 434.2, 896.6, 418.3, 880.7)
        ..lineTo(294.6, 757.1)
        ..lineTo(757.1, 294.6)
        ..lineTo(880.7, 418.2)
        ..cubicTo(896.6, 434.1, 896.6, 460.2, 880.7, 476.1)
        ..close()
    ],
    DentalAction.restore: [
      Path()
        ..moveTo(217.778, 361.976)
        ..cubicTo(219.215, 358.511, 219.572, 348.766, 219.572, 348.766)
        ..lineTo(219.572, 273.675)
        ..lineTo(595.728, 273.675)
        ..cubicTo(645.786, 273.675, 686.51, 314.4, 686.51, 364.456)
        ..cubicTo(686.51, 387.872, 677.597, 409.246, 662.987, 425.365)
        ..arcToPoint(const Offset(742.661, 447.408),
            radius: const Radius.elliptical(258.321, 258.321),
            rotation: 0,
            largeArc: false,
            clockwise: true)
        ..cubicTo(756.554, 422.896, 764.499, 394.589, 764.499, 364.457)
        ..cubicTo(764.499, 271.397, 688.789, 195.687, 595.728, 195.687)
        ..lineTo(219.572, 195.687)
        ..lineTo(219.572, 124.438)
        ..cubicTo(219.572, 124.438, 219.583, 113.532, 217.778, 109.179)
        ..cubicTo(212.408, 96.214, 193.559, 95.669, 183.635, 105.593)
        ..lineTo(72.515, 216.713)
        ..cubicTo(62.591, 226.636, 62.591, 242.726, 72.514, 252.648)
        ..lineTo(183.634, 363.77)
        ..cubicTo(193.558, 373.693, 212.407, 374.941, 217.778, 361.976)
        ..close()
        ..moveTo(254.539, 714.793)
        ..cubicTo(204.481, 714.793, 163.757, 674.068, 163.757, 624.011)
        ..cubicTo(163.757, 573.954, 204.482, 533.229, 254.539, 533.229)
        ..lineTo(422.283, 533.229)
        ..cubicTo(445.16, 501.088, 475.205, 474.279, 510.252, 455.238)
        ..lineTo(254.54, 455.238)
        ..cubicTo(161.479, 455.238, 85.769, 530.948, 85.769, 624.009)
        ..cubicTo(85.769, 717.07, 161.48, 792.78, 254.54, 792.78)
        ..lineTo(397.983, 792.78)
        ..cubicTo(386.854, 768.635, 379.306, 742.426, 376.027, 714.794)
        ..lineTo(254.539, 714.794)
        ..close(),
      Path()
        ..moveTo(911.736, 868.728)
        ..lineTo(823.407, 799.213)
        ..cubicTo(845.329, 762.3, 856.844, 718.671, 854.163, 672.592)
        ..cubicTo(846.93, 549.76, 741.54, 456.006, 618.676, 463.204)
        ..cubicTo(495.838, 470.417, 402.089, 575.828, 409.302, 698.665)
        ..cubicTo(416.515, 821.503, 521.926, 915.252, 644.722, 908.05)
        ..cubicTo(693.174, 905.211, 737.087, 887.088, 772.076, 858.654)
        ..lineTo(858, 926.228)
        ..cubicTo(866.142, 933.124, 876.509, 936.108, 886.673, 935.404)
        ..arcToPoint(const Offset(914.333, 922.333),
            radius: const Radius.elliptical(41.365, 41.365),
            rotation: 0,
            largeArc: false,
            clockwise: false)
        ..cubicTo(929.114, 906.456, 927.995, 882.421, 911.736, 868.728)
        ..close()
        ..moveTo(640.271, 832.15)
        ..cubicTo(559.359, 836.874, 489.91, 775.144, 485.182, 694.214)
        ..cubicTo(480.454, 613.285, 542.206, 543.849, 623.113, 539.108)
        ..cubicTo(704.043, 534.38, 773.474, 596.115, 778.219, 677.039)
        ..cubicTo(782.948, 757.969, 721.214, 827.4, 640.271, 832.15)
        ..close()
    ],
  };
  static const centers = <DentalAction, Offset>{
    DentalAction.fit: Offset(512, 512),
    DentalAction.capture: Offset(512.000030518, 533.341461182),
    DentalAction.clear: Offset(512.025009155, 512.024963379),
    DentalAction.restore: Offset(494.894012451, 517.118614197),
  };
  @override
  void paint(Canvas canvas, Size size) {
    final center = centers[action]!;
    canvas.save();
    canvas.translate(size.width / 2, size.height / 2);
    canvas.scale(size.width / 1024, size.height / 1024);
    canvas.translate(-center.dx, -center.dy);
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;
    for (final shape in shapes[action]!) {
      canvas.drawPath(shape, paint);
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant _DentalActionPainter old) =>
      old.action != action || old.color != color;
}
