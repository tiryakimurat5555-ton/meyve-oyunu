# ham/<dil>/*.png → jpg; durgun ekranlarda yalnız son 3 kare kalır
import os, sys, collections
from PIL import Image
for dil in sorted(os.listdir('ham')):
    k = os.path.join('ham', dil)
    if not os.path.isdir(k): continue
    g = collections.defaultdict(list)
    for a in sorted(os.listdir(k)):
        if a.endswith('.png'): g[a.rsplit('_', 1)[0]].append(a)
    for ad, l in g.items():
        durgun = ad.rstrip('z') in ('ana', 'harita', 'gunluk', 'gorev', 'album', 'tanitim')
        sec = l[-3:] if durgun else (l if len(l) <= 26 else [l[round(i * (len(l) - 1) / 25)] for i in range(26)])
        for a in l:
            y = os.path.join(k, a)
            if a in sec:
                try: Image.open(y).convert('RGB').save(y[:-4] + '.jpg', quality=91)
                except Exception as e: print('bozuk', a, e)
            os.remove(y)
