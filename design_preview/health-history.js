/* Health entry cards and member/dentition-scoped coverage history. Local demo only. */
(() => {
  'use strict';
  const D = window.Stage5Data;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const percent = value => value === null ? '—' : `${value}%`;
  const scoped = ({records, memberId, dentition}) => records.filter(r => r.memberId === memberId && r.dentition === dentition);
  function chart(analysis, tr, language, compact = false) {
    if (!analysis.validRecords) return `<div class="health-history-empty"><p>${tr('historyEmpty')}</p><small>${tr('historyEmptyNote')}</small></div>`;
    return window.Stage5View.coverageChart(analysis, language === 'en', {allowSingle:true, compact:compact || window.innerWidth < 600});
  }
  function cards(options) {
    const {memberId, tr, icon, language} = options;
    const analysis = D.analyze(scoped(options), memberId, 7);
    return `<section class="card health-entry health-assistant-card">
      <div class="card-head"><span class="tile-icon">${icon('chat')}</span><h2><button type="button" class="health-card-link" data-route="assistant">${tr('historyAssistant')}</button></h2>${icon('arrow')}</div>
      <p class="section-caption">${tr('historyAssistantNote')}</p><span class="pill demo">${tr('historyAssistantDemo')}</span>
    </section><section class="card health-entry health-history-card">
      <div class="card-head"><h2><button type="button" class="health-card-link" data-route="coverage">${tr('historyTitle')}</button></h2>${icon('arrow')}</div>
      <div class="health-history-caption"><span>${tr('historyWeek')}</span><strong class="plaque-ink">${percent(analysis.coverage)}</strong></div>
      ${chart(analysis, tr, language, true)}
      <p class="section-caption">${tr('historyOpen')}</p>
    </section>`;
  }
  function page(options) {
    const {memberId, name, dentition, tr, icon, language} = options;
    const analysis = D.analyze(scoped(options), memberId, 30);
    const points = analysis.daily.filter(day => D.observed(day.coverage));
    const delta = points.length < 2 ? null : Number((points.at(-1).coverage - points[0].coverage).toFixed(1));
    const change = delta === null ? '—' : tr('historyPoints', {n:`${delta > 0 ? '+' : ''}${delta}`});
    const recent = analysis.items.slice(0, 5);
    return `<div class="page-heading"><div><h1 tabindex="-1">${tr('historyCoverage')}</h1><p>${esc(name)} · ${tr(dentition === 'primary' ? 'historyPrimary' : 'historyPermanent')} · ${analysis.period.startLabel} — ${analysis.period.endLabel}</p></div><div class="heading-actions"><button type="button" class="btn" data-route="health">${icon('back')}${tr('historyBack')}</button></div></div>
      <div class="health-history-layout">
        <section class="card health-month-card"><div class="card-head"><h2>${tr('historyMonth')}</h2><span class="pill demo">Demo</span></div>
          <div class="health-history-stats"><div><strong class="plaque-ink">${percent(analysis.coverage)}</strong><small>${tr('historyMean')}</small></div><div><strong>${change}</strong><small>${tr('historyChange')}</small></div><div><strong>${analysis.validRecords}</strong><small>${tr('historyValid')}</small></div></div>
          ${chart(analysis, tr, language)}
          <p class="section-caption">${tr('historyChartNote')}</p>
          ${points.length === 1 ? `<p class="notice">${tr('historyOneDay')}</p>` : ''}
          <details class="health-daily-values"><summary>${tr('historyDaily')}</summary><div class="health-daily-list">${analysis.daily.filter(day => day.count).map(day => `<div><span>${day.date}</span><strong>${percent(day.coverage)}</strong><small>${tr('historySamples', {n:day.count})}</small></div>`).join('') || `<p>${tr('historyEmpty')}</p>`}</div></details>
        </section>
        <section class="card health-recent-card"><div class="card-head"><h2>${tr('historyRecent')}</h2>${icon('clock')}</div><p class="section-caption">${tr('historyRecentNote')}</p>
          <div class="health-recent-list">${recent.map(item => `<button type="button" class="health-recent-record" data-record="${esc(item.record.id)}"><span><strong>${esc(new Date(D.time(item.record)).toLocaleString('sv-SE', {hour12:false}).slice(0,16))}</strong><small>${tr('historyObserved', {n:item.known, total:item.total})}</small></span><b class="plaque-ink">${percent(item.coverage)}</b>${icon('arrow')}</button>`).join('') || `<div class="health-history-empty"><p>${tr('historyEmpty')}</p><small>${tr('historyEmptyNote')}</small></div>`}</div>
        </section>
      </div><p class="notice space">${tr('historyDataNote')}</p>`;
  }
  window.HealthHistory = {cards, page};
})();
