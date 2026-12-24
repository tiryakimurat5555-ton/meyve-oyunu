# Android bildirim simgesi: çileğin beyaz siluetinden (yaprak çizgisi, gözler ve ağız kesik). python3 araclar/bildirim-simgesi.py
from PIL import Image, ImageDraw
import numpy as np, cv2
a = np.array(Image.open('assets/meyve/cilek.png').convert('RGBA')).astype(np.uint8)
dolu = (a[..., 3] > 128).astype(np.uint8) * 255
r, g, b = [a[..., i].astype(int) for i in range(3)]
yesil = ((g > r + 12) & (g > b) & (dolu > 0)).astype(np.uint8) * 255
yesil = cv2.morphologyEx(yesil, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); yesil[120:] = 0
yesil = cv2.morphologyEx(yesil, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
n, et, st, or_ = cv2.connectedComponentsWithStats(yesil); yesil = (et == 1 + st[1:, 4].argmax()).astype(np.uint8) * 255
dolu = cv2.morphologyEx(dolu, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)) | yesil
cizgi = cv2.dilate(yesil, np.ones((13, 13), np.uint8)) & ~yesil
sil = dolu & ~cizgi
koyu = ((a[..., :3].mean(2) < 60) & (dolu > 0)).astype(np.uint8)
koyu = cv2.morphologyEx(koyu, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
n, et, st, mer = cv2.connectedComponentsWithStats(koyu)
goz = [mer[i] for i in range(1, n) if 0.6 < st[i, 2] / st[i, 3] < 1.6 and 150 < st[i, 4] < 1600]
goz = sorted(goz, key=lambda m: abs(m[1] - 140))[:2]; goz.sort(key=lambda m: m[0]); print(goz)
im = Image.fromarray(sil); d = ImageDraw.Draw(im)
for x, y in goz: d.ellipse((x - 15, y - 17, x + 15, y + 17), fill=0)
ox, oy = (goz[0][0] + goz[1][0]) / 2, (goz[0][1] + goz[1][1]) / 2 + 12
d.arc((ox - 20, oy - 14, ox + 20, oy + 22), 20, 160, fill=0, width=10)
im = im.crop(im.getbbox()); k = max(im.size); q = Image.new('L', (k, k), 0); q.paste(im, ((k - im.size[0]) // 2, (k - im.size[1]) // 2))
s = Image.new('L', (96, 96), 0); s.paste(q.resize((84, 84), Image.LANCZOS), (6, 6))
o = Image.new('RGBA', (96, 96), (255, 255, 255, 0)); o.putalpha(s); o.save('assets/bildirim-simge.png')
