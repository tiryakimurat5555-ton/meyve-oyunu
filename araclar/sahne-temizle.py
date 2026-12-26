# Üst kutuların altından yarım görünen arılar ve kelebekler arka plandan silinir (26 Aralık 2026). Yerler 500 genişlikte ölçüldü.
import cv2, numpy as np
Y = {'bolum26': [(53, 192), (93, 216), (150, 218), (215, 210), (262, 191), (134, 248), (83, 258), (290, 240), (350, 249), (365, 218), (412, 203), (355, 175)],
     'bolum18': [(106, 220), (331, 231), (290, 213), (220, 205), (176, 218)]}
for ad, l in Y.items():
    f = f'assets/sahne/{ad}.jpg'; i = cv2.imread(f); k = i.shape[1] / 500; m = np.zeros(i.shape[:2], np.uint8)
    for x, y in l: cv2.ellipse(m, (int(x * k), int(y * k)), (int(17 * k), int(17 * k)), 0, 0, 360, 255, -1)
    q = cv2.inpaint(cv2.resize(i, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), cv2.resize(m, None, fx=.5, fy=.5, interpolation=cv2.INTER_NEAREST), 6, cv2.INPAINT_TELEA)
    q = cv2.GaussianBlur(cv2.resize(q, (i.shape[1], i.shape[0]), interpolation=cv2.INTER_CUBIC), (0, 0), 3).astype(np.float32)
    rng = np.random.default_rng(1); q += cv2.GaussianBlur(rng.normal(0, 4, i.shape[:2]).astype(np.float32), (0, 0), .8)[..., None]
    w = cv2.GaussianBlur(cv2.dilate(m, np.ones((5, 5))).astype(np.float32) / 255, (0, 0), 4)[..., None]
    cv2.imwrite(f, np.clip(i * (1 - w) + q * w + .5, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 84])
