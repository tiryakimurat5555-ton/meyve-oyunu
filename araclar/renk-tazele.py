# 256 renge kaba indirilmiş (leke leke görünen) taş resimlerini asıl sayfalarından yeniden üretir: asıl parça bulunur, aynı yere
# oturtulur; altı meyve tam renkli, ötekiler titremeli (dither) 256 renk. python3 araclar/renk-tazele.py <Deneme adaylar klasörü>
import cv2, glob, os, sys, numpy as np, imagequant
from PIL import Image
A = sys.argv[1].rstrip('/') + '/'; G = 'assets/'; KURU = '--kuru' in sys.argv
ATLA = ('ozgun', 'katman', 'muzik', 'font', 'prism', 'tema', 's0', 's1', 's2', 's3', 'rozet', 'cayir', 'test')
TAM = {'cilek', 'limon', 'uzum', 'portakal', 'elma', 'erik'}
def oz(i, n=24):
    a = i[..., 3:].astype(np.float32) / 255
    return cv2.resize(np.concatenate([i[..., :3] * a + 128 * (1 - a), i[..., 3:]], 2).astype(np.float32), (n, n), interpolation=cv2.INTER_AREA).ravel() / 255
havuz = []
for f in sorted(glob.glob(A + '*.png')):
    if os.path.basename(f).startswith(ATLA): continue
    i = cv2.imread(f, cv2.IMREAD_UNCHANGED)
    if i is None or i.ndim < 3 or i.shape[2] < 4: continue
    m = (i[..., 3] > 24).astype(np.uint8); k, l, s, _ = cv2.connectedComponentsWithStats(m)
    for j in range(1, k):
        x, y, w, h, al = s[j]
        if al < 4000: continue
        c = i[y:y + h, x:x + w].copy(); c[cv2.dilate((l[y:y + h, x:x + w] == j).astype(np.uint8), np.ones((3, 3))) == 0] = 0
        havuz.append((oz(c), w / h, c, os.path.basename(f)))
n = 0; eski = yeni = 0
for f in sorted(sum([glob.glob(G + d + '/*.png') for d in ('meyve', 'nesne', 'zemin', 'arayuz')], [])):
    p = Image.open(f)
    if p.mode != 'P': continue
    e = np.array(p.convert('RGBA'))[..., [2, 1, 0, 3]].copy(); y, x = np.where(e[..., 3] > 24); x0, x1, y0, y1 = x.min(), x.max() + 1, y.min(), y.max() + 1
    v = oz(e[y0:y1, x0:x1]); o = (x1 - x0) / (y1 - y0)
    en = min(((float(np.abs(v - h[0]).mean()), q) for q, h in enumerate(havuz) if abs(np.log(o / h[1])) < .12), default=(9, 0))
    if en[0] >= .03: print('eşleşmedi', f); continue
    c = havuz[en[1]][2].astype(np.float32); a = c[..., 3:] / 255; c[..., :3] *= a
    c = cv2.resize(c, (int(x1 - x0), int(y1 - y0)), interpolation=cv2.INTER_AREA)
    al = np.clip(c[..., 3:], 1e-3, 255) / 255; c[..., :3] /= al
    t = np.zeros_like(e); t[y0:y1, x0:x1] = np.clip(c + .5, 0, 255).astype(np.uint8)
    fark = float(np.abs(oz(t, 64) - oz(e, 64)).mean())
    if fark > .02: print('FARKLI', f, round(fark, 3)); continue
    ad = os.path.basename(f)[:-4]; r = Image.fromarray(t[..., [2, 1, 0, 3]])
    if ad not in TAM: r = imagequant.quantize_pil_image(r, dithering_level=1.0, max_colors=256, min_quality=0, max_quality=100)
    eski += os.path.getsize(f)
    if not KURU: r.save(f, optimize=True)
    yeni += os.path.getsize(f); n += 1
print(n, 'resim', eski // 1024, '→', yeni // 1024, 'KB')
