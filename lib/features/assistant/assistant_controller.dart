import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../data/mock_repository.dart';
import 'assistant_service.dart';

class FailedAssistantRequest {
  const FailedAssistantRequest(this.request, this.errorKey);
  final AssistantRequest request;
  final String errorKey;
}

class AssistantConversation {
  final List<AssistantMessage> messages = [];
  String draft = '';
  bool pending = false;
  int generation = 0;
  AssistantCancellation? cancellation;
  AssistantRequest? lastRequest;
  FailedAssistantRequest? failed;
}

class AssistantController extends ChangeNotifier {
  AssistantController(this.service);
  final AssistantService service;
  final Map<String, AssistantConversation> _sessions = {};
  String? activeId;
  bool _disposed = false;
  AssistantConversation session(String id) =>
      _sessions.putIfAbsent(id, AssistantConversation.new);
  void _changed() {
    if (!_disposed) notifyListeners();
  }

  void activate(String id) {
    if (activeId != null && activeId != id) cancel(activeId!);
    activeId = id;
    session(id);
    _changed();
  }

  void setDraft(String id, String draft) {
    session(id).draft = draft;
    _changed();
  }

  void cancel(String id) {
    final s = session(id);
    if (!s.pending) return;
    s.generation++;
    s.cancellation?.cancel();
    s.cancellation = null;
    s.pending = false;
    if (s.lastRequest != null) {
      s.failed = FailedAssistantRequest(s.lastRequest!, 'assistantCancelled');
    }
    _changed();
  }

  void clear(String id) {
    cancel(id);
    _sessions.remove(id);
    _changed();
  }

  Future<bool> send(String question, AssistantContext context, String language,
      {bool retry = false}) async {
    final text = question.trim();
    final s = session(context.memberId);
    if (_disposed ||
        activeId != context.memberId ||
        text.isEmpty ||
        text.length > 300 ||
        s.pending) return false;
    final request = AssistantRequest(
        question: text,
        context: context,
        language: language,
        conversation: s.messages);
    final generation = ++s.generation;
    if (!retry) {
      s.messages.add(AssistantMessage.user(text));
      _bound(s);
    }
    s.draft = '';
    s.pending = true;
    s.failed = null;
    s.lastRequest = request;
    final cancellation = AssistantCancellation();
    s.cancellation = cancellation;
    _changed();
    try {
      final response = await service.reply(request, cancellation);
      if (_disposed ||
          s.generation != generation ||
          activeId != context.memberId) return false;
      s.messages.add(AssistantMessage.reply(response));
      _bound(s);
    } catch (error) {
      if (!_disposed &&
          s.generation == generation &&
          error is! AssistantCancelled) {
        s.failed = FailedAssistantRequest(request, 'assistantFailed');
      }
    } finally {
      if (!_disposed && s.generation == generation) {
        s.pending = false;
        s.cancellation = null;
        _changed();
      }
    }
    return true;
  }

  void _bound(AssistantConversation s) {
    if (s.messages.length > 80) {
      s.messages.removeRange(0, s.messages.length - 80);
    }
  }

  Future<bool> retry(String id, String language) {
    final failed = session(id).failed;
    if (failed == null) return Future.value(false);
    return send(failed.request.question, failed.request.context, language,
        retry: true);
  }

  @override
  void dispose() {
    _disposed = true;
    for (final s in _sessions.values) {
      s.cancellation?.cancel();
    }
    super.dispose();
  }
}

final assistantServiceProvider =
    Provider<AssistantService>((ref) => const MockAssistantService());
final assistantControllerProvider =
    ChangeNotifierProvider<AssistantController>((ref) {
  final controller = AssistantController(ref.watch(assistantServiceProvider));
  controller.activate(ref.read(memberIdProvider));
  ref.listen(memberIdProvider, (_, id) => controller.activate(id));
  return controller;
});
