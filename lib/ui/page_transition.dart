import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../app/app_theme.dart';

/// An opaque stationary surface masks the old route before the new content slides.
/// No opacity/scale compositing of text or native WebViews during navigation.
class CareSlidePage extends CustomTransitionPage<void> {
  CareSlidePage(
      {required super.key, required super.child, this.backwards = false})
      : super(
          opaque: true,
          transitionDuration: const Duration(milliseconds: 220),
          reverseTransitionDuration: const Duration(milliseconds: 180),
          transitionsBuilder: (context, animation, secondaryAnimation, child) {
            final reduced = MediaQuery.disableAnimationsOf(context);
            return ColoredBox(
              color: context.care.background,
              child: ClipRect(
                child: reduced
                    ? child
                    : SlideTransition(
                        position: Tween<Offset>(
                          begin: Offset(backwards ? -1 : 1, 0),
                          end: Offset.zero,
                        ).animate(CurvedAnimation(
                          parent: animation,
                          curve: Curves.easeOutCubic,
                          reverseCurve: Curves.easeInCubic,
                        )),
                        child: child,
                      ),
              ),
            );
          },
        );
  final bool backwards;
}
