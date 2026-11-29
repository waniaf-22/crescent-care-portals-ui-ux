"""Builds assets/brand/logo.png (transparent background) from the supplied 200x200 Crescent Care logo.
The source JPEG is the logo from CCPL_TeamB/frontend/src/assets/logo.png. White is removed by un-mixing each pixel from white,
so the colours stay saturated and the edges stay smooth on light and dark backgrounds."""
import sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
im = im.resize((800, 800), Image.LANCZOS)
px = im.load()
out = Image.new('RGBA', im.size)
op = out.load()
for y in range(im.size[1]):
    for x in range(im.size[0]):
        r, g, b = px[x, y]
        a = 1 - min(r, g, b) / 255.0          # how far from white
        if a < 0.04:
            op[x, y] = (0, 0, 0, 0)
            continue
        a = min(1.0, a * 1.04)
        c = [max(0, min(255, round((v - (1 - a) * 255) / a))) for v in (r, g, b)]
        op[x, y] = (c[0], c[1], c[2], round(a * 255))
out.save(dst, optimize=True)
print('saved', dst, out.size)
