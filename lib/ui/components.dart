import '../l10n/localized_text.dart';
import '../l10n/care_localizations.dart';
import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../app/app_theme.dart';

enum WindowSizeClass {
  compact,
  medium,
  expanded;

  static WindowSizeClass of(double width) => width < 720
      ? compact
      : width < 1200
          ? medium
          : expanded;
}

class Pressable extends StatefulWidget {
  const Pressable({super.key, required this.child, this.onPressed, this.label});
  final Widget child;
  final VoidCallback? onPressed;
  final String? label;
  @override
  State<Pressable> createState() => _PressableState();
}

class _PressableState extends State<Pressable> {
  bool down = false, focus = false;
  @override
  Widget build(BuildContext context) => Semantics(
      button: true,
      excludeSemantics: widget.label != null,
      enabled: widget.onPressed != null,
      label: widget.label == null ? null : context.tr(widget.label!),
      onTap: widget.onPressed,
      child: FocusableActionDetector(
          enabled: widget.onPressed != null,
          onShowFocusHighlight: (v) => setState(() => focus = v),
          mouseCursor: widget.onPressed == null
              ? SystemMouseCursors.basic
              : SystemMouseCursors.click,
          shortcuts: const {
            SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
            SingleActivator(LogicalKeyboardKey.space): ActivateIntent()
          },
          actions: {
            ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) {
              widget.onPressed?.call();
              return null;
            })
          },
          child: GestureDetector(
              excludeFromSemantics: true,
              behavior: HitTestBehavior.opaque,
              onTap: widget.onPressed,
              onTapDown: widget.onPressed == null
                  ? null
                  : (_) => setState(() => down = true),
              onTapUp: (_) => setState(() => down = false),
              onTapCancel: () => setState(() => down = false),
              child: AnimatedScale(
                  scale: down && !MediaQuery.disableAnimationsOf(context)
                      ? .95
                      : 1,
                  duration: MediaQuery.disableAnimationsOf(context)
                      ? Duration.zero
                      : CareTokens.pressDuration,
                  child: DecoratedBox(
                      decoration: BoxDecoration(
                          borderRadius:
                              BorderRadius.circular(CareTokens.controlRadius),
                          border: focus
                              ? Border.all(color: context.care.green, width: 2)
                              : null),
                      child: widget.child)))));
}

class CareButton extends StatelessWidget {
  const CareButton(this.text,
      {super.key,
      this.onPressed,
      this.primary = false,
      this.icon,
      this.compact = false});
  final String text;
  final VoidCallback? onPressed;
  final bool primary, compact;
  final IconData? icon;
  @override
  Widget build(BuildContext context) {
    final c = context.care, fg = primary ? c.surface : c.green;
    return Opacity(
        opacity: onPressed == null ? .5 : 1,
        child: Pressable(
            key: ValueKey('press-$text'),
            label: text,
            onPressed: onPressed,
            child: Container(
                constraints: const BoxConstraints(minHeight: 44),
                padding: EdgeInsets.symmetric(
                    horizontal: compact ? 12 : 20, vertical: 12),
                decoration: BoxDecoration(
                    color: primary ? c.green : c.surface.withOpacity(.7),
                    borderRadius:
                        BorderRadius.circular(CareTokens.controlRadius),
                    border: Border.all(color: primary ? c.green : c.line)),
                child: Row(
                    mainAxisSize: MainAxisSize.min,
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      if (icon != null) ...[
                        Icon(icon, size: 20, color: fg),
                        const SizedBox(width: 8)
                      ],
                      Flexible(
                          child: CareText(text,
                              style: TextStyle(
                                  color: fg,
                                  fontSize: CareTokens.captionSize,
                                  fontWeight: FontWeight.w400),
                              textAlign: TextAlign.center))
                    ]))));
  }
}

class GlassCard extends StatelessWidget {
  const GlassCard(
      {super.key, required this.child, this.padding = CareTokens.large});
  final Widget child;
  final double padding;
  static const blurEnabled =
      bool.fromEnvironment('ELF_GLASS_BLUR', defaultValue: false);
  @override
  Widget build(BuildContext context) {
    final surface = Container(
        padding: EdgeInsets.all(padding),
        decoration: BoxDecoration(
            color: context.care.surface.withOpacity(blurEnabled ? .64 : .92),
            borderRadius: BorderRadius.circular(CareTokens.large),
            border: Border.all(color: context.care.surface.withOpacity(.7))),
        child: child);
    return Container(
        decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(CareTokens.large),
            boxShadow: [
              BoxShadow(
                  color: context.care.shadow,
                  blurRadius: 32,
                  offset: const Offset(0, 8))
            ]),
        child: ClipRRect(
            borderRadius: BorderRadius.circular(CareTokens.large),
            child: blurEnabled
                ? BackdropFilter(
                    filter: ImageFilter.blur(sigmaX: 14, sigmaY: 14),
                    child: surface)
                : surface));
  }
}

class Pill extends StatelessWidget {
  const Pill(this.text, {super.key});
  final String text;
  @override
  Widget build(BuildContext context) => Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
          color: context.care.mint,
          borderRadius: BorderRadius.circular(CareTokens.controlRadius)),
      child: CareText(text,
          style: TextStyle(
              fontSize: CareTokens.captionSize, color: context.care.deep)));
}

class Notice extends StatelessWidget {
  const Notice(this.text, {super.key});
  final String text;
  @override
  Widget build(BuildContext context) => Container(
      width: double.infinity,
      padding: const EdgeInsets.all(CareTokens.gap),
      decoration: BoxDecoration(
          color: context.care.mint.withOpacity(.65),
          borderRadius: BorderRadius.circular(CareTokens.gap),
          border: Border.all(color: context.care.line)),
      child: CareText(text,
          style: TextStyle(
              color: context.care.deep,
              fontSize: CareTokens.captionSize,
              height: 1.7)));
}

class PageHeading extends StatelessWidget {
  const PageHeading(this.title, this.subtitle, {super.key});
  final String title, subtitle;
  @override
  Widget build(BuildContext context) => LayoutBuilder(
      builder: (context, c) =>
          Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Pill('Demo / 演示数据'),
            const SizedBox(height: 16),
            CareText(title,
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    fontSize: c.maxWidth < 700
                        ? CareTokens.titleCompact
                        : CareTokens.titleDesktop,
                    fontFamily: CareLocalizations.languageOf(context) == 'en'
                        ? CareTokens.fontSerif
                        : CareTokens.fontFamily,
                    fontWeight: FontWeight.w400,
                    height: CareTokens.titleHeight)),
            const SizedBox(height: 8),
            CareText(subtitle, style: Theme.of(context).textTheme.bodySmall)
          ]));
}

class StackGap extends StatelessWidget {
  const StackGap(
      {super.key, required this.children, this.gap = CareTokens.large});
  final List<Widget> children;
  final double gap;
  @override
  Widget build(BuildContext context) =>
      Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        for (final e in children.asMap().entries) ...[
          if (e.key > 0) SizedBox(height: gap),
          e.value
        ]
      ]);
}

class AdaptiveGrid extends StatelessWidget {
  const AdaptiveGrid({super.key, required this.children, this.columns = 2});
  final List<Widget> children;
  final int columns;
  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, c) {
        final count = c.maxWidth < 600
            ? 1
            : c.maxWidth < 950
                ? 2
                : columns;
        final width = (c.maxWidth - (count - 1) * CareTokens.gap) / count;
        return Wrap(
            spacing: CareTokens.gap,
            runSpacing: CareTokens.gap,
            children:
                children.map((w) => SizedBox(width: width, child: w)).toList());
      });
}

class SectionCard extends StatelessWidget {
  const SectionCard(this.title, {super.key, required this.child, this.action});
  final String title;
  final Widget child;
  final Widget? action;
  @override
  Widget build(BuildContext context) => GlassCard(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(children: [
          Expanded(
              child: CareText(title,
                  style: Theme.of(context).textTheme.titleMedium)),
          if (action != null) action!
        ]),
        const SizedBox(height: 16),
        child
      ]));
}

class Metric extends StatelessWidget {
  const Metric(this.value, this.caption, {super.key});
  final String value, caption;
  @override
  Widget build(BuildContext context) =>
      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        CareText(value,
            style: TextStyle(
                fontSize: CareTokens.dataSize,
                height: 1.25,
                color: context.care.green,
                fontWeight: FontWeight.w700)),
        const SizedBox(height: 8),
        CareText(caption, style: Theme.of(context).textTheme.bodySmall)
      ]);
}

class CareRow extends StatelessWidget {
  const CareRow(this.title, this.subtitle,
      {super.key, this.icon = Icons.chevron_right_rounded, this.onPressed});
  final String title, subtitle;
  final IconData icon;
  final VoidCallback? onPressed;
  @override
  Widget build(BuildContext context) => Pressable(
      key: ValueKey('row-$title'),
      label: title,
      onPressed: onPressed,
      child: Container(
          padding: const EdgeInsets.symmetric(vertical: 16),
          decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: context.care.line))),
          child: Row(children: [
            Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                    color: context.care.mint,
                    borderRadius: BorderRadius.circular(16)),
                child: Icon(icon, color: context.care.green, size: 22)),
            const SizedBox(width: 16),
            Expanded(
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                  CareText(title),
                  CareText(subtitle,
                      style: Theme.of(context).textTheme.bodySmall)
                ])),
            if (onPressed != null)
              Icon(Icons.chevron_right_rounded, color: context.care.muted)
          ])));
}

Future<void> showCareDialog(BuildContext context, String title, Widget child) {
  return showDialog<void>(
      context: context,
      builder: (context) => Dialog(
            backgroundColor: context.care.clear,
            insetPadding: const EdgeInsets.all(16),
            child: ConstrainedBox(
              constraints: BoxConstraints(
                  maxWidth: 480,
                  maxHeight: MediaQuery.sizeOf(context).height * .8),
              child: SingleChildScrollView(
                  child: GlassCard(
                      child: StackGap(children: [
                CareText(title, style: Theme.of(context).textTheme.titleMedium),
                child,
                CareButton('关闭', onPressed: () => Navigator.pop(context)),
              ]))),
            ),
          ));
}
