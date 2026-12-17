import '../l10n/localized_text.dart';
import 'package:flutter/material.dart';
import '../app/app_theme.dart';
import 'components.dart';
import 'dental_action_icon.dart';

BoxDecoration dentalActionDecoration(BuildContext context,
        {bool circle = true}) =>
    BoxDecoration(
      color: context.care.surface,
      shape: circle ? BoxShape.circle : BoxShape.rectangle,
      borderRadius: circle ? null : BorderRadius.circular(40),
      border: Border.all(color: context.care.line),
      boxShadow: const [
        BoxShadow(
            color: Color(0x142c5e40), blurRadius: 12, offset: Offset(0, 3))
      ],
    );

/// Same 44px circle and centered 22px user vector as the HTML toolbar.
class DentalActionButton extends StatelessWidget {
  const DentalActionButton(this.action, {super.key, this.onPressed});
  final DentalAction action;
  final VoidCallback? onPressed;

  String get label => switch (action) {
        DentalAction.capture => '截图预览',
        DentalAction.clear => '清除当前显示',
        DentalAction.restore => '恢复记录',
        DentalAction.fit => '适应尺寸',
      };

  @override
  Widget build(BuildContext context) => CareTooltip(
      message: label,
      excludeFromSemantics: true,
      child: Opacity(
          opacity: onPressed == null ? .5 : 1,
          child: Pressable(
              label: label,
              onPressed: onPressed,
              child: Container(
                  width: CareTokens.dentalActionSize,
                  height: CareTokens.dentalActionSize,
                  decoration: dentalActionDecoration(context),
                  child: Center(child: DentalActionVectorIcon(action))))));
}

class DentalActionRow extends StatelessWidget {
  const DentalActionRow(
      {super.key, required this.actions, required this.onView});
  final Map<DentalAction, VoidCallback?> actions;
  final VoidCallback onView;
  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, c) {
        final gap = c.maxWidth < 300 ? 4.0 : 8.0;
        return SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            clipBehavior: Clip.none,
            child: Row(mainAxisSize: MainAxisSize.min, children: [
              for (final action in DentalAction.values) ...[
                DentalActionButton(action,
                    key: ValueKey('dental-${action.name}'),
                    onPressed: actions[action]),
                SizedBox(width: gap),
              ],
              Pressable(
                  label: '查看截图',
                  onPressed: onView,
                  child: Container(
                    key: const ValueKey('dental-view-captures'),
                    constraints: const BoxConstraints(minHeight: 44),
                    padding: const EdgeInsets.symmetric(
                        horizontal: 10, vertical: 10),
                    decoration: dentalActionDecoration(context, circle: false),
                    child: CareText('查看截图',
                        maxLines: 1,
                        softWrap: false,
                        style: TextStyle(
                            fontSize: CareTokens.captionSize,
                            height: 1.4,
                            fontWeight: FontWeight.w400,
                            color: context.care.green)),
                  )),
            ]));
      });
}
