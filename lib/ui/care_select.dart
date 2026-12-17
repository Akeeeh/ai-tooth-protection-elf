import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../app/app_theme.dart';
import '../l10n/care_localizations.dart';
import '../l10n/localized_text.dart';
import 'components.dart' show Pressable;

/// Native branded selection, sharing the approved HTML menu colors and dimensions.
class CareSelect<T> extends StatefulWidget {
  const CareSelect(
      {super.key,
      this.value,
      required this.items,
      required this.onChanged,
      this.decoration = const InputDecoration(),
      this.selectedItemBuilder,
      this.isExpanded = true});
  final T? value;
  final List<DropdownMenuItem<T>> items;
  final ValueChanged<T?>? onChanged;
  final InputDecoration decoration;
  final List<Widget> Function(BuildContext)? selectedItemBuilder;
  final bool isExpanded;
  @override
  State<CareSelect<T>> createState() => _CareSelectState<T>();
}

class _CareSelectState<T> extends State<CareSelect<T>> {
  bool open = false;
  final focus = FocusNode();
  Future<void> choose() async {
    if (open || widget.onChanged == null) return;
    final box = context.findRenderObject()! as RenderBox;
    final rect = box.localToGlobal(Offset.zero) & box.size;
    setState(() => open = true);
    final result = await Navigator.of(context).push<T>(_CareSelectRoute<T>(
        anchor: rect,
        items: widget.items,
        value: widget.value,
        label: context.tr(widget.decoration.labelText ?? ''),
        tokens: context.care));
    if (!mounted) return;
    setState(() => open = false);
    focus.requestFocus();
    if (result != null && result != widget.value) {
      widget.onChanged?.call(result);
    }
  }

  @override
  void dispose() {
    focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final c = context.care,
        index = widget.items.indexWhere((item) => item.value == widget.value);
    final selected = index < 0
        ? const CareText('请选择')
        : widget.selectedItemBuilder?.call(context)[index] ??
            widget.items[index].child;
    final label = widget.decoration.labelText;
    return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        mainAxisSize: MainAxisSize.min,
        children: [
          if (label != null) ...[
            CareText(label, style: Theme.of(context).textTheme.bodySmall),
            const SizedBox(height: CareTokens.small)
          ],
          Focus(
              focusNode: focus,
              child: Semantics(
                  button: true,
                  enabled: widget.onChanged != null,
                  label: label == null ? null : context.tr(label),
                  expanded: open,
                  child: Pressable(
                      key: const ValueKey('select-trigger'),
                      onPressed: widget.onChanged == null ? null : choose,
                      child: Container(
                          constraints: const BoxConstraints(
                              minHeight: CareTokens.selectHeight),
                          padding: const EdgeInsets.symmetric(
                              horizontal: CareTokens.gap,
                              vertical: CareTokens.small),
                          decoration: BoxDecoration(
                              color: c.surface,
                              borderRadius: BorderRadius.circular(
                                  CareTokens.selectRadius),
                              border: Border.all(
                                  color: open ? c.deep : c.line,
                                  width: open ? 2 : 1)),
                          child: Row(children: [
                            Expanded(child: selected),
                            const SizedBox(width: CareTokens.small),
                            Icon(
                                open
                                    ? Icons.keyboard_arrow_up
                                    : Icons.keyboard_arrow_down,
                                size: CareTokens.sectionSize,
                                color: c.deep)
                          ]))))),
        ]);
  }
}

class _CareSelectRoute<T> extends PopupRoute<T> {
  _CareSelectRoute(
      {required this.anchor,
      required this.items,
      required this.value,
      required this.label,
      required this.tokens});
  final Rect anchor;
  final List<DropdownMenuItem<T>> items;
  final T? value;
  final String label;
  final CareTokens tokens;
  @override
  Color? get barrierColor => tokens.clear;
  @override
  bool get barrierDismissible => true;
  @override
  String? get barrierLabel => label;
  @override
  Duration get transitionDuration => CareTokens.pressDuration;
  @override
  Widget buildPage(BuildContext context, Animation<double> animation,
          Animation<double> secondaryAnimation) =>
      _CareSelectMenu<T>(route: this);
}

class _CareSelectMenu<T> extends StatefulWidget {
  const _CareSelectMenu({required this.route});
  final _CareSelectRoute<T> route;
  @override
  State<_CareSelectMenu<T>> createState() => _CareSelectMenuState<T>();
}

class _CareSelectMenuState<T> extends State<_CareSelectMenu<T>> {
  late int highlighted;
  final scroll = ScrollController();
  @override
  void initState() {
    super.initState();
    highlighted = math.max(
        0,
        widget.route.items
            .indexWhere((item) => item.value == widget.route.value));
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (scroll.hasClients) {
        scroll.jumpTo(math.min(scroll.position.maxScrollExtent,
            highlighted * CareTokens.selectRowHeight));
      }
    });
  }

  void move(int value) {
    final enabled = [
      for (var index = 0; index < widget.route.items.length; index++)
        if (widget.route.items[index].enabled) index
    ];
    if (enabled.isEmpty) return;
    var next = value.clamp(enabled.first, enabled.last);
    while (!widget.route.items[next].enabled) {
      next += value > highlighted ? 1 : -1;
    }
    setState(() => highlighted = next);
    if (scroll.hasClients) {
      scroll.animateTo(
          (next * CareTokens.selectRowHeight)
              .clamp(0, scroll.position.maxScrollExtent)
              .toDouble(),
          duration: CareTokens.pressDuration,
          curve: Curves.easeOut);
    }
  }

  KeyEventResult key(FocusNode node, KeyEvent event) {
    if (event is! KeyDownEvent) return KeyEventResult.ignored;
    final key = event.logicalKey;
    if (key == LogicalKeyboardKey.escape || key == LogicalKeyboardKey.tab) {
      Navigator.pop(context);
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.arrowDown) {
      move(highlighted + 1);
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.arrowUp) {
      move(highlighted - 1);
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.home) {
      move(0);
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.end) {
      move(widget.route.items.length - 1);
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.enter || key == LogicalKeyboardKey.space) {
      if (widget.route.items[highlighted].enabled) {
        Navigator.pop(context, widget.route.items[highlighted].value);
      }
      return KeyEventResult.handled;
    }
    return KeyEventResult.ignored;
  }

  @override
  void dispose() {
    scroll.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final c = widget.route.tokens,
        media = MediaQuery.of(context),
        anchor = widget.route.anchor;
    final edge = CareTokens.selectEdgeInset, screen = media.size;
    final width =
        math.min(math.max(anchor.width, 184.0), screen.width - edge * 2);
    final below = screen.height -
        media.padding.bottom -
        media.viewInsets.bottom -
        anchor.bottom -
        CareTokens.small -
        edge;
    final above = anchor.top - media.padding.top - CareTokens.small - edge;
    final up = below < 180 && above > below;
    final height = math.max(
        CareTokens.selectRowHeight,
        math.min(
            widget.route.items.length * CareTokens.selectRowHeight +
                CareTokens.selectPadding * 2,
            math.min(CareTokens.selectMenuHeight, up ? above : below)));
    final left =
        anchor.left.clamp(edge, math.max(edge, screen.width - width - edge));
    final top = up
        ? anchor.top - CareTokens.small - height
        : anchor.bottom + CareTokens.small;
    final list = ListView.builder(
        controller: scroll,
        padding: EdgeInsets.zero,
        itemCount: widget.route.items.length,
        itemBuilder: (context, index) {
          final item = widget.route.items[index],
              selected = item.value == widget.route.value;
          return Semantics(
              selected: selected,
              enabled: item.enabled,
              child: Pressable(
                  key: ValueKey('select-option-${item.value}'),
                  onPressed: !item.enabled
                      ? null
                      : () => Navigator.pop(context, item.value),
                  child: Container(
                      constraints: const BoxConstraints(
                          minHeight: CareTokens.selectRowHeight),
                      padding: const EdgeInsets.symmetric(
                          horizontal: CareTokens.selectEdgeInset,
                          vertical: CareTokens.small),
                      decoration: BoxDecoration(
                          color: selected
                              ? c.mint
                              : highlighted == index
                                  ? c.selectHover
                                  : c.clear,
                          borderRadius: BorderRadius.circular(
                              CareTokens.selectRowRadius)),
                      child: Row(children: [
                        Expanded(child: item.child),
                        const SizedBox(width: CareTokens.gap),
                        if (selected)
                          Icon(Icons.check_rounded,
                              size: CareTokens.sectionSize, color: c.green)
                      ]))));
        });
    final panel = Container(
        padding: const EdgeInsets.all(CareTokens.selectPadding),
        decoration: BoxDecoration(
            color: c.surface,
            borderRadius: BorderRadius.circular(CareTokens.selectMenuRadius),
            border: Border.all(color: c.selectEdge),
            boxShadow: [
              BoxShadow(
                  color: c.selectShadow,
                  blurRadius: CareTokens.selectShadowBlur,
                  offset: const Offset(0, CareTokens.selectEdgeInset))
            ]),
        child: list);
    return Material(
        type: MaterialType.transparency,
        child: Stack(children: [
          Positioned(
              left: left.toDouble(),
              top: math.max(edge, top).toDouble(),
              width: width.toDouble(),
              height: height.toDouble(),
              child: Focus(
                  autofocus: true,
                  onKeyEvent: key,
                  child: Semantics(
                      container: true,
                      explicitChildNodes: true,
                      label: widget.route.label,
                      child: panel)))
        ]));
  }
}
