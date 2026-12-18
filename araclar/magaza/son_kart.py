# Mağaza videosunun son karesi 1080x1920 (18 Aralık 2026): bölüm 1 sahnesi + parıltılı kristal ağaç + afişte "Prism Orchard" + meyveler
import os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
O = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
A = lambda *p: os.path.join(O, 'assets', *p)
W, H = 1080, 1920
zem = Image.open(A('sahne', 'bolum01.jpg')).convert('RGB').resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(4))
zem = ImageEnhance.Brightness(zem).enhance(1.05).convert('RGBA')
isik = Image.new('L', (W, H), 0); ImageDraw.Draw(isik).ellipse((140, 360, 940, 1260), fill=210)
zem = Image.composite(Image.new('RGBA', (W, H), (255, 250, 230, 255)), zem, isik.filter(ImageFilter.GaussianBlur(90)))
def koy(yol, boy, x, y, aci=0, golge=True):
    m = Image.open(yol).convert('RGBA'); k = boy / max(m.size)
    m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    if aci: m = m.rotate(aci, Image.BICUBIC, expand=True)
    if golge:
        g = Image.new('RGBA', m.size, (40, 20, 0, 0)); g.putalpha(m.getchannel('A').point(lambda v: v * .35))
        zem.alpha_composite(g.filter(ImageFilter.GaussianBlur(12)), (x - m.width // 2 + 8, y - m.height // 2 + 20))
    zem.alpha_composite(m, (x - m.width // 2, y - m.height // 2))
koy(A('arayuz', 'parilti.png'), 1000, 540, 760, golge=False)
koy(A('arayuz', 'logo_agac.png'), 640, 540, 760)
koy(A('arayuz', 'logo_afis.png'), 960, 540, 1180)
f = ImageFont.truetype(A('font', 'PrismBahce.ttf'), 108)
d = ImageDraw.Draw(zem); t = 'Prism Orchard'; x = (W - f.getlength(t)) / 2
d.text((x, 1048), t, font=f, fill=(255, 255, 255), stroke_width=9, stroke_fill=(90, 44, 12))
for ad, x, y, b, a in (('cilek', 170, 300, 230, 14), ('portakal', 900, 280, 230, -14), ('uzum', 150, 1520, 230, -10),
                       ('elma', 920, 1540, 230, 10), ('limon', 330, 1750, 190, 8), ('erik', 760, 1760, 190, -8)):
    koy(A('meyve', ad + '.png'), b, x, y, a)
zem.convert('RGB').save(sys.argv[1])
