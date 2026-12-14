import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../ui/components.dart';

class AssistantPage extends ConsumerStatefulWidget {
  const AssistantPage({super.key});
  @override
  ConsumerState<AssistantPage> createState() => _AssistantPageState();
}

class _AssistantPageState extends ConsumerState<AssistantPage> {
  final input = TextEditingController();
  void send() {
    ref.read(chatProvider.notifier).send(input.text);
    input.clear();
    FocusScope.of(context).unfocus();
  }

  @override
  void dispose() {
    input.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => StackGap(children: [
        PageHeading('关于口腔护理，慢慢聊', '${ref.watch(memberProvider).name}的口腔助手'),
        const Notice('仅供参考，不替代专业牙医检查。当前为固定话术 Demo，未接入真实 AI，不进行诊断。'),
        GlassCard(
            child: StackGap(gap: 16, children: [
          for (final message in ref.watch(chatProvider))
            Align(
                alignment:
                    message.user ? Alignment.centerRight : Alignment.centerLeft,
                child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 600),
                    child: Container(
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                            color: message.user
                                ? context.care.mint
                                : context.care.background,
                            borderRadius: BorderRadius.circular(16)),
                        child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(message.text),
                              const SizedBox(height: 8),
                              Text(message.user ? '本地演示输入' : 'Demo · 预设回复',
                                  style: Theme.of(context).textTheme.bodySmall)
                            ]))))
        ])),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final q in ['怎样理解菌斑覆盖率？', '如何查看未检测牙位？', '刷头什么时候更换？'])
            CareButton(q,
                compact: true,
                onPressed: () => ref.read(chatProvider.notifier).send(q))
        ]),
        TextField(
            key: const ValueKey('chat-input'),
            controller: input,
            maxLength: 300,
            minLines: 1,
            maxLines: 4,
            style: const TextStyle(fontSize: 16),
            decoration: const InputDecoration(
                labelText: '输入护理问题', hintText: '体验固定话术演示…'),
            onSubmitted: (_) => send()),
        CareButton('发送',
            key: const ValueKey('chat-send'), primary: true, onPressed: send),
        Text('回复为预设内容，不读取检测结果，不具备多轮推理能力。切换成员清空本页对话。',
            style: Theme.of(context).textTheme.bodySmall)
      ]);
}
