import '../../l10n/localized_text.dart';
import '../../l10n/care_localizations.dart';
import 'package:flutter/material.dart';
import '../../app/build_info.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../app/app_theme.dart';
import '../../data/mock_repository.dart';
import '../../ui/components.dart';
import '../../ui/brand_mark.dart';

class AuthPage extends ConsumerStatefulWidget {
  const AuthPage({super.key, this.login = false});
  final bool login;
  @override
  ConsumerState<AuthPage> createState() => _AuthPageState();
}

class _AuthPageState extends ConsumerState<AuthPage> {
  final nickname = TextEditingController(text: '林沐');
  final form = GlobalKey<FormState>();
  bool consent = false;
  @override
  void dispose() {
    nickname.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final c = context.care;
    final art = Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      const BrandMark(size: 80),
      const SizedBox(height: 24),
      CareText('照顾牙齿，\n也照顾每一个微笑。',
          style: TextStyle(
              fontSize: CareTokens.dataSize,
              fontWeight: FontWeight.w500,
              color: c.deep,
              height: 1.45)),
      const SizedBox(height: 16),
      const CareText('把日常刷牙、牙齿观察与家庭关怀，轻轻放在一起。')
    ]);
    final panel = GlassCard(
        child: StackGap(children: [
      const Pill('Demo / 演示数据'),
      CareText(widget.login ? '欢迎，开始今天的护理' : '你好，欢迎来到护牙精灵',
          style: Theme.of(context).textTheme.titleLarge),
      CareText(widget.login ? '此页面仅模拟登录，无需真实手机号或密码。' : '选择你习惯的语言，开始一段轻松的护理旅程。'),
      if (widget.login)
        Form(
            key: form,
            child: StackGap(children: [
              TextFormField(
                  key: const ValueKey('login-name'),
                  controller: nickname,
                  maxLength: 20,
                  decoration: careInputDecoration(context, labelText: '演示昵称'),
                  validator: (v) => v == null || v.trim().isEmpty
                      ? context.tr('请输入任意演示昵称')
                      : null),
              Pressable(
                  key: const ValueKey('login-consent'),
                  onPressed: () => setState(() => consent = !consent),
                  child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Icon(
                            consent
                                ? Icons.check_box_outlined
                                : Icons.check_box_outline_blank,
                            color: c.green),
                        const SizedBox(width: 8),
                        const Expanded(
                            child: CareText('我了解此为 Demo，不会创建真实账户，也不会上传个人数据。'))
                      ])),
              CareButton('进入演示',
                  key: const ValueKey('login-submit'),
                  primary: true, onPressed: () {
                if (form.currentState!.validate()) {
                  if (!consent) {
                    showCareDialog(context, '请确认演示说明',
                        const CareText('请先勾选确认，了解此为 Demo。'));
                    return;
                  }
                  context.go('/home');
                }
              }),
              CareButton('返回语言选择', onPressed: () => context.go('/welcome')),
            ]))
      else ...[
        const LanguageOptions(),
        CareButton('开始体验', primary: true, onPressed: () => context.go('/login'))
      ],
      CareText(
          '${BuildInfo.stage} · ${BuildInfo.version} · 安卓验收演示\n所有连接、检测和助手回复均为 Demo / 演示数据',
          style: Theme.of(context).textTheme.bodySmall),
    ]));
    return Scaffold(
        body: DecoratedBox(
            decoration: BoxDecoration(
                gradient: LinearGradient(colors: [c.mint, c.background])),
            child: SafeArea(
                child: LayoutBuilder(
                    builder: (context, constraints) => SingleChildScrollView(
                        padding: const EdgeInsets.all(24),
                        child: Center(
                            child: ConstrainedBox(
                                constraints:
                                    const BoxConstraints(maxWidth: 1120),
                                child: constraints.maxWidth >= 800
                                    ? Row(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.center,
                                        children: [
                                            Expanded(child: art),
                                            const SizedBox(width: 64),
                                            Expanded(child: panel)
                                          ])
                                    : StackGap(children: [art, panel]))))))));
  }
}

class LanguageOptions extends ConsumerWidget {
  const LanguageOptions({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) =>
      StackGap(gap: 12, children: [
        for (final item in [
          ('zh', '简体中文', CareLocalizations.message(context, 'languageChinese')),
          (
            'en',
            'English',
            CareLocalizations.message(context, 'languageEnglish')
          )
        ])
          Pressable(
              key: ValueKey('language-${item.$1}'),
              onPressed: () =>
                  ref.read(languageProvider.notifier).state = item.$1,
              child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                      color: context.care.surface.withOpacity(.6),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                          color: ref.watch(languageProvider) == item.$1
                              ? context.care.green
                              : context.care.line)),
                  child: Row(children: [
                    Expanded(
                        child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                          CareText(item.$2),
                          CareText(item.$3,
                              style: Theme.of(context).textTheme.bodySmall)
                        ])),
                    if (ref.watch(languageProvider) == item.$1)
                      Icon(Icons.check_rounded, color: context.care.green)
                  ]))),
      ]);
}
