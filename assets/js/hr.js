/* HR portal helpers: shell + claim aggregation */
(function (global) {
  'use strict';
  const H = MOCK.hr;
  const OUTSTANDING = ['Valid Claim', 'Requirement', 'Pre-Authorization'];

  function agg(claims) {
    const a = { claims: claims.length, paid: 0, outstanding: 0, reimbursement: 0, cashless: 0, preauth: 0, rejected: 0, requirement: 0, payable: 0, paidAmt: 0, saving: 0, outstandingAmt: 0 };
    claims.forEach(c => {
      if (c.status === 'Paid') { a.paid++; a.paidAmt += c.paid; }
      if (OUTSTANDING.includes(c.status)) { a.outstanding++; a.outstandingAmt += c.payable; }
      if (c.mode === 'Reimbursement') a.reimbursement++; else a.cashless++;
      if (c.status === 'Pre-Authorization') a.preauth++;
      if (c.status === 'Rejected Claim') a.rejected++;
      if (c.status === 'Requirement') a.requirement++;
      a.payable += c.payable; a.saving += c.saving;
    });
    return a;
  }

  global.HR = {
    data: H, agg, OUTSTANDING,
    init() {
      return CC.initShell({
        sideOrg: u => '<strong>' + CC.fmt.esc(H.company.name) + '</strong><span>Company code ' + H.company.code + '</span>'
      });
    },
    policyOptions(includeAll) {
      return (includeAll ? '<option value="">All policies</option>' : '') + H.policies.map(p => '<option value="' + p.no + '">' + p.no + ' — ' + p.type + '</option>').join('');
    },
    lives() { return H.insured.length; }
  };
})(window);
