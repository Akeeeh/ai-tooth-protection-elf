import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../app/app_theme.dart';
import '../data/mock_repository.dart';
import '../l10n/care_localizations.dart';
import 'components.dart';

class LanguageToggle extends ConsumerWidget {
  const LanguageToggle({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final language = ref.watch(languageProvider), c = context.care;
    return Pressable(
        key: const ValueKey('language-toggle'),
        label: CareLocalizations.message(context, 'languageToggle'),
        onPressed: () => ref.read(languageProvider.notifier).state =
            language == 'zh' ? 'en' : 'zh',
        child: Container(
            constraints: const BoxConstraints(
                minWidth: CareTokens.dentalActionSize,
                minHeight: CareTokens.dentalActionSize),
            padding: const EdgeInsets.symmetric(
                horizontal: CareTokens.selectEdgeInset),
            alignment: Alignment.center,
            decoration: BoxDecoration(
                color: c.surface,
                border: Border.all(color: c.line),
                borderRadius: BorderRadius.circular(CareTokens.selectRadius)),
            child: Text(language == 'zh' ? 'EN' : '中文',
                style:
                    TextStyle(color: c.deep, fontSize: CareTokens.noteSize))));
  }
}
