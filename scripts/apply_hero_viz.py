import re
base = 'D:/ccpl team b/UI-UX/'


def edit(path, fn):
    s = open(base + path, encoding='utf-8', newline='').read()
    n = fn(s)
    assert n != s, path
    open(base + path, 'w', encoding='utf-8', newline='').write(n)


# donut caps must be butt
edit('assets/js/hero-viz.js', lambda s: s.replace("""'" stroke-width="' + SW + '"/>' : '';
    }).join('');
    shell(host, 320, 320, spec.aria, inner, centre(spec.center)); countInto(host, spec.center); return host;
  }

  /* pool capsule""", """'" stroke-width="' + SW + '" style="stroke-linecap:butt"/>' : '';
    }).join('');
    shell(host, 320, 320, spec.aria, inner, centre(spec.center)); countInto(host, spec.center); return host;
  }

  /* pool capsule"""))

# css
css = """
/* ==========================================================================
   Hero visuals (hero-viz.js): rings, donut, pool capsule, monthly bars
   ========================================================================== */
html[data-ds][data-theme] body {
  .hero-viz .viz { width: 100%; height: 100%; display: block; overflow: visible; }
  .hero-viz .g-center { inset: 30% 24% 26%; }
  .hero-viz .g-value { font-size: clamp(20px, 2.3vw, 30px); }
  .vz-track { fill: var(--surface-3); } .on-hero .vz-track { fill: rgba(255, 255, 255, .16); }
  .vz-f-gauge-1 { fill: var(--gauge-1); } .vz-f-gauge-2 { fill: var(--gauge-2); } .vz-f-saffron { fill: var(--saffron); } .vz-f-rose { fill: var(--rose); } .vz-f-moss { fill: var(--moss); }
  .vz-tick { stroke: currentColor; stroke-width: 1.5; opacity: .55; }
  .vz-text { fill: currentColor; font: 600 11px var(--font-body); opacity: .85; } .vz-strong { opacity: 1; font-weight: 700; }
  .vz-grid { stroke: currentColor; opacity: .3; stroke-width: 1.5; }
  .vz-budget { stroke: currentColor; stroke-width: 1.6; stroke-dasharray: 6 5; opacity: .95; }
  .vz-ghost { fill: currentColor; opacity: .22; }
  .viz-side { position: absolute; left: 50%; right: 0; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; gap: 6px; text-align: left; }
  .viz-owed { display: inline-flex; align-items: center; gap: 6px; font-size: var(--t-xs); margin-top: 8px; }
  .viz-owed i { width: 10px; height: 10px; border-radius: 3px; background: var(--rose); flex: none; }
}
"""
edit('assets/css/ds.css', lambda s: s + css)

# load the script after ui.js on the four dashboards
for f in ['member/dashboard.html', 'provider/dashboard.html', 'hr/dashboard.html', 'partner/overview.html']:
    def add(s):
        nl = '\r\n' if '\r\n' in s else '\n'
        a = '  <script src="../assets/js/ui.js"></script>'
        assert a in s
        return s.replace(a, a + nl + '  <script src="../assets/js/hero-viz.js" defer></script>', 1)
    edit(f, add)

# sw cache
edit('sw.js', lambda s: s.replace("'./assets/js/login-shell.js',", "'./assets/js/login-shell.js', './assets/js/hero-viz.js',", 1).replace('cc-v11', 'cc-v12'))
print('ok')
