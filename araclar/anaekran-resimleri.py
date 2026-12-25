# Ana ekran düzeltmeleri (25 Aralık 2026): afiş + ağaç 256 renge indirilmişti (afişte leke leke geçiş) → asıl sayfadan tam renkli; uçuşan yapraklar düz renkli kutuydu → gölgeli resim.
# python3 araclar/anaekran-resimleri.py <kalp_1.png (Deneme prism-gorsel adaylar)>
import sys, re, os
import numpy as np
from PIL import Image, ImageFilter
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = Image.open(sys.argv[1]).convert('RGBA')
def kutu(a): return a.getchannel('A').point(lambda v: 255 if v > 128 else 0).getbbox()
for ad, (x0, y0, x1, y1), olcek in (('logo_afis', (1040, 1100, 2048, 2048), 1.17), ('logo_agac', (0, 980, 1040, 2048), 1.75)):
    yol = f'{K}/assets/arayuz/{ad}.png'; e = Image.open(yol).convert('RGBA'); w, h = e.size
    if w > 720 or (ad == 'logo_agac' and w > 400): print(ad, 'zaten yeni'); continue
    p = S.crop((x0, y0, x1, y1)); a, b = kutu(e), kutu(p)
    sx = (b[2] - b[0]) / (a[2] - a[0]); sy = (b[3] - b[1]) / (a[3] - a[1])
    r = (b[0] - a[0] * sx, b[1] - a[1] * sy, b[0] + (w - a[0]) * sx, b[1] + (h - a[1]) * sy); print(ad, sx, sy, r)
    W, H = round(w * olcek), round(h * olcek)
    m = p.convert('RGBa').transform((W, H), Image.EXTENT, r, Image.BICUBIC).convert('RGBA')
    m.save(yol)
# yapraklar: her renk için taç yaprağı (küçük) ve damarlı yaprak (büyük)
s = open(f'{K}/oyun/sahne.js', encoding='utf-8').read(); D = f'{K}/assets/nesne/yaprak'; os.makedirs(D, exist_ok=True)
R = sorted({(r, bool(b)) for r, b in re.findall(r"tip: 'yaprak', renk: '#(\w{6})'(, buyuk: true)?", s)})
N = 288; yy, xx = np.mgrid[0:N, 0:N]; X = (xx - N / 2) / (N / 2); Y = (yy - N / 2) / (N / 2)
def ciz(renk, buyuk):
    c = np.array([int(renk[i:i + 2], 16) for i in (0, 2, 4)], float) / 255
    u = (Y + .9) / 1.8  # 0 uç, 1 sap
    egri = .10 * np.sin(np.pi * u); x = X - egri
    if buyuk: g = .50 * np.sin(np.pi * np.clip(u, 0, 1)) ** .85 * (1 + .25 * (u - .5))
    else: g = .56 * np.sin(np.pi * np.clip(u, 0, 1) ** .72) ** .75
    ust = (u + (.05 * np.exp(-(x / .10) ** 2) * -1 if not buyuk else 0))
    ic = np.clip((g - np.abs(x)) * 60, 0, 1) * (ust > 0) * (u < 1)
    k = np.clip(np.abs(x) / (g + 1e-3), 0, 1)
    isik = 1.06 - .30 * u + .16 * np.exp(-((x + .18) / .16) ** 2 - ((u - .35) / .22) ** 2) * 1.6 - .16 * k ** 3 - .10 * (x > 0) * k
    if buyuk:
        isik -= .20 * np.exp(-(x / .022) ** 2) * (u > .06)
        for q in (.25, .42, .59, .76): isik -= .10 * np.exp(-(((u - q) + np.abs(x) * .45) / .012) ** 2) * (k < .85)
    v = np.clip(c * isik[..., None], 0, 1); beyaz = np.clip(isik - 1.05, 0, 1)[..., None] * 1.1; v = v + (1 - v) * np.clip(beyaz, 0, .6)
    if min(c) > .95: v = v * np.array([1, .95, .97])
    im = Image.fromarray((np.dstack([v, ic]) * 255).astype('uint8'), 'RGBA')
    return im.convert('RGBa').resize((72, 72), Image.LANCZOS).convert('RGBA')
out = []
for r, b in R: ad = ('b' if b else 'k') + r; ciz(r, b or int(r[2:4], 16) >= max(int(r[:2], 16), int(r[4:], 16)) + 8).save(f'{D}/{ad}.png', optimize=True); out.append(ad)
open(f'{K}/oyun/yaprakResim.js', 'w').write('// araclar/anaekran-resimleri.py üretir; elle değiştirme.\nexport const YAPRAK_RESIM = {\n' + ''.join(f"  {a}: require('../assets/nesne/yaprak/{a}.png'),\n" for a in out) + '};\n')
print(len(out), 'yaprak')
# "Tekrar" simgesi: ev / oynat simgeleriyle aynı kabarık krem malzeme
import cv2
n = 640; m = np.zeros((n, n), np.uint8); c = (n // 2, n // 2 + 14); r = 205; kal = 104
cv2.ellipse(m, c, (r, r), 0, -20, 250, 255, kal, cv2.LINE_AA)
a = np.deg2rad(-20); p = np.array([c[0] + r * np.cos(a), c[1] + r * np.sin(a)]); yon = np.array([np.sin(a), -np.cos(a)]); dik = np.array([np.cos(a), np.sin(a)])
ok = np.array([p + yon * 150, p + dik * 128 - yon * 20, p - dik * 128 - yon * 20]).astype(np.int32)
cv2.fillPoly(m, [ok], 255, cv2.LINE_AA); m = (cv2.GaussianBlur(m, (0, 0), 15) > 128).astype(np.uint8) * 255  # köşeler yuvarlak
d = np.clip(cv2.distanceTransform(m, cv2.DIST_L2, 5) / 34, 0, 1); z = cv2.GaussianBlur(np.sqrt(1 - (1 - d) ** 2).astype(np.float32), (0, 0), 5)
gy, gx = np.gradient(z * 34); L = (-gx * -.45 + -gy * -.75 + .62) / np.sqrt(gx ** 2 + gy ** 2 + 1)
t = np.clip((L - .1) / .75, 0, 1)[..., None]; renk = np.array([214, 176, 138]) * (1 - t) + np.array([255, 249, 238]) * t
al = cv2.GaussianBlur(m, (0, 0), 1.2); im = Image.fromarray(np.dstack([renk, al]).clip(0, 255).astype('uint8'), 'RGBA')
im.convert('RGBa').resize((160, 160), Image.LANCZOS).convert('RGBA').save(f'{K}/assets/arayuz/tekrar.png')
