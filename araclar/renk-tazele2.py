# renk-tazele.py'nin eşleştiremediği leke leke resimler: asıl sayfa SIFT ile bulunur, saydamlık eldeki dosyadan, renk asıl sayfadan alınır
# (beyaz zeminli sayfalarda beyaz çıkarılır). python3 araclar/renk-tazele2.py <Deneme adaylar klasörü> [ad ...]
import cv2, glob, os, sys, numpy as np
from PIL import Image
# KAT=2 CIKIS=<klasör>: iki kat büyük kopya yazar (çiçek ve kapı renkleri bundan üretilir: araclar/cicek-tazele.py)
KAT = int(os.environ.get('KAT', 1)); CIKIS = os.environ.get('CIKIS')
A = sys.argv[1].rstrip('/') + '/'; G = 'assets/'
AD = sys.argv[2:] or ['arayuz/davet_dostlar', 'arayuz/davet_hediye', 'arayuz/davet_zarf', 'arayuz/kalp_sonsuz', 'nesne/ay', 'nesne/ayi',
  'nesne/bulut', 'nesne/olta', 'zemin/gokkusagi', 'nesne/kopuk'] + ['nesne/tn_' + a for a in 'akinti cicek delik kuyruklu panayir portal ruzgar terazi uzay'.split()]
SAYFA = [f for f in sorted(glob.glob(A + '*.png')) if os.path.basename(f).startswith(('davet_1', 'tanitim_1', 'n', 'q', 'u', 'r', 'w', 'z', 'p1', 'p2', 'p3', 'p4', 'kalp', 'k1', 'k2', 'gunluk', 'arayuz')) and not os.path.basename(f).startswith('rozet')]
S = cv2.SIFT_create(4000); havuz = []
def gri(i):
    a = i[..., 3:].astype(np.float32) / 255; return cv2.cvtColor((i[..., :3] * a + 255 * (1 - a)).astype(np.uint8), cv2.COLOR_BGR2GRAY)
for f in SAYFA:
    i = cv2.imread(f, cv2.IMREAD_UNCHANGED)
    if i is None or i.ndim < 3: continue
    if i.shape[2] == 3: i = np.dstack([i, np.full(i.shape[:2], 255, np.uint8)])
    g = gri(i); k = 1024 / max(g.shape); kp, d = S.detectAndCompute(cv2.resize(g, None, fx=k, fy=k, interpolation=cv2.INTER_AREA), None)
    if d is not None: havuz.append((f, k, np.float32([p.pt for p in kp]), d))
for ad in AD:
    p = G + ad + '.png'; e = np.array(Image.open(p).convert('RGBA'))[..., [2, 1, 0, 3]].copy(); kp, d = S.detectAndCompute(gri(e), None); en = (0,)
    q = np.float32([x.pt for x in kp])
    for f, k, t, td in havuz:
        m = [a for a, b in cv2.BFMatcher().knnMatch(d, td, k=2) if a.distance < .75 * b.distance]
        if len(m) < 6: continue
        M, ic = cv2.estimateAffinePartial2D(q[[a.queryIdx for a in m]], t[[a.trainIdx for a in m]] / k, ransacReprojThreshold=4)
        if M is not None and int(ic.sum()) > en[0]: en = (int(ic.sum()), f, M)
    if en[0] < 8: print('YOK', ad, en[0]); continue
    M = en[2]
    if KAT > 1: e = cv2.resize(e, None, fx=KAT, fy=KAT, interpolation=cv2.INTER_CUBIC); M = M @ np.float64([[1 / KAT, 0, 0.5 / KAT - .5], [0, 1 / KAT, 0.5 / KAT - .5], [0, 0, 1]])
    o = np.hypot(M[0, 0], M[1, 0]); c = cv2.imread(en[1], cv2.IMREAD_UNCHANGED).astype(np.float32)
    if c.shape[2] == 3: c = np.dstack([c, np.full(c.shape[:2], 255, np.float32)])
    beyaz = c[2:30, 2:30, 3].min() > 250
    zem = np.median(c[2:30, 2:30, :3].reshape(-1, 3), 0) if beyaz else None
    if beyaz: c[..., 3] = 255
    c[..., :3] *= c[..., 3:] / 255
    if o > 1: c = cv2.GaussianBlur(c, (0, 0), .42 * o)
    h, w = e.shape[:2]; r = cv2.warpAffine(c, M, (w, h), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP)
    al = e[..., 3:].astype(np.float32) / 255; s = e.copy().astype(np.float32)
    if beyaz: cc = (r[..., :3] - zem * (1 - al)) / np.maximum(al, .08)
    else: cc = r[..., :3] / np.maximum(r[..., 3:] / 255, .02)
    ok = (al > .25) & ((r[..., 3:] > 40) | beyaz); s[..., :3] = np.where(ok, cc, s[..., :3])
    s = np.clip(s + .5, 0, 255).astype(np.uint8); fark = np.abs(cv2.GaussianBlur(s, (0, 0), 3)[..., :3].astype(int) - cv2.GaussianBlur(e, (0, 0), 3)[..., :3])[al[..., 0] > .5].mean()
    print(ad, os.path.basename(en[1]), en[0], 'ölçek %.2f fark %.1f' % (o, fark))
    if fark > 9: print('  FARKLI, atlandı'); continue
    Image.fromarray(s[..., [2, 1, 0, 3]]).save(p if not CIKIS else os.path.join(CIKIS, os.path.basename(p)))
