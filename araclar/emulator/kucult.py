# ekran/*.png → 720 px genişlikte JPEG (dal küçük kalsın), png'ler silinir
import sys, os
from PIL import Image
d = sys.argv[1]
for ad in sorted(os.listdir(d)):
    if not ad.endswith('.png'):
        continue
    yol = os.path.join(d, ad)
    try:
        im = Image.open(yol).convert('RGB')
        w, h = im.size
        if w > 720:
            im = im.resize((720, round(h * 720 / w)), Image.LANCZOS)
        im.save(yol[:-4] + '.jpg', quality=82)
    except Exception as e:
        print('bozuk', ad, e)
    os.remove(yol)
