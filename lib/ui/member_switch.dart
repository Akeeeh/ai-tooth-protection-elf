import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../app/app_theme.dart';
import '../data/mock_repository.dart';
import '../data/models.dart';
import 'care_icon.dart';

class MemberSwitch extends ConsumerWidget {
  const MemberSwitch({super.key, required this.compact});
  final bool compact;
  @override
  Widget build(BuildContext context, WidgetRef ref) => SizedBox(
      width: compact ? 86 : 91,
      child: DropdownButtonHideUnderline(
          child: DropdownButton<String>(
        key: const ValueKey('member-switch'),
        value: ref.watch(memberIdProvider),
        isExpanded: true,
        icon: CareIcon(CareGlyph.chevronDown,
            size: compact ? 12 : 14, color: context.care.ink),
        borderRadius: BorderRadius.circular(CareTokens.large),
        dropdownColor: context.care.surface,
        menuMaxHeight: 240,
        selectedItemBuilder: (context) => [
          for (final m in familyMembers)
            _MemberLabel(member: m, compact: compact),
        ],
        items: [
          for (final m in familyMembers)
            DropdownMenuItem(
                value: m.id,
                child: Text(m.name,
                    style: TextStyle(fontSize: 14, color: context.care.ink))),
        ],
        onChanged: (id) {
          if (id != null) ref.read(memberIdProvider.notifier).state = id;
        },
      )));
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
          child: Text(member.name.characters.last,
              style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: context.care.deep)),
        )),
        const SizedBox(width: 10),
        Expanded(
            child: Text(member.name,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w500,
                    color: context.care.ink))),
      ]);
}
