/* ==========================================================================
   Crescent Care Portals — shared core
   - App shell (sidebar, top bar, account menu) for every portal
   - Demo session handling (localStorage)
   - UI helpers: icons, formatting, tables, modals, tabs, toasts, gauges, charts
   Replace the session/auth functions with real API calls when wiring the backend.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ---------------- Icons (Feather-style, stroke based) ---------------- */
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    bar: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    wallet: '<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M16 15h2"/>',
    card: '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
    'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    alert: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'alert-triangle': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    trending: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    undo: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    bridge: '<path d="M2 18h20"/><path d="M5 18v-6"/><path d="M19 18v-6"/><path d="M2 10c4-5 16-5 20 0"/><path d="M12 18v-9"/>',
    hospital: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    sort: '<path d="M7 15l5 5 5-5"/><path d="M7 9l5-5 5 5"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------------- Formatting ---------------- */
  const fmt = {
    money(n, opts) {
      if (n === null || n === undefined || n === '') return '—';
      const v = Number(n);
      const s = Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: (opts && opts.dp) || 0, minimumFractionDigits: (opts && opts.dp) || 0 });
      return (v < 0 ? '-' : '') + 'Rs ' + s;
    },
    compact(n) {
      const v = Number(n) || 0, a = Math.abs(v);
      if (a >= 1e7) return 'Rs ' + (v / 1e6).toFixed(1) + 'M';
      if (a >= 1e6) return 'Rs ' + (v / 1e6).toFixed(2) + 'M';
      if (a >= 1e3) return 'Rs ' + (v / 1e3).toFixed(1) + 'K';
      return 'Rs ' + v.toFixed(0);
    },
    num(n) { return (Number(n) || 0).toLocaleString('en-US'); },
    pct(n, dp) { return (Number(n) || 0).toFixed(dp === undefined ? 0 : dp) + '%'; },
    date(d) {
      if (!d) return 'N/A';
      const x = d instanceof Date ? d : new Date(d);
      if (isNaN(x)) return d;
      return x.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    },
    datetime(d) {
      if (!d) return 'N/A';
      const x = d instanceof Date ? d : new Date(d);
      return fmt.date(x) + ', ' + x.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    },
    initials(name) { return (name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0].toUpperCase()).join(''); },
    esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  };

  /* ---------------- Status → badge colour ---------------- */
  const STATUS_TONE = {
    'paid': 'success', 'approved': 'success', 'valid claim': 'info', 'processed': 'success', 'active': 'success', 'healthy': 'success',
    'submitted': 'info', 'in payment': 'info', 'pending': 'warning', 'pending review': 'warning', 'pending approval': 'violet',
    'pre-authorization': 'violet', 'pre-auth': 'violet', 'bridge funding': 'violet', 'awaiting finance head': 'warning', 'awaiting selection': 'violet',
    'requirement': 'warning', 'returned': 'warning', 'under review': 'warning', 'outstanding': 'warning',
    'rejected': 'danger', 'rejected claim': 'danger', 'not approved': 'danger', 'disabled': 'danger', 'suspended': 'danger', 'overdrawn': 'danger',
    'withdrawn': '', 'cancelled': '', 'superseded': '', 'closed': ''
  };
  function badge(text, tone) {
    const t = tone !== undefined ? tone : (STATUS_TONE[String(text).toLowerCase()] || '');
    return '<span class="badge ' + t + '">' + fmt.esc(text) + '</span>';
  }

  /* ---------------- Session (demo only) ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  const session = {
    get(portal) { return store.get('cc.session.' + portal, null); },
    set(portal, data) { store.set('cc.session.' + portal, data); },
    clear(portal) { store.del('cc.session.' + portal); }
  };

  /* ---------------- Portal definitions ---------------- */
  const PORTALS = {
    member: {
      name: 'Member Portal', login: 'login.html',
      nav: [['dashboard', 'Dashboard', 'grid'], ['profile', 'Profile', 'user'], ['utilization', 'Utilization', 'pie'], ['claims', 'My Claims', 'file-text']]
    },
    hr: {
      name: 'HR Portal', login: '../member/login.html?as=hr',
      nav: [['dashboard', 'Dashboard', 'grid'], ['reports', 'Reports', 'bar'], ['downloads', 'Downloads', 'download']]
    },
    provider: {
      name: 'Provider Portal', login: 'login.html',
      nav: [['dashboard', 'Dashboard', 'grid'], ['reports', 'Reports', 'bar'], ['approval', 'Approval', 'clipboard'], ['bills', 'Bills', 'card']]
    },
    partner: {
      name: 'Partner Portal', login: 'login.html',
      nav: [['overview', 'Overview', 'grid'], ['claims', 'Claims', 'file-text'], ['approvals', 'Approvals', 'check-circle'], ['bridge', 'Bridge funding', 'bridge']],
      adminNav: [['admin-partners', 'Partners', 'building'], ['admin-users', 'Users', 'users']]
    }
  };

  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  }

  /* ---------------- App shell ----------------
     Usage: <body data-portal="member" data-page="dashboard" data-title="Dashboard">
            <main id="page"> ...page content... </main>
     The shell wraps #page with sidebar + top bar. */
  function initShell(opts) {
    opts = opts || {};
    const body = document.body;
    const portalKey = body.dataset.portal;
    const portal = PORTALS[portalKey];
    const page = body.dataset.page;
    const title = body.dataset.title || '';
    const user = session.get(portalKey);
    if (!user) { location.replace(portal.login); return null; }

    const navItems = (portalKey === 'partner' && user.role === 'portal_admin') ? portal.adminNav : portal.nav;
    if (opts.guard && !opts.guard(user)) { location.replace(navItems[0][0] + '.html'); return null; }

    const pageEl = document.getElementById('page');
    const app = document.createElement('div');
    app.className = 'app';

    const sideOrg = opts.sideOrg ? '<div class="side-org">' + opts.sideOrg(user) + '</div>' : '';
    const counts = opts.navCounts ? opts.navCounts(user) : {};
    const navHtml = navItems.map(([id, label, ic]) =>
      '<a href="' + id + '.html" class="' + (id === page ? 'active' : '') + '">' + icon(ic) + '<span>' + label + '</span>' +
      (counts[id] ? '<span class="count">' + counts[id] + '</span>' : '') + '</a>').join('');

    const menuExtra = opts.menuItems ? opts.menuItems(user) : '';
    app.innerHTML =
      '<aside class="sidebar" id="sidebar">' +
        '<div class="brand"><div class="brand-mark">CC</div><div class="brand-text"><strong>Crescent Care</strong><span>' + portal.name + '</span></div></div>' +
        sideOrg +
        '<nav class="nav">' + navHtml + '</nav>' +
        '<div class="side-foot">' +
          (opts.sideFoot ? opts.sideFoot(user) : '') +
          '<button class="btn ghost" data-logout>' + icon('logout') + 'Log out</button>' +
        '</div>' +
      '</aside>' +
      '<div class="backdrop" data-close-nav></div>' +
      '<div class="main">' +
        '<header class="topbar">' +
          '<button class="btn icon ghost menu-btn" data-open-nav aria-label="Open menu">' + icon('menu') + '</button>' +
          '<div class="titles"><div class="greet">' + greeting() + ', ' + fmt.esc(user.firstName || user.name) + '</div><div class="page-title">' + fmt.esc(title) + '</div></div>' +
          '<div class="spacer"></div>' +
          (opts.topRight ? opts.topRight(user) : '') +
          '<div class="account">' +
            '<button data-account aria-label="Account menu"><span class="avatar">' + fmt.initials(user.name) + '</span>' + icon('chevron-down', 'ic-sm') + '</button>' +
            '<div class="menu" id="account-menu">' +
              '<div class="menu-head"><strong>' + fmt.esc(user.name) + '</strong><span class="muted small">' + fmt.esc(user.subtitle || '') + '</span></div>' +
              menuExtra +
              '<button class="menu-item danger" data-logout>' + icon('logout') + 'Log out</button>' +
            '</div>' +
          '</div>' +
        '</header>' +
        '<div class="content" id="content"></div>' +
      '</div>';

    pageEl.parentNode.insertBefore(app, pageEl);
    app.querySelector('#content').appendChild(pageEl);
    if (!document.querySelector('.toasts')) {
      const t = document.createElement('div'); t.className = 'toasts'; document.body.appendChild(t);
    }

    // interactions
    const menu = app.querySelector('#account-menu');
    app.querySelector('[data-account]').addEventListener('click', e => { e.stopPropagation(); menu.classList.toggle('open'); });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.classList.remove('open'); });
    app.querySelectorAll('[data-logout]').forEach(b => b.addEventListener('click', () => {
      session.clear(portalKey);
      location.href = portal.login;
    }));
    app.querySelector('[data-open-nav]').addEventListener('click', () => body.classList.add('nav-open'));
    app.querySelector('[data-close-nav]').addEventListener('click', () => body.classList.remove('nav-open'));

    bindTabs(document);
    // decorate collapsible filter headers
    document.querySelectorAll('.filters > summary').forEach(s => {
      if (!s.querySelector('.ic')) s.innerHTML = icon('filter', 'ic-sm') + '<span>' + s.innerHTML + '</span>' + icon('chevron-down', 'chev');
    });
    return user;
  }

  /* ---------------- Tabs ----------------
     <div class="tabs" data-tabs="grp"><button data-tab="a" class="active">A</button>...</div>
     <section data-tab-panel="grp:a">...</section> */
  function bindTabs(root) {
    root.querySelectorAll('[data-tabs]').forEach(bar => {
      if (bar.dataset.bound) return;
      bar.dataset.bound = '1';
      const grp = bar.dataset.tabs;
      bar.addEventListener('click', e => {
        const b = e.target.closest('[data-tab]');
        if (!b) return;
        activateTab(grp, b.dataset.tab);
      });
    });
  }
  function activateTab(grp, tab) {
    const bar = document.querySelector('[data-tabs="' + grp + '"]');
    if (!bar) return;
    bar.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x.dataset.tab === tab));
    document.querySelectorAll('[data-tab-panel^="' + grp + ':"]').forEach(p => p.classList.toggle('hidden', p.dataset.tabPanel !== grp + ':' + tab));
    bar.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
  }

  /* ---------------- Toasts ---------------- */
  function toast(msg, type) {
    let wrap = document.querySelector('.toasts');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toasts'; document.body.appendChild(wrap); }
    const t = document.createElement('div');
    t.className = 'toast ' + (type || 'success');
    t.innerHTML = icon(type === 'error' ? 'x-circle' : type === 'info' ? 'alert' : 'check-circle') + '<span>' + fmt.esc(msg) + '</span>';
    wrap.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; }, 3200);
    setTimeout(() => t.remove(), 3600);
  }

  /* ---------------- Modal ----------------
     CC.modal({ title, body, size:'lg', actions:[{label, cls, onClick(m)}] }) → { el, close, setBody, setActions } */
  function modal(o) {
    const ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.innerHTML = '<div class="modal ' + (o.size || '') + '" role="dialog" aria-modal="true">' +
      '<div class="modal-head"><div><h2>' + (o.title || '') + '</h2>' + (o.subtitle ? '<div class="muted small">' + o.subtitle + '</div>' : '') + '</div>' +
      '<button class="btn icon ghost" data-close aria-label="Close">' + icon('x') + '</button></div>' +
      '<div class="modal-body"></div><div class="modal-foot"></div></div>';
    const m = {
      el: ov,
      body: ov.querySelector('.modal-body'),
      close() { ov.remove(); document.removeEventListener('keydown', onKey); if (o.onClose) o.onClose(); },
      setBody(html) { m.body.innerHTML = html; },
      setTitle(html) { ov.querySelector('.modal-head h2').innerHTML = html; },
      setActions(actions) {
        const foot = ov.querySelector('.modal-foot');
        foot.innerHTML = '';
        foot.classList.toggle('hidden', !actions || !actions.length);
        (actions || []).forEach(a => {
          const b = document.createElement('button');
          b.className = 'btn ' + (a.cls || '');
          b.innerHTML = a.label;
          if (a.disabled) b.disabled = true;
          if (a.id) b.id = a.id;
          b.addEventListener('click', () => a.onClick ? a.onClick(m, b) : m.close());
          foot.appendChild(b);
        });
      }
    };
    function onKey(e) { if (e.key === 'Escape') m.close(); }
    if (typeof o.body === 'string') m.body.innerHTML = o.body; else if (o.body) m.body.appendChild(o.body);
    m.setActions(o.actions === undefined ? [{ label: 'Close' }] : o.actions);
    ov.querySelector('[data-close]').addEventListener('click', () => m.close());
    ov.addEventListener('mousedown', e => { if (e.target === ov) m.close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(ov);
    return m;
  }
  function confirmDialog(title, html, okLabel, okCls) {
    return new Promise(resolve => {
      modal({
        title, body: html, onClose: () => resolve(false),
        actions: [{ label: 'Cancel', onClick: m => m.close() }, { label: okLabel || 'Confirm', cls: okCls || 'primary', onClick: m => { resolve(true); m.close(); } }]
      });
    });
  }

  /* ---------------- Data table ----------------
     CC.table(el, { columns:[{key,label,num,render(row,i),sort:true}], rows, pageSize, empty, rowNumbers,
                    selectable(row) → bool, onSelect(selectedRows), onRowClick(row), footer(rows) → html }) */
  function table(el, o) {
    if (typeof el === 'string') el = document.querySelector(el);
    const state = { rows: o.rows || [], page: 0, size: o.pageSize || 10, sortKey: o.sortKey || null, sortDir: o.sortDir || 1, selected: new Set() };
    const keyOf = o.rowKey || (r => r.id);

    function sorted() {
      if (!state.sortKey) return state.rows;
      const col = o.columns.find(c => c.key === state.sortKey);
      const val = col && col.sortValue ? col.sortValue : (r => r[state.sortKey]);
      return state.rows.slice().sort((a, b) => {
        const x = val(a), y = val(b);
        return (x > y ? 1 : x < y ? -1 : 0) * state.sortDir;
      });
    }

    function render() {
      const all = sorted();
      const pages = Math.max(1, Math.ceil(all.length / state.size));
      if (state.page >= pages) state.page = pages - 1;
      const start = state.page * state.size;
      const rows = all.slice(start, start + state.size);
      const sel = !!o.selectable;
      const selectableOnPage = sel ? rows.filter(o.selectable) : [];
      const allChecked = selectableOnPage.length && selectableOnPage.every(r => state.selected.has(keyOf(r)));

      let h = '<div class="table-wrap"><table class="table"><thead><tr>';
      if (sel) h += '<th style="width:36px"><input type="checkbox" data-all ' + (allChecked ? 'checked' : '') + (selectableOnPage.length ? '' : ' disabled') + ' aria-label="Select all"></th>';
      if (o.rowNumbers) h += '<th style="width:48px">#</th>';
      o.columns.forEach(c => {
        const arrow = state.sortKey === c.key ? (state.sortDir > 0 ? ' ▲' : ' ▼') : '';
        h += '<th class="' + (c.num ? 'num ' : '') + (c.sort ? 'sortable' : '') + '" data-sort="' + (c.sort ? c.key : '') + '">' + c.label + arrow + '</th>';
      });
      h += '</tr></thead><tbody>';
      if (!rows.length) {
        h += '<tr><td class="empty" colspan="' + (o.columns.length + (sel ? 1 : 0) + (o.rowNumbers ? 1 : 0)) + '">' + (o.empty || 'No records found') + '</td></tr>';
      }
      rows.forEach((r, i) => {
        const k = keyOf(r);
        const isSel = state.selected.has(k);
        h += '<tr data-key="' + fmt.esc(k) + '" class="' + (o.onRowClick ? 'clickable ' : '') + (isSel ? 'selected' : '') + '">';
        if (sel) h += '<td><input type="checkbox" data-row ' + (isSel ? 'checked' : '') + (o.selectable(r) ? '' : ' disabled') + ' aria-label="Select row"></td>';
        if (o.rowNumbers) h += '<td class="muted">' + (start + i + 1) + '</td>';
        o.columns.forEach(c => {
          const v = c.render ? c.render(r, start + i) : fmt.esc(r[c.key]);
          h += '<td class="' + (c.num ? 'num' : '') + (c.cls ? ' ' + c.cls : '') + '">' + (v === undefined || v === null || v === '' ? '—' : v) + '</td>';
        });
        h += '</tr>';
      });
      h += '</tbody>';
      if (o.footer && all.length) h += '<tfoot>' + o.footer(all) + '</tfoot>';
      h += '</table></div>';
      if (o.paging !== false) {
        h += '<div class="pager"><div class="info">' + (all.length ? 'Showing ' + (start + 1) + '–' + (start + rows.length) + ' of ' + all.length : '0 records') + '</div>' +
          '<div class="row"><button class="btn sm" data-prev ' + (state.page === 0 ? 'disabled' : '') + '>' + icon('chevron-left', 'ic-sm') + 'Previous</button>' +
          '<span class="small muted">Page ' + (state.page + 1) + ' of ' + pages + '</span>' +
          '<button class="btn sm" data-next ' + (state.page >= pages - 1 ? 'disabled' : '') + '>Next' + icon('chevron-right', 'ic-sm') + '</button></div></div>';
      }
      el.innerHTML = h;
      rowIndex = {};
      rows.forEach(r => { rowIndex[keyOf(r)] = r; });
    }
    let rowIndex = {};

    el.addEventListener('click', e => {
      if (e.target.closest('[data-prev]')) { state.page--; render(); return; }
      if (e.target.closest('[data-next]')) { state.page++; render(); return; }
      const th = e.target.closest('th[data-sort]');
      if (th && th.dataset.sort) {
        if (state.sortKey === th.dataset.sort) state.sortDir *= -1; else { state.sortKey = th.dataset.sort; state.sortDir = 1; }
        render(); return;
      }
      if (e.target.matches('[data-all]')) {
        const all = sorted().slice(state.page * state.size, state.page * state.size + state.size).filter(o.selectable);
        all.forEach(r => e.target.checked ? state.selected.add(keyOf(r)) : state.selected.delete(keyOf(r)));
        render(); fireSelect(); return;
      }
      if (e.target.matches('[data-row]')) {
        const k = e.target.closest('tr').dataset.key;
        const r = rowIndex[k];
        if (e.target.checked) state.selected.add(keyOf(r)); else state.selected.delete(keyOf(r));
        render(); fireSelect(); return;
      }
      const act = e.target.closest('[data-action]');
      if (act && o.onAction) {
        const k = act.closest('tr').dataset.key;
        o.onAction(act.dataset.action, rowIndex[k], act);
        return;
      }
      if (o.onRowClick && !e.target.closest('button, a, input')) {
        const tr = e.target.closest('tbody tr[data-key]');
        if (tr && rowIndex[tr.dataset.key]) o.onRowClick(rowIndex[tr.dataset.key]);
      }
    });
    function fireSelect() {
      if (o.onSelect) o.onSelect(state.rows.filter(r => state.selected.has(keyOf(r))));
    }

    render();
    return {
      setRows(rows, keepPage) { state.rows = rows; if (!keepPage) state.page = 0;
        const keys = new Set(rows.filter(o.selectable || (() => false)).map(keyOf));
        state.selected.forEach(k => { if (!keys.has(k)) state.selected.delete(k); });
        render(); fireSelect(); },
      getRows() { return sorted(); },
      getSelected() { return state.rows.filter(r => state.selected.has(keyOf(r))); },
      clearSelection() { state.selected.clear(); render(); fireSelect(); },
      setSort(key, dir) { state.sortKey = key; state.sortDir = dir || 1; render(); },
      render
    };
  }

  /* ---------------- Filters helper ----------------
     Reads all [name] fields inside a container into an object. */
  function readForm(container) {
    const o = {};
    container.querySelectorAll('[name]').forEach(f => {
      if (f.type === 'checkbox') o[f.name] = f.checked;
      else if (f.type === 'radio') { if (f.checked) o[f.name] = f.value; }
      else o[f.name] = f.value.trim();
    });
    return o;
  }
  function clearForm(container) {
    container.querySelectorAll('[name]').forEach(f => {
      if (f.type === 'checkbox' || f.type === 'radio') f.checked = false; else f.value = '';
    });
  }
  const has = (hay, needle) => !needle || String(hay || '').toLowerCase().includes(String(needle).toLowerCase());

  /* ---------------- CSV export ---------------- */
  function exportCsv(filename, columns, rows) {
    const esc = v => '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""') + '"';
    const lines = [columns.map(c => esc(c.label)).join(',')].concat(rows.map(r => columns.map(c => esc(c.csv ? c.csv(r) : r[c.key])).join(',')));
    downloadBlob(filename, lines.join('\r\n'), 'text/csv');
  }
  function downloadBlob(filename, content, type) {
    const blob = new Blob([content], { type: type || 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------------- Gauge (semi-circle SVG) ---------------- */
  function gauge(pct, o) {
    o = o || {};
    const p = Math.max(0, Math.min(100, Number(pct) || 0));
    const color = o.color || (p >= 85 ? 'var(--danger)' : p >= 60 ? 'var(--warning)' : 'var(--primary)');
    const r = 70, c = Math.PI * r, off = c * (1 - p / 100);
    return '<div class="gauge"><svg viewBox="0 0 180 110">' +
      '<path d="M20 95 A70 70 0 0 1 160 95" fill="none" stroke="var(--neutral-soft)" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M20 95 A70 70 0 0 1 160 95" fill="none" stroke="' + color + '" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      '<text x="90" y="90" text-anchor="middle" class="g-val">' + p.toFixed(o.dp || 0) + '%</text></svg>' +
      (o.label ? '<div class="g-label">' + o.label + '</div>' : '') + (o.sub ? '<div class="g-sub">' + o.sub + '</div>' : '') + '</div>';
  }

  /* ---------------- Misc ---------------- */
  function qs(name) { return new URLSearchParams(location.search).get(name); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function monthCalendar(date) {
    const d = date || new Date();
    const y = d.getFullYear(), m = d.getMonth();
    const first = new Date(y, m, 1);
    const startDay = (first.getDay() + 6) % 7; // Monday first
    const daysIn = new Date(y, m + 1, 0).getDate();
    const prevDays = new Date(y, m, 0).getDate();
    let h = '<div class="row between mb-8"><strong>' + d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) + '</strong></div><table class="cal"><thead><tr>' +
      ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(x => '<th>' + x + '</th>').join('') + '</tr></thead><tbody><tr>';
    let cell = 0;
    for (let i = 0; i < startDay; i++, cell++) h += '<td class="other"><span>' + (prevDays - startDay + i + 1) + '</span></td>';
    for (let day = 1; day <= daysIn; day++, cell++) {
      if (cell % 7 === 0 && cell) h += '</tr><tr>';
      h += '<td class="' + (day === d.getDate() ? 'today' : '') + '"><span>' + day + '</span></td>';
    }
    let n = 1;
    while (cell % 7 !== 0) { h += '<td class="other"><span>' + (n++) + '</span></td>'; cell++; }
    return h + '</tr></tbody></table>';
  }
  /* Simulated document download (no backend yet) */
  function fakeDownload(name, text) {
    downloadBlob(name.replace(/\s+/g, '-') + '.txt', text || ('Crescent Care\n' + name + '\n\nPlaceholder file — connect this button to the real document endpoint.'));
    toast('Downloading ' + name);
  }

  global.CC = {
    icon, fmt, badge, store, session, PORTALS, initShell, bindTabs, activateTab, toast, modal, confirm: confirmDialog,
    table, readForm, clearForm, has, exportCsv, downloadBlob, fakeDownload, gauge, qs, $, $$, monthCalendar, greeting
  };
})(window);
