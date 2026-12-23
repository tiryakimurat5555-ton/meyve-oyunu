# Puan çubuğu uçları ve tahta köşe süsleri: var olan resimlerden, kredisiz (23 Aralık 2026).
# python3 araclar/cerceve-resimleri.py   (çubuk parçaları yalnız bir kez düzeltilir: sol/sağ uçlar birbirinin aynası)
from PIL import Image, ImageOps, ImageEnhance
A = 'assets/arayuz/'; N = 'assets/nesne/'
ac = lambda p: Image.open(p).convert('RGBA')
# Boş oluk: sağ uç eksik kesilmişti → sol ucun aynası
ImageOps.mirror(ac(A + 'cubuk_bos_sol.png')).save(A + 'cubuk_bos_sag.png')
u = ac(A + 'cubuk_bos_sol.png')  # orta = ucun bitişik sütunu: dikiş görünmez
u.crop((u.width - 1, 0, u.width, u.height)).resize((16, u.height)).save(A + 'cubuk_bos_orta.png')
# Bal dolgusu: sol uçta kahverengi bir parça vardı → sağ ucun aynası; orta = sağ ucun düz başlangıcı
s = ac(A + 'cubuk_dolu_sag.png')
ImageOps.mirror(s).save(A + 'cubuk_dolu_sol.png')
s.crop((0, 0, 1, s.height)).resize((16, s.height)).save(A + 'cubuk_dolu_orta.png')
# Köşe çiçeği: arılı çiçeğin arısız sol yarısı + aynası
c = ac(N + 'tn_cicek.png'); w, h = c.size
bb = c.getbbox(); m = int(bb[0] + (bb[2] - bb[0]) * 0.485)
sol = c.crop((bb[0], bb[1], m, bb[3]))
y = Image.new('RGBA', (sol.width * 2, sol.height)); y.paste(sol, (0, 0)); y.paste(ImageOps.mirror(sol), (sol.width, 0))
y.thumbnail((112, 112), Image.LANCZOS); y.save(A + 'kose_cicek.png')
# Köşe yaprakları: sarmaşık çerçevesinin sol üst köşesi
v = ac(N + 'sarmasik.png'); vb = v.getbbox(); k = int((vb[2] - vb[0]) * 0.36)
p = v.crop((vb[0], vb[1], vb[0] + k, vb[1] + k)); # kesik kenarlar görünmesin: yumuşak oval maske
import numpy as np
a = np.array(p).astype('float32'); H, W = a.shape[:2]; Y, X = np.mgrid[0:H, 0:W]
d = np.hypot((X / W - 0.44) / 0.54, (Y / H - 0.44) / 0.54)
a[..., 3] *= np.clip((1 - d) / 0.06, 0, 1); p = Image.fromarray(a.astype('uint8')); p = p.crop(p.getbbox())
p.thumbnail((112, 112), Image.LANCZOS); p.save(A + 'kose_yaprak.png')
