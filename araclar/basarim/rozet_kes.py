# Başarım rozetlerini 3x3 sayfalardan keser (19 Aralık 2026): her hücrede en büyük parça → kare 512 px (rozet kareyi doldurur,
# köşeler krem; Game Center ve Play Games daire içinde gösterir). Beyaz zeminli sayfada beyaz kenardan doldurularak ayıklanır.
# Kullanım: python3 rozet_kes.py <sayfa klasörü (rozet_b1..b6.png)> <çıkış klasörü> <oyun arayüz klasörü>
import json, os, sys
import cv2, numpy as np
from PIL import Image

KOK = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(KOK, 'rozet_promptlari.json')))
GIR, CIK, ARAYUZ = sys.argv[1:4]
os.makedirs(CIK, exist_ok=True)
SECIM = {'yedek_gun7': 'gun7'}  # yedek → asıl (gün 7 için takvim daha anlaşılır); b5'teki sepet sırası atılır
ATLA = {('b5', 'gun7'), ('b6', 'yedek_fant'), ('b6', 'yedek_ikinci')}

def maske(hucre):
    a = hucre[:, :, 3]
    if a.min() > 200:  # opak (beyaz zemin): beyazdan belirgin ayrılan pikseller + kapama
        rgb = hucre[:, :, :3].astype(np.int16)
        fark = 255 - rgb.min(axis=2)
        a = np.where(fark > 22, 255, 0).astype(np.uint8)
        a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    b = (a > 40).astype(np.uint8)
    n, et, ist, _ = cv2.connectedComponentsWithStats(b, 8)
    if n < 2:
        return None, None
    i = 1 + int(np.argmax(ist[1:, cv2.CC_STAT_AREA]))
    tek = (et == i).astype(np.uint8) * 255
    # delikleri doldur
    k, _ = cv2.findContours(tek, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    dolu = np.zeros_like(tek)
    cv2.drawContours(dolu, k, -1, 255, -1)
    alfa = np.minimum(dolu, a if a.max() > 0 else dolu)
    if hucre[:, :, 3].min() > 200:
        alfa = cv2.GaussianBlur(dolu, (3, 3), 0)
    x, y, w, h = cv2.boundingRect(dolu)
    return alfa, (x, y, w, h)

hepsi = {}
for s, liste in P['sayfalar'].items():
    im = np.array(Image.open(os.path.join(GIR, f'rozet_{s}.png')).convert('RGBA'))
    H, W = im.shape[:2]
    for i, satir in enumerate(liste):
        ad = satir.split(':')[0]
        if (s, ad) in ATLA:
            continue
        ad = SECIM.get(ad, ad)
        r, c = divmod(i, 3)
        hucre = im[r * H // 3:(r + 1) * H // 3, c * W // 3:(c + 1) * W // 3].copy()
        alfa, kutu = maske(hucre)
        x, y, w, h = kutu
        hucre[:, :, 3] = alfa
        parca = hucre[y:y + h, x:x + w]
        if ad == 'kupa':
            k = 160 / max(w, h)
            t = Image.fromarray(parca).resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
            z = Image.new('RGBA', (160, 160), (0, 0, 0, 0)); z.alpha_composite(t, ((160 - t.width) // 2, (160 - t.height) // 2))
            z.save(os.path.join(ARAYUZ, 'kupa.png'))
            continue
        # rozet: daire kareyi doldursun (en büyük boyut 512), köşeler krem
        k = 512 / max(w, h)
        t = Image.fromarray(parca).resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
        z = Image.new('RGBA', (512, 512), (247, 239, 224, 255))
        z.alpha_composite(t, ((512 - t.width) // 2, (512 - t.height) // 2))
        z.convert('RGB').save(os.path.join(CIK, f'{ad}.png'))
        hepsi[ad] = (w, h)
print(len(hepsi), 'rozet')
print(sorted(hepsi))
