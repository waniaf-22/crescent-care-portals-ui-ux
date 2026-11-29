import re
base = 'D:/ccpl team b/UI-UX/'


def edit(path, fn):
    s = open(base + path, encoding='utf-8', newline='').read()
    n = fn(s)
    assert n != s, path
    open(base + path, 'w', encoding='utf-8', newline='').write(n)


for f in ['member/dashboard.html', 'provider/dashboard.html', 'hr/dashboard.html', 'partner/overview.html']:
    edit(f, lambda s: s.replace('<script src="../assets/js/hero-viz.js" defer></script>', '<script src="../assets/js/hero-viz.js"></script>'))


def block(s, start_marker, end_marker):
    a = s.index(start_marker)
    b = s.index(end_marker, a) + len(end_marker)
    return a, b


# ---- Member: concentric rings, one per policy
def member(s):
    a = s.index("    DS.gaugeSegments(CC.$('#gauge'), {")
    b = s.index("    });", a) + len("    });")
    new = """    DS.vizRings(CC.$('#gauge'), {
      rings: TH.byPolicy.map((x, i) => ({ value: x.used, total: x.limit, tone: ['gauge-2', 'gauge-1', 'saffron'][i % 3] })),
      center: { label: 'Cover left', value: TH.balance, prefix: 'Rs ', format: v => f.compact(v).replace(/^Rs /, ''), sub: Math.round(TH.balance / Math.max(1, TH.limit) * 100) + '% of ' + f.compact(TH.limit) },
      aria: 'Cover used per policy: ' + TH.byPolicy.map(x => x.policy.type + ' ' + Math.round(x.used / Math.max(1, x.limit) * 100) + '%').join(', ') + '. Remaining ' + f.compact(TH.balance) + ' of ' + f.compact(TH.limit)
    });"""
    s = s[:a] + new + s[b:]
    a = s.index("    CC.$('#figures').innerHTML = [['Remaining'")
    b = s.index("\n", a)
    s = s[:a] + "    CC.$('#figures').innerHTML = TH.byPolicy.map((x, i) => `<div class=\"lg dot-${['gauge-2', 'gauge-1', 'saffron'][i % 3]}\"><dt><i></i>${f.esc(x.policy.type)}</dt><dd class=\"figure\">${f.compact(x.balance)}<span class=\"small muted\" style=\"font-weight:500\">left · ${Math.round(x.used / Math.max(1, x.limit) * 100)}% used</span></dd></div>`).join('');" + s[b:]
    s = s.replace("CC.$('#gauge-note').textContent = 'Across ' + M.policies.length + ' policies and every covered family member.';", "CC.$('#gauge-note').textContent = 'Each ring is one policy: the filled part is what has been used.';")
    return s


edit('member/dashboard.html', member)


# ---- Provider: full donut by claim status
def provider(s):
    a = s.index("    DS.gaugeSegments(CC.$('#gauge'), {")
    b = s.index("    });", a) + len("    });")
    seg = s[a:b]
    new = seg.replace("DS.gaugeSegments(", "DS.vizDonut(")
    new = re.sub(r"center: \{ label: 'Paid so far', value: paidV, prefix: 'Rs ',", "center: { label: 'Paid so far', value: paidV, prefix: 'Rs ', format: v => f.compact(v).replace(/^Rs /, ''),", new)
    return s[:a] + new + s[b:]


edit('provider/dashboard.html', provider)


# ---- HR: monthly columns against the budget line
def hr(s):
    a = s.index("    DS.gaugeSegments(CC.$('#gauge'), {")
    b = s.index("    });", a) + len("    });")
    new = """    const nowM = MOCK.TODAY.getMonth(), MN = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    const perMonth = MN.map((_, m) => m > nowM ? null : HR.agg(C.filter(c => new Date(c.intimationDate).getMonth() === m)).payable);
    DS.vizBars(CC.$('#gauge'), {
      values: perMonth, labels: MN, line: budget / 12, lineLabel: 'Monthly budget ' + f.compact(budget / 12), title: 'Claims cost by month',
      aria: 'Claims cost by month against a monthly budget of ' + f.compact(budget / 12) + '. Year to date ' + f.compact(usedV) + ' of ' + f.compact(budget)
    });"""
    return s[:a] + new + s[b:]


edit('hr/dashboard.html', hr)


# ---- Partner: pool capsule
def partner(s):
    a = s.index("      PartnerUI.gauge(CC.$('#gauge'), {")
    b = s.index("\n", a)
    new = """      const prPct = Math.round(Math.min(1, Math.max(0, F.promised) / Math.max(1, F.balance)) * 100);
      DS.vizPool(CC.$('#gauge'), {
        balance: F.balance, promised: F.promised, owed: F.owed, owedLabel: F.owed ? 'Owed to the company Rs ' + Math.round(F.owed).toLocaleString('en-US') : '',
        center: { label: 'Free for new approvals', value: Math.max(0, F.free), prefix: 'Rs ', sub: prPct + '% of the pool is promised' },
        aria: 'Pool: Rs ' + Math.round(F.free).toLocaleString('en-US') + ' free, ' + prPct + '% promised to approved claims' + (F.owed ? ', Rs ' + Math.round(F.owed).toLocaleString('en-US') + ' owed to the company' : '')
      });"""
    return s[:a] + new + s[b:]


edit('partner/overview.html', partner)
print('ok')
