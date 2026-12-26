# Kupalar kartının iki resmi (26 Aralık 2026): kupanın kulp araları beyaz kalmıştı, kürsü kenara dayalıydı.
# Asıl sayfalardan yeniden, tam renk, 320 px. Kullanım: python3 araclar/kupa-resimleri.py <Deneme adaylar klasörü>
import json, os, sys
import cv2, numpy as np
from PIL import Image

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GIR = sys.argv[1]
P = json.load(open(os.path.join(KOK, 'araclar/basarim/rozet_promptlari.json')))

def yaz(parca, ad, boy=320, pay=6):
    k = (boy - 2 * pay) / max(parca.shape[:2])
    # saydam kenarın rengi karışmasın: önce alfa ile çarp
    f = parca.astype(np.float32) / 255
    f[..., :3] *= f[..., 3:]
    f = cv2.resize(f, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
    f[..., :3] /= np.maximum(f[..., 3:], 1e-4)
    t = Image.fromarray((np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA')
    z = Image.new('RGBA', (boy, boy), (0, 0, 0, 0))
    z.paste(t, ((boy - t.width) // 2, (boy - t.height) // 2))
    z.save(os.path.join(KOK, 'assets/arayuz', ad + '.png'))

# Kupa: 3x3 rozet sayfasından
for s, liste in P['sayfalar'].items():
    for i, satir in enumerate(liste):
        if satir.split(':')[0] != 'kupa':
            continue
        im = np.array(Image.open(os.path.join(GIR, f'rozet_{s}.png')).convert('RGBA'))
        H, W = im.shape[:2]
        r, c = divmod(i, 3)
        h = im[r * H // 3:(r + 1) * H // 3, c * W // 3:(c + 1) * W // 3].copy()
        if h[..., 3].min() > 200:
            rgb = h[..., :3].astype(np.int16)
            acik = ((rgb.min(2) > 236) & (np.ptp(rgb, axis=2) < 14)).astype(np.uint8)
            n, et, ist, _ = cv2.connectedComponentsWithStats(acik, 4)
            zemin = np.zeros(acik.shape, np.uint8)
            for j in range(1, n):  # dış zemin + kulp araları (büyük düz beyaz alanlar); küçük parıltılar kalır
                if ist[j, cv2.CC_STAT_AREA] > 0.004 * acik.size:
                    zemin[et == j] = 1
            zemin = cv2.dilate(zemin, np.ones((3, 3), np.uint8), iterations=2)
            n, et, ist, _ = cv2.connectedComponentsWithStats(1 - zemin, 8)
            tek = (et == 1 + int(np.argmax(ist[1:, cv2.CC_STAT_AREA]))).astype(np.uint8) * 255
            h[..., 3] = cv2.GaussianBlur(tek, (5, 5), 0)
        y, x = np.where(h[..., 3] > 20)
        yaz(h[y.min():y.max() + 1, x.min():x.max() + 1], 'kupa')

k = np.array(Image.open(os.path.join(GIR, 'siralama_2.png')).convert('RGBA'))
y, x = np.where(k[..., 3] > 20)
yaz(k[y.min():y.max() + 1, x.min():x.max() + 1], 'siralama')

# Terazinin zincir araları ve gezegen halkasının içi de beyaz kalmıştı (bir kez çalışır; sonra değişmez)
for ad in ['tn_terazi', 'tn_uzay']:
    yol = os.path.join(KOK, 'assets/nesne', ad + '.png')
    a = np.array(Image.open(yol).convert('RGBA'))
    rgb = a[..., :3].astype(np.int16)
    acik = ((rgb.min(2) > 238) & (np.ptp(rgb, axis=2) < 14) & (a[..., 3] > 200)).astype(np.uint8)
    n, et, ist, _ = cv2.connectedComponentsWithStats(acik, 4)
    sil = np.zeros(acik.shape, np.uint8)
    for j in range(1, n):
        x, y = ist[j, 0] + ist[j, 2] / 2, ist[j, 1] + ist[j, 3] / 2
        if ad == 'tn_uzay' and 0.27 < x / a.shape[1] < 0.45 and 0.25 < y / a.shape[0] < 0.5:
            continue  # gezegenin üstündeki parlama kalır
        if ist[j, cv2.CC_STAT_AREA] > 0.002 * acik.size:
            sil[et == j] = 1
    if not sil.any():
        continue
    # kenarda beyazla karışmış pikseller: beyaz payı kadar saydamlaşır, rengi geri kazanılır
    cevre = cv2.dilate(sil, np.ones((3, 3), np.uint8), iterations=2) & (1 - sil)
    f = a.astype(np.float32)
    pay = np.clip((255 - f[..., :3].min(2)) / 140, 0, 1)
    yeni = np.where(cevre == 1, pay, 1.0)
    renk = np.clip((f[..., :3] - 255 * (1 - yeni[..., None])) / np.maximum(yeni[..., None], 0.05), 0, 255)
    a[..., :3] = np.where(cevre[..., None] == 1, renk, a[..., :3])
    a[..., 3] = np.where(sil == 1, 0, a[..., 3] * yeni)
    Image.fromarray(a).save(yol)
    print(ad, int(sil.sum()))
