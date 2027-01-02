# Mağaza ekran görüntüsü çerçeveleyici (18 Aralık 2026): ham emülatör görüntüsü + renkli zemin + büyük başlık + süs meyveleri → 1080x1920
# 22 Aralık 2026: dört cihaz ölçüsü (CIHAZ). Ölçüler 1080 genişliğe göre yazılır, S ile büyür.
# Kullanım: python3 cerceve.py <plan.json> <cihaz: telefon|tablet|max|ipad> <ham kök klasörü (içinde <dil>/)> <çıkış kökü> [dil ...]
import json, math, os, random, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

KOK = os.path.dirname(os.path.abspath(__file__))
OYUN = os.path.normpath(os.path.join(KOK, '..', '..'))
FONT = os.path.join(OYUN, 'assets', 'font', 'PrismBahce.ttf')
# en, boy, pencere eni (oran), pencere üstü (1080'e göre), üstten kesilen durum çubuğu (kaynak eninin oranı), alttan kesilen (oran)
CIHAZ = {
    'telefon': (1080, 1920, 0.815, 470, 0.081, 0.03),   # Google Play telefon
    'tablet': (1440, 2560, 0.84, 400, 0.034, 0.034),     # Google Play 7 ve 10 inç
    'max': (1320, 2868, 0.86, 440, 0.083, 0.055),           # App Store iPhone 6,9 inç
    'ipad': (2064, 2752, 0.82, 262, 0.026, 0.026),          # App Store iPad 13 inç
}
W, H, S = 1080, 1920, 1.0
ZEMINLER = {  # üst, alt renk
    'pembe': ((255, 196, 226), (255, 132, 186)),
    'mavi': ((196, 230, 255), (104, 168, 255)),
    'lila': ((226, 206, 255), (152, 112, 238)),
    'nane': ((200, 248, 222), (72, 196, 150)),
    'altin': ((255, 236, 170), (255, 164, 72)),
    'gece': ((92, 84, 190), (30, 26, 84)),
}

def gradyan(ust, alt):
    im = Image.new('RGB', (1, H))
    for y in range(H):
        k = y / (H - 1)
        im.putpixel((0, y), tuple(round(ust[i] + (alt[i] - ust[i]) * k) for i in range(3)))
    im = im.resize((W, H))
    # yumuşak ışık halesi üstte
    hale = Image.new('L', (W // 4, H // 4), 0)
    d = ImageDraw.Draw(hale)
    d.ellipse((W // 8 - 170, -60, W // 8 + 170, 160), fill=150)
    hale = hale.filter(ImageFilter.GaussianBlur(40)).resize((W, H))
    beyaz = Image.new('RGB', (W, H), (255, 255, 255))
    return Image.composite(beyaz, im, hale.point(lambda v: v * 0.55))

def parilti(im, tohum, n=26):
    r = random.Random(tohum)
    kat = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(kat)
    for _ in range(n):
        x, y, s = r.randrange(W), r.randrange(H), round(r.randrange(6, 22) * S)
        a = r.randrange(120, 230)
        d.polygon([(x, y - s), (x + s * .22, y - s * .22), (x + s, y), (x + s * .22, y + s * .22), (x, y + s),
                   (x - s * .22, y + s * .22), (x - s, y), (x - s * .22, y - s * .22)], fill=(255, 255, 255, a))
    im.alpha_composite(kat)

def yuvarlak_maske(w, h, r):
    m = Image.new('L', (w * 2, h * 2), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w * 2 - 1, h * 2 - 1), r * 2, fill=255)
    return m.resize((w, h), Image.LANCZOS)

def satirlara_bol(metin, font, en):
    kelimeler, satirlar, s = metin.split(), [], ''
    for k in kelimeler:
        dene = (s + ' ' + k).strip()
        if font.getlength(dene) <= en or not s:
            s = dene
        else:
            satirlar.append(s); s = k
    satirlar.append(s)
    if len(satirlar) == 2:  # iki satırı dengele (tek sözcük alta düşmesin)
        satirlar = min(([' '.join(kelimeler[:i]), ' '.join(kelimeler[i:])] for i in range(1, len(kelimeler))
                        if kelimeler[i] not in ('!', '?')), key=lambda c: max(font.getlength(c[0]), font.getlength(c[1])))
    return satirlar

def baslik(im, metin, ust, alt_sinir, buyuk=118):
    en = W - round(110 * S)
    for boy in range(round(buyuk * S), round(40 * S), -4):
        f = ImageFont.truetype(FONT, boy)
        satirlar = satirlara_bol(metin, f, en)
        yuk = len(satirlar) * boy * 1.06
        if len(satirlar) <= 2 and all(f.getlength(s) <= en for s in satirlar) and ust + yuk <= alt_sinir:
            break
    golge = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    yazi = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    dg, dy = ImageDraw.Draw(golge), ImageDraw.Draw(yazi)
    y = ust + (alt_sinir - ust - yuk) / 2
    for s in satirlar:
        x = (W - f.getlength(s)) / 2
        dg.text((x, y + 10 * S), s, font=f, fill=(60, 20, 0, 150), stroke_width=round(12 * S), stroke_fill=(60, 20, 0, 150))
        dy.text((x, y), s, font=f, fill=(255, 255, 255, 255), stroke_width=max(6, boy // 12), stroke_fill=(90, 44, 12, 255))
        y += boy * 1.06
    im.alpha_composite(golge.filter(ImageFilter.GaussianBlur(8)))
    im.alpha_composite(yazi)

def suslu_meyve(im, ad, x, y, boy, aci):
    yol = os.path.join(OYUN, 'assets', 'meyve', ad + '.png')
    m = Image.open(yol).convert('RGBA').resize((boy, boy), Image.LANCZOS).rotate(aci, Image.BICUBIC, expand=True)
    g = Image.new('RGBA', m.size, (0, 0, 0, 0))
    g.putalpha(m.getchannel('A').point(lambda v: v * 0.35))
    g = g.filter(ImageFilter.GaussianBlur(10))
    kat = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    kat.paste(g, (x + 8, y + 18))
    im.alpha_composite(kat)
    kat = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    kat.paste(m, (x, y))
    im.alpha_composite(kat)

def yap(oge, cihaz, ham, dil, cikis, sira):
    _, _, oran, py, ust_kes, alt_kes = CIHAZ[cihaz]
    ust, alt = ZEMINLER[oge.get('zemin', 'mavi')]
    im = gradyan(ust, alt).convert('RGBA')
    parilti(im, sira * 7 + 3)
    pw, py = round(W * oran), round(py * S)
    ka = oge['kaynak'][cihaz][dil]
    kaynak = Image.open(os.path.join(ham, dil, ka + '.jpg')).convert('RGB')
    k = pw / kaynak.width
    y0 = round(kaynak.width * (oge.get('ustten', {}).get(cihaz) or ust_kes))  # 'ustten': sahneye özel üst kırpma
    y1 = kaynak.height - round(kaynak.width * alt_kes)
    z = oge.get('yakin', {}).get(cihaz)  # tablette küçük kalan sahne: [büyütme, üstten kaydırma (kaynak boyunun oranı)]
    if z:
        en, by = round(kaynak.width / z[0]), round(kaynak.height * z[1])
        kaynak = kaynak.crop(((kaynak.width - en) // 2, by, (kaynak.width + en) // 2, min(y1, by + round((y1 - y0) / z[0]))))
        k, y0, y1 = pw / kaynak.width, 0, kaynak.height
    kes = kaynak.crop((0, y0, kaynak.width, min(y1, y0 + round((H - py + 60 * S) / k))))
    kes = kes.resize((pw, round(kes.height * k)), Image.LANCZOS)
    ph = kes.height
    px = (W - pw) // 2
    s = lambda v: round(v * S)
    golge = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(golge).rounded_rectangle((px - s(6), py + s(4), px + pw + s(6), py + ph + s(30)), s(60), fill=(40, 20, 60, 140))
    im.alpha_composite(golge.filter(ImageFilter.GaussianBlur(s(26))))
    r = 52 if cihaz in ('telefon', 'max') else 34
    kenar = s(12)
    cer = Image.new('RGBA', (pw + kenar * 2, ph + kenar * 2), (255, 255, 255, 255))
    im.paste(cer, (px - kenar, py - kenar), yuvarlak_maske(pw + kenar * 2, ph + kenar * 2, s(r + 10)))
    im.paste(kes, (px, py), yuvarlak_maske(pw, ph, s(r)))
    # süs meyveleri: biri başlığın altında pencere köşesinde, öbürü altta karşı kenarda
    kb = 1.0 if cihaz in ('telefon', 'max') else 0.72
    for (ad, yan, yer, b, a) in oge.get('meyveler', []):
        b = s(b * kb)
        x = -round(b * 0.33) if yan == 'sol' else W - round(b * 0.76)
        y = py - round(b * 0.58) if yer == 'ust' else H - round(b * 1.45)
        suslu_meyve(im, ad, x, y, b, a)
    baslik(im, oge['baslik'][dil], s(34), py - s(28), 118 if cihaz != 'ipad' else 92)
    os.makedirs(os.path.join(cikis, dil), exist_ok=True)
    im.convert('RGB').save(os.path.join(cikis, dil, f'{sira}.jpg'), quality=92, dpi=(72, 72))

if __name__ == '__main__':
    plan, cihaz = json.load(open(sys.argv[1])), sys.argv[2]
    W, H = CIHAZ[cihaz][:2]
    S = W / 1080
    plan = [o for o in plan if cihaz in o.get('cihazlar', CIHAZ)]  # 'cihazlar': yalnız o ölçülerde
    for dil in sys.argv[5:] or ['en', 'tr', 'es', 'pt', 'de', 'fr']:
        for i, oge in enumerate(plan, 1):
            yap(oge, cihaz, sys.argv[3], dil, sys.argv[4], i)
        print(cihaz, dil, 'tamam')
