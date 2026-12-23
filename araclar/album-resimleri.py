# Meyve albümü (23 Aralık 2026): albüm simgesi + büyük resmi olmayan kartların resimleri, var olan resimlerden (kredi harcanmaz).
# Kullanım (depo kökünde): python3 araclar/album-resimleri.py
import math, os
import numpy as np, cairocffi as C
from PIL import Image, ImageDraw, ImageFilter, ImageFont
B = 512
def ac(y, boy, don=0):
    a = Image.open(f'assets/{y}.png').convert('RGBA')
    k = a.getbbox(); a = a.crop(k); a.thumbnail((boy, boy), Image.LANCZOS) if max(a.size) > boy else None
    if max(a.size) < boy: o = boy / max(a.size); a = a.resize((round(a.width * o), round(a.height * o)), Image.LANCZOS)
    return a.rotate(don, expand=True, resample=Image.BICUBIC) if don else a
def koy(t, a, x, y, golge=True):
    p = (round(x - a.width / 2), round(y - a.height / 2))
    if golge:
        g = Image.new('RGBA', t.size); g.paste((70, 30, 10, 110), (p[0] + 4, p[1] + 10), a.getchannel('A')); t.alpha_composite(g.filter(ImageFilter.GaussianBlur(8)))
    s = Image.new('RGBA', t.size); s.paste(a, p, a); t.alpha_composite(s)
def yeni(): return Image.new('RGBA', (B, B))
def yaz(t, ad, kl='nesne'):
    t = t.resize((256, 256), Image.LANCZOS); t.save(f'assets/{kl}/{ad}.png', optimize=False); print(ad, os.path.getsize(f'assets/{kl}/{ad}.png') // 1024, 'KB')
def cairo():
    s = C.ImageSurface(C.FORMAT_ARGB32, B, B); return s, C.Context(s)
def resim(s):
    a = np.frombuffer(s.get_data(), np.uint8).reshape(B, B, 4).astype(np.float32); al = np.maximum(a[..., 3:], 1)
    return Image.fromarray(np.dstack([np.clip(a[..., [2, 1, 0]] * 255 / al, 0, 255), a[..., 3]]).astype(np.uint8))
def yuv(c, x, y, w, h, r):
    c.new_sub_path(); c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2); c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); c.close_path()
def dik(y0, y1, *d):
    g = C.LinearGradient(0, y0, 0, y1)
    for o, k in d: g.add_color_stop_rgba(o, *k)
    return g

t = yeni(); koy(t, ac('arayuz/geri', 470, 180), 256, 256); yaz(t, 'al_ok')
t = yeni(); koy(t, ac('nesne/dev_cerceve', 500), 256, 256); koy(t, ac('meyve/cilek', 330), 256, 262); yaz(t, 'al_dev')
t = yeni(); koy(t, ac('meyve/cilek', 270), 140, 300); koy(t, ac('meyve/cilek', 270), 372, 300); koy(t, ac('nesne/kurdele', 250), 256, 150); yaz(t, 'al_ikiz')
t = yeni(); koy(t, ac('meyve/elma', 330), 256, 262); koy(t, ac('nesne/kkapak0', 490), 256, 256, False); yaz(t, 'al_kristal')
t = yeni(); koy(t, ac('meyve/limon', 330), 256, 256); koy(t, ac('nesne/kopuk', 490), 256, 256, False); yaz(t, 'al_kopuk')
t = yeni(); koy(t, ac('meyve/limon', 330), 256, 256); koy(t, ac('zemin/halka', 500), 256, 262, False); yaz(t, 'al_bomba')
t = yeni(); koy(t, ac('meyve/uzum', 390), 256, 236); koy(t, ac('nesne/zincir', 500, 24), 256, 270); koy(t, ac('nesne/zincir', 500, -24), 256, 270); koy(t, ac('nesne/asma_kilit', 200), 256, 380); yaz(t, 'al_zincir')
t = yeni(); koy(t, ac('meyve/portakal', 170), 256, 96); koy(t, ac('meyve/portakal', 190), 256, 216); koy(t, ac('nesne/damla', 400), 256, 380, False); koy(t, ac('meyve/portakal', 170), 256, 330); yaz(t, 'al_selale')

# yasak renk: çilek + parlak kırmızı yasak halkası
t = yeni(); koy(t, ac('meyve/cilek', 340), 256, 262)
s, c = cairo()
for w, k in ((62, (.45, 0, .04, 1)), (50, None)):
    c.set_line_width(w); c.arc(256, 256, 212, 0, 7); c.new_sub_path(); d = 212 * math.cos(math.pi / 4); c.move_to(256 - d, 256 - d); c.line_to(256 + d, 256 + d)
    c.set_source(dik(30, 480, (0, (1, .42, .38, 1)), (.5, (.93, .11, .15, 1)), (1, (.70, .02, .08, 1)))) if k is None else c.set_source_rgba(*k); c.stroke()
c.set_line_cap(1); c.set_line_width(9); c.set_source_rgba(1, 1, 1, .6); c.arc(256, 256, 222, 3.6, 4.9); c.stroke()
t.alpha_composite(resim(s)); yaz(t, 'al_yasak')

# yankı: iç içe parlak halkalar, ortada kristal elma
s, c = cairo()
for r, a in ((236, .35), (186, .6), (136, .9)):
    c.set_line_width(26); c.arc(256, 256, r, 0, 7); c.set_source_rgba(.10, .42, .75, a); c.stroke()
    c.set_line_width(16); c.arc(256, 256, r, 0, 7); c.set_source(dik(256 - r, 256 + r, (0, (.80, .97, 1, a)), (1, (.30, .74, .98, a)))); c.stroke()
t = resim(s); koy(t, ac('meyve/elma', 220), 256, 256); yaz(t, 'al_yanki')

# kelime: üç harfli tahta küp
t = yeni(); F = ImageFont.truetype('assets/font/PrismBahce.ttf', 150)
for h, x, y, d, k in (('B', 256, 148, -5, (66, 99, 235)), ('A', 142, 352, 6, (240, 40, 62)), ('C', 372, 356, -4, (80, 178, 40))):
    s, c = cairo(); yuv(c, 146, 146, 220, 220, 34); c.set_source_rgba(.42, .22, .08, 1); c.fill()
    yuv(c, 154, 152, 204, 202, 28); c.set_source(dik(150, 356, (0, (1, .97, .88, 1)), (1, (.93, .78, .53, 1)))); c.fill()
    yuv(c, 168, 164, 176, 174, 20); c.set_line_width(6); c.set_source_rgba(.74, .47, .22, .7); c.stroke()
    q = resim(s); g = ImageDraw.Draw(q); g.text((256, 254), h, font=F, fill=(90, 44, 12), anchor='mm'); g.text((256, 248), h, font=F, fill=k, anchor='mm')
    koy(t, q.rotate(d, resample=Image.BICUBIC).crop((116, 116, 396, 396)), x, y)
yaz(t, 'al_kelime')

# albüm simgesi: pembe ciltli, altın köşeli kitap; kapakta kristal çilek
s, c = cairo()
c.translate(256, 256); c.rotate(-.10); c.translate(-256, -256)
yuv(c, 84, 44, 364, 436, 36); c.set_source_rgba(.40, .05, .20, 1); c.fill()                     # arka kapak
yuv(c, 104, 58, 330, 404, 20); c.set_source(dik(58, 462, (0, (1, .98, .92, 1)), (1, (.90, .80, .63, 1)))); c.fill()  # sayfalar
for i in range(5): c.rectangle(110, 440 + i * 4, 318, 1.6); c.set_source_rgba(.62, .45, .28, .55); c.fill()
for i in range(4): c.rectangle(418 + i * 4, 80, 1.6, 360); c.set_source_rgba(.62, .45, .28, .55); c.fill()
yuv(c, 66, 30, 350, 410, 34); c.set_source_rgba(.50, .06, .24, 1); c.fill()                     # ön kapak kenarı
yuv(c, 72, 34, 338, 398, 30); c.set_source(dik(34, 432, (0, (1, .52, .68, 1)), (.45, (.94, .27, .50, 1)), (1, (.76, .12, .37, 1)))); c.fill()
c.save(); yuv(c, 72, 34, 338, 398, 30); c.clip()
c.rectangle(72, 34, 46, 398); g = C.LinearGradient(72, 0, 118, 0); [g.add_color_stop_rgba(o, *k) for o, k in ((0, (.45, .03, .2, .55)), (.7, (.6, .05, .28, .35)), (1, (1, .8, .9, .35)))]; c.set_source(g); c.fill()
c.move_to(72, 34); c.line_to(410, 34); c.line_to(410, 90); c.curve_to(300, 70, 190, 100, 72, 170); c.close_path(); c.set_source_rgba(1, 1, 1, .20); c.fill()
ALT = dik(34, 432, (0, (1, .93, .55, 1)), (.5, (.96, .72, .16, 1)), (1, (.78, .48, .05, 1)))
for x, y, a, b in ((410, 34, -1, 1), (410, 432, -1, -1)):
    c.move_to(x, y); c.line_to(x + 92 * a, y); c.curve_to(x + 70 * a, y + 34 * b, x + 34 * a, y + 70 * b, x, y + 92 * b); c.close_path(); c.set_source(ALT); c.fill_preserve(); c.set_line_width(5); c.set_source_rgba(.55, .30, .02, .8); c.stroke()
c.restore()
c.arc(262, 228, 118, 0, 7); c.set_source_rgba(.45, .04, .2, .45); c.fill()
c.arc(262, 222, 116, 0, 7); c.set_source(ALT); c.fill()
c.arc(262, 222, 98, 0, 7); g = C.RadialGradient(240, 190, 10, 262, 222, 98); g.add_color_stop_rgba(0, 1, 1, .97, 1); g.add_color_stop_rgba(1, 1, .89, .70, 1); c.set_source(g); c.fill()
yuv(c, 166, 362, 192, 38, 19); c.set_source(ALT); c.fill()
yuv(c, 176, 369, 172, 24, 12); c.set_source_rgba(1, .95, .80, .85); c.fill()
t = resim(s); koy(t, ac('meyve/cilek', 200, 6), 258, 222); koy(t, ac('meyve/limon', 118, -8), 404, 420); koy(t, ac('meyve/uzum', 118, 8), 112, 424)
yaz(t, 'album', 'arayuz')
