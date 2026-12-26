# Arı, dil küresi, yasak halkası, yankı halkaları: düz vektör çizimdi → kristal tarzda (ElevenLabs CisquLVq0SiRxXE1eZXJ, adaylar/parlak_1.png; 26 Aralık 2026).
# python3 araclar/parlak-simgeler.py <parlak_1.png>
import sys, numpy as np
from PIL import Image
S = Image.open(sys.argv[1]).convert('RGBA'); W = S.width // 2; ac = lambda f: Image.open(f).convert('RGBA')
def kes(sx, sy):
    p = S.crop((sx * W, sy * W, (sx + 1) * W, (sy + 1) * W)); m = Image.fromarray(((np.array(p)[..., 3] > 16) * 255).astype('uint8')); return p.crop(m.getbbox())
def sig(p, b): k = b / max(p.size); return p.convert('RGBa').resize((round(p.width * k), round(p.height * k)), Image.LANCZOS).convert('RGBA')
def yaz(p, f, boy, ic):
    o = Image.new('RGBA', (boy, boy)); q = sig(p, ic); o.alpha_composite(q, ((boy - q.width) // 2, (boy - q.height) // 2)); o.save(f)
def altta(meyve, m, halka, boy=512, ic=500):  # meyve arkada, halka önde
    o = Image.new('RGBA', (boy, boy)); f = sig(ac(f'assets/meyve/{meyve}.png'), m); o.alpha_composite(f, ((boy - f.width) // 2, (boy - f.height) // 2))
    h = sig(halka, ic); o.alpha_composite(h, ((boy - h.width) // 2, (boy - h.height) // 2)); return o
yaz(kes(0, 0), 'assets/nesne/ari.png', 256, 248); yaz(kes(1, 0), 'assets/arayuz/kure.png', 192, 188)
yaz(altta('cilek', 330, kes(0, 1)), 'assets/nesne/al_yasak.png', 256, 256); # yankıda elma halkaların önünde
y = Image.new('RGBA', (512, 512)); h = sig(kes(1, 1), 500); y.alpha_composite(h, ((512 - h.width) // 2, (512 - h.height) // 2)); e = sig(ac('assets/meyve/elma.png'), 250); y.alpha_composite(e, ((512 - e.width) // 2, (512 - e.height) // 2 - 6)); yaz(y, 'assets/nesne/al_yanki.png', 256, 256)
# cam halka, altı meyve renginde (mıknatıs, çiftlik hayvanı, yankı karesi): yankı halkalarının en dıştaki halkası boyanır
import cv2
h = np.array(sig(kes(1, 1), 512)); H2, W2 = h.shape[:2]; Y, X = np.mgrid[:H2, :W2]; d = np.hypot((X - W2 / 2) / (W2 / 2), (Y - H2 / 2) / (H2 / 2))
h[..., 3] = (h[..., 3] * np.clip((d - .72) / .015, 0, 1)).astype('uint8'); g = cv2.cvtColor(h[..., :3], cv2.COLOR_RGB2GRAY).astype('float32') / 255
alt, ust = np.percentile(g[h[..., 3] > 128], [2, 99]); g = np.clip((g - alt) / (ust - alt), 0, 1)
for i, r in enumerate(['e8323c', 'f5c400', '8b3fc8', 'ff8a1f', '5cbf2a', '2d3f9e']):
    r = np.array([int(r[k:k + 2], 16) for k in (0, 2, 4)], 'float32'); t = g[..., None]
    c = np.where(t < .62, r * (.62 + .38 * t / .62), r + (255 - r) * ((t - .62) / .38) ** 1.3 * .85)
    o = np.dstack([np.clip(c, 0, 255), np.clip(h[..., 3] * 1.25, 0, 255)]).astype('uint8'); yaz(Image.fromarray(o), f'assets/nesne/halka{i}.png', 192, 190)
