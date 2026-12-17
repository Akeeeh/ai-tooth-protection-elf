import 'package:flutter/widgets.dart';
import 'app_localizations.dart';
import 'app_localizations_en.dart';
import 'app_localizations_zh.dart';
import 'phrase_catalog.dart';

/// Binds existing native labels and interpolated record captions to gen-l10n.
/// Only display strings are translated; repository values and identifiers stay intact.
class LocalizedPhrase {
  LocalizedPhrase(this.source, this.render) {
    final names = RegExp(r'\{(\w+)\}').allMatches(source).toList();
    if (names.isEmpty) return;
    var start = 0;
    final pattern = StringBuffer('^');
    for (final match in names) {
      pattern.write(RegExp.escape(source.substring(start, match.start)));
      pattern.write('([\\s\\S]*?)');
      parameters.add(match.group(1)!);
      start = match.end;
    }
    pattern.write(RegExp.escape(source.substring(start)));
    pattern.write(r'$');
    expression = RegExp(pattern.toString());
  }
  final String source;
  final String Function(Map<String, String>) render;
  final List<String> parameters = [];
  RegExp? expression;
  int get specificity => source.replaceAll(RegExp(r'\{\w+\}'), '').length;
}

class CareLocaleScope extends InheritedWidget {
  const CareLocaleScope(
      {super.key, required this.language, required super.child});
  final String language;
  @override
  bool updateShouldNotify(CareLocaleScope oldWidget) =>
      language != oldWidget.language;
}

abstract final class CareLocalizations {
  static final _english = AppLocalizationsEn();
  static final _chinese = AppLocalizationsZh();
  static final _phrases = phraseCatalog(_english)
    ..sort((a, b) => b.specificity.compareTo(a.specificity));
  static final _exact = <String, LocalizedPhrase>{
    for (final phrase in _phrases)
      if (phrase.expression == null) phrase.source: phrase,
  };
  static AppLocalizations forLanguage(String language) =>
      language == 'en' ? _english : _chinese;
  static String languageOf(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<CareLocaleScope>()?.language ??
      AppLocalizations.of(context)?.localeName.split('_').first ??
      'zh';
  static String text(BuildContext context, String source) =>
      translate(source, languageOf(context));
  static String message(BuildContext context, String key,
          [Map<String, String> args = const {}]) =>
      localizedMessage(forLanguage(languageOf(context)), key, args);
  static String translate(String source, String language, [int depth = 0]) {
    if (language != 'en' ||
        depth > 3 ||
        !RegExp(r'[\u3400-\u9fff]').hasMatch(source)) return source;
    final exact = _exact[source];
    if (exact != null) return exact.render(const {});
    for (final phrase in _phrases) {
      final match = phrase.expression?.firstMatch(source);
      if (match == null) continue;
      final args = <String, String>{};
      for (var index = 0; index < phrase.parameters.length; index++) {
        args[phrase.parameters[index]] =
            translate(match.group(index + 1)!, language, depth + 1);
      }
      return phrase.render(args);
    }
    return source;
  }
}

extension CareTranslation on BuildContext {
  String tr(String source) => CareLocalizations.text(this, source);
}
