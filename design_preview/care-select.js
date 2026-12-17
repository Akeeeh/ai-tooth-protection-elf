/* Shared select presentation. Native values and change events remain the data contract. */
(() => {
  'use strict';
  const states = new WeakMap();
  let active = null, serial = 0, queued = false;
  const checkSvg = '<svg class="care-select-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
  function labelFor(select) {
    if (select.getAttribute('aria-label')) return select.getAttribute('aria-label');
    return [...select.labels].map(label => {
      const copy = label.cloneNode(true);
      copy.querySelectorAll('select, .care-select, button, input').forEach(el => el.remove());
      return copy.textContent.trim();
    }).filter(Boolean).join(' ');
  }
  const optionsFor = select => [...select.options].map((option, index) => ({
    index, text: option.textContent.trim(), value: option.value,
    disabled: option.disabled || (option.parentElement.tagName === 'OPTGROUP' && option.parentElement.disabled),
    group: option.parentElement.tagName === 'OPTGROUP' ? option.parentElement.label : ''
  }));
  function sync(state) {
    const {select, trigger, value} = state;
    const options = optionsFor(select), label = labelFor(select);
    const signature = JSON.stringify([options, select.selectedIndex, label, select.disabled]);
    if (state.signature === signature) return;
    state.signature = signature; state.options = options;
    value.textContent = options[select.selectedIndex]?.text || '';
    trigger.disabled = select.disabled;
    trigger.setAttribute('aria-label', label ? label + ': ' + value.textContent : value.textContent);
    if (active === state) { state.index = select.selectedIndex; renderMenu(state); }
  }
  function close(restoreFocus = false) {
    if (!active) return;
    const state = active; active = null;
    state.menu?.remove(); state.menu = null;
    state.trigger.setAttribute('aria-expanded', 'false');
    state.trigger.removeAttribute('aria-activedescendant');
    state.wrapper.classList.remove('is-open');
    if (restoreFocus && state.trigger.isConnected) state.trigger.focus({preventScroll:true});
  }
  function position(state) {
    if (active !== state) return;
    if (!state.trigger.isConnected) { close(); return; }
    const rect = state.trigger.getBoundingClientRect(), menu = state.menu;
    const container = state.trigger.closest('.content-scroll');
    const bounds = container?.getBoundingClientRect();
    if (bounds && (rect.bottom <= bounds.top || rect.top >= bounds.bottom)) { close(); return; }
    const view = window.visualViewport;
    const left = view?.offsetLeft || 0, top = view?.offsetTop || 0;
    const width = view?.width || innerWidth, height = view?.height || innerHeight;
    const edge = 12, gap = 8, below = top + height - rect.bottom - gap - edge;
    const above = rect.top - top - gap - edge;
    const opensUp = below < 180 && above > below;
    menu.style.maxHeight = Math.max(44, Math.min(320, opensUp ? above : below)) + 'px';
    menu.style.minWidth = Math.min(Math.max(rect.width, 184), width - edge * 2) + 'px';
    menu.style.maxWidth = Math.max(80, width - edge * 2) + 'px';
    menu.style.left = Math.max(left + edge, Math.min(rect.left, left + width - menu.offsetWidth - edge)) + 'px';
    menu.style.top = (opensUp ? rect.top - gap - menu.offsetHeight : rect.bottom + gap) + 'px';
    menu.dataset.side = opensUp ? 'above' : 'below';
  }
  function highlight(state, index) {
    state.index = index;
    for (const row of state.menu.querySelectorAll('[role=option]')) {
      row.classList.toggle('is-highlighted', Number(row.dataset.index) === index);
    }
    const row = state.menu.querySelector('[data-index="' + index + '"]');
    if (row) {
      state.trigger.setAttribute('aria-activedescendant', row.id);
      row.scrollIntoView({block:'nearest'});
    }
  }
  function choose(state, index) {
    if (!state.options[index] || state.options[index].disabled) return;
    const select = state.select, id = select.id, changed = select.selectedIndex !== index;
    select.selectedIndex = index; sync(state); close();
    if (changed) {
      select.dispatchEvent(new Event('input', {bubbles:true}));
      select.dispatchEvent(new Event('change', {bubbles:true}));
    }
    // Some existing handlers rebuild the page or open a tooth-detail dialog.
    requestAnimationFrame(() => {
      if (document.querySelector('[role=dialog]')) return;
      const trigger = state.trigger.isConnected ? state.trigger :
        (id ? document.getElementById(id + '--trigger') : null);
      trigger?.focus({preventScroll:true});
    });
  }
  function renderMenu(state) {
    const menu = state.menu;
    menu.replaceChildren();
    let group = '';
    for (const option of state.options) {
      if (option.group && group !== option.group) {
        const title = document.createElement('div');title.className = 'care-select-group';
        title.textContent = option.group;menu.append(title);group = option.group;
      }
      const row = document.createElement('div');
      row.className = 'care-select-option'; row.id = state.menuId + '-' + option.index;
      row.setAttribute('role', 'option'); row.setAttribute('aria-selected', String(option.index === state.select.selectedIndex));
      row.setAttribute('aria-disabled', String(option.disabled));row.dataset.index = option.index;
      const text = document.createElement('span');text.textContent = option.text;
      row.append(text);row.insertAdjacentHTML('beforeend', checkSvg);
      row.addEventListener('pointerdown', event => event.preventDefault());
      row.addEventListener('click', () => choose(state, option.index));
      row.addEventListener('pointermove', event => {
        if (event.pointerType === 'mouse' && !option.disabled) highlight(state, option.index);
      });
      menu.append(row);
    }
    position(state);highlight(state, state.index);
  }
  function open(state) {
    if (state.select.disabled) return;
    close();sync(state);active = state;
    state.index = state.options[state.select.selectedIndex]?.disabled ?
      (state.options.find(option => !option.disabled)?.index ?? -1) : state.select.selectedIndex;
    if (state.index < 0) state.index = state.options.find(option => !option.disabled)?.index ?? -1;
    const menu = document.createElement('div');state.menu = menu;
    menu.className = 'care-select-menu';menu.id = state.menuId;menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', labelFor(state.select) || state.value.textContent);
    menu.dataset.i18nSkip = '';document.body.append(menu);
    state.trigger.setAttribute('aria-expanded', 'true');state.wrapper.classList.add('is-open');
    renderMenu(state);
  }
  function keydown(event, state) {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    if (['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(key)) {
      event.preventDefault();event.stopPropagation();
      if (key === 'Enter' || key === ' ') {
        if (active === state) choose(state, state.index);else open(state);
        return;
      }
      const wasOpen = active === state;
      if (!wasOpen) open(state);
      const enabled = state.options.filter(option => !option.disabled).map(option => option.index);
      if (!enabled.length) return;
      let index = state.index;
      if (key === 'Home') index = enabled[0];
      else if (key === 'End') index = enabled.at(-1);
      else if (wasOpen) index = enabled[Math.max(0, Math.min(enabled.length - 1, enabled.indexOf(index) + (key === 'ArrowDown' ? 1 : -1)))];
      highlight(state, index);return;
    }
    if (key.length === 1 && key.trim()) {
      event.preventDefault();if (active !== state) open(state);
      const now = performance.now();
      state.search = now - (state.searchTime || 0) < 700 ? (state.search || '') + key : key;
      state.searchTime = now;
      const query = [...state.search].every(char => char === state.search[0]) ? key : state.search;
      const enabled = state.options.filter(option => !option.disabled);
      const offset = enabled.findIndex(option => option.index === state.index) + (query.length === 1 ? 1 : 0);
      const ordered = [...enabled.slice(offset), ...enabled.slice(0, offset)];
      const match = ordered.find(option => option.text.toLocaleLowerCase().startsWith(query.toLocaleLowerCase()));
      if (match) highlight(state, match.index);
    }
  }
  function enhance(select) {
    if (select.multiple || select.size > 1 || states.has(select)) return;
    const wrapper = document.createElement('span');wrapper.className = 'care-select';
    wrapper.dataset.selectId = select.id || '';
    select.before(wrapper);wrapper.append(select);
    select.classList.add('care-select-native');select.tabIndex = -1;select.setAttribute('aria-hidden','true');
    const trigger = document.createElement('button');trigger.type = 'button';trigger.className = 'care-select-trigger';
    const menuId = 'care-select-menu-' + (++serial);
    trigger.id = select.id ? select.id + '--trigger' : menuId + '--trigger';
    trigger.setAttribute('role','combobox');trigger.setAttribute('aria-haspopup','listbox');
    trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',menuId);trigger.dataset.i18nSkip = '';
    const value = document.createElement('span');value.className = 'care-select-value';trigger.append(value);
    trigger.insertAdjacentHTML('beforeend','<svg class="care-select-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>');
    wrapper.append(trigger);
    // Keep a filter label with its control when a narrow toolbar wraps.
    const label = wrapper.previousElementSibling;
    if (wrapper.parentElement.classList.contains('filters') && label?.tagName === 'LABEL' && label.htmlFor === select.id) {
      const field = document.createElement('span');field.className = 'care-select-field';
      label.before(field);field.append(label,wrapper);
    }
    const state = {select, wrapper, trigger, value, menuId, options:[]};states.set(select,state);
    trigger.addEventListener('click', () => active === state ? close() : open(state));
    trigger.addEventListener('keydown', event => keydown(event,state));
    select.addEventListener('change', () => sync(state));sync(state);
  }
  function refresh() {
    if (active && !active.select.isConnected) close();
    document.querySelectorAll('select').forEach(select => {enhance(select);if (states.has(select)) sync(states.get(select));});
  }
  const observer = new MutationObserver(records => {
    if (!records.some(record => !(record.target.nodeType === 1 ? record.target : record.target.parentElement)?.closest('.care-select-trigger,.care-select-menu'))) return;
    if (queued) return;queued = true;
    queueMicrotask(() => {queued = false;refresh();});
  });
  observer.observe(document.documentElement,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['disabled','selected','aria-label']});
  document.addEventListener('pointerdown', event => {
    if (active && !active.wrapper.contains(event.target) && !active.menu.contains(event.target)) close();
  },true);
  document.addEventListener('keydown', event => {
    if (!active) return;
    if (event.key === 'Escape') {event.preventDefault();event.stopPropagation();close(true);}
    else if (event.key === 'Tab') close();
  },true);
  document.addEventListener('click', event => {
    if (event.target.closest('button,input,a')) return;
    const label = event.target.closest('label');if (!label) return;
    const select = label.control?.tagName === 'SELECT' ? label.control : label.querySelector('select');
    if (select && states.has(select)) {event.preventDefault();states.get(select).trigger.focus();}
  });
  document.addEventListener('scroll', event => {
    if (!active || active.menu.contains(event.target)) return;
    // Browsers may finish scrolling a control into view just after its click.
    // Keep the menu anchored during that scroll instead of dismissing it.
    const state = active;requestAnimationFrame(() => position(state));
  },true);
  window.addEventListener('resize', () => {if(active)position(active);});
  window.visualViewport?.addEventListener('resize', () => {if(active)position(active);});
  window.addEventListener('pagehide', () => close());
  window.CareSelect = {refresh,close};refresh();
})();
