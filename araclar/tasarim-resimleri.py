# 22 Aralık 2026 tasarım denetimi: var olan ElevenLabs sayfalarından ve kodla üretilen simgeler (kredi harcanmadan).
# kalp (kristal, sonsuz kalpten), bulut_kayit (yağmursuz bulut), kure (dil), ari. Kullanım: python3 araclar/tasarim-resimleri.py <adaylar klasörü>
import sys, math
import numpy as np, cv2, cairocffi as C
from PIL import Image
A = sys.argv[1]

# --- kristal kalp: sonsuz işareti silinir
s = np.array(Image.open('assets/arayuz/kalp_sonsuz.png').convert('RGBA'))
big = cv2.resize(s, (512, 512), interpolation=cv2.INTER_CUBIC)
rgb = big[..., :3].copy()
hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
Y, X = np.mgrid[0:512, 0:512]
kutu = (abs(X - 256) < 175) & (abs(Y - 235) < 100)
sari = (((hsv[..., 0] > 5) & (hsv[..., 0] < 45) & (hsv[..., 1] > 40) & (hsv[..., 2] > 120)) | (rgb[..., 1] > 95)) & kutu
m = cv2.morphologyEx(sari.astype(np.uint8) * 255, cv2.MORPH_OPEN, np.ones((3, 3)))
n, lab, st, _ = cv2.connectedComponentsWithStats(m)
k = 1 + int(np.argmax(st[1:, 4])); m = (lab == k).astype(np.uint8) * 255
m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
r = cv2.inpaint(rgb, m, 9, cv2.INPAINT_TELEA)
# ortaya hafif kesik yüzler (elmas masası) çizilir ki düz leke gibi durmasın
kat = np.zeros((512, 512, 4), np.uint8)
sf = C.ImageSurface(C.FORMAT_ARGB32, 512, 512); c = C.Context(sf)
x0, x1, y0, y1 = 130, 382, 165, 315
P = [((x0, 200), (256, y0), (256, 245)), ((x1, 200), (256, y0), (256, 245)), ((x0, 200), (256, 245), (185, y1)), ((x1, 200), (256, 245), (327, y1)), ((185, y1), (256, 245), (327, y1))]
for p, (v, a) in zip(P, [(1, .16), (1, .05), (0, .10), (0, .20), (1, .09)]):
    c.move_to(*p[0]); c.line_to(*p[1]); c.line_to(*p[2]); c.close_path(); c.set_source_rgba(1 if v else .3, .55 if v else 0, .5 if v else 0, a); c.fill()
b = np.frombuffer(sf.get_data(), np.uint8).reshape(512, 512, 4).astype(np.float32)
al = b[..., 3:] / 255
r = np.clip(r * (1 - al) + b[..., [2, 1, 0]], 0, 255).astype(np.uint8)
out = np.dstack([r, big[..., 3]])
Image.fromarray(out).resize((256, 256), Image.LANCZOS).save('assets/arayuz/kalp.png')

# --- bulut (damlasız)
i = np.array(Image.open('assets/nesne/bulut.png').convert('RGBA'))
n, lab, st, _ = cv2.connectedComponentsWithStats((i[..., 3] > 20).astype(np.uint8))
k = 1 + int(np.argmax(st[1:, 4]))
ag = cv2.dilate((lab == k).astype(np.uint8), np.ones((3, 3)))
i[..., 3] = i[..., 3] * ag
x, y, w, h = st[k][:4]
t = Image.fromarray(i).crop((x - 1, y - 1, x + w + 1, y + h + 1)); t.thumbnail((250, 250), Image.LANCZOS)
o = Image.new('RGBA', (256, 256)); o.paste(t, ((256 - t.width) // 2, (256 - t.height) // 2)); o.save('assets/arayuz/bulut_kayit.png')

def yeni(b=512):
    s = C.ImageSurface(C.FORMAT_ARGB32, b, b); return s, C.Context(s)
def kaydet(s, yol, boy=256):
    b = s.get_width(); a = np.frombuffer(s.get_data(), np.uint8).reshape(b, b, 4).astype(np.float32)
    al = np.maximum(a[..., 3:], 1); q = np.dstack([np.clip(a[..., [2, 1, 0]] * 255 / al, 0, 255), a[..., 3]]).astype(np.uint8)
    Image.fromarray(q).resize((boy, boy), Image.LANCZOS).save(yol)
def rad(c, x0, y0, r0, x1, y1, r1, d):
    g = C.RadialGradient(x0, y0, r0, x1, y1, r1)
    for o, *k in d: g.add_color_stop_rgba(o, *k)
    c.set_source(g)

# --- kristal küre
s, c = yeni()
R = 214; c.arc(256, 256, R, 0, 7)
rad(c, 190, 170, 20, 256, 256, R, [(0, .72, .93, 1, 1), (.5, .25, .66, .95, 1), (1, .05, .33, .70, 1)]); c.fill()
c.save(); c.arc(256, 256, R - 3, 0, 7); c.clip()
kara = [[(95, 120), (170, 70), (245, 85), (262, 130), (215, 165), (205, 215), (150, 235), (105, 205), (60, 210)],
        [(185, 270), (250, 262), (290, 305), (262, 370), (225, 440), (196, 400), (180, 330)],
        [(315, 105), (380, 90), (450, 170), (470, 250), (430, 300), (400, 360), (355, 330), (340, 260), (300, 220), (325, 170)]]
for dx, dy, renk in [(5, 8, (.05, .35, .15, .45)), (0, 0, None)]:
    for p in kara:
        n = len(p); mid = [((p[j][0] + p[(j + 1) % n][0]) / 2 + dx, (p[j][1] + p[(j + 1) % n][1]) / 2 + dy) for j in range(n)]
        c.move_to(*mid[-1])
        for j in range(n):
            q0 = mid[j - 1]; q = (p[j][0] + dx, p[j][1] + dy); q1 = mid[j]
            c.curve_to(q0[0] + (q[0] - q0[0]) * .67, q0[1] + (q[1] - q0[1]) * .67, q1[0] + (q[0] - q1[0]) * .67, q1[1] + (q[1] - q1[1]) * .67, *q1)
        c.close_path()
        if renk: c.set_source_rgba(*renk); c.fill()
        else: rad(c, 180, 150, 20, 256, 256, 260, [(0, .75, .95, .40, 1), (.6, .35, .76, .22, 1), (1, .12, .48, .14, 1)]); c.fill()
c.restore()
c.arc(256, 256, R - 7, 0, 7); c.set_source_rgba(1, 1, 1, .28); c.set_line_width(9); c.stroke()
c.save(); c.translate(185, 135); c.rotate(-.55); c.scale(92, 42); c.arc(0, 0, 1, 0, 7); c.restore()
g = C.LinearGradient(0, 85, 0, 190); g.add_color_stop_rgba(0, 1, 1, 1, .9); g.add_color_stop_rgba(1, 1, 1, 1, .12); c.set_source(g); c.fill()
c.arc(256, 256, R, 0, 7); c.set_source_rgba(.03, .22, .5, 1); c.set_line_width(7); c.stroke()
kaydet(s, 'assets/arayuz/kure.png', 160)

# --- arı (yandan, yüzlü, parlak)
s, c = yeni()
def oval(x, y, a, b, rot=0):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(a, b); c.new_path(); c.arc(0, 0, 1, 0, 2 * math.pi); c.restore()
for x, y, a, b, q in [(205, 140, 62, 105, -.55), (290, 130, 66, 112, .25)]:
    oval(x, y, a, b, q); g = C.LinearGradient(x, y - b, x, y + b); g.add_color_stop_rgba(0, 1, 1, 1, .97); g.add_color_stop_rgba(1, .66, .87, 1, .9); c.set_source(g); c.fill_preserve(); c.set_source_rgba(.45, .7, .92, 1); c.set_line_width(7); c.stroke()
c.move_to(70, 315); c.line_to(28, 330); c.line_to(76, 345); c.close_path(); c.set_source_rgba(.28, .15, .05, 1); c.fill()
oval(245, 310, 188, 132); rad(c, 200, 240, 20, 245, 310, 200, [(0, 1, .95, .5, 1), (.55, 1, .78, .12, 1), (1, .88, .5, .02, 1)]); c.fill()
c.save(); oval(245, 310, 188, 132); c.clip()
for x in (120, 205): 
    c.move_to(x, 160); c.curve_to(x - 34, 250, x - 34, 370, x, 460); c.line_to(x + 44, 460); c.curve_to(x + 10, 370, x + 10, 250, x + 44, 160); c.close_path(); c.set_source_rgba(.32, .17, .06, 1); c.fill()
c.restore()
oval(245, 310, 188, 132); c.set_source_rgba(.55, .28, .03, 1); c.set_line_width(8); c.stroke()
for x, x2 in ((330, 350), (380, 415)):
    c.move_to(x, 205); c.curve_to(x, 160, x2 - 10, 140, x2, 128); c.set_source_rgba(.32, .17, .06, 1); c.set_line_width(10); c.stroke(); c.arc(x2, 126, 13, 0, 7); c.fill()
for x in (325, 392):
    oval(x, 295, 15, 21); c.set_source_rgba(.13, .07, .03, 1); c.fill(); c.arc(x + 5, 286, 6, 0, 7); c.set_source_rgba(1, 1, 1, 1); c.fill()
c.arc(359, 312, 17, .25, math.pi - .25); c.set_line_width(7); c.set_source_rgba(.13, .07, .03, 1); c.stroke()
for x in (300, 414):
    oval(x, 328, 14, 9); c.set_source_rgba(1, .45, .4, .55); c.fill()
oval(230, 225, 100, 24, -.06); c.set_source_rgba(1, 1, 1, .45); c.fill()
kaydet(s, 'assets/nesne/ari.png')
