# Tahta deliklerinin kabartma ahşabı (delik_*: komşu delikler birleşir), ışık yolu karesi, renkli karenin kabartması.
# python3 araclar/tahta-parcalari.py → assets/zemin/delik_<durum>_<köşe>.webp (20), isik_kare.webp, kabartma.webp
import cv2, numpy as np, os
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../assets/zemin/')
N = 192                      # bir hücre (piksel), sonunda 96
rng = np.random.default_rng(7)
# Hücre boyunda dikişsiz ahşap: yatay lifler + iki tahta arası çizgi
n = rng.normal(size=(N, N)); f = np.zeros((N, N))
for sx, sy, k in ((60, 1.2, 1.0), (30, 2.5, .8), (90, 7, 1.6)):
    b = cv2.GaussianBlur(np.tile(n, (3, 3)), (0, 0), sigmaX=sx, sigmaY=sy)[N:2*N, N:2*N]; f += k * b / b.std()
f = f / f.std()
doku = np.stack([217 + 6.0 * f, 145 + 6.5 * f, 80 + 6.0 * f], -1)
y = np.arange(N)
for c in (N * .25, N * .75):
    d = y - c
    doku += (-46 * np.exp(-(d / 2.0) ** 2) + 26 * np.exp(-((d - 5) / 2.2) ** 2))[:, None, None]
def kare(ust, sol, cap, qy, qx):
    # 3x3 hücrede ortadaki delik; qy,qx köşesinin komşuları
    m = np.zeros((3, 3), bool); m[1, 1] = 1
    dy, dx = (-1 if qy == 0 else 1), (-1 if qx == 0 else 1)
    if ust: m[1 + dy, 1] = 1
    if sol: m[1, 1 + dx] = 1
    if cap: m[1 + dy, 1 + dx] = 1
    if ust: m[1 + dy, 1 - dx] = 0
    M = np.kron(m, np.ones((N, N), np.uint8)).astype(np.uint8)
    # öteki yarı bu köşeyi etkilemesin diye karşı yöndeki komşular da dolu sayılır (kenarı orada çizilmez)
    ic, R = int(N * .028), int(N * .2)
    P = cv2.copyMakeBorder(M, N, N, N, N, cv2.BORDER_CONSTANT, value=0)
    d = cv2.distanceTransform(P, cv2.DIST_L2, 5); A = (d > ic).astype(np.uint8)
    d = cv2.distanceTransform(A, cv2.DIST_L2, 5); A = (cv2.distanceTransform(1 - (d > R).astype(np.uint8), cv2.DIST_L2, 5) <= R).astype(np.uint8)      # dış köşeler
    r2 = ic; d = cv2.distanceTransform(1 - A, cv2.DIST_L2, 5); A = 1 - (cv2.distanceTransform(1 - (d > r2).astype(np.uint8), cv2.DIST_L2, 5) <= r2).astype(np.uint8)  # iç köşeler
    d = cv2.distanceTransform(A.astype(np.uint8), cv2.DIST_L2, 5)
    s = cv2.GaussianBlur(d, (0, 0), 3); gy, gx = np.gradient(s); isik = np.clip(gy * .9 + gx * .45, -1, 1)
    w = N * .085
    kenar = np.clip(1 - d / w, 0, 1)[..., None] ** .8
    ren = np.tile(doku, (5, 5, 1))
    ren = ren + kenar * (np.clip(isik, 0, 1)[..., None] * np.array([34, 62, 70]) - np.clip(-isik, 0, 1)[..., None] * np.array([70, 74, 52]))
    ren = ren + np.exp(-((d - w * 1.15) / 3.2) ** 2)[..., None] * (np.clip(-isik, 0, 1)[..., None] * 26 - np.clip(isik, 0, 1)[..., None] * 30)   # iç oluk
    dis = np.clip(1 - d / 5, 0, 1)[..., None] * .55; ren = ren * (1 - dis) + np.array([140, 72, 30]) * dis
    a = cv2.GaussianBlur(A.astype(np.float32) * 255, (0, 0), 1.0)
    o = 2 * N; h = N // 2
    sl = (slice(o + qy * h, o + qy * h + h), slice(o + qx * h, o + qx * h + h))
    return np.dstack([np.clip(ren[sl], 0, 255), a[sl]]).astype(np.uint8)
for ad, (u, s, c) in dict(kose=(0, 0, 0), yatay=(0, 1, 0), dikey=(1, 0, 0), ic=(1, 1, 0), dolu=(1, 1, 1)).items():
    for q, (qy, qx) in dict(su=(0, 0), sg=(0, 1), au=(1, 0), ag=(1, 1)).items():
        Image.fromarray(kare(u, s, c, qy, qx), 'RGBA').resize((48, 48), Image.LANCZOS).save(f'{D}delik_{ad}_{q}.webp', quality=92, method=6)
# yuvarlak kare maske
def yuv(S, b, r):
    m = np.zeros((S, S), np.uint8); cv2.rectangle(m, (b + r, b), (S - 1 - b - r, S - 1 - b), 255, -1); cv2.rectangle(m, (b, b + r), (S - 1 - b, S - 1 - b - r), 255, -1)
    for cy in (b + r, S - 1 - b - r):
        for cx in (b + r, S - 1 - b - r): cv2.circle(m, (cx, cy), r, 255, -1)
    return m
S = 512
m = yuv(S, 6, 112); d = cv2.distanceTransform(m, cv2.DIST_L2, 5); a = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 2)
# ışık: kenarda güçlü, ortaya doğru sönen sıcak parıltı + ince parlak çizgi
g = .92 * np.exp(-d / 44) + .10; cz = np.exp(-((d - 14) / 7) ** 2)
ren = np.array([255, 196, 40.]) * (1 - cz[..., None]) + np.array([255, 246, 190.]) * cz[..., None]
Image.fromarray(np.dstack([ren, 255 * np.clip(np.maximum(g, cz), 0, 1) * a]).astype(np.uint8), 'RGBA').resize((192, 192), Image.LANCZOS).save(D + 'isik_kare.webp', quality=92, method=6)
# kabartma: düz renkli karenin üstüne konur (üst ışık, alt gölge, üstte yumuşak parlaklık)
s = cv2.GaussianBlur(d, (0, 0), 6); gy, gx = np.gradient(s); i = np.clip(gy * .95 + gx * .35, -1, 1); k = np.clip(1 - d / 40, 0, 1) ** .9
yy = np.linspace(0, 1, S)[:, None]; par = .20 * np.clip(1 - yy / .5, 0, 1) * (d > 40)
bey = np.clip(i, 0, 1) * k * .7 + par; siy = np.clip(-i, 0, 1) * k * .5 + .3 * np.clip(1 - d / 8, 0, 1)
al = np.clip(bey + siy, 0, 1); c = np.where(al > 0, bey / np.maximum(al, 1e-6), 0) * 255
Image.fromarray(np.dstack([c, c, c, 255 * al * a]).astype(np.uint8), 'RGBA').resize((192, 192), Image.LANCZOS).save(D + 'kabartma.webp', quality=92, method=6)
# hedef simgeleri: nota (karonun köşesindeki nota büyütülür), mozaik (renkli taşlar; krem kutuda soluktu)
def simge(kaynak, hedef, f):
    i = np.array(Image.open(D + kaynak).convert('RGBA')).astype(np.float32); f(i).resize((160, 160), Image.LANCZOS).save(D + hedef, quality=92, method=6)
def nota(i):
    h = i.shape[0]; r, g, b = i[..., 0], i[..., 1], i[..., 2]
    m = ((r - b > 25)).astype(np.uint8); n, L, S, _ = cv2.connectedComponentsWithStats(m); k = 1 + S[1:, 4].argmax(); x, y, w, hh = S[k, :4]; p = 3
    a = cv2.GaussianBlur(cv2.morphologyEx((L == k).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5))).astype(np.float32), (0, 0), .8)
    parca = np.dstack([i[..., :3], a * 255])[y - p:y + hh + p, x - p:x + w + p].astype(np.uint8)
    z = i.copy(); dol = cv2.dilate((L == k).astype(np.uint8), np.ones((17, 17)))
    z[..., :3] = cv2.inpaint(i[..., :3].astype(np.uint8), dol, 9, cv2.INPAINT_TELEA)
    Z = Image.fromarray(z.astype(np.uint8), 'RGBA').resize((512, 512), Image.LANCZOS); o = 370 / parca.shape[0]
    P = Image.fromarray(parca, 'RGBA').resize((int(parca.shape[1] * o), 370), Image.LANCZOS); Z.alpha_composite(P, ((512 - P.width) // 2, 66)); return Z
def mozaik(i):
    h, w = i.shape[:2]; rk = np.array([[232, 50, 60], [245, 186, 0], [92, 191, 42], [45, 90, 200]], np.float32)
    q = np.where(np.arange(h)[:, None] < h / 2, 0, 2) + np.where(np.arange(w)[None] < w / 2, 0, 1)
    c = i[..., :3] * (0.32 + 0.68 * rk[q] / 255); return Image.fromarray(np.dstack([c, i[..., 3]]).astype(np.uint8), 'RGBA')
simge('nota.png', 'nota_simge.webp', nota); simge('mozaik.png', 'mozaik_simge.webp', mozaik)
