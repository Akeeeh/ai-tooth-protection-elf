import '../l10n/localized_text.dart';
import '../ui/care_select.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../app/app_theme.dart';
import '../data/mock_repository.dart';
import '../data/models.dart';

class MemberSwitch extends ConsumerWidget {
  const MemberSwitch({super.key, required this.compact});
  final bool compact;
  @override
  Widget build(BuildContext context, WidgetRef ref) => SizedBox(
      width: compact ? 132 : 160,
      child: CareSelect<String>(
          key: const ValueKey('member-switch'),
          value: ref.watch(memberIdProvider),
          selectedItemBuilder: (context) => [
                for (final m in ref.watch(householdProvider))
                  _MemberLabel(member: m, compact: compact)
              ],
          items: [
            for (final m in ref.watch(householdProvider))
              DropdownMenuItem(value: m.id, child: CareText(m.name))
          ],
          onChanged: (id) {
            if (id != null) ref.read(memberIdProvider.notifier).state = id;
          }));
}

class _MemberLabel extends StatelessWidget {
  const _MemberLabel({required this.member, required this.compact});
  final FamilyMember member;
  final bool compact;
  @override
  Widget build(BuildContext context) => Row(children: [
        ExcludeSemantics(
            child: Container(
          key: ValueKey('member-avatar-${member.id}'),
          width: compact ? 30 : 33,
          height: compact ? 30 : 33,
          alignment: Alignment.center,
          decoration:
              BoxDecoration(color: context.care.avatar, shape: BoxShape.circle),
          child: CareText(member.name.characters.last,
              style: TextStyle(
                  fontSize: CareTokens.captionSize,
                  fontWeight: FontWeight.w600,
                  color: context.care.deep)),
        )),
        const SizedBox(width: 10),
        Expanded(
            child: CareText(member.name,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                    fontSize: CareTokens.captionSize,
                    fontWeight: FontWeight.w500,
                    color: context.care.ink))),
      ]);
}
