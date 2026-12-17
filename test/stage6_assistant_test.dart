import 'dart:async';
import 'package:flutter_test/flutter_test.dart';
import 'package:ai_tooth_protection_elf/features/assistant/assistant_service.dart';
import 'package:ai_tooth_protection_elf/features/assistant/assistant_controller.dart';

const adult = AssistantContext(
    memberId: 'lin',
    name: '林沐',
    age: 22,
    count: 6,
    latest: '2026-12-03 07:28',
    observed: 32,
    total: 32,
    coverage: '13.5%');
const child = AssistantContext(
    memberId: 'you',
    name: '悠悠',
    age: 6,
    count: 6,
    latest: '2026-12-03 07:28',
    observed: 20,
    total: 20,
    coverage: '14%');

class DelayedService implements AssistantService {
  final calls = <Completer<AssistantReply>>[];
  @override
  Future<AssistantReply> reply(
      AssistantRequest request, AssistantCancellation cancellation) {
    final completer = Completer<AssistantReply>();
    calls.add(completer);
    return completer.future;
  }
}

class RetryService implements AssistantService {
  bool fail = true;
  @override
  Future<AssistantReply> reply(
      AssistantRequest request, AssistantCancellation cancellation) async {
    if (fail) throw StateError('injected service failure');
    return AssistantReply(
        'records', 'replyRecordsAdult', request.context.arguments);
  }
}

void main() {
  const service = MockAssistantService(delay: Duration.zero);
  Future<AssistantReply> ask(String question, AssistantContext context) =>
      service.reply(
          AssistantRequest(
              question: question,
              context: context,
              language: 'en',
              conversation: []),
          AssistantCancellation());
  test(
      'Mock service supports bilingual intents and separate adult/child templates',
      () async {
    expect((await ask('怎样理解未检测和0%？', adult)).key, 'replyUnknownAdult');
    expect((await ask('How is unobserved different from zero?', child)).key,
        'replyUnknownChild');
    expect((await ask('plaque coverage', adult)).key, 'replyPlaqueAdult');
    expect((await ask('刷头什么时候更换', child)).key, 'replyBrushheadChild');
  });
  test(
      'Symptoms never produce a diagnosis and empty records never invent a metric',
      () async {
    expect((await ask('tooth pain and bleeding', adult)).key,
        'replySymptomsAdult');
    const empty = AssistantContext(
        memberId: 'chen',
        name: '陈宇',
        age: 28,
        count: 0,
        latest: '—',
        observed: 0,
        total: 32,
        coverage: '—');
    final answer = await ask('my records', empty);
    expect(answer.key, 'replyEmptyAdult');
    expect(answer.args['coverage'], '—');
  });
  test('Cancellation interrupts a pending Mock response', () async {
    final cancellation = AssistantCancellation();
    final response = const MockAssistantService(delay: Duration(seconds: 1))
        .reply(
            AssistantRequest(
                question: 'plaque',
                context: adult,
                language: 'en',
                conversation: []),
            cancellation);
    cancellation.cancel();
    await expectLater(response, throwsA(isA<AssistantCancelled>()));
  });
  test('Repeated sends are blocked and late replies cannot cross members',
      () async {
    final service = DelayedService(), controller = AssistantController(service);
    addTearDown(controller.dispose);
    controller.activate('lin');
    final first = controller.send('records', adult, 'zh');
    expect(controller.session('lin').pending, true);
    expect(await controller.send('again', adult, 'zh'), false);
    controller.activate('you');
    service.calls.single.complete(
        AssistantReply('records', 'replyRecordsAdult', adult.arguments));
    await first;
    expect(controller.session('you').messages, isEmpty);
    expect(controller.session('lin').messages.length, 1);
    expect(controller.session('lin').failed!.errorKey, 'assistantCancelled');
  });
  test(
      'Retry preserves original context and does not duplicate the user message',
      () async {
    final service = RetryService(), controller = AssistantController(service);
    addTearDown(controller.dispose);
    controller.activate('lin');
    await controller.send('records', adult, 'zh');
    expect(controller.session('lin').failed!.errorKey, 'assistantFailed');
    service.fail = false;
    await controller.retry('lin', 'en');
    expect(controller.session('lin').messages.length, 2);
    expect(controller.session('lin').messages.last.args['name'], '林沐');
    expect(controller.session('lin').failed, isNull);
  });
  test('Drafts and clearing are member scoped; history is bounded', () async {
    final controller = AssistantController(service);
    addTearDown(controller.dispose);
    controller.activate('lin');
    controller.setDraft('lin', '原始输入 <b>safe</b>');
    controller.activate('you');
    controller.setDraft('you', 'child draft');
    controller.clear('you');
    expect(controller.session('lin').draft, '原始输入 <b>safe</b>');
    expect(controller.session('you').draft, '');
    controller.activate('lin');
    for (var index = 0; index < 45; index++) {
      await controller.send('records', adult, 'en');
    }
    expect(controller.session('lin').messages.length, 80);
    expect(await controller.send('   ', adult, 'en'), false);
    expect(await controller.send('x' * 301, adult, 'en'), false);
  });
}
