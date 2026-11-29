/* ==========================================================================
   Partner portal UI helpers (presentation only)
   - data-surface detection (mac / desktop / touch) and the glass-intensity setting
   - sliding indicators for tabs and segmented controls
   - count-up, crescent gauge, command palette, settings sheet, "more" sheet
   Loaded in <head> on Partner pages. Nothing here touches business logic.
   ========================================================================== */
(function (global) {
  'use strict';
  if (global.PartnerUI) return;
  const root = document.documentElement;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- surface tiers ---------------- */
  function detectSurface() {
    const uad = navigator.userAgentData, plat = (uad && uad.platform) || navigator.platform || '';
    const isMac = /mac/i.test(plat);
    const coarse = matchMedia('(pointer: coarse)').matches || (isMac && navigator.maxTouchPoints > 1); // iPad reports as Mac with touch
    if (coarse || innerWidth < 820) return 'touch';
    return isMac ? 'mac' : 'desktop';
  }
  function applySurface() {
    const level = store.get('cc.glass.level', 'auto');
    root.dataset.surface = level === 'rich' ? 'mac' : level === 'subtle' ? 'desktop' : level === 'off' ? 'touch' : detectSurface();
    root.dataset.glass = level;
  }
  applySurface();
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(applySurface, 150); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (global.CC && !['light', 'dark'].includes(store.get('cc.theme', null))) global.CC.applyPrefs(); });

  /* ---------------- sliding indicator for .tabs / .seg ---------------- */
  function place(c) {
    let ind = c.querySelector(':scope > .seg-ind');
    if (!ind) { ind = document.createElement('span'); ind.className = 'seg-ind'; ind.setAttribute('aria-hidden', 'true'); c.prepend(ind); c.classList.add('has-ind'); }
    const a = c.querySelector(':scope > button.active');
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1; ind.style.width = a.offsetWidth + 'px'; ind.style.height = a.offsetHeight + 'px';
    ind.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
  }
  function enhanceSegments() { document.querySelectorAll('body[data-portal="partner"] .tabs, body[data-portal="partner"] .seg').forEach(place); }
  let sched = 0;
  const queue = () => { if (sched) return; sched = requestAnimationFrame(() => { sched = 0; enhanceSegments(); }); };

  /* ---------------- count-up ---------------- */
  function countUp(el, to, o) {
    o = o || {};
    const fmt = o.format || (v => Math.round(v).toLocaleString('en-US'));
    if (reduceMotion() || !isFinite(to)) { el.textContent = fmt(to); return; }
    const dur = o.duration || 1100, t0 = performance.now(), from = o.from || 0;
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------------- crescent gauge ----------------
     d = { balance, promised, free, owed }  (money). A 270 degree arc: promised (saffron), free (lagoon), owed (thin rose ring). */
  function gauge(host, d, o) {
    o = o || {};
    const fmt = o.format || (v => Math.round(v).toLocaleString('en-US'));
    const R = 124, SW = 22, C = 160, SWEEP = 270, START = 135;
    const pt = (r, deg) => { const a = deg * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
    const arc = (r, a0, a1) => { const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1), large = (a1 - a0) > 180 ? 1 : 0; return 'M' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2); };
    const bal = Math.max(1, d.balance), over = d.free < 0;
    const pr = Math.min(1, Math.max(0, d.promised) / bal), fr = over ? 0 : Math.max(0, 1 - pr);
    const owedP = Math.min(1, Math.max(0, d.owed) / bal);
    const gap = 3;                                                     // visual gap between segments, in degrees
    const a0 = START, aP = START + SWEEP * pr, aF = START + SWEEP * (pr + fr);
    const len = r => 2 * Math.PI * r * SWEEP / 360;
    const seg = (cls, r, from, to, w) => (to - from) > 0.4 ? '<path class="g-seg ' + cls + '" d="' + arc(r, from, to) + '" stroke-width="' + w + '" pathLength="100"/>' : '';
    const p0 = a0, p1 = Math.max(a0, aP - (pr > 0 && fr > 0 ? gap / 2 : 0)), f0 = Math.min(aF, aP + (pr > 0 && fr > 0 ? gap / 2 : 0)), f1 = aF;
    host.innerHTML = '<svg class="gauge" viewBox="0 0 320 320" role="img" aria-label="' + esc('Pool: ' + fmt(d.free) + ' free, ' + Math.round(pr * 100) + '% promised to approved claims' + (d.owed ? ', ' + fmt(d.owed) + ' owed to the company' : '')) + '">' +
      '<path class="g-track" d="' + arc(R, START, START + SWEEP) + '" stroke-width="' + SW + '"/>' +
      seg('promised', R, p0, p1, SW) + seg('free', R, f0, f1, SW) + (over ? seg('over', R, START, START + SWEEP, SW) : '') +
      '<path class="g-track thin" d="' + arc(R + 22, START, START + SWEEP) + '" stroke-width="4"/>' +
      (owedP > 0 ? '<path class="g-seg owed" d="' + arc(R + 22, START, START + SWEEP * owedP) + '" stroke-width="4" pathLength="100"/>' : '') +
      '</svg><div class="g-center"><span class="g-label">Free for new approvals</span><b class="g-value" data-count></b><span class="g-sub">' + Math.round(pr * 100) + '% of the pool is promised</span></div>';
    const v = host.querySelector('[data-count]');
    if (o.animate === false) v.textContent = 'Rs ' + fmt(d.free); else countUp(v, d.free, { format: x => 'Rs ' + fmt(x), duration: o.duration || 1200 });
    // sweep: draw each segment from its start
    host.querySelectorAll('.g-seg').forEach((p, i) => {
      if (reduceMotion() || o.animate === false) return;
      p.style.strokeDasharray = '0 100'; p.style.transition = 'none';
      requestAnimationFrame(() => requestAnimationFrame(() => { p.style.transition = 'stroke-dasharray 1.1s cubic-bezier(.2,.8,.2,1) ' + (i * 0.12) + 's'; p.style.strokeDasharray = '100 100'; }));
    });
    return host;
  }

  /* ---------------- command palette ---------------- */
  function openPalette() {
    if (document.querySelector('.palette')) return;
    const CC = global.CC, extra = global.PartnerUI.actions || [];
    const nav = [...document.querySelectorAll('.sidebar .nav a')].map(a => ({ label: a.querySelector('.nav-label') ? a.querySelector('.nav-label').textContent : a.textContent.trim(), hint: 'Go to', href: a.getAttribute('href') }));
    const shortcuts = [{ label: 'Flagged claims', hint: 'Go to', href: 'claims.html?flag=1' }, { label: 'Claims returned to the claims department', hint: 'Go to', href: 'claims.html?stage=returned' }];
    const acts = [
      { label: 'Settings', hint: 'Open', run: () => openSettings() },
      { label: 'Alert preferences', hint: 'Open', run: () => global.Notify && global.Notify.openPrefs('partner') },
      { label: 'Toggle light and dark theme', hint: 'Action', run: () => CC.setPref('theme', CC.prefs.theme === 'dark' ? 'light' : 'dark') },
      { label: 'Get help', hint: 'Open', run: () => { const b = document.querySelector('[data-help]'); if (b) b.click(); } },
      { label: 'Log out', hint: 'Action', run: () => { const b = document.querySelector('[data-logout]'); if (b) b.click(); } }
    ];
    const items = nav.concat(shortcuts, extra, acts);
    const ov = document.createElement('div');
    ov.className = 'palette'; ov.innerHTML = '<div class="palette-box" role="dialog" aria-modal="true" aria-label="Command palette"><div class="palette-in"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
      '<input type="text" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" placeholder="Search pages and actions" aria-label="Search pages and actions" autocomplete="off"><kbd>Esc</kbd></div><ul id="pal-list" role="listbox"></ul></div>';
    document.body.appendChild(ov);
    const input = ov.querySelector('input'), list = ov.querySelector('ul');
    let idx = 0, shown = items;
    const draw = () => {
      list.innerHTML = shown.length ? shown.map((it, i) => '<li role="option" id="pal-' + i + '" aria-selected="' + (i === idx) + '" data-i="' + i + '"><span>' + esc(it.label) + '</span><em>' + esc(it.hint) + '</em></li>').join('') : '<li class="empty">No matches</li>';
      input.setAttribute('aria-activedescendant', shown.length ? 'pal-' + idx : '');
      const a = list.querySelector('[aria-selected="true"]'); if (a) a.scrollIntoView({ block: 'nearest' });
    };
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey, true); if (last && last.focus) last.focus(); };
    const choose = i => { const it = shown[i]; if (!it) return; close(); if (it.href) location.href = it.href; else if (it.run) setTimeout(it.run, 30); };
    const last = document.activeElement;
    function onKey(e) {
      if (!document.body.contains(ov)) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); idx = Math.min(shown.length - 1, idx + 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); idx = Math.max(0, idx - 1); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(idx); }
      else if (e.key === 'Tab') { e.preventDefault(); }
    }
    document.addEventListener('keydown', onKey, true);
    input.addEventListener('input', () => { const q = input.value.trim().toLowerCase(); shown = q ? items.filter(it => it.label.toLowerCase().includes(q)) : items; idx = 0; draw(); });
    list.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) choose(+li.dataset.i); });
    ov.addEventListener('mousedown', e => { if (e.target === ov) close(); });
    draw(); input.focus();
  }
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && document.body && document.body.dataset.portal === 'partner') { e.preventDefault(); const p = document.querySelector('.palette'); if (p) p.remove(); else openPalette(); }
  });
  document.addEventListener('click', e => { if (e.target.closest('[data-palette]')) openPalette(); if (e.target.closest('[data-more]')) openMore(); });

  /* ---------------- settings sheet ---------------- */
  function openSettings() {
    const CC = global.CC, S = store;
    const cur = () => ({ theme: ['light', 'dark'].includes(S.get('cc.theme', null)) ? S.get('cc.theme', null) : 'system', glass: S.get('cc.glass.level', 'auto'), dens: S.get('cc.density', 'comfortable') });
    const seg = (name, opts, val) => '<div class="seg" role="group" aria-label="' + name + '" data-set="' + name + '">' + opts.map(o => '<button type="button" data-v="' + o[0] + '" class="' + (o[0] === val ? 'active' : '') + '" aria-pressed="' + (o[0] === val) + '">' + o[1] + '</button>').join('') + '</div>';
    const draw = () => {
      const c = cur();
      return '<div class="set-row"><div><strong>Theme</strong><div class="small muted">Follows your system by default.</div></div>' + seg('theme', [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']], c.theme) + '</div>' +
        '<div class="set-row"><div><strong>Glass effect</strong><div class="small muted">Auto picks rich glass on Mac, subtle on Windows and Linux, and solid on touch devices. Turned off when your system asks for reduced transparency.</div></div>' + seg('glass', [['auto', 'Auto'], ['rich', 'Rich'], ['subtle', 'Subtle'], ['off', 'Off']], c.glass) + '</div>' +
        '<div class="set-row"><div><strong>Table density</strong><div class="small muted">How much room each table row gets.</div></div>' + seg('density', [['comfortable', 'Comfortable'], ['compact', 'Compact']], c.dens) + '</div>' +
        '<div class="set-row"><div><strong>Alert preferences</strong><div class="small muted">Choose how you hear about case updates, payments and briefings.</div></div><button type="button" class="btn sm" data-open-prefs>Open preferences</button></div>';
    };
    const m = CC.modal({ title: 'Settings', subtitle: 'Appearance and notifications', body: draw(), actions: [{ label: 'Done', cls: 'primary', onClick: mm => mm.close() }] });
    m.body.addEventListener('click', e => {
      const b = e.target.closest('[data-set] button'), p = e.target.closest('[data-open-prefs]');
      if (p) { m.close(); if (global.Notify) global.Notify.openPrefs('partner'); return; }
      if (!b) return;
      const k = b.parentElement.dataset.set, v = b.dataset.v;
      if (k === 'theme') CC.setPref('theme', v);
      else if (k === 'glass') { S.set('cc.glass.level', v); applySurface(); }
      else if (k === 'density') { S.set('cc.density', v); document.querySelectorAll('.table').forEach(t => { t.dataset.density = v; }); root.dataset.density = v; }
      m.setBody(draw()); queue();
    });
  }
  root.dataset.density = store.get('cc.density', 'comfortable');

  /* ---------------- "more" sheet for the mobile bottom bar ---------------- */
  function openMore() {
    const CC = global.CC;
    const links = [...document.querySelectorAll('.sidebar .nav a')].slice(4);
    const body = '<ul class="more-list">' + links.map(a => '<li><a href="' + a.getAttribute('href') + '">' + (a.querySelector('svg') ? a.querySelector('svg').outerHTML : '') + '<span>' + esc(a.querySelector('.nav-label') ? a.querySelector('.nav-label').textContent : a.textContent.trim()) + '</span></a></li>').join('') +
      '<li><button type="button" data-more-act="settings">' + CC.icon('settings') + '<span>Settings</span></button></li><li><button type="button" data-more-act="help">' + CC.icon('help') + '<span>Get help</span></button></li><li><button type="button" class="danger" data-more-act="logout">' + CC.icon('logout') + '<span>Log out</span></button></li></ul>';
    const m = CC.modal({ title: 'More', body: body, actions: [] });
    m.el.classList.add('sheet');
    m.body.addEventListener('click', e => {
      const b = e.target.closest('[data-more-act]'); if (!b) return;
      m.close();
      const a = b.dataset.moreAct;
      setTimeout(() => { if (a === 'settings') openSettings(); else if (a === 'help') { const h = document.querySelector('[data-help]'); if (h) h.click(); } else { const l = document.querySelector('[data-logout]'); if (l) l.click(); } }, 30);
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    enhanceSegments();
    new MutationObserver(queue).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', queue);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queue);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  global.PartnerUI = { countUp, gauge, openPalette, openSettings, openMore, applySurface, enhanceSegments, actions: [] };
})(window);
