# Tahtadaki kafes (meyvenin yüzü çubukların arkasında kalıyordu → iç çubuklar yarı saydam) ve sayılı çalar saat rozeti (26 Aralık 2026, kredisiz)
import cv2, numpy as np
N = 'assets/nesne/'; oku = lambda a: cv2.imread(N + a + '.png', cv2.IMREAD_UNCHANGED).astype(np.float32)
k = oku('kafes'); m = np.zeros(k.shape[:2], np.float32); cv2.rectangle(m, (58, 86), (200, 194), 1, -1); m = cv2.GaussianBlur(m, (0, 0), 4)
k[..., 3] *= 1 - .62 * m; cv2.imwrite(N + 'kafes_ust.png', np.clip(k + .5, 0, 255).astype(np.uint8))
s = oku('saat'); Y, X = np.mgrid[:256, :256]; d = np.hypot((X - 120.7) / 64.5, (Y - 154) / 64.5); w = np.clip((1 - d) / .03, 0, 1)[..., None]
for ad, ic, dis in (('saat_bos', (226, 246, 255), (190, 222, 240)), ('saat_acil', (120, 120, 255), (45, 45, 225))):
    r = s.copy(); g = np.clip(d, 0, 1)[..., None] ** 3; y = np.array(ic, np.float32) * (1 - g) + np.array(dis, np.float32) * g
    r[..., :3] = r[..., :3] * (1 - w) + y * w; cv2.imwrite(N + ad + '.png', np.clip(r + .5, 0, 255).astype(np.uint8))
