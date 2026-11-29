/* ==========================================================================
   Demo controls (loaded automatically by the shell)
   - Brand switcher: show the portal in a client's colours and name, live
   - Theme / language / install shortcuts
   - Guided tour: a click-through story per portal that continues across pages
   ========================================================================== */
(function () {
  'use strict';
  if (window.__ccDemo) return;
  window.__ccDemo = true;
  const portal = document.body.dataset.portal;
  const page = document.body.dataset.page;
  const ic = CC.icon;

  /* ---------------- Tours ---------------- */
  const TOURS = {
    member: [
      { page: 'dashboard', sel: '#nudges', title: 'Personal nudges', text: 'The portal thinks for the member: limits running low, claims paid, renewals coming up and free benefits they have not used.' },
      { page: 'dashboard', sel: '[data-notif]', title: 'Smart alerts', text: 'Every important event lands here, so members never have to phone HR to ask "was my claim paid?".' },
      { page: 'card', sel: '.wallet', title: 'Digital insurance card', text: 'No more plastic. Tap to flip: the back carries a QR code that hospitals scan to verify cover in seconds.' },
      { page: 'card', sel: '#card-actions', title: 'Show it, save it, install it', text: 'Full-screen QR for the hospital desk, download as an image, or install the portal on the phone like an app.' },
      { page: 'claims', sel: '#trackers', title: 'Claims tracked like a delivery', text: 'Each claim shows exactly where it is and when the money is expected, the same way people track a parcel.' },
      { page: 'claims', sel: '#snap', title: 'Snap a receipt', text: 'Take a photo of the receipt. The amount, date and hospital are read automatically, turning a 5-minute form into 20 seconds.' },
      { page: 'family', sel: '#family-grid', title: 'Family health hub', text: 'Every covered family member at a glance, with how much cover each person has left.' },
      { page: 'hospitals', sel: '#map', title: 'Find a hospital near me', text: 'Panel hospitals and labs on a map, filtered by cashless, open now and specialty, with one-tap call and directions.' },
      { page: 'doctor', sel: '#doctors', title: 'Doctor Online', text: 'Book a video consultation in two taps, then join the call right from the portal.' },
      { page: 'doctor', sel: '.ai-fab', title: 'Ask Crescent: AI assistant', text: 'Members ask in plain words: "Is dental covered?", "How much OPD is left?". The answers come from their own policy.' },
      { page: 'doctor', sel: '.demo-fab', title: 'Make it theirs', text: 'Switch the whole portal to a client\'s brand colours live, plus dark mode and Urdu. Ready to sell to any corporate client.' }
    ],
    hr: [
      { page: 'dashboard', sel: '#ai-summary', title: 'AI monthly summary', text: 'The month explained in plain English: what changed, why, and who needs attention. No spreadsheet reading needed.' },
      { page: 'dashboard', sel: '#board-btn', title: 'One-click board report', text: 'A print-ready report with KPIs, charts and tables, saved as a PDF in one click.' },
      { page: 'dashboard', sel: '#tiles', title: 'Headline figures', text: 'Lives covered, premium, claims and outstanding amounts, always up to date.' }
    ],
    provider: [
      { page: 'dashboard', sel: '#saved', title: 'Time saved', text: 'Shows the hours the hospital desk saved this month by working online instead of on paper and phone calls.' },
      { page: 'dashboard', sel: '#scan-btn', title: 'Scan the member\'s card', text: 'Scan the QR on the member\'s digital card: eligibility, covered family and remaining limits appear instantly.' }
    ],
    partner: [
      { page: 'overview', sel: '#forecast', title: 'Pool forecast', text: 'Projects when the pool will run low at the current approval rate, so top-ups are planned before claims get stuck.' },
      { page: 'overview', sel: '#flags-tile', title: 'Fraud flags', text: 'Possible duplicates and unusually expensive claims are flagged automatically for a closer look.' },
      { page: 'claims', sel: '#table', title: 'Flags on every claim', text: 'Flagged claims are marked in the list and on the claim page, so reviewers see the risk before they decide.' }
    ]
  };
  const TKEY = 'cc.tour';
  const tour = TOURS[portal] || [];

  function getState() { try { return JSON.parse(sessionStorage.getItem(TKEY)); } catch (e) { return null; } }
  function setState(s) { try { s ? sessionStorage.setItem(TKEY, JSON.stringify(s)) : sessionStorage.removeItem(TKEY); } catch (e) { /* ignore */ } }

  let layer = null;
  function endTour() { setState(null); if (layer) { layer.forEach(n => n.remove()); layer = null; } }
  function go(i) {
    if (i < 0) return;
    if (i >= tour.length) { endTour(); CC.toast('That\'s the tour. Explore on your own!'); return; }
    setState({ portal, i });
    const st = tour[i];
    if (st.page !== page) { location.href = st.page + '.html'; return; }
    show(i);
  }
  function waitFor(sel, cb, tries) {
    const el = document.querySelector(sel);
    if (el && el.getBoundingClientRect().width) return cb(el);
    if ((tries || 0) > 40) return cb(null);
    setTimeout(() => waitFor(sel, cb, (tries || 0) + 1), 100);
  }
  function show(i) {
    const st = tour[i];
    waitFor(st.sel, el => {
      if (!el) { go(i + 1); return; }
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      setTimeout(() => place(el, i), 380);
    });
  }
  function place(el, i) {
    const st = tour[i];
    if (!layer) {
      const dim = document.createElement('div'); dim.className = 'tour-dim';
      const spot = document.createElement('div'); spot.className = 'tour-spot';
      const tip = document.createElement('div'); tip.className = 'tour-tip';
      document.body.append(dim, spot, tip);
      dim.addEventListener('click', endTour);
      layer = [dim, spot, tip];
    }
    const [, spot, tip] = layer;
    const r = el.getBoundingClientRect(), pad = 8;
    Object.assign(spot.style, { top: (r.top - pad) + 'px', left: (r.left - pad) + 'px', width: (r.width + pad * 2) + 'px', height: (r.height + pad * 2) + 'px' });
    tip.innerHTML = '<div class="row between mb-8"><span class="badge primary plain">' + (i + 1) + ' / ' + tour.length + '</span><button class="btn sm icon ghost" data-tend aria-label="End tour">' + ic('x', 'ic-sm') + '</button></div>' +
      '<h3>' + st.title + '</h3><p>' + st.text + '</p>' +
      '<div class="tour-foot"><div class="tour-progress">' + tour.map((_, k) => '<i class="' + (k === i ? 'on' : '') + '"></i>').join('') + '</div>' +
      '<div class="row">' + (i ? '<button class="btn sm" data-tprev>Back</button>' : '') +
      '<button class="btn sm primary" data-tnext>' + (i === tour.length - 1 ? 'Finish' : 'Next') + '</button></div></div>';
    const tw = Math.min(340, innerWidth - 24), th = tip.offsetHeight || 190;
    let top = r.bottom + 16;
    if (top + th > innerHeight - 10) top = Math.max(10, r.top - th - 16);
    const left = Math.min(Math.max(12, r.left + r.width / 2 - tw / 2), innerWidth - tw - 12);
    Object.assign(tip.style, { top: top + 'px', left: left + 'px' });
    tip.querySelector('[data-tnext]').onclick = () => go(i + 1);
    const p = tip.querySelector('[data-tprev]'); if (p) p.onclick = () => go(i - 1);
    tip.querySelector('[data-tend]').onclick = endTour;
  }
  window.addEventListener('resize', () => { const s = getState(); if (layer && s) show(s.i); });

  function startTour() {
    if (!tour.length) { CC.toast('No tour for this portal yet', 'info'); return; }
    go(0);
  }

  /* ---------------- Demo panel ---------------- */
  const fab = document.createElement('button');
  fab.className = 'demo-fab';
  fab.innerHTML = ic('palette', 'ic-sm') + '<span>' + CC.t('Demo controls') + '</span>';
  document.body.appendChild(fab);
  let panel = null;
  function closePanel() { if (panel) { panel.remove(); panel = null; } }
  fab.addEventListener('click', e => {
    e.stopPropagation();
    if (panel) return closePanel();
    const cur = CC.prefs.brand.id;
    panel = document.createElement('div');
    panel.className = 'demo-panel';
    const portalColor = getComputedStyle(document.body).getPropertyValue('--primary');
    panel.innerHTML =
      '<div class="row between mb-8"><strong>' + CC.t('Demo controls') + '</strong><button class="btn sm icon ghost" data-close-panel>' + ic('x', 'ic-sm') + '</button></div>' +
      '<div class="label-text mb-8">Client branding</div>' +
      '<div class="brand-swatches">' + CC.BRANDS.map(b => '<button class="brand-sw ' + (b.id === cur ? 'active' : '') + '" data-brand="' + b.id + '"><i style="background:' + (b.color || (b.id === cur ? portalColor : '#0f766e')) + '">' + b.mark + '</i>' + b.name.split(' ')[0] + '</button>').join('') + '</div>' +
      '<div class="stack mt-16" style="gap:8px">' +
        '<button class="btn block" data-dtheme>' + ic(CC.prefs.theme === 'dark' ? 'sun' : 'moon', 'ic-sm') + (CC.prefs.theme === 'dark' ? 'Light mode' : 'Dark mode') + '</button>' +
        '<button class="btn block" data-dlang>' + ic('globe', 'ic-sm') + (CC.prefs.lang === 'ur' ? 'English' : 'اردو (Urdu)') + '</button>' +
        (tour.length ? '<button class="btn primary block" data-dtour>' + ic('play-circle', 'ic-sm') + CC.t('Start guided tour') + '</button>' : '') +
        '<button class="btn block' + (CC.canInstall() ? '' : ' hidden') + '" data-dinstall>' + ic('smartphone', 'ic-sm') + 'Install as app</button>' +
        '<button class="btn ghost block small" data-dreset>' + ic('refresh', 'ic-sm') + 'Reset demo data</button>' +
      '</div>';
    document.body.appendChild(panel);
    panel.addEventListener('click', ev => {
      ev.stopPropagation();
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.brand) CC.setPref('brand', b.dataset.brand);
      else if ('closePanel' in b.dataset) closePanel();
      else if ('dtheme' in b.dataset) { CC.setPref('theme', CC.prefs.theme === 'dark' ? 'light' : 'dark'); closePanel(); }
      else if ('dlang' in b.dataset) CC.setPref('lang', CC.prefs.lang === 'ur' ? 'en' : 'ur');
      else if ('dtour' in b.dataset) { closePanel(); startTour(); }
      else if ('dinstall' in b.dataset) CC.install();
      else if ('dreset' in b.dataset) {
        CC.confirm('Reset demo data', 'Clears demo changes (claims, bookings, bills, approvals, alerts read) and the branding, theme and language. You stay signed in.', 'Reset').then(ok => {
          if (!ok) return;
          Object.keys(localStorage).filter(k => k.startsWith('cc.') && !k.startsWith('cc.session')).forEach(k => localStorage.removeItem(k));
          location.reload();
        });
      }
    });
  });
  document.addEventListener('click', e => { if (panel && !panel.contains(e.target)) closePanel(); });

  // resume a tour that started on another page
  const s = getState();
  if (s && s.portal === portal && tour[s.i] && tour[s.i].page === page) show(s.i);
  else if (s && s.portal !== portal) setState(null);

  window.CCDemo = { startTour, endTour };
})();
