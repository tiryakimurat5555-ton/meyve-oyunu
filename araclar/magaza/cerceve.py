# Mağaza ekran görüntüsü çerçeveleyici (18 Aralık 2026): ham emülatör görüntüsü + renkli zemin + büyük başlık + süs meyveleri → 1080x1920
# Kullanım: python3 cerceve.py <plan.json> <ham kök klasörü (içinde <dil>/)> <çıkış kökü> [dil ...]
import json, math, os, random, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

KOK = os.path.dirname(os.path.abspath(__file__))
OYUN = os.path.normpath(os.path.join(KOK, '..', '..'))
FONT = os.path.join(OYUN, 'assets', 'font', 'PrismBahce.ttf')
W, H = 1080, 1920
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
        x, y, s = r.randrange(W), r.randrange(H), r.randrange(6, 22)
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
    return satirlar

def baslik(im, metin, ust, alt_sinir):
    en = W - 110
    for boy in range(118, 50, -4):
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
        dg.text((x, y + 10), s, font=f, fill=(60, 20, 0, 150), stroke_width=12, stroke_fill=(60, 20, 0, 150))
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
    im.alpha_composite(g, (x + 8, y + 18))
    im.alpha_composite(m, (x, y))

def yap(oge, ham, dil, cikis, sira):
    ust, alt = ZEMINLER[oge.get('zemin', 'mavi')]
    im = gradyan(ust, alt).convert('RGBA')
    parilti(im, sira * 7 + 3)
    # ekran görüntüsü penceresi
    pw = 880
    py = 470
    ph = H - py + 60          # alttan taşar (telefon ekranı aşağı devam ediyor hissi)
    ka = oge['kaynak'][dil] if isinstance(oge['kaynak'], dict) else oge['kaynak']
    kaynak = Image.open(os.path.join(ham, dil, ka + '.jpg')).convert('RGB')
    k = pw / kaynak.width
    y0 = oge.get('y0', 90)
    kes = kaynak.crop((0, y0, kaynak.width, min(kaynak.height, y0 + round(ph / k))))
    kes = kes.resize((pw, round(kes.height * k)), Image.LANCZOS)
    ph = kes.height
    px = (W - pw) // 2
    golge = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(golge).rounded_rectangle((px - 6, py + 4, px + pw + 6, py + ph + 30), 60, fill=(40, 20, 60, 140))
    im.alpha_composite(golge.filter(ImageFilter.GaussianBlur(26)))
    kenar = 12
    cer = Image.new('RGBA', (pw + kenar * 2, ph + kenar * 2), (255, 255, 255, 255))
    im.paste(cer, (px - kenar, py - kenar), yuvarlak_maske(pw + kenar * 2, ph + kenar * 2, 62))
    im.paste(kes, (px, py), yuvarlak_maske(pw, ph, 52))
    for (ad, x, y, b, a) in oge.get('meyveler', []):
        suslu_meyve(im, ad, x, y, b, a)
    baslik(im, oge['baslik'][dil], 40, py - 30)
    os.makedirs(os.path.join(cikis, dil), exist_ok=True)
    im.convert('RGB').save(os.path.join(cikis, dil, f'{sira}.jpg'), quality=92)

if __name__ == '__main__':
    plan = json.load(open(sys.argv[1]))
    diller = sys.argv[4:] or ['en', 'tr', 'es', 'pt', 'de', 'fr']
    for dil in diller:
        for i, oge in enumerate(plan, 1):
            yap(oge, sys.argv[2], dil, sys.argv[3], i)
        print(dil, 'tamam')
