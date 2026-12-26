# Köşe çiçeği, altı renkli çiçek ve ışınlanma kapıları: küçük resimden büyütülünce pikselliydi → asıl sayfadan iki kat büyük (26 Aralık 2026).
# KAT=2 CIKIS=/tmp/kat python3 araclar/renk-tazele2.py <adaylar> nesne/tn_cicek nesne/tn_portal && python3 araclar/cicek-tazele.py /tmp/kat
import sys, numpy as np, cv2
src = open('araclar/kusur-resimleri.py').read(); exec(src[:src.index('# çiçek: 6')])  # oku, kirp, ton
K = sys.argv[1] + '/'; c = oku(K + 'tn_cicek.png'); al = c[..., 3] > 24; xs = np.where(al.any(0))[0]; ys = np.where(al.any(1))[0]
c = c[ys[0]:ys[-1] + 1]; m = int(xs[0] + (xs[-1] - xs[0]) * .485); sol = c[:, xs[0]:m]; y = np.hstack([sol, sol[:, ::-1]])
cv2.imwrite('assets/arayuz/kose_cicek.png', cv2.resize(y, (112, round(112 * y.shape[0] / y.shape[1])), interpolation=cv2.INTER_AREA))
pembe = lambda q: ~((q[..., 0] > 10) & (q[..., 0] < 32) & (q[..., 1] > 90))
for i, (h, d, p) in enumerate([(356, 2.6, .97), (50, 2.5, 1.), (278, 1.9, .88), (26, 2.7, 1.), (100, 2.1, .86), (226, 2.3, .74)]):
    hsv = cv2.cvtColor(y[..., :3], cv2.COLOR_BGR2HSV); w = cv2.GaussianBlur(cv2.morphologyEx(pembe(hsv).astype(np.float32), cv2.MORPH_CLOSE, np.ones((5, 5))), (0, 0), 1.6)[..., None]
    r = ton(y, h, d, p); r[..., :3] = (r[..., :3] * w + y[..., :3] * (1 - w)).astype(np.uint8); cv2.imwrite(f'assets/nesne/cicek{i}.png', kirp(r, 192))
p = oku(K + 'tn_portal.png').astype(np.float32); Y, X = np.mgrid[:p.shape[0], :p.shape[1]] / 2; d = np.hypot((X - 67) / 60., (Y - 107) / 62.5)
al = np.clip((1.0 - d) / .03, 0, 1) * (np.clip((d - .60) / .16, 0, 1) * .88 + .12); q = p.copy(); q[..., 3] = p[..., 3] * al; q = kirp(q.astype(np.uint8), 256, 2)
for i, (h, doy) in enumerate([(None, 1), (335, 1.25), (38, 1.5)]): cv2.imwrite(f'assets/nesne/isin_kapi{i}.png', q if h is None else ton(q, h, doy))
