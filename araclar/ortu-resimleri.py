# Meyvenin önünü örten kar / kum yığını ve kalın kar resmi: var olan taş resimlerinden, kredisiz (24 Aralık 2026). python3 araclar/ortu-resimleri.py
import numpy as np, cv2
def oku(f): return cv2.imread(f, cv2.IMREAD_UNCHANGED).astype(np.float32)
def yigin(kaynak, cikis, renk_golge, tepeler, N=256, S=4):
    k = oku(kaynak); a = k[..., 3]; ys, xs = np.where(a > 200)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max(); g = (y1 - y0)
    doku = k[int(y0 + g * .12):int(y1 - g * .12), int(x0 + g * .12):int(x1 - g * .12), :3]
    doku = cv2.resize(doku, (N, N), interpolation=cv2.INTER_CUBIC)
    # üst çizgi: üst üste binen yuvarlak tepeler
    X = np.arange(N * S) / (N * S); ust = np.full(N * S, 0.86)
    for cx, r, h in tepeler:
        d = 1 - ((X - cx) / r) ** 2; ust = np.where(d > 0, np.minimum(ust, .90 - (.90 - h) * np.sqrt(np.clip(d, 0, 1))), ust)
    ust = cv2.GaussianBlur(ust[None].astype(np.float32), (0, 0), 5 * S)[0]
    Y = (np.arange(N * S) / (N * S))[:, None]; mask = (Y >= ust[None]).astype(np.float32)
    # taş kenarlarıyla aynı yuvarlak köşe
    kose = np.zeros((N * S, N * S), np.uint8); R = int(.2 * N * S); b = int(.012 * N * S); w = N * S - 1 - b
    cv2.rectangle(kose, (b + R, b), (w - R, w), 255, -1); cv2.rectangle(kose, (b, b + R), (w, w - R), 255, -1)
    for p in [(b + R, b + R), (w - R, b + R), (b + R, w - R), (w - R, w - R)]: cv2.circle(kose, p, R, 255, -1)
    mask *= kose / 255.; derin = np.clip((Y - ust[None]) / .20, 0, 1)
    kucuk = lambda m: cv2.resize(m.astype(np.float32), (N, N), interpolation=cv2.INTER_AREA)
    mask, derin = kucuk(mask), kucuk(derin)
    isik = np.exp(-(derin / .16) ** 2)[..., None] * .75; golge = (np.clip(derin - .35, 0, 1) ** 1.4)[..., None] * .38
    rgb = doku * (1 - isik) + 255 * isik if 'kar' in kaynak else doku * (1 - isik * .6) + np.array([200, 236, 255]) * isik * .6
    rgb = rgb * (1 - golge) + np.array(renk_golge, np.float32) * golge
    # meyvenin üstüne düşen yumuşak gölge
    g2 = np.clip(cv2.GaussianBlur(np.roll(mask, -7, 0), (0, 0), 5) * (kucuk(kose / 255.)), 0, 1) * .34
    al = mask + g2 * (1 - mask); out = (rgb * mask[..., None] + np.array([95, 60, 40]) * (g2 * (1 - mask))[..., None]) / np.maximum(al, 1e-4)[..., None]
    cv2.imwrite(cikis, np.dstack([np.clip(out, 0, 255), al * 255]).astype(np.uint8))
T = [(.17, .26, .745), (.52, .27, .70), (.86, .25, .755)]
yigin('assets/tas/kar.png', 'assets/tas/kar_ust.png', [240, 205, 165], T)
yigin('assets/zemin/kum.png', 'assets/tas/kum_ust.png', [70, 130, 190], [(.14, .25, .755), (.47, .24, .735), (.83, .28, .70)])
# kalın kar (tanıtım kartı): karın çevresinde tahtadaki gibi mavi kenar
k = oku('assets/tas/kar.png'); ys, xs = np.where(k[..., 3] > 128); S = 4; n = k.shape[0]
def kutu(p, r):
    m = np.zeros((n * S, n * S), np.uint8); a, b, c, d = [int(v * S) for v in (xs.min() + p, ys.min() + p, xs.max() - p, ys.max() - p)]; r = int(r * S)
    cv2.rectangle(m, (a + r, b), (c - r, d), 255, -1); cv2.rectangle(m, (a, b + r), (c, d - r), 255, -1)
    for q in [(a + r, b + r), (c - r, b + r), (a + r, d - r), (c - r, d - r)]: cv2.circle(m, q, r, 255, -1)
    return cv2.resize(m, (n, n), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
dis, ic = kutu(0, 56), kutu(17, 40); h = np.clip(dis - ic, 0, 1)[..., None]
o = np.dstack([k[..., :3] * (1 - h) + np.array([230, 168, 92]) * h, np.maximum(k[..., 3] * dis, h[..., 0] * 255)])
cv2.imwrite('assets/tas/kar2.png', o.astype(np.uint8))
