# 22 Aralık 2026: harita zeminleri dikişsiz alt alta döşensin (eskiden her ikinci resim TERS çiziliyordu: ağaçlar baş aşağı).
# Resmin alt ve üst BIN pikseli üst üste bindirilir, en az farklı yoldan (dinamik programlama) kesilir, kenarı yumuşatılır.
# (gecis_<tema>.png artık kullanılmıyor: geçişler araclar/harita-kenar.py ile kenar_<tema>.webp.) Kullanım: python3 araclar/harita-dose.py <özgün klasör> <çıkış>
import sys, glob, os, re
import numpy as np, cv2
G, C = sys.argv[1], sys.argv[2]
BIN = 620
renk = dict(re.findall(r"(\w+): \[require\('\.\./assets/sahne/harita_\w+\.jpg'\), '(#\w{6})'", open('oyun/gorsel.js').read()))
for f in sorted(glob.glob(G + '/harita_*.jpg')):
    ad = os.path.basename(f)[7:-4]
    a = cv2.imread(f); H, W = a.shape[:2]
    ust, alt = a[:BIN].astype(np.float32), a[H - BIN:].astype(np.float32)   # alt: üstteki kopyanın sonu, ust: alttaki kopyanın başı
    la, lu = [cv2.GaussianBlur(cv2.cvtColor(x.astype(np.uint8), cv2.COLOR_BGR2LAB), (0, 0), 3).astype(np.float32) for x in (alt, ust)]
    e = ((la - lu) ** 2).sum(2)
    gr = lambda x: np.abs(cv2.Laplacian(x[..., 0], cv2.CV_32F, ksize=5))
    e = e + 4 * (gr(la) + gr(lu))                     # ağaç/çiçek üstünden kesme
    e[:25] = e[-25:] = 1e6
    y = e.copy()
    for x in range(1, W):
        p = y[:, x - 1]; m = cv2.erode(p.reshape(-1, 1), np.ones((5, 1))).ravel(); y[:, x] += m
    yol = np.zeros(W, int); yol[-1] = int(np.argmin(y[:, -1]))
    for x in range(W - 2, -1, -1):
        s = yol[x + 1]; u, v = max(0, s - 2), min(BIN, s + 3); yol[x] = u + int(np.argmin(y[u:v, x]))
    Y = np.arange(BIN)[:, None]
    w = np.clip((Y - yol[None, :]) / 26.0 + .5, 0, 1).astype(np.float32); w = cv2.GaussianBlur(w, (0, 0), 5)[..., None]
    o = np.vstack([alt * (1 - w) + ust * w, a[BIN:H - BIN].astype(np.float32)]).clip(0, 255).astype(np.uint8)
    cv2.imwrite(f'{C}/harita_{ad}.jpg', o, [cv2.IMWRITE_JPEG_QUALITY, 84])
    h = renk[ad]; b = [int(h[i:i + 2], 16) for i in (5, 3, 1)]
    g = np.zeros((96, 4, 4), np.uint8); g[..., :3] = b
    t = 1 - np.arange(96) / 95.0; g[..., 3] = (255 * .5 * (t * t * (3 - 2 * t)))[:, None]
    cv2.imwrite(f'{C}/gecis_{ad}.png', g)
    print(ad, o.shape, int(e[yol, np.arange(W)].mean()))
