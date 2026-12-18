# Ekran görüntüsünden 8x8 tahtadaki meyveleri renginden tanır, geçerli bir takas bulur; "x1 y1 x2 y2" (cihaz pikseli) yazar.
# Tahta yeri: argv[2..] = x0 y0 adim (cihaz pikseli, ilk hücrenin ortası). Bulamazsa çıkış 1.
import sys, cv2, numpy as np
im = cv2.imread(sys.argv[1])
x0, y0, ad = float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
def tur(r, c):
    x, y = int(x0 + c * ad), int(y0 + r * ad)
    k = int(ad * 0.18)
    p = hsv[y - k:y + k, x - k:x + k].reshape(-1, 3)
    p = p[(p[:, 1] > 90) & (p[:, 2] > 60)]
    if len(p) < 20: return -1
    h = np.median(p[:, 0]); v = np.median(p[:, 2])
    if h < 9 or h >= 165: return 0          # kırmızı çilek
    if h < 21: return 3                      # turuncu portakal
    if h < 36: return 1                      # sarı limon
    if h < 90: return 4                      # yeşil elma
    if h < 128: return 5                     # lacivert erik
    return 2                                 # mor üzüm
T = [[tur(r, c) for c in range(8)] for r in range(8)]
def uc(t):
    for r in range(8):
        for c in range(8):
            v = t[r][c]
            if v < 0: continue
            if c <= 5 and t[r][c+1] == v and t[r][c+2] == v: return True
            if r <= 5 and t[r+1][c] == v and t[r+2][c] == v: return True
    return False
def uzunluk(t, r, c):
    v = t[r][c]; best = 0
    for dr, dc in ((0, 1), (1, 0)):
        n = 1; i = 1
        while 0 <= r + dr*i < 8 and 0 <= c + dc*i < 8 and t[r+dr*i][c+dc*i] == v: n += 1; i += 1
        i = 1
        while 0 <= r - dr*i < 8 and 0 <= c - dc*i < 8 and t[r-dr*i][c-dc*i] == v: n += 1; i += 1
        best = max(best, n)
    return best
en = None
for r in range(8):
    for c in range(8):
        for dr, dc in ((0, 1), (1, 0)):
            r2, c2 = r + dr, c + dc
            if r2 > 7 or c2 > 7 or T[r][c] < 0 or T[r2][c2] < 0 or T[r][c] == T[r2][c2]: continue
            t = [row[:] for row in T]; t[r][c], t[r2][c2] = t[r2][c2], t[r][c]
            if not uc(t): continue
            puan = max(uzunluk(t, r, c), uzunluk(t, r2, c2)) * 10 + r + r2   # uzun eşleşme ve alt satır önce
            if en is None or puan > en[0]: en = (puan, r, c, r2, c2)
sys.stderr.write('\n'.join(' '.join('ç l ü p e r'.split()[v] if v >= 0 else '?' for v in row) for row in T) + '\n')
if not en: sys.exit(1)
_, r, c, r2, c2 = en
print(int(x0 + c*ad), int(y0 + r*ad), int(x0 + c2*ad), int(y0 + r2*ad))
