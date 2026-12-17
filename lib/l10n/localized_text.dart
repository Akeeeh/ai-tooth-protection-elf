import 'package:flutter/material.dart';
import 'care_localizations.dart';

/// Const-friendly native text binding. User-entered chat and legal source text use Text directly.
class CareText extends StatelessWidget {
  const CareText(this.data,
      {super.key,
      this.style,
      this.textAlign,
      this.maxLines,
      this.overflow,
      this.softWrap,
      this.textDirection,
      this.semanticsLabel,
      this.textScaleFactor,
      this.strutStyle,
      this.textWidthBasis,
      this.textHeightBehavior});
  final String data;
  final TextStyle? style;
  final TextAlign? textAlign;
  final int? maxLines;
  final TextOverflow? overflow;
  final bool? softWrap;
  final TextDirection? textDirection;
  final String? semanticsLabel;
  final double? textScaleFactor;
  final StrutStyle? strutStyle;
  final TextWidthBasis? textWidthBasis;
  final TextHeightBehavior? textHeightBehavior;
  @override
  Widget build(BuildContext context) => Text(context.tr(data),
      style: style,
      textAlign: textAlign,
      maxLines: maxLines,
      overflow: overflow,
      softWrap: softWrap,
      textDirection: textDirection,
      semanticsLabel:
          semanticsLabel == null ? null : context.tr(semanticsLabel!),
      textScaler:
          textScaleFactor == null ? null : TextScaler.linear(textScaleFactor!),
      strutStyle: strutStyle,
      textWidthBasis: textWidthBasis,
      textHeightBehavior: textHeightBehavior);
}

InputDecoration careInputDecoration(BuildContext context,
        {String? labelText,
        String? hintText,
        String? helperText,
        String? errorText,
        bool? isDense,
        EdgeInsetsGeometry? contentPadding,
        Widget? suffixIcon,
        Widget? prefixIcon}) =>
    InputDecoration(
        labelText: labelText == null ? null : context.tr(labelText),
        hintText: hintText == null ? null : context.tr(hintText),
        helperText: helperText == null ? null : context.tr(helperText),
        errorText: errorText == null ? null : context.tr(errorText),
        isDense: isDense,
        contentPadding: contentPadding,
        suffixIcon: suffixIcon,
        prefixIcon: prefixIcon);

class CareTooltip extends StatelessWidget {
  const CareTooltip(
      {super.key,
      required this.message,
      required this.child,
      this.excludeFromSemantics = false,
      this.preferBelow = true});
  final String message;
  final Widget child;
  final bool excludeFromSemantics, preferBelow;
  @override
  Widget build(BuildContext context) => Tooltip(
      message: context.tr(message),
      excludeFromSemantics: excludeFromSemantics,
      preferBelow: preferBelow,
      child: child);
}
