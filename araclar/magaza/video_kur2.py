# Tanıtım videosu v2 (2 Ocak 2027, Murat: "patlamalı çatlamalı hareketli"): video-cek.cjs'nin sahneleri + oyunun kendi sesleri (çaldıkları anda)
# + müzik (100 BPM; kesmeler vuruşta) + patlamalarda sarsıntı + meyvelerin fırladığı kapanış. python3 video_kur2.py <sahne klasörü> <çıkış.mp4> [kare,kare → yalnız bakış]
import json, math, os, random, subprocess, sys
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
O = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
A = lambda *p: os.path.join(O, 'assets', *p)
KL, CIK = sys.argv[1:3]; BAK = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
W, H, F, HZ = 1080, 1920, 30, 48000
# (sahne, başlangıç, bitiş): süreler 0,6 sn'nin (bir vuruş) katları
KES = [('gg', 0, 3.0), ('bb', 0, 1.8), ('cb', 0, 2.4), ('dev', 0, 2.4), ('fisek', 0, 3.0), ('uz', 0, 2.4), ('gb', 0, 3.0), ('parti', 0, 3.0), ('parti', 4.0, 6.4), ('parti', 9.2, 11.6)]
KAPANIS = 3.6
SARS = {'bomba': 11, 'cizgi': 7, 'gokkusagi': 9, 'dev_kir': 16, 'dev_catla': 8, 'fisek': 13, 'kristal_kir': 5, 'buz': 3}
# ---- sesler ----
sesler, sars, t = [], [], 0.0
for ad, a, b in KES:
    son = {}
    for s, d, duz, hiz in json.load(open(f'{KL}/{ad}.json')):
        d = d.rsplit('.', 1)[0]
        if not a <= s < b: continue
        n = son.get((round(s, 2), d), 0); son[(round(s, 2), d)] = n + 1
        if n < 3: sesler.append((t + s - a, d, duz * (1, .6, .4)[n], hiz, t + b - a))
        if n == 0 and d in SARS: sars.append((t + s - a, SARS[d]))
    t += b - a
OYUN = t; TOP = OYUN + KAPANIS
VUR = OYUN + .25
sesler += [(OYUN + .02, 'gokkusagi', .8, 1, TOP), (VUR, 'bomba', .9, 1, TOP), (OYUN + .9, 'acilis', .95, 1, TOP), (OYUN + .95, 'yildiz_3', .6, 1, TOP)]
def oku(yol):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', yol, '-f', 'f32le', '-ac', '2', '-ar', str(HZ), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).reshape(-1, 2).copy()
def ses_yap(cik):
    N = int(TOP * HZ); ef = np.zeros((N, 2)); bel = {}
    for s, ad, duz, hiz, bit in sesler:
        if ad not in bel: bel[ad] = oku(A('ses', ad + '.wav'))
        x = bel[ad]
        if abs(hiz - 1) > 1e-3: i = np.arange(0, len(x) - 1, hiz); x = np.stack([np.interp(i, np.arange(len(x)), x[:, k]) for k in (0, 1)], 1)
        i0 = int(s * HZ); n = min(len(x), N - i0, int((bit - s + .35) * HZ)); y = x[:n] * duz
        k = min(n, int(.3 * HZ))
        if n < len(x): y[-k:] *= np.linspace(1, 0, k)[:, None]
        ef[i0:i0 + n] += y
    m = oku(A('muzik', 'oyun.m4a'))[:N]; z = np.abs(ef).max(1); g = np.minimum(1, .55 / np.maximum(z, 1e-4)); yum = int(.12 * HZ)
    g = np.convolve(np.minimum(g, 1), np.ones(yum) / yum, 'same'); z2 = np.arange(N) / HZ
    duzey = .75 * (.55 + .45 * g) * np.interp(z2, [0, .05, OYUN, OYUN + .5, TOP - 1.5, TOP], [0, 1, 1, .55, .55, 0])
    y = m * duzey[:, None] + ef * np.interp(z2, [TOP - .5, TOP], [1, 0])[:, None]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(HZ), '-i', '-', '-af', 'alimiter=limit=0.8:level=0,loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(HZ), cik], input=y.astype(np.float32).tobytes(), check=True)
# ---- kapanış ----
def yuk(yol, boy):
    m = Image.open(yol).convert('RGBA'); k = boy / max(m.size); m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    x = np.asarray(m).astype(np.float32) / 255; x[..., :3] *= x[..., 3:]; return x[..., [2, 1, 0, 3]].copy()
def koy(z, r, x, y, o=1.0, a=0.0, s=1.0):
    if o <= .01 or s <= 0: return
    h, w = r.shape[:2]; M = cv2.getRotationMatrix2D((w / 2, h / 2), a, o); M[0, 2] += x - w / 2; M[1, 2] += y - h / 2
    c = np.array([[0, 0, 1], [w, 0, 1], [0, h, 1], [w, h, 1]]) @ M.T; x0, y0 = np.floor(c.min(0)).astype(int) - 1; x1, y1 = np.ceil(c.max(0)).astype(int) + 1
    x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
    if x1 <= x0 or y1 <= y0: return
    M[0, 2] -= x0; M[1, 2] -= y0; p = cv2.warpAffine(r, M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR if o > .6 else cv2.INTER_AREA) * s
    z[y0:y1, x0:x1] = z[y0:y1, x0:x1] * (1 - p[..., 3:]) + p[..., :3]
yay = lambda u, k=5.5, f=9: 0 if u <= 0 else 1 - math.exp(-k * u) * math.cos(f * u)
if 1:
    zem = np.asarray(Image.open(A('sahne', 'bolum01.jpg')).convert('RGB').resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3)))[..., ::-1].astype(np.float32) / 255
    yy, xx = np.mgrid[0:H, 0:W]; isik = np.exp(-(((xx - 540) / 430) ** 2 + ((yy - 800) / 520) ** 2))[..., None] * .75; zem = zem * (1 - isik) + np.array([.85, .97, 1], np.float32) * isik
    par = yuk(A('arayuz', 'parilti.png'), 1300); agac = yuk(A('arayuz', 'logo_agac.png'), 700)
    af = Image.open(A('arayuz', 'logo_afis.png')).convert('RGBA').resize((1000, round(1000 * 325 / 720)), Image.LANCZOS)
    f = ImageFont.truetype(A('font', 'PrismBahce.ttf'), 104); d = ImageDraw.Draw(af); yz = 'Prism Orchard'; kx = (1000 - f.getlength(yz)) / 2
    ky = af.height * .315; d.text((kx, ky + 5), yz, font=f, fill=(90, 44, 12), stroke_width=9, stroke_fill=(90, 44, 12), anchor='lm'); d.text((kx, ky), yz, font=f, fill=(255, 255, 255), stroke_width=7, stroke_fill=(122, 62, 20), anchor='lm')
    g = np.asarray(af).astype(np.float32) / 255; g[..., :3] *= g[..., 3:]; afis = g[..., [2, 1, 0, 3]].copy()
    MEY = ['cilek', 'limon', 'uzum', 'portakal', 'elma', 'erik']; mey = {m: yuk(A('meyve', m + '.png'), 250) for m in MEY}
    R = random.Random(5); DUR = [(165, 300, 14), (905, 285, -14), (150, 1610, -10), (930, 1610, 10), (385, 1735, 8), (700, 1735, -8)]
    UC = [(R.choice(MEY), R.uniform(0, 2 * math.pi), R.uniform(900, 2300), R.uniform(-400, 400), R.uniform(.35, .8)) for _ in range(46)]
def kapanis(u):
    z = zem.copy(); v = u - .25; koy(z, par, 540, 800, (.3 + .7 * min(1, max(0, v) * 4)) * (1 + .03 * math.sin(u * 3)), u * 14, min(1, max(0, v) * 4) * .9)
    koy(z, agac, 540, 790, yay(v) * (1 + .012 * math.sin(u * 2.6)))
    if v > 0:
        for m, a, hz, dn, b in UC:
            x = 540 + math.cos(a) * hz * v; y = 800 + math.sin(a) * hz * v + 900 * v * v
            if -200 < x < W + 200 and -200 < y < H + 200: koy(z, mey[m], x, y, b * min(1, v * 8 + .2), dn * v)
    for i, (x, y, a) in enumerate(DUR):
        w = v - .12 - i * .05; k = min(1, max(0, w) / .45); k = 1 - (1 - k) ** 3
        if w > 0: koy(z, mey[MEY[i]], 540 + (x - 540) * k, 800 + (y - 800) * k - abs(math.sin(u * 3 + i)) * 14 * k, .4 + .6 * yay(w), a + 200 * (1 - k))
    w = v - .5
    if w > 0: koy(z, afis, 540, 1210 - 500 * math.exp(-7 * w) * math.cos(7 * w), .6 + .4 * min(1, w * 5))
    return z
def sarsinti(s):
    x = y = k = 0.0
    for t0, g in sars + [(VUR, 16)]:
        u = s - t0
        if 0 <= u < .45: e = g * math.exp(-7 * u); x += e * math.sin(u * 95); y += e * math.cos(u * 78); k += e * .0016
    return max(-20, min(20, x)), max(-20, min(20, y)), min(k, .035)
def bitir(k, s, t0):
    x, y, z = sarsinti(s); u = s - t0; z += .05 * math.exp(-9 * u) + (max(abs(x), abs(y)) / 540)
    if z < .0008: return k
    o = 1 + z; return cv2.warpAffine(k, np.float32([[o, 0, W / 2 * (1 - o) + x], [0, o, H / 2 * (1 - o) + y]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def kareler():
    n, t0 = 0, 0.0
    for ad, a, b in KES:
        v = cv2.VideoCapture(f'{KL}/{ad}.mp4')
        for _ in range(round(a * F)): v.grab()
        for _ in range(round((b - a) * F)):
            ok, k = v.read(); assert ok, ad
            yield n, bitir(k, n / F, t0); n += 1
        t0 += b - a
    for i in range(round(KAPANIS * F)):
        k = (np.clip(kapanis(i / F), 0, 1) * 255).astype(np.uint8); beyaz = max(0, 1 - i / 6) * .6
        if beyaz: k = cv2.addWeighted(k, 1 - beyaz, np.full_like(k, 255), beyaz, 0)
        yield n, bitir(k, n / F, OYUN); n += 1
if BAK:
    for n, k in kareler():
        if n in BAK: cv2.imwrite(f'{CIK}_{n:04d}.jpg', k)
else:
    ses_yap('/tmp/vid/ses.wav')
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(F), '-i', '-', '-i', '/tmp/vid/ses.wav', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', CIK + '.gec.mp4'], stdin=subprocess.PIPE)
    for _, k in kareler(): p.stdin.write(k.tobytes())
    p.stdin.close(); assert p.wait() == 0; os.replace(CIK + '.gec.mp4', CIK); print('süre', TOP)
