# Kodla çizilmiş / görünmeyen işaretlerin resimleri: var olan resimlerden, kredisiz (24 Aralık 2026, gerçekçi önizleme taraması). python3 araclar/kusur-resimleri.py
import numpy as np, cv2
oku = lambda f: cv2.imread(f, cv2.IMREAD_UNCHANGED)
N = 'assets/nesne/'
def kirp(k, boy=256, pay=4):
    ys, xs = np.where(k[..., 3] > 24); k = k[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; h, w = k.shape[:2]; s = (boy - 2 * pay) / max(h, w)
    k = cv2.resize(k, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC); o = np.zeros((boy, boy, 4), np.uint8); y, x = (boy - k.shape[0]) // 2, (boy - k.shape[1]) // 2
    o[y:y + k.shape[0], x:x + k.shape[1]] = k; return o
def ton(k, h, doy=1., par=1., merkez=None):
    hsv = cv2.cvtColor(k[..., :3], cv2.COLOR_BGR2HSV).astype(np.float32); m = np.ones(k.shape[:2], bool) if merkez is None else merkez(hsv)
    hsv[..., 0][m] = h / 2; hsv[..., 1][m] = np.clip(hsv[..., 1][m] * doy, 0, 255); hsv[..., 2][m] = np.clip(hsv[..., 2][m] * par, 0, 255)
    return np.dstack([cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR), k[..., 3]])
# çiçek: 6 meyve renginde (ortası sarı kalır)
c = oku('assets/arayuz/kose_cicek.png'); pembe = lambda q: ~((q[..., 0] > 10) & (q[..., 0] < 32) & (q[..., 1] > 90))
for i, (h, d, p) in enumerate([(356, 2.6, .97), (50, 2.5, 1.), (278, 1.9, .88), (26, 2.7, 1.), (100, 2.1, .86), (226, 2.3, .74)]): cv2.imwrite(f'{N}cicek{i}.png', kirp(ton(c, h, d, p, pembe), 192))
# ışınlanma kapısı: tanıtım resmindeki sol halka (ortası açık, meyve görünsün), üç renk
p = oku(N + 'tn_portal.png').astype(np.float32); Y, X = np.mgrid[:p.shape[0], :p.shape[1]]; d = np.hypot((X - 67) / 60., (Y - 107) / 62.5)
al = np.clip((1.0 - d) / .03, 0, 1) * (np.clip((d - .60) / .16, 0, 1) * .88 + .12); q = p.copy(); q[..., 3] = p[..., 3] * al; q = kirp(q.astype(np.uint8), 256, 2)
for i, (h, doy) in enumerate([(None, 1), (335, 1.25), (38, 1.5)]): cv2.imwrite(f'{N}isin_kapi{i}.png', q if h is None else ton(q, h, doy))
# bal: meyvenin önündeki bal yığını (kar / kum yığını gibi alt kenarda)
b = oku('assets/zemin/bal.png').astype(np.float32); n = 256; b = cv2.resize(b, (n, n)); x = np.arange(n) / n
ust = .80 - .055 * np.cos(x * 2 * np.pi * 1.5 + .5) - .03 * np.cos(x * 2 * np.pi * 3.2); y = (np.arange(n) / n)[:, None]; m = np.clip((y - ust[None]) * n / 2, 0, 1)
kenar = np.clip(1 - (y - ust[None]) / .035, 0, 1)[..., None] * m[..., None]; b[..., :3] = b[..., :3] * (1 - kenar * .75) + np.array([150, 225, 255]) * kenar * .75
g = np.clip(cv2.GaussianBlur(np.roll(m, -6, 0).astype(np.float32), (0, 0), 5), 0, 1) * .3 * (b[..., 3] / 255); a = m * (b[..., 3] / 255); o = a + g * (1 - a)
rgb = (b[..., :3] * a[..., None] + np.array([20, 60, 110]) * (g * (1 - a))[..., None]) / np.maximum(o, 1e-4)[..., None]; cv2.imwrite('assets/tas/bal_ust.png', np.dstack([np.clip(rgb, 0, 255), o * 255]).astype(np.uint8))
