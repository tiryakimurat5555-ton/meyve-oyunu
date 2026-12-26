# Arka plan tuhaflıkları (26 Aralık 2026): kırmızı muzlar sarı, yeşil ördek yavruları sarı, bolum15'te üst kutulardan yarım çıkan iki kuş ve bolum18'de tek kanatlı kelebek silinir. BİR KEZ çalışır.
import cv2, numpy as np
S = 'assets/sahne/'
def boya(ad, kutular, ton, h, doy, par):
    i = cv2.imread(S + ad); hsv = cv2.cvtColor(i, cv2.COLOR_BGR2HSV).astype(np.float32); m = np.zeros(i.shape[:2], np.float32)
    for x0, y0, x1, y1 in kutular: m[y0:y1, x0:x1] = ton(hsv[y0:y1, x0:x1])
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3))); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7))); m = cv2.GaussianBlur(m, (0, 0), 1.1)[..., None]
    y = hsv.copy(); v = hsv[..., 2] / 255; y[..., 0] = h + (v - .7) * 8; y[..., 1] = np.clip(hsv[..., 1] * doy, 0, 255); y[..., 2] = np.clip(255 * v ** par, 0, 255)
    y = cv2.cvtColor(np.clip(y, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32)
    cv2.imwrite(S + ad, np.clip(i * (1 - m) + y * m + .5, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 88])
boya('bolum06.jpg', [(168, 1390, 316, 1508)], lambda q: (((q[..., 0] < 8) | (q[..., 0] > 165)) & (q[..., 1] > 90) & (q[..., 2] > 60)).astype(np.float32), 24, 1.05, .55)
boya('bolum16.jpg', [(535, 1545, 612, 1612), (622, 1580, 712, 1643), (768, 1548, 858, 1624)], lambda q: ((q[..., 0] > 28) & (q[..., 0] < 72) & (q[..., 1] > 80) & (q[..., 2] > 75)).astype(np.float32), 25, 1.3, .5)
def sil(ad, l):
    i = cv2.imread(S + ad); m = np.zeros(i.shape[:2], np.uint8)
    for x, y, a, b in l: cv2.ellipse(m, (x, y), (a, b), 0, 0, 360, 255, -1)
    q = cv2.inpaint(cv2.resize(i, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA), cv2.resize(m, None, fx=.25, fy=.25, interpolation=cv2.INTER_NEAREST), 4, cv2.INPAINT_TELEA)
    q = cv2.GaussianBlur(cv2.resize(q, (i.shape[1], i.shape[0]), interpolation=cv2.INTER_CUBIC), (0, 0), 6).astype(np.float32)
    q += cv2.GaussianBlur(np.random.default_rng(1).normal(0, 4, i.shape[:2]).astype(np.float32), (0, 0), .8)[..., None]; w = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 5)[..., None]
    cv2.imwrite(S + ad, np.clip(i * (1 - w) + q * w + .5, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 88])
sil('bolum15.jpg', [(206, 518, 78, 66), (888, 508, 82, 70)]); sil('bolum18.jpg', [(144, 804, 40, 42)])
