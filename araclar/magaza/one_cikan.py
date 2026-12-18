# Play öne çıkan görsel 1024x500 (18 Aralık 2026): bölüm 1 sahnesi + parıltılı kristal ağaç + afişte "Prism Orchard" + kristal meyveler
import os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
O = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
A = lambda *p: os.path.join(O, 'assets', *p)
W, H = 1024, 500
sah = Image.open(A('sahne', 'bolum01.jpg')).convert('RGB')
sah = sah.resize((W, round(sah.height * W / sah.width)), Image.LANCZOS)
zem = sah.crop((0, 640, W, 640 + H)).filter(ImageFilter.GaussianBlur(3))
zem = ImageEnhance.Brightness(zem).enhance(1.05).convert('RGBA')
# ortada yumuşak ışık
isik = Image.new('L', (W, H), 0); ImageDraw.Draw(isik).ellipse((262, -40, 762, 420), fill=200)
zem = Image.composite(Image.new('RGBA', (W, H), (255, 250, 230, 255)), zem, isik.filter(ImageFilter.GaussianBlur(70)))
def koy(yol, boy, x, y, aci=0, golge=True):
    m = Image.open(yol).convert('RGBA'); k = boy / max(m.size)
    m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    if aci: m = m.rotate(aci, Image.BICUBIC, expand=True)
    if golge:
        g = Image.new('RGBA', m.size, (40, 20, 0, 0)); g.putalpha(m.getchannel('A').point(lambda v: v * .35))
        zem.alpha_composite(g.filter(ImageFilter.GaussianBlur(9)), (x - m.width // 2 + 6, y - m.height // 2 + 14))
    zem.alpha_composite(m, (x - m.width // 2, y - m.height // 2))
koy(A('arayuz', 'parilti.png'), 520, 512, 170, golge=False)
koy(A('arayuz', 'logo_agac.png'), 330, 512, 165)
koy(A('arayuz', 'logo_afis.png'), 560, 512, 370)
f = ImageFont.truetype(A('font', 'PrismBahce.ttf'), 64)
d = ImageDraw.Draw(zem); t = 'Prism Orchard'; x = (W - f.getlength(t)) / 2
d.text((x, 292), t, font=f, fill=(255, 255, 255), stroke_width=6, stroke_fill=(90, 44, 12))
for ad, x, y, b, a in (('cilek', 120, 140, 150, 14), ('uzum', 215, 340, 140, -10), ('limon', 90, 400, 120, 8),
                       ('portakal', 900, 140, 150, -14), ('elma', 815, 340, 140, 10), ('erik', 940, 400, 120, -8)):
    koy(A('meyve', ad + '.png'), b, x, y, a)
zem.convert('RGB').save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(O, 'magaza', 'play', 'one_cikan.png'))
