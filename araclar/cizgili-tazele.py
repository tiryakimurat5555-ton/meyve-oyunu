# Çizgili limon / üzüm / erik resimlerini asıl sayfalarından tam renkli ve yaprağı kesilmeden yeniden keser; tahta rafın ucunu düzeltir (26 Aralık 2026).
#   python3 araclar/cizgili-tazele.py <Deneme adaylar klasörü>
import cv2, sys, numpy as np
A = sys.argv[1].rstrip('/') + '/'
def parca(f, nx, ny):  # sayfada (oranla verilen) noktadaki bağlı parça
    i = cv2.imread(A + f, cv2.IMREAD_UNCHANGED); H, W = i.shape[:2]
    k, l, s, _ = cv2.connectedComponentsWithStats((i[..., 3] > 24).astype(np.uint8)); j = l[int(ny * H), int(nx * W)]; assert j, f
    x, y, w, h, _ = s[j]; c = i[y:y + h, x:x + w].copy(); c[cv2.dilate((l[y:y + h, x:x + w] == j).astype(np.uint8), np.ones((3, 3))) == 0] = 0
    print(f, w, h); return c
for ad, f, nx, ny, asil in (('limon_satir', 'cizgili_3.png', .29, .30, 'limon'), ('limon_sutun', 'cizgili_2.png', .243, .70, 'limon'),
                            ('uzum_satir', 'cizgili_3.png', .49, .30, 'uzum'), ('erik_sutun', 'elerik_2.png', .20, .74, 'erik')):
    c = parca(f, nx, ny).astype(np.float32); p = cv2.imread(f'assets/meyve/{asil}.png', cv2.IMREAD_UNCHANGED); y, x = np.where(p[..., 3] > 24)
    x0, x1, y0, y1 = x.min(), x.max() + 1, y.min(), y.max() + 1; o = min((x1 - x0) / c.shape[1], (y1 - y0) / c.shape[0]); w, h = round(c.shape[1] * o), round(c.shape[0] * o)
    a = c[..., 3:] / 255; c[..., :3] *= a; c = cv2.resize(c, (w, h), interpolation=cv2.INTER_AREA); c[..., :3] /= np.clip(c[..., 3:], 1e-3, 255) / 255
    t = np.zeros((256, 256, 4), np.uint8); xx, yy = (x0 + x1 - w) // 2, y1 - h; t[yy:yy + h, xx:xx + w] = np.clip(c + .5, 0, 255); cv2.imwrite(f'assets/meyve/{ad}.png', t, [cv2.IMWRITE_PNG_COMPRESSION, 9])
# Raf: orta parça sol ucun son sütunundan, sağ uç sol ucun aynası → iki uç da kayıksız birleşir
s = cv2.imread('assets/arayuz/raf_sol.png', cv2.IMREAD_UNCHANGED)
cv2.imwrite('assets/arayuz/raf_orta.png', np.repeat(s[:, -1:], 6, 1)); cv2.imwrite('assets/arayuz/raf_sag.png', s[:, ::-1])
