/* Member portal helpers (shell, Doctor Online, claim storage) */
(function (global) {
  'use strict';
  const M = MOCK.member;
  const KEY = 'cc.member.submitted';

  const Member = {
    data: M,
    init() {
      const user = CC.initShell({
        sideOrg: () => '<strong>' + CC.fmt.esc(M.profile.employer) + '</strong><span>Employee ID ' + M.profile.employeeId + '</span>',
        menuItems: () => '<button class="menu-item" data-doctor>' + CC.icon('video') + 'Doctor Online</button>'
      });
      if (!user) return null;
      document.addEventListener('click', e => {
        if (!e.target.closest('[data-doctor]')) return;
        CC.modal({
          title: 'Doctor Online',
          body: '<p>Talk to a general physician by video call, 24/7, at no cost to you or your covered family members.</p>' +
            '<div class="form-grid mt-16"><div class="field"><label>Patient</label><select class="input">' +
            Object.values(M.people).map(p => '<option>' + p.name + ' (' + p.relation + ')</option>').join('') + '</select></div>' +
            '<div class="field"><label>Contact number</label><input class="input" value="' + M.profile.phone + '"></div>' +
            '<div class="field full"><label>Reason for consultation</label><textarea class="input" placeholder="Describe the symptoms"></textarea></div></div>',
          actions: [{ label: 'Cancel' }, { label: CC.icon('video') + 'Start consultation', cls: 'primary', onClick: m => { m.close(); CC.toast('A doctor will call you within 10 minutes.'); } }]
        });
      });
      return user;
    },
    policy(no) { return M.policies.find(p => p.no === no); },
    policyOptions(selected, includeAll) {
      return (includeAll ? '<option value="">All policies</option>' : '') +
        M.policies.map(p => '<option value="' + p.no + '"' + (p.no === selected ? ' selected' : '') + '>' + p.no + ' — ' + p.type + '</option>').join('');
    },
    submitted() { return CC.store.get(KEY, []).concat(M.submitted).sort((a, b) => b.date.localeCompare(a.date)); },
    addSubmitted(claim) { const list = CC.store.get(KEY, []); list.unshift(claim); CC.store.set(KEY, list); },
    totals() {
      // overall limit and utilisation across policies
      let limit = 0, used = 0;
      const byPolicy = M.policies.map(p => {
        const l = p.sharedLimit ? p.limit : p.limit * p.members.length;
        const u = M.utilisation(p);
        limit += l; used += u;
        return { policy: p, limit: l, used: u, balance: l - u };
      });
      return { limit, used, balance: limit - used, byPolicy };
    }
  };
  global.Member = Member;
})(window);
