# Patlama efektlerinin yumuşak ışık resimleri (26 Aralık 2026): renk başına ışın, halka, meyve suyu damlası + parlama + yıldız. Yeni renk gerekirse RENK'e ekle; gorsel.js EFEKT ile aynı sırada.
import numpy as np
from PIL import Image
RENK = {'cilek': (255, 45, 70), 'limon': (255, 196, 10), 'uzum': (155, 65, 250), 'portakal': (255, 128, 20), 'elma': (105, 200, 25), 'erik': (50, 90, 235), 'mavi': (70, 170, 255), 'pembe': (255, 110, 205), 'kahve': (160, 98, 42)}
g = lambda x, s: np.exp(-(x / s) ** 2)
def yaz(ad, rgb, a, k=90):
    im = np.dstack([np.clip(rgb, 0, 255), np.clip(a, 0, 1) * 255]).round().astype(np.uint8); Image.fromarray(im, 'RGBA').save(f'assets/efekt/{ad}.webp', quality=k, alpha_quality=95, method=6)
def kar(c, w):  # renkten beyaza
    return np.array(c, float) * (1 - w[..., None]) + 255 * w[..., None]
for ad, c in RENK.items():
    # ışın: beyaz çekirdek, renkli gövde, uçlarda sivrilir
    W, H = 640, 128; x = np.linspace(-1, 1, W)[None]; y = np.linspace(-1, 1, H)[:, None]
    sivri = np.clip(1 - np.abs(x) ** 7, 0, 1) ** .6 + 1e-3; yy = y / sivri
    dalga = 1 + .10 * np.sin(x * 21 + 1) + .06 * np.sin(x * 47)
    a = np.clip(.95 * g(yy, .40) + .45 * g(yy, .72) * (1 - y ** 2), 0, 1) * np.clip((1 - np.abs(x)) * 14, 0, 1)
    w = np.clip(1.25 * g(yy, .17 * dalga) + .22 * g(yy, .34), 0, 1); yaz('isin_' + ad, kar(c, np.broadcast_to(w, (H, W))), np.broadcast_to(a, (H, W)))
    # halka: içi boş, dışa yumuşak
    n = 256; q = np.linspace(-1, 1, n); X, Y = np.meshgrid(q, q); r = np.hypot(X, Y)
    a = np.where(r < .8, g(r - .8, .16), g(r - .8, .085)) * .95 + .16 * (r < .8) * r ** 2; a *= np.clip((1 - r) * 12, 0, 1)
    yaz('halka_' + ad, kar(c, np.clip(.95 * g(r - .81, .045), 0, 1)), a)
    # damla: parlak küre, koyu saydam kenar, iki ışık
    n = 72; q = np.linspace(-1, 1, n); X, Y = np.meshgrid(q, q); r = np.hypot(X, Y) / .93
    t = np.clip(1.12 - .55 * r ** 3 - .10 * (Y + X), .45, 1.15)[..., None]; rgb = np.array(c, float) * t
    alt = .45 * g(np.hypot(X - .22, Y - .48), .38); ust = np.clip(1.3 * g(np.hypot((X + .32) * 1.0, (Y + .36) * 1.35), .27), 0, 1); w = np.clip(alt + ust, 0, 1)[..., None]
    yaz('damla_' + ad, rgb * (1 - w) + 255 * w, np.clip((1 - r) * n / 2.4, 0, 1), 95)
n = 256; q = np.linspace(-1, 1, n); X, Y = np.meshgrid(q, q); r = np.hypot(X, Y); s = np.clip((1 - r) * 5, 0, 1)
yaz('parlama', np.dstack([np.full_like(r, 255), 255 - 35 * r, 255 - 150 * np.clip(r, 0, 1)]), (g(r, .42) + .25 * g(r, .75)) * s)
kol = lambda a, b: g(a, .05 + .035 * (1 - np.abs(b))) * np.clip(1 - np.abs(b), 0, 1) ** 1.6
yaz('yildiz', np.dstack([np.full_like(r, 255), np.full_like(r, 250) - 62 * np.clip(r * 2, 0, 1), 255 - 225 * np.clip(r * 2.6, 0, 1)]), np.clip(kol(X, Y) + kol(Y, X) + g(r, .17) + .35 * g(r, .36), 0, 1) * s)
