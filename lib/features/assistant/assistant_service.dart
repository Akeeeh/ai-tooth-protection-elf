import 'dart:async';

class AssistantCancelled implements Exception {}

class AssistantCancellation {
  final _done = Completer<void>();
  bool get cancelled => _done.isCompleted;
  Future<void> get whenCancelled => _done.future;
  void cancel() {
    if (!cancelled) _done.complete();
  }
}

class AssistantContext {
  const AssistantContext(
      {required this.memberId,
      required this.name,
      required this.age,
      required this.count,
      required this.latest,
      required this.observed,
      required this.total,
      required this.coverage});
  final String memberId, name, latest, coverage;
  final int age, count, observed, total;
  Map<String, String> get arguments => {
        'name': name,
        'count': '$count',
        'latest': latest,
        'observed': '$observed',
        'total': '$total',
        'coverage': coverage
      };
}

class AssistantMessage {
  const AssistantMessage.user(this.text)
      : key = null,
        intent = null,
        args = const {};
  AssistantMessage.reply(AssistantReply reply)
      : text = null,
        key = reply.key,
        intent = reply.intent,
        args = Map.unmodifiable(reply.args);
  final String? text, key, intent;
  final Map<String, String> args;
  bool get isUser => text != null;
}

class AssistantRequest {
  AssistantRequest(
      {required this.question,
      required this.context,
      required this.language,
      required List<AssistantMessage> conversation})
      : conversation = List.unmodifiable(conversation);
  final String question, language;
  final AssistantContext context;
  final List<AssistantMessage> conversation;
}

class AssistantReply {
  const AssistantReply(this.intent, this.key, this.args);
  final String intent, key;
  final Map<String, String> args;
}

abstract class AssistantService {
  Future<AssistantReply> reply(
      AssistantRequest request, AssistantCancellation cancellation);
}

/// Offline templates only. No network client, model API, diagnosis, or multi-turn inference.
class MockAssistantService implements AssistantService {
  const MockAssistantService({this.delay = const Duration(milliseconds: 650)});
  final Duration delay;
  @override
  Future<AssistantReply> reply(
      AssistantRequest request, AssistantCancellation cancellation) async {
    if (cancellation.cancelled) throw AssistantCancelled();
    await Future.any([Future<void>.delayed(delay), cancellation.whenCancelled]);
    if (cancellation.cancelled) throw AssistantCancelled();
    final q = request.question.toLowerCase();
    var intent = 'fallback';
    if (RegExp(r'疼|痛|出血|肿|症状|诊断|用药|pain|bleed|swoll|symptom|diagnos|medicine')
        .hasMatch(q)) {
      intent = 'symptoms';
    } else if (RegExp(
            r'未检测|未观测|未知|零|0%|missing|unknown|unobserved|untested|zero')
        .hasMatch(q)) {
      intent = 'unknown';
    } else if (RegExp(r'刷头|更换|brush.?head|replace').hasMatch(q)) {
      intent = 'brushhead';
    } else if (RegExp(r'记录|摘要|这次|我的数据|record|summary|my data').hasMatch(q)) {
      intent = 'records';
    } else if (RegExp(r'菌斑|覆盖|plaque|coverage').hasMatch(q)) {
      intent = 'plaque';
    } else if (RegExp(r'再说|简单|继续|more|simpler|again|explain').hasMatch(q)) {
      intent = request.conversation.reversed
              .where((m) => !m.isUser && m.intent != null)
              .firstOrNull
              ?.intent ??
          'fallback';
    }
    final template =
        intent == 'records' && request.context.count == 0 ? 'empty' : intent;
    final suffix = request.context.age < 18 ? 'Child' : 'Adult';
    return AssistantReply(
        intent,
        'reply${template[0].toUpperCase()}${template.substring(1)}$suffix',
        request.context.arguments);
  }
}
