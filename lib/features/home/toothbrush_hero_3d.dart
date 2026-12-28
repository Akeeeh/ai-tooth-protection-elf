import 'package:flutter/material.dart';
import '../../app/app_theme.dart';
import '../models/model_bridge.dart';
import '../models/model_surface.dart';

/// Local brush visualization only; the parent page owns all care data and UI.
class ToothbrushHero3D extends StatefulWidget {
  const ToothbrushHero3D(
      {super.key, this.height = 320, this.swipeOnly = false});
  final bool swipeOnly;
  final double height;

  @override
  State<ToothbrushHero3D> createState() => _ToothbrushHero3DState();
}

class _ToothbrushHero3DState extends State<ToothbrushHero3D> {
  final controller = ModelController();

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ClipRRect(
      borderRadius: BorderRadius.circular(CareTokens.large),
      child: SizedBox(
          height: widget.height,
          child: ModelSurface(
              dental: false,
              snapshotId: widget.swipeOnly ? 'home-brush' : '',
              controller: controller)));
}
