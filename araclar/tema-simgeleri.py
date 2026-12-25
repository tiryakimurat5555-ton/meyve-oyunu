# Koyu + tek renk iPhone simgesi ve Android temalı (tek renk) simge, var olan simge.png'den (kredisiz). python3 araclar/tema-simgeleri.py
import cv2, numpy as np
from PIL import Image
a = cv2.imread('assets/simge.png'); H = 1024
# Meyve maskesi: elle verilen kaba çekirdekler + GrabCut
m = np.full((H, H), cv2.GC_PR_BGD, np.uint8)
m[:150] = 0; m[850:] = 0; m[:, :45] = 0; m[:, 985:] = 0
def el(x, y, rx, ry, d, aci=0): cv2.ellipse(m, (x, y), (rx, ry), aci, 0, 360, d, -1)
el(520, 540, 285, 300, 3); el(190, 585, 135, 145, 3); el(835, 660, 140, 160, 3); el(570, 285, 220, 115, 3); el(235, 425, 50, 40, 3); el(925, 560, 45, 70, 3); el(850, 505, 70, 40, 3)
el(515, 520, 215, 210, 1); el(500, 700, 110, 70, 1); el(180, 580, 85, 105, 1); el(820, 640, 80, 80, 1); el(810, 750, 55, 45, 1); el(905, 670, 35, 40, 1)
bg, fg = np.zeros((1, 65)), np.zeros((1, 65))
cv2.grabCut(a, m, None, bg, fg, 8, cv2.GC_INIT_WITH_MASK)
k = ((m == 1) | (m == 3)).astype(np.uint8)
k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
n, et, st, _ = cv2.connectedComponentsWithStats(k); k = np.isin(et, [i for i in range(1, n) if st[i, 4] > 1500]).astype(np.uint8)
dolgu = np.zeros((H, H), np.uint8); c, _ = cv2.findContours(k, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(dolgu, c, -1, 1, -1); k = dolgu
cv2.imwrite('/tmp/maske.png', k * 255)
al = cv2.GaussianBlur(cv2.erode(k, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1.4)[..., None]
f = a.astype(np.float32) / 255
hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV); parlak = np.clip((hsv[..., 2] - 0.86) / 0.14, 0, 1) * np.clip(hsv[..., 1] * 0 + 1, 0, 1)
yy, xx = np.mgrid[0:H, 0:H].astype(np.float32) / H
ust, alt = np.array([0.30, 0.13, 0.10]), np.array([0.26, 0.09, 0.19])
gece = ust * (1 - yy[..., None]) + alt * yy[..., None]
renk = f - cv2.GaussianBlur(f, (0, 0), 60)          # yalnız ışın ve kıvılcımlar
uz = np.exp(-(((xx - .5) ** 2 + (yy - .5) ** 2) / .10))[..., None]
zemin = np.clip(gece + np.clip(renk, 0, 1) * 1.1 + uz * np.array([.34, .16, .22]) * .7, 0, 1)
koyu = zemin * (1 - al) + f * al * 0.97
cv2.imwrite('assets/simge-koyu.png', (np.clip(koyu, 0, 1) * 255).astype(np.uint8))
gri = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); g2 = np.clip((gri - .08) * 1.25 + .12, 0, 1)
zg = np.clip(.10 + np.clip(cv2.cvtColor(np.clip(renk, 0, 1), cv2.COLOR_BGR2GRAY), 0, 1) * .8 + uz[..., 0] * .10, 0, 1)
t = zg * (1 - al[..., 0]) + g2 * al[..., 0]
cv2.imwrite('assets/simge-tek.png', cv2.cvtColor((t * 255).astype(np.uint8), cv2.COLOR_GRAY2BGR))
# Android temalı simge: çilek silueti (yaprak çizgisi, göz, ağız, çekirdekler kesik), güvenli alan içinde
h8 = cv2.cvtColor(a, cv2.COLOR_BGR2HSV)
from scipy.interpolate import splprep, splev
D = np.array([[262, 455], [268, 530], [292, 610], [325, 690], [370, 752], [425, 792], [490, 812], [560, 803], [635, 765], [700, 700], [748, 620], [776, 540], [781, 460], [762, 392], [715, 340], [640, 305], [520, 290], [400, 295], [325, 325], [282, 380], [262, 455]], np.float32)
tck, _ = splprep(D.T, s=0, per=True); c = np.zeros((H, H), np.uint8); cv2.fillPoly(c, [np.stack(splev(np.linspace(0, 1, 600), tck), 1).astype(np.int32)], 1)
s = k
yes = ((h8[..., 0] > 32) & (h8[..., 0] < 85) & (h8[..., 1] > 90) & (np.mgrid[0:H, 0:H][0] < 390)).astype(np.uint8) & s
yes = cv2.morphologyEx(yes, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8)); n, et, st, _ = cv2.connectedComponentsWithStats(yes); yes = (et == 1 + st[1:, 4].argmax()).astype(np.uint8)
yes = (cv2.GaussianBlur(yes * 255, (0, 0), 5) > 127).astype(np.uint8); gvd = c.copy()
gvd &= 1 - cv2.dilate(yes, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (37, 37)))
sil = ((yes | gvd) * 255).astype(np.uint8)
for x, y in ((403, 493), (596, 517)): cv2.ellipse(sil, (x, y), (37, 43), 4, 0, 360, 0, -1, cv2.LINE_AA)
cv2.ellipse(sil, (493, 535), (40, 32), 7, 15, 165, 0, 15, cv2.LINE_AA)
for x, y in ((458, 642), (580, 658), (408, 704), (510, 716), (655, 585), (362, 612)): cv2.ellipse(sil, (x, y), (12, 19), 12, 0, 360, 0, -1, cv2.LINE_AA)
x, y, w, hh = cv2.boundingRect(sil); p = cv2.GaussianBlur(sil[y:y + hh, x:x + w], (0, 0), 1.6); o = 540 / max(w, hh)
p = cv2.resize(p, None, fx=o, fy=o, interpolation=cv2.INTER_AREA); z = np.zeros((H, H), np.uint8); yb, xb = (H - p.shape[0]) // 2, (H - p.shape[1]) // 2; z[yb:yb + p.shape[0], xb:xb + p.shape[1]] = p
r = np.full((H, H, 4), 255, np.uint8); r[..., 3] = z; Image.fromarray(r).save('assets/simge-tema.png')
# göz denetimi sayfası
y = np.full((520, 2080, 3), 200, np.uint8)
for i, q in enumerate([cv2.imread('assets/simge-koyu.png'), cv2.imread('assets/simge-tek.png'), cv2.cvtColor(255 - z // 1 * 1, cv2.COLOR_GRAY2BGR), cv2.cvtColor(k * 255, cv2.COLOR_GRAY2BGR)]): y[10:510, i * 520 + 10:i * 520 + 510] = cv2.resize(q, (500, 500), interpolation=cv2.INTER_AREA)
cv2.imwrite('/tmp/tema.jpg', y)
