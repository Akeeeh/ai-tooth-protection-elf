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
  Color get ink => const Color(0xff333333);
  Color get muted => const Color(0xff5f6b63);
  Color get line => const Color(0xffe6eee8);
  Color get plaque => const Color(0xffa32178);
  Color get clear => const Color(0x00000000);
  Color get shadow => const Color(0x1a000000);
  Color get selectHover => const Color(0xfff0f7f2);
  Color get selectEdge => const Color(0xffdce8df);
  Color get selectShadow => const Color(0x242c5e40);
  Color get onDark => const Color(0xffffffff);
  static const fontFamily = 'NotoSansSC';
  static const fontSerif = 'NotoSerif';
  static const titleDesktop = 48.0, titleCompact = 24.0, dataSize = 36.0;
  static const sectionSize = 18.0, bodySize = 14.0, captionSize = 12.0;
  static const noteSize = 13.0, tabSize = 11.0, iconStroke = 1.5;
  static const bodyHeight = 1.6, controlHeight = 1.4, titleHeight = 1.15;
  static const selectHeight = 46.0, selectRowHeight = 44.0, selectRadius = 16.0;
  static const selectMenuRadius = 20.0,
      selectMenuHeight = 320.0,
      selectEdgeInset = 12.0;
  static const selectPadding = 6.0,
      selectRowRadius = 13.0,
      selectShadowBlur = 36.0;
  static const headerGapCompact = 12.0, headerGapExpanded = 16.0;
  static const assistantBreakpoint = 1000.0, assistantCompactWidth = 600.0;
  static const assistantContextWidth = 270.0, assistantBubbleWidth = 560.0;
  static const assistantChatCompact = 250.0, assistantChatExpanded = 360.0;
  static const assistantSummaryActionWidth = 132.0;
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
  static ThemeData get light => forLanguage('zh');
  static ThemeData forLanguage(String language) {
    const c = CareTokens();
    return ThemeData(
      useMaterial3: false,
      extensions: const [c],
      fontFamily: CareTokens.fontFamily,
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
          bodyLarge: TextStyle(
              fontSize: CareTokens.bodySize,
              height: CareTokens.bodyHeight,
              color: c.ink),
          bodyMedium: TextStyle(
              fontSize: CareTokens.bodySize,
              height: CareTokens.bodyHeight,
              color: c.ink),
          bodySmall: TextStyle(
              fontSize: CareTokens.captionSize,
              height: CareTokens.bodyHeight,
              color: c.muted),
          titleLarge: TextStyle(
              fontSize: CareTokens.titleCompact,
              fontWeight: FontWeight.w400,
              height: CareTokens.titleHeight,
              color: c.ink),
          titleMedium: TextStyle(
              fontSize: CareTokens.sectionSize,
              fontWeight: FontWeight.w500,
              height: CareTokens.controlHeight,
              color: c.ink),
          labelLarge: TextStyle(
              fontSize: CareTokens.captionSize,
              height: CareTokens.controlHeight,
              color: c.ink)),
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
