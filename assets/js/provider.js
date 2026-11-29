/* Provider portal helpers: shell, shared lists, local persistence of new requests */
(function (global) {
  'use strict';
  const D = MOCK.provider;
  const KA = 'cc.provider.approvals', KB = 'cc.provider.bills';
  const OUTSTANDING = ['Valid Claim', 'Requirement', 'Pre-Authorization'];

  global.Provider = {
    data: D, OUTSTANDING,
    init() {
      return CC.initShell({
        sideOrg: () => '<strong>' + CC.fmt.esc(D.hospital.name) + '</strong><span>' + CC.fmt.esc(D.hospital.address) + '</span>',
        sideFoot: u => '<div class="user-line"><span class="avatar">' + CC.fmt.initials(u.name) + '</span><div><strong style="font-size:13px">' + CC.fmt.esc(u.name) + '</strong><div class="small muted">' + CC.fmt.esc(u.title || '') + '</div></div></div>'
      });
    },
    approvals() { return CC.store.get(KA, []).concat(D.approvals); },
    addApproval(a) { const l = CC.store.get(KA, []); l.unshift(a); CC.store.set(KA, l); },
    bills() { return CC.store.get(KB, []).concat(D.bills); },
    addBill(b) { const l = CC.store.get(KB, []); l.unshift(b); CC.store.set(KB, l); },
    /* Shared claim-details pop-up (Reports + Bills) */
    claimModal(c) {
      const f = CC.fmt;
      CC.modal({
        title: 'Claim ' + c.claimNo + ' ' + CC.badge(c.status), size: 'lg',
        body: `<div class="kv">
          <div><span>Patient</span><strong>${f.esc(c.patientName)} <span class="badge plain">${c.relation}</span></strong></div>
          <div><span>Insured name</span><strong>${f.esc(c.insuredName)}</strong></div><div><span>Insured ID</span><strong class="mono">${c.insuredId}</strong></div>
          <div><span>Treatment period</span><strong>${f.date(c.from)} – ${f.date(c.to)}</strong></div>
          <div><span>Provider</span><strong>${f.esc(D.hospital.name)}</strong></div><div><span>Policy number</span><strong class="mono">${c.policyNo}</strong></div>
          <div><span>Service code</span><strong>${c.serviceCode}</strong></div><div><span>Diagnosis</span><strong>${c.diagnosis}</strong></div>
          <div><span>Claim amount</span><strong>${f.money(c.amount)}</strong></div><div><span>Paid amount</span><strong>${f.money(c.paid)}</strong></div>
          <div><span>Claim paid date</span><strong>${c.paidDate ? f.date(c.paidDate) : 'N/A'}</strong></div></div>`
      });
    },
    /* "12345-1234567-1" auto-dash formatting for national ID inputs */
    cnicMask(input) {
      input.addEventListener('input', () => {
        const d = input.value.replace(/\D/g, '').slice(0, 13);
        input.value = d.length > 12 ? d.slice(0, 5) + '-' + d.slice(5, 12) + '-' + d.slice(12) : d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
      });
    }
  };
})(window);
