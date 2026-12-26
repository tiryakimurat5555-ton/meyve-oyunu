# Su, tren rayı, karınca yolu ve yankı halkası: düz renkli kutu / çizgiydi → resim (ElevenLabs 8zDIgPnfQWxUy6wr5e35, adaylar/su_ray_1.png; 26 Aralık 2026).
# python3 araclar/su-ray.py <su_ray_1.png> <parlak_1.png>
import sys, numpy as np
from PIL import Image
S = Image.open(sys.argv[1]).convert('RGBA'); K = S.width / 1024
def al(im, a, b, c, d): return im.crop([round(v * K) for v in (a, b, c, d)])
def kirp(p): return p.crop(Image.fromarray(((np.array(p)[..., 3] > 16) * 255).astype('uint8')).getbbox())
def boy(p, w, h, f): p.convert('RGBa').resize((w, h), Image.LANCZOS).convert('RGBA').save(f)
boy(kirp(al(S, 60, 60, 480, 480)), 224, 224, 'assets/zemin/su.png')
boy(kirp(al(S, 540, 560, 960, 960)), 224, 224, 'assets/zemin/toprak.png')
boy(al(S, 163, 668, 364.5, 848), 224, 104, 'assets/zemin/ray.png')  # üç travers = bir kare, yan yana döşenir
P = Image.open(sys.argv[2]).convert('RGBA'); boy(kirp(P.crop((P.width // 2, P.width // 2, P.width, P.width))), 192, 192, 'assets/zemin/yanki.png')
# çit: iki kare arasındaki tahta çubuk (tahta düğmenin parçalarından)
A = 'assets/arayuz/dugme_'; p = [Image.open(A + k + '.png').convert('RGBA') for k in ('sol', 'orta', 'sag')]; h = 32; u = round(66 * h / 120)
o = Image.new('RGBA', (224, h)); o.paste(p[1].resize((224 - 2 * u, h), Image.LANCZOS), (u, 0)); o.paste(p[0].resize((u, h), Image.LANCZOS), (0, 0)); o.paste(p[2].resize((u, h), Image.LANCZOS), (224 - u, 0))
o.save('assets/zemin/cit_yatay.png'); o.rotate(90, expand=True).save('assets/zemin/cit_dikey.png')
