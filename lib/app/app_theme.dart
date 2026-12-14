import 'package:flutter/material.dart';

/// Direct mapping of the approved CSS Design System.
@immutable
class CareTokens extends ThemeExtension<CareTokens> {
  const CareTokens();
  Color get green => const Color(0xff3f7d58);
  Color get deep => const Color(0xff2c5e40);
  Color get mint => const Color(0xffe8f5ea);
  Color get productBackdrop => const Color(0xfff1f8f2);
  Color get avatar => const Color(0xffe8f2eb);
  Color get background => const Color(0xfff8fbf8);
  Color get surface => const Color(0xffffffff);
  Color get ink => const Color(0xff1f2b24);
  Color get muted => const Color(0xff7a8a80);
  Color get line => const Color(0xffe6eee8);
  Color get plaque => const Color(0xffa32178);
  Color get clear => const Color(0x00000000);
  Color get shadow => const Color(0x1a000000);
  static const gap = 16.0, small = 8.0, large = 24.0, controlRadius = 40.0;
  static const dentalControlCompact = 56.0, dentalControlExpanded = 60.0;
  static const dentalViewportCompact = 310.0, dentalViewportExpanded = 370.0;
  static const dentalActionSize = 44.0, dentalActionIconSize = 22.0;
  static const dentalResetSize = 48.0, dentalResetInset = 12.0;
  static const pressDuration = Duration(milliseconds: 160);
  @override
  CareTokens copyWith() => this;
  @override
  CareTokens lerp(covariant CareTokens? other, double t) => this;
}

extension CareTheme on BuildContext {
  CareTokens get care => Theme.of(this).extension<CareTokens>()!;
}

abstract final class AppTheme {
  static ThemeData get light {
    const c = CareTokens();
    return ThemeData(
      useMaterial3: false,
      extensions: const [c],
      fontFamily: 'Microsoft YaHei',
      fontFamilyFallback: const [
        'PingFang SC',
        'Noto Sans CJK SC',
        'sans-serif'
      ],
      scaffoldBackgroundColor: c.background,
      primaryColor: c.green,
      colorScheme: ColorScheme.light(
          primary: c.green,
          secondary: c.deep,
          surface: c.surface,
          onSurface: c.ink),
      splashFactory: NoSplash.splashFactory,
      splashColor: c.clear,
      highlightColor: c.clear,
      hoverColor: c.clear,
      textTheme: TextTheme(
          bodyMedium: TextStyle(fontSize: 14, height: 1.65, color: c.ink),
          bodySmall: TextStyle(fontSize: 12, height: 1.6, color: c.muted),
          titleLarge: TextStyle(
              fontSize: 28,
              fontWeight: FontWeight.w500,
              height: 1.3,
              color: c.ink),
          titleMedium: TextStyle(
              fontSize: 16, fontWeight: FontWeight.w500, color: c.ink)),
      inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: c.surface.withOpacity(.6),
          contentPadding: const EdgeInsets.all(CareTokens.gap),
          border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(CareTokens.gap),
              borderSide: BorderSide(color: c.line)),
          enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(CareTokens.gap),
              borderSide: BorderSide(color: c.line)),
          focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(CareTokens.gap),
              borderSide: BorderSide(color: c.green, width: 2))),
    );
  }
}
