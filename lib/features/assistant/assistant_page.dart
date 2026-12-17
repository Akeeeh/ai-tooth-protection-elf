import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../data/models.dart';
import '../../l10n/care_localizations.dart';
import '../../ui/components.dart';
import 'assistant_controller.dart';
import 'assistant_service.dart';

class AssistantPage extends ConsumerStatefulWidget {
  const AssistantPage({super.key});
  @override
  ConsumerState<AssistantPage> createState() => _AssistantPageState();
}

class _AssistantPageState extends ConsumerState<AssistantPage> {
  final input = TextEditingController(), chatScroll = ScrollController();
  final focus = FocusNode();
  String? memberId;
  int _messageCount = 0;
  @override
  void dispose() {
    input.dispose();
    chatScroll.dispose();
    focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final member = ref.watch(memberProvider),
        controller = ref.watch(assistantControllerProvider);
    final rows = ref.watch(memberRecordsProvider),
        session = controller.session(member.id);
    final language = ref.watch(languageProvider),
        latest = rows.valueOrNull?.firstOrNull;
    final data = AssistantContext(
        memberId: member.id,
        name: member.name,
        age: member.age,
        count: rows.valueOrNull?.length ?? 0,
        latest: latest == null
            ? '—'
            : '${dateLabel(latest.time)} ${latest.time.hour.toString().padLeft(2, '0')}:${latest.time.minute.toString().padLeft(2, '0')}',
        observed: latest?.known ?? 0,
        total: latest?.dentition?.inventory.length ?? member.inventory.length,
        coverage: percent(latest?.average));
    t(String key, [Map<String, String> args = const {}]) =>
        CareLocalizations.message(context, key, args);
    if (memberId != member.id || input.text != session.draft) {
      memberId = member.id;
      input.value = TextEditingValue(
          text: session.draft,
          selection: TextSelection.collapsed(offset: session.draft.length));
    }
    if (_messageCount != session.messages.length) {
      _messageCount = session.messages.length;
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted && chatScroll.hasClients) {
          chatScroll.jumpTo(chatScroll.position.maxScrollExtent);
        }
      });
    }
    final canSend =
        !session.pending && input.text.trim().isNotEmpty && rows.hasValue;
    void send([String? question]) {
      controller.send(question ?? input.text, data, language);
    }

    Widget bubble(String text, String label, {bool user = false}) => Align(
        alignment: user ? Alignment.centerRight : Alignment.centerLeft,
        child: ConstrainedBox(
            constraints:
                const BoxConstraints(maxWidth: CareTokens.assistantBubbleWidth),
            child: Container(
                margin: const EdgeInsets.only(bottom: CareTokens.gap),
                padding: const EdgeInsets.all(CareTokens.gap),
                decoration: BoxDecoration(
                    color: user ? context.care.mint : context.care.background,
                    borderRadius:
                        BorderRadius.circular(CareTokens.selectMenuRadius)),
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(text, style: Theme.of(context).textTheme.bodyMedium),
                      const SizedBox(height: CareTokens.small),
                      Text(label, style: Theme.of(context).textTheme.bodySmall)
                    ]))));
    final contextCard = GlassCard(
        child: StackGap(gap: CareTokens.gap, children: [
      Row(children: [
        CircleAvatar(
            backgroundColor: context.care.mint,
            foregroundColor: context.care.deep,
            child: Text(member.name.characters.last)),
        const SizedBox(width: CareTokens.gap),
        Expanded(
            child:
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(t('assistantCurrentMember'),
              style: Theme.of(context).textTheme.bodySmall),
          Text(member.name, style: Theme.of(context).textTheme.titleMedium)
        ]))
      ]),
      Text(t('assistantStyle'), style: Theme.of(context).textTheme.bodySmall),
      Text(t(member.age < 18 ? 'assistantChildStyle' : 'assistantAdultStyle')),
      Text(t('assistantDataSource'),
          style: Theme.of(context).textTheme.bodySmall),
      Text(rows.hasValue
          ? t('assistantRecordCount', {'count': '${data.count}'})
          : '—'),
      Text(t('assistantLatest'), style: Theme.of(context).textTheme.bodySmall),
      Text(data.count == 0 ? t('assistantNoRecords') : data.latest),
      CareButton(t('assistantClear'),
          key: const ValueKey('assistant-clear'),
          compact: true,
          onPressed: session.pending
              ? null
              : () => showCareDialog(
                  context,
                  t('assistantClearTitle'),
                  StackGap(children: [
                    Text(t('assistantClearBody')),
                    CareButton(context.tr('清空'),
                        key: const ValueKey('assistant-clear-confirm'),
                        onPressed: () {
                      controller.clear(member.id);
                      Navigator.pop(context);
                    })
                  ])))
    ]));
    final compactContext = GlassCard(
        padding: CareTokens.gap,
        child: StackGap(gap: CareTokens.gap, children: [
          Row(children: [
            CircleAvatar(
                backgroundColor: context.care.mint,
                foregroundColor: context.care.deep,
                child: Text(member.name.characters.last)),
            const SizedBox(width: CareTokens.small),
            Expanded(
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                  Text(t('assistantCurrentMember'),
                      style: Theme.of(context).textTheme.bodySmall),
                  Text(member.name,
                      style: Theme.of(context).textTheme.titleMedium)
                ])),
            SizedBox(
                width: CareTokens.assistantSummaryActionWidth,
                child: CareButton(t('assistantClear'),
                    key: const ValueKey('assistant-clear'),
                    compact: true,
                    onPressed: session.pending
                        ? null
                        : () => showCareDialog(
                            context,
                            t('assistantClearTitle'),
                            StackGap(children: [
                              Text(t('assistantClearBody')),
                              CareButton(context.tr('清空'),
                                  key:
                                      const ValueKey('assistant-clear-confirm'),
                                  onPressed: () {
                                controller.clear(member.id);
                                Navigator.pop(context);
                              })
                            ]))))
          ]),
          Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Expanded(
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                  Text(t('assistantStyle'),
                      style: Theme.of(context).textTheme.bodySmall),
                  const SizedBox(height: CareTokens.small),
                  Text(t(member.age < 18
                      ? 'assistantChildStyle'
                      : 'assistantAdultStyle'))
                ])),
            const SizedBox(width: CareTokens.gap),
            Expanded(
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                  Text(t('assistantDataSource'),
                      style: Theme.of(context).textTheme.bodySmall),
                  const SizedBox(height: CareTokens.small),
                  Text(rows.hasValue
                      ? t('assistantRecordCount', {'count': '${data.count}'})
                      : '—')
                ]))
          ])
        ]));
    final main = StackGap(gap: CareTokens.gap, children: [
      Notice(t('assistantDisclaimer')),
      if (rows.isLoading) const Notice('正在读取本地演示记录…'),
      if (rows.hasError)
        CareButton(context.tr('重试读取'),
            onPressed: () => ref.invalidate(recordsProvider)),
      GlassCard(
          child: StackGap(gap: CareTokens.gap, children: [
        Text(t('assistantMockLabel'),
            style: Theme.of(context).textTheme.titleMedium),
        Text(t('assistantSessionNote'),
            style: Theme.of(context).textTheme.bodySmall),
        SizedBox(
            height: MediaQuery.sizeOf(context).width <
                    CareTokens.assistantCompactWidth
                ? CareTokens.assistantChatCompact
                : CareTokens.assistantChatExpanded,
            child: Semantics(
                liveRegion: true,
                label: t('assistantMockLabel'),
                child: ListView(controller: chatScroll, children: [
                  bubble(
                      t(
                          member.age < 18
                              ? 'assistantWelcomeChild'
                              : 'assistantWelcomeAdult',
                          {'name': member.name}),
                      t('assistantGreeting')),
                  for (final message in session.messages)
                    bubble(
                        message.isUser
                            ? message.text!
                            : t(message.key!, message.args),
                        t(message.isUser ? 'assistantUser' : 'assistantReply'),
                        user: message.isUser),
                  if (session.pending)
                    Row(children: [
                      SizedBox(
                          width: CareTokens.sectionSize,
                          height: CareTokens.sectionSize,
                          child: CircularProgressIndicator(
                              strokeWidth: 2, color: context.care.green)),
                      const SizedBox(width: CareTokens.small),
                      Expanded(
                          child: Text(t('assistantTyping'),
                              key: const ValueKey('assistant-loading')))
                    ])
                ]))),
        if (session.failed != null)
          Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(t(session.failed!.errorKey),
                key: const ValueKey('assistant-error')),
            CareButton(t('assistantRetry'),
                key: const ValueKey('assistant-retry'),
                onPressed: () => controller.retry(member.id, language))
          ])
      ])),
      Text(t('assistantFaq'), style: Theme.of(context).textTheme.bodySmall),
      Wrap(spacing: CareTokens.small, runSpacing: CareTokens.small, children: [
        for (final key in [
          'questionPlaque',
          'questionUnknown',
          'questionRecords',
          'questionBrushhead'
        ])
          CareButton(t(key),
              key: ValueKey(key),
              compact: true,
              onPressed:
                  session.pending || !rows.hasValue ? null : () => send(t(key)))
      ]),
      Focus(
          onKeyEvent: (_, event) {
            if (event is KeyDownEvent &&
                event.logicalKey == LogicalKeyboardKey.enter &&
                !HardwareKeyboard.instance.isShiftPressed &&
                input.value.composing.isCollapsed) {
              if (canSend) send();
              return KeyEventResult.handled;
            }
            return KeyEventResult.ignored;
          },
          child: TextField(
              key: const ValueKey('chat-input'),
              controller: input,
              focusNode: focus,
              maxLength: 300,
              minLines: 2,
              maxLines: 4,
              decoration: InputDecoration(
                  labelText: t('assistantInput'),
                  hintText: t('assistantPlaceholder')),
              onChanged: (value) => controller.setDraft(member.id, value))),
      Text(t('assistantInputHint'),
          style: Theme.of(context).textTheme.bodySmall),
      Align(
          alignment: Alignment.centerRight,
          child: CareButton(t('assistantSend'),
              key: const ValueKey('chat-send'),
              primary: true,
              onPressed: canSend ? () => send() : null))
    ]);
    return StackGap(children: [
      PageHeading(
          t('assistantTitle'), t('assistantSubtitle', {'name': member.name})),
      LayoutBuilder(
          builder: (context, constraints) => constraints.maxWidth >=
                  CareTokens.assistantBreakpoint
              ? Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Expanded(child: main),
                  const SizedBox(width: CareTokens.large),
                  SizedBox(
                      width: CareTokens.assistantContextWidth,
                      child: contextCard)
                ])
              : StackGap(children: [compactContext, main]))
    ]);
  }
}
