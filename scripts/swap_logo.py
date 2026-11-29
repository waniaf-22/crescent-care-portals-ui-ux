import glob
import os

base = 'D:/ccpl team b/UI-UX/'
files = [f for ext in ('html', 'js', 'css') for f in glob.glob(base + '**/*.' + ext, recursive=True) if '/docs/' not in f.replace('\\', '/') and '/.git/' not in f.replace('\\', '/')]
n = 0
for f in files:
    s = open(f, encoding='utf-8', newline='').read()
    t = s.replace('assets/brand/logo.svg', 'assets/brand/logo.png').replace('./assets/brand/logo.svg', './assets/brand/logo.png')
    if t != s:
        open(f, 'w', encoding='utf-8', newline='').write(t)
        n += 1
        print('updated', os.path.relpath(f, base))
sw = open(base + 'sw.js', encoding='utf-8', newline='').read().replace('cc-v12', 'cc-v13')
open(base + 'sw.js', 'w', encoding='utf-8', newline='').write(sw)
os.remove(base + 'assets/brand/logo.svg')
print(n, 'files updated; old svg removed')
