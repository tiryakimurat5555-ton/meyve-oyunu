# Mağaza kareleri (2 Ocak 2027): kullanım: python3 kare_sec.py <ham kök (içinde telefon|max|tablet|ipad/<dil>/)>
# Patlama anı dile göre farklı kareye denk geliyor; tahtanın içinde yazı yok: en güzel patlama karesinin tahtası (VERICI) bütün dillerin karesine konur → <sahne>_s.jpg.
# Durgun sahnelerde son kare alınır. plan.json'daki kaynak adları hep <sahne>_s.
import sys, os, glob
from PIL import Image
K = sys.argv[1]
ALAN = {'telefon': (26, 609, 1026), 'max': (28, 703, 1260), 'tablet': (239, 503, 1120), 'ipad': (471, 513, 1120)}  # tahtanın içi: x, y, boy (çerçeve hariç)
VERICI = {  # sahne: cihaz → (verici cihaz, dil, kare); alıcı kare no
    'patla': ({'telefon': ('telefon', 'tr', 3), 'max': ('telefon', 'tr', 3), 'tablet': ('tablet', 'de', 3), 'ipad': ('tablet', 'de', 3)}, {'telefon': 3, 'max': 3, 'tablet': 3, 'ipad': 2}),
    'kombo': ({'telefon': ('telefon', 'en', 2), 'max': ('telefon', 'en', 2), 'tablet': ('tablet', 'es', 2), 'ipad': ('tablet', 'es', 2)}, {c: 2 for c in ALAN}),
    'gece': ({'telefon': ('telefon', 'tr', 6), 'max': ('max', 'tr', 4), 'tablet': ('tablet', 'fr', 6), 'ipad': ('tablet', 'fr', 6)}, {c: 3 for c in ALAN}),
}
ac = lambda c, d, ad: Image.open(f'{K}/{c}/{d}/{ad}.jpg').convert('RGB')
for c in ALAN:
    for d in ('en', 'tr', 'es', 'pt', 'de', 'fr'):
        for s, (v, al) in VERICI.items():
            vc, vd, vn = v[c]; x, y, b = ALAN[vc]; X, Y, B = ALAN[c]
            im = ac(c, d, f'{s}_{al[c]:03d}')
            im.paste(ac(vc, vd, f'{s}_{vn:03d}').crop((x, y, x + b, y + b)).resize((B, B), Image.LANCZOS), (X, Y))
            im.save(f'{K}/{c}/{d}/{s}_s.jpg', quality=95)
        for s in ('harita', 'tanitim', 'senlik', 'album', 'gunluk', 'gorev'):
            son = sorted(glob.glob(f'{K}/{c}/{d}/{s}_[0-9]*.jpg'))[-2 if (c, d, s) == ('ipad', 'es', 'tanitim') else -1]  # o turda son kare sonraki sahneye kaymıştı
            Image.open(son).save(f'{K}/{c}/{d}/{s}_s.jpg', quality=95)
# 2 Ocak 2027 çekimine özel onarımlar: üçüncü yıldızın animasyonu yarım kalan iki kare + iPad Fransızca sonuç kartı (o turda çekilemedi; aynı ölçüdeki tablet kartından)
Y = {'tablet': (872, 1000, 1030, 1142), 'ipad': (1104, 1097, 1262, 1239)}
for c, d in (('tablet', 'tr'), ('ipad', 'es')):
    im = ac(c, d, 'senlik_s'); im.paste(ac(c, 'en', 'senlik_s').crop(Y[c]), Y[c][:2]); im.save(f'{K}/{c}/{d}/senlik_s.jpg', quality=95)
im, t = ac('ipad', 'en', 'senlik_s'), ac('tablet', 'fr', 'senlik_s')
for k in ((624, 830, 976, 906), (446, 1004, 1158, 1726)): im.paste(t.crop(k), (k[0] + 232, k[1] + 97))
im.save(f'{K}/ipad/fr/senlik_s.jpg', quality=95)
# iPad İspanyolca tanıtım kartı (kareler sonraki sahneye kaymıştı): yazılar aynı ölçüdeki tablet kartından
im, t = ac('ipad', 'en', 'tanitim_s'), ac('tablet', 'es', 'tanitim_s')
DX, DY, PARCA = 232, 96, ((640, 732, 960, 816), (470, 900, 1130, 1816))
for k in PARCA: im.paste(t.crop(k), (k[0] + DX, k[1] + DY))
im.save(f'{K}/ipad/es/tanitim_s.jpg', quality=95)
