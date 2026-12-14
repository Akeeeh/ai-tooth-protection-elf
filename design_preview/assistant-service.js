/* Replaceable async contract. This implementation uses local templates only. */
(() => {
  'use strict';
  class AssistantService {
    async reply(_request, _options) { throw new Error('AssistantService.reply must be implemented'); }
  }
  class MockAssistantService extends AssistantService {
    async reply(request, { signal } = {}) {
      await new Promise((resolve, reject) => {
        if (signal?.aborted) { reject(new DOMException('Cancelled', 'AbortError')); return; }
        const cancel = () => { clearTimeout(timer); reject(new DOMException('Cancelled', 'AbortError')); };
        const timer = setTimeout(() => { signal?.removeEventListener('abort', cancel); resolve(); }, 650);
        signal?.addEventListener('abort', cancel, { once: true });
      });
      const q = request.question.toLowerCase();
      let intent = 'fallback';
      if (/疼|痛|出血|肿|症状|诊断|用药|pain|bleed|swoll|symptom|diagnos|medicine/.test(q)) intent = 'symptoms';
      else if (/未检测|未观测|未知|零|0%|missing|unknown|unobserved|untested|zero/.test(q)) intent = 'unknown';
      else if (/刷头|更换|brush.?head|replace/.test(q)) intent = 'brushhead';
      else if (/记录|摘要|这次|我的数据|record|summary|my data/.test(q)) intent = 'records';
      else if (/菌斑|覆盖|plaque|coverage/.test(q)) intent = 'plaque';
      else if (/再说|简单|继续|more|simpler|again|explain/.test(q)) {
        intent = [...request.conversation].reverse().find(m => m.role === 'assistant' && m.intent)?.intent || 'fallback';
      }
      const template = intent === 'records' && request.context.count === 0 ? 'empty' : intent;
      return Object.freeze({ intent, key: 'reply' + template[0].toUpperCase() + template.slice(1) + (request.context.age < 18 ? 'Child' : 'Adult'), args: { ...request.context }, isDemo: true });
    }
  }
  class AssistantSession {
    constructor(service = new MockAssistantService(), onChange = () => {}) {
      this.service = service; this.onChange = onChange; this.sessions = new Map(); this.activeId = null;
    }
    session(id) {
      if (!this.sessions.has(id)) this.sessions.set(id, { messages: [], draft: '', pending: false, failed: null, controller: null, generation: 0 });
      return this.sessions.get(id);
    }
    activate(id) {
      if (this.activeId && this.activeId !== id) this.cancel(this.activeId);
      this.activeId = id; return this.session(id);
    }
    cancel(id) {
      const session = this.session(id);
      if (!session.pending) return;
      session.generation++; session.controller?.abort(); session.controller = null; session.pending = false;
      session.failed = { ...session.lastRequest, error: 'assistantCancelled' };
    }
    clear(id) { this.cancel(id); this.sessions.delete(id); this.onChange(); }
    async send(question, context, language, retry = false) {
      const session = this.session(context.memberId), text = String(question).trim().slice(0, 300);
      if (!text || session.pending || this.activeId !== context.memberId) return false;
      const generation = ++session.generation;
      const request = { question: text, language, context: Object.freeze({ ...context }), conversation: session.messages.map(m => ({ ...m })) };
      if (!retry) {
        session.messages.push({ role: 'user', text });
        if (session.messages.length > 80) session.messages.splice(0, session.messages.length - 80);
      }
      session.draft = ''; session.pending = true; session.failed = null;
      session.lastRequest = request; session.controller = new AbortController(); this.onChange();
      try {
        const response = await this.service.reply(request, { signal: session.controller.signal });
        if (generation !== session.generation || this.activeId !== context.memberId) return false;
        session.messages.push({ role: 'assistant', ...response });
        // Keep bounded session memory without touching the detection repository.
        if (session.messages.length > 80) session.messages.splice(0, session.messages.length - 80);
      } catch (error) {
        if (generation !== session.generation) return false;
        if (error.name !== 'AbortError') session.failed = { ...request, error: 'assistantFailed' };
      } finally {
        if (generation === session.generation) { session.pending = false; session.controller = null; this.onChange(); }
      }
      return true;
    }
  }
  window.Stage6Assistant = { AssistantService, MockAssistantService, AssistantSession };
})();
