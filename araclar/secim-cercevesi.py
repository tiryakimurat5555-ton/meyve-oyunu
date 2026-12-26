# Seçilen / gösterilen meyvenin altın çerçevesi: ortası TAM saydam (meyve soluklaşmasın), kabartmalı kenar + dışa yumuşak parıltı.
# python3 araclar/secim-cercevesi.py  → assets/efekt/secim.webp (256 px; hücre = resmin %80'i)
from PIL import Image, ImageDraw, ImageFilter
import os
S = 1024
def cer(a, b, r):  # dış a, iç b kenar boşluğu
    m = Image.new('L', (S, S), 0); d = ImageDraw.Draw(m)
    d.rounded_rectangle([a, a, S - 1 - a, S - 1 - a], r, fill=255)
    d.rounded_rectangle([b, b, S - 1 - b, S - 1 - b], r - (b - a), fill=0)
    return m
D = 104; R = 188; K = 72
im = Image.new('RGBA', (S, S), (255, 205, 60, 0))
par = cer(D - 10, D + 30, R + 10).filter(ImageFilter.GaussianBlur(30)).point(lambda v: min(255, int(v * 1.5)))
ic = Image.new('L', (S, S), 255); ImageDraw.Draw(ic).rounded_rectangle([D + K, D + K, S - 1 - D - K, S - 1 - D - K], R - K, fill=0)
from PIL import ImageChops
im.putalpha(ImageChops.multiply(par, ic))
def koy(renk, m): im.alpha_composite(Image.merge('RGBA', [*[Image.new('L', (S, S), c) for c in renk], m]))
koy((150, 74, 6), cer(D, D + K, R))
g = Image.new('RGB', (S, S))
for y in range(S):
    t = y / S; ImageDraw.Draw(g).line([(0, y), (S, y)], fill=(255, int(204 - 62 * t), int(40 - 30 * t)))
im.paste(Image.merge('RGBA', [*g.split(), Image.new('L', (S, S), 255)]), (0, 0), cer(D + 11, D + K - 11, R - 11))
koy((255, 247, 200), cer(D + 17, D + 28, R - 17).point(lambda v: v * 235 // 255))
im.resize((256, 256), Image.LANCZOS).save(os.path.join(os.path.dirname(__file__), '../assets/efekt/secim.webp'), quality=92, method=6)
