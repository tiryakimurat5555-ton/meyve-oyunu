# Haritada iki tema arasındaki geçiş: temanın zemin resminin üst parçası aşağı doğru solar (assets/sahne/kenar_<tema>.webp).
# Üstteki bandın resmi hep kendi alt kenarında biter, resim dikişsiz olduğundan bu parça onun devamıdır. python3 araclar/harita-kenar.py
import glob, os, cv2, numpy as np
from PIL import Image
for f in sorted(glob.glob('assets/sahne/harita_*.jpg')):
    a = np.array(Image.open(f).convert('RGB'))[:240]; t = np.linspace(0, 1, 240); al = 1 - (t * t * (3 - 2 * t))
    r = np.dstack([a, np.repeat((al * 255).astype(np.uint8)[:, None], a.shape[1], 1)])
    Image.fromarray(r, 'RGBA').save(f.replace('harita_', 'kenar_').replace('.jpg', '.webp'), quality=82, method=6)
# Harita taşları: taş resmin ortasına (sağda ve altta boş pay vardı, sayı ve kilit kayık duruyordu)
for ad in ('harita_tas', 'harita_tas_zor'):
    p = f'assets/tas/{ad}.png'; i = Image.open(p)
    if i.size == (256, 256): i.crop((12, 6, 205, 199)).save(p)
# Domino ve boru resimleri eğik çizilmişti: dik / yatay duruma getir
for ad in ('domino', 'boru'):
    p = f'assets/nesne/{ad}.png'; i = Image.open(p).convert('RGBA'); a = np.array(i)[..., 3]
    d = (cv2.minAreaRect(cv2.findNonZero((a > 128).astype(np.uint8)))[2] + 45) % 90 - 45  # sapma
    print(ad, round(d, 1))
    if abs(d) > 2: i.rotate(d, Image.BICUBIC).save(p)
