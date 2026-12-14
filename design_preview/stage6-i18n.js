/* Central resource adapter for legacy HTML. New screens call t(key, args).
 * Translates text/accessible labels only: never form values, IDs, data or HTML. */
(() => {
  'use strict';
  const { messages, legacy } = window.Stage6Messages;
  let language = 'zh';
  try { language = localStorage.getItem('tooth_elf_language_v1') === 'en' ? 'en' : 'zh'; } catch { /* Session-only fallback. */ }
  const originalText = new WeakMap(), originalAttrs = new WeakMap();
  const exact = new Map(legacy.map(([zh, en]) => [zh.trim(), en.trim()]));
  for (const pair of Object.values(messages)) exact.set(pair[0], pair[1]);
  const fragments = [...exact].filter(([zh]) => zh.length > 1).sort((a, b) => b[0].length - a[0].length);
  const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const replacePattern = new RegExp(fragments.map(([zh]) => escapeRegex(zh)).join('|'), 'g');
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function t(key, args = {}, locale = language) {
    if (!messages[key]) throw Error('Missing localization key: ' + key);
    return messages[key][locale === 'en' ? 1 : 0].replace(/\{(\w+)\}/g, (_, name) => String(args[name] ?? '—'));
  }
  function text(source, locale = language) {
    if (locale !== 'en' || !/[\u3400-\u9fff]/u.test(source)) return source;
    const trimmed = source.trim();
    if (exact.has(trimmed)) return source.replace(trimmed, exact.get(trimmed));
    // Preserve names and source attributions; translated copy is never used as an identifier.
    let result = source.replace(replacePattern, match => exact.get(match));
    result = result.replace(/第 (\d+) \/ 6 步/g, 'Step $1 / 6').replace(/已切换到(.+?) · Demo/g, 'Switched to $1 · Demo')
      .replace(/(\d+)\s*天/g, '$1 days').replace(/(\d+)\s*岁/g, '$1 years')
      .replace(/(^|[ /·])([轻中高])(?=\s|band|档|$)/g, (_, before, band) => before + ({轻:'Low',中:'Medium',高:'High'})[band])
      .replace(/^我(?=\s*·)/g, 'Me').replace(/([\d]+\/\d+) Observed · (\w+)band/g, '$1 observed · $2 band')
      .replace(/Permanent teethtemplate/g, 'Permanent teeth template').replace(/Primary teethtemplate/g, 'Primary teeth template')
      .replace(/(Demo trend:|，)([一二三四五六日])(?=\s)/g, (_, before, day) => (before === '，' ? ', ' : before) + exact.get(day));
    return result;
  }
  function localeFor(element) {
    const report = element?.closest('.s5-report');
    return report ? (report.lang === 'en' ? 'en' : 'zh') : language;
  }
  function skipped(element) { return !element || !!element.closest('script,style,pre,[data-i18n-skip],.assistant-root'); }
  function apply(root = document.body) {
    if (!root) return;
    for (const element of root.querySelectorAll('[data-i18n-key]')) {
      const translated = t(element.dataset.i18nKey);
      if (element.textContent !== translated) element.textContent = translated;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) {
      if (skipped(node.parentElement)) continue;
      const saved = originalText.get(node), current = node.nodeValue;
      const original = saved && current === saved.translated ? saved.original : current;
      const translated = text(original, localeFor(node.parentElement));
      originalText.set(node, { original, translated });
      if (current !== translated) node.nodeValue = translated;
    }
    const elements = [...root.querySelectorAll('[aria-label],[title],[placeholder],[alt]')];
    if (root.nodeType === 1) elements.push(root);
    for (const element of elements) {
      if (skipped(element)) continue;
      let saved = originalAttrs.get(element); if (!saved) { saved = {}; originalAttrs.set(element, saved); }
      for (const attr of ['aria-label', 'title', 'placeholder', 'alt']) {
        if (!element.hasAttribute(attr)) continue;
        const current = element.getAttribute(attr), previous = saved[attr];
        const original = previous && current === previous.translated ? previous.original : current;
        const translated = text(original, localeFor(element)); saved[attr] = { original, translated };
        if (current !== translated) element.setAttribute(attr, translated);
      }
    }
  }
  function setLanguage(value) {
    if (!['zh','en'].includes(value)) return false;
    language = value; document.documentElement.lang = value === 'en' ? 'en' : 'zh-CN';
    try { localStorage.setItem('tooth_elf_language_v1', value); return true; } catch { return false; }
  }
  document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  // Existing viewers update loading/error labels asynchronously. Batch just those DOM changes.
  let queued = false;
  const observer = new MutationObserver(records => {
    if (!records.some(r => !skipped(r.target.nodeType === 1 ? r.target : r.target.parentElement))) return;
    if (queued) return; queued = true;
    queueMicrotask(() => { queued = false; apply(); });
  });
  observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true });
  window.Stage6I18n = { t, text, apply, setLanguage, escapeHtml, get language() { return language; }, messages, legacy };
})();
