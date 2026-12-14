(() => {
  'use strict';
  function create({ member, context, language, icon }) {
    const I = window.Stage6I18n, esc = I.escapeHtml;
    const t = (key, args) => I.t(key, args, language());
    const controller = new window.Stage6Assistant.AssistantSession(undefined, refresh);
    function current() { return controller.activate(member().id); }
    function view() {
      const m = member(), c = context(), session = current(), child = m.age < 18;
      const welcome = t(child ? 'assistantWelcomeChild' : 'assistantWelcomeAdult', { name: m.name });
      const bubble = (text, label, user = false) => `<div class="chat-message ${user ? 'user' : ''}">${user ? '' : `<span class="tile-icon">${icon('spark')}</span>`}<div class="bubble">${esc(text)}<small>${esc(label)}</small></div></div>`;
      const history = session.messages.map(message => bubble(message.role === 'user' ? message.text : t(message.key, message.args), t(message.role === 'user' ? 'assistantUser' : 'assistantReply'), message.role === 'user')).join('');
      return `<div class="assistant-layout"><section class="assistant-main"><p class="assistant-disclaimer">${esc(t('assistantDisclaimer'))}</p><section class="card"><div class="assistant-intro"><span class="tile-icon">${icon('chat')}</span><div><h2>${esc(t('assistantMockLabel'))}</h2><p>${esc(t('assistantSessionNote'))}</p></div></div><div class="chat-box" role="log" aria-label="${esc(t('assistantMockLabel'))}" aria-live="polite" aria-relevant="additions text" aria-busy="${session.pending}" tabindex="0">${bubble(welcome,t('assistantGreeting'))}${history}${session.pending ? `<div class="assistant-pending" role="status"><span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span>${esc(t('assistantTyping'))}</div>` : ''}</div>${session.failed ? `<div class="assistant-error" role="alert"><span>${esc(t(session.failed.error))}</span><button type="button" class="btn" data-action="assistant-retry">${esc(t('assistantRetry'))}</button></div>` : ''}</section><div><p class="section-caption">${esc(t('assistantFaq'))}</p><div class="suggestions">${['Plaque','Unknown','Records','Brushhead'].map(key => `<button type="button" data-question="${esc(t('question'+key))}" ${session.pending?'disabled':''}>${esc(t('question'+key))}</button>`).join('')}</div></div><form class="chat-form" id="chat-form"><div class="assistant-input-wrap"><label class="visually-hidden" for="chat-input">${esc(t('assistantInput'))}</label><textarea id="chat-input" maxlength="300" placeholder="${esc(t('assistantPlaceholder'))}" rows="2">${esc(session.draft)}</textarea><div class="assistant-input-meta"><span>${esc(t('assistantInputHint'))}</span><span id="chat-count">${esc(t('assistantCount',{count:session.draft.length}))}</span></div></div><button class="btn primary" id="chat-send" type="submit" ${session.pending||!session.draft.trim()?'disabled':''}>${esc(t('assistantSend'))}</button></form></section><aside class="card assistant-context"><div class="context-member"><span class="avatar ${child?'child':''}">${esc(m.initial)}</span><div><small class="muted">${esc(t('assistantCurrentMember'))}</small><h2>${esc(m.name)}</h2></div></div><dl><div><dt>${esc(t('assistantStyle'))}</dt><dd>${esc(t(child?'assistantChildStyle':'assistantAdultStyle'))}</dd></div><div><dt>${esc(t('assistantDataSource'))}</dt><dd>${esc(t('assistantRecordCount',{count:c.count}))}</dd></div><div><dt>${esc(t('assistantLatest'))}</dt><dd>${esc(c.count?c.latest:t('assistantNoRecords'))}</dd></div></dl><button type="button" class="text-btn chat-clear" data-action="assistant-clear" ${session.pending?'disabled':''}>${esc(t('assistantClear'))}</button></aside></div>`;
    }
    function refresh() {
      const root = document.querySelector('.assistant-root'); if (!root) return;
      const input = root.querySelector('#chat-input'), focused = input === document.activeElement;
      const selection = input ? [input.selectionStart, input.selectionEnd] : null;
      root.innerHTML = view();
      const box = root.querySelector('.chat-box'); box.scrollTop = box.scrollHeight;
      if (focused) { const next = root.querySelector('#chat-input'); next.focus({preventScroll:true}); next.setSelectionRange(...selection); }
    }
    function input(value) {
      const session = current(); session.draft = value.slice(0,300);
      const send = document.querySelector('#chat-send'); if (send) send.disabled = session.pending || !session.draft.trim();
      const count = document.querySelector('#chat-count'); if (count) count.textContent = t('assistantCount',{count:session.draft.length});
    }
    function send(question) { return controller.send(question, context(), language()); }
    function retry() {
      const request = current().failed; if (!request) return;
      // Keep the original context snapshot when retrying, never borrow another member’s data.
      return controller.send(request.question, request.context, language(), true);
    }
    return { view, input, send, retry, clear:()=>controller.clear(member().id), activate:id=>controller.activate(id), dispose:()=>controller.cancel(member().id), controller };
  }
  window.Stage6AssistantView = { create };
})();
