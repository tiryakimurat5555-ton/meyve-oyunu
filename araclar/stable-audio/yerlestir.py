# Stable Audio 3 setini oyuna koyar (25 Aralık 2026). python3 araclar/stable-audio/yerlestir.py <aday klasörü> araclar/stable-audio/secilen.txt <çıkış klasörü>
#   secilen.txt: "<ad> <sınıf> <aday no ya da a+b> <hedef nota Hz, 0 = dokunma> [düzey farkı dB]". Çıkış klasörü verilirse oraya yazar (oyuna dokunmaz); 'oyun' ise assets/ses + sesListesi.js.
import sys, os, glob, importlib.util, wave
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.dont_write_bytecode = True
sp = importlib.util.spec_from_file_location('k', os.path.join(KOK, 'araclar', 'sesleri-kayipsiz.py'))
k = importlib.util.module_from_spec(sp); sp.loader.exec_module(k)
D, L, C = sys.argv[1:4]
SR = k.SR
if C != 'oyun': os.makedirs(C, exist_ok=True); k.SES = C
k.KES.update({'ui': .4, 'meyve': .7, 'nesne': 1.6, 'ozel': 2.0, 'buyuk': 3.8})
k.KES2.update({'ui': .5, 'meyve': 1.0, 'nesne': 1.8, 'ozel': 2.5, 'buyuk': 4.2})
k.YANKI.update({'ui': (.2, .04), 'meyve': (.45, .10), 'nesne': (.6, .10), 'ozel': (.9, .13), 'buyuk': (1.2, .12)})

def sinirla(y, hedef, tavan=10 ** (-2.5 / 20)):  # ani tepeyi yumuşak sınırlayıcıyla indirip sesi hedef düzeye çıkarır
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    g = 10 ** ((hedef - k.lufs(y)) / 20); z = y * min(g, 6 / (np.abs(y).max() + 1e-9))
    e = maximum_filter1d(np.abs(z), 265); return z * uniform_filter1d(np.minimum(1, tavan / (e + 1e-9)), 265)

def hazirla(f, cek=0):
    y = k.oku(f)
    env = np.sqrt(np.convolve(y ** 2, np.ones(441) / 441, 'same'))
    i = np.where(env > .06 * env.max())[0][0]; y = y[max(0, i - int(.006 * SR)):]  # sesten önceki boşluk
    S = np.abs(np.fft.rfft(y)) ** 2; fr = np.fft.rfftfreq(len(y), 1 / SR); t = S[fr > 5000].sum() / S.sum()
    if t > .12:  # tiz raf: enerji 5 kHz üstünde yoğunsa kademeli kıs (kulak tırmalamasın)
        g = 1 - 10 ** (-min(14, 5 + 14 * t) / 20)
        y = y - sosfilt(butter(1, 5000, 'hp', fs=SR, output='sos'), y) * g
        S = np.abs(np.fft.rfft(y)) ** 2; t = S[fr > 5000].sum() / S.sum()
        if t > .3: y = y - sosfilt(butter(2, 5000, 'hp', fs=SR, output='sos'), y) * .7
        S = np.abs(np.fft.rfft(y)) ** 2
    if cek:  # baskın notayı verilen Hz'e çek (en çok ±4 yarım ton)
        kk = (fr > 180) & (fr < 4500); f0 = fr[kk][S[kk].argmax()]; d = 12 * np.log2(cek / f0)
        print(f'  {os.path.basename(f)} {f0:.0f} Hz -> {cek:.0f}, {d:+.2f} yarım ton')
        if abs(d) <= 4: y = resample_poly(y, 1000, int(round(1000 * 2 ** (d / 12))))
    return y

if C == 'oyun':
    for f in glob.glob(os.path.join(k.SES, '*.wav')):
        b = os.path.basename(f)
        if not (b.startswith('ovgu_') or b.startswith('sessiz')): os.remove(f)
for s in open(L, encoding='utf-8'):
    if not s.strip() or s[0] == '#': continue
    ad, snf, no = s.split()[:3]; cek = float(s.split()[3])
    P = [hazirla(os.path.join(D, f'{ad}_{n}.wav'), cek) for n in no.split('+')]
    y = np.zeros(max(map(len, P)))
    for i, p in enumerate(P): y[:len(p)] += p / (np.abs(p).max() + 1e-9) * (1 if i == 0 else .6)
    y = sinirla(y, k.HEDEF[snf] + 1); db = float(s.split()[4]) if len(s.split()) > 4 else 0
    if ad == 'prism_bildirim':
        o = k.isle(y, 'ozel').mean(1); o = o / np.abs(o).max() * 10 ** (-3 / 20)
        h = os.path.join(KOK, 'assets', 'ses-bildirim') if C == 'oyun' else C
        with wave.open(os.path.join(h, ad + '.wav'), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o * 32767).astype('<i2').tobytes())
    elif ad.startswith('meyve_'):
        for yan, p in (('sol', -.3), ('orta', 0), ('sag', .3)): k.yaz(f'{ad}_{yan}', k.isle(y, snf, p), 2)
    elif db:
        k.HEDEF[snf] += db; o = k.isle(y, snf); k.yaz(ad, o.mean(1) if snf == 'nesne' else o, 1 if snf == 'nesne' else 2); k.HEDEF[snf] -= db
    elif snf == 'nesne': k.yaz(ad, k.isle(y, snf).mean(1), 1)
    else: k.yaz(ad, k.isle(y, snf), 2)
    if ad == 'pling':
        for i, a in enumerate([0, 2, 4, 7, 9, 12]):
            z = k.perde(y, a)[:int(.9 * SR)].copy(); n = int(len(z) * .35); z[-n:] *= np.linspace(1, 0, n) ** 2
            k.yaz(f'zincir_{i + 1}', k.isle(z, 'ozel'), 2)
        for i, a in enumerate([0, 4, 7]):
            z = k.perde(y, a)[:int(1.4 * SR)].copy(); n = int(len(z) * .35); z[-n:] *= np.linspace(1, 0, n) ** 2
            k.yaz(f'yildiz_{i + 1}', k.isle(z, 'ozel'), 2)
if C == 'oyun':
    adlar = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(k.SES, '*.wav')))
    with open(os.path.join(KOK, 'oyun', 'sesListesi.js'), 'w', encoding='utf-8') as o:
        o.write('// araclar/stable-audio/yerlestir.py tarafından üretildi; elle değiştirme.\nexport const SES_DOSYALARI = {\n')
        for a in adlar: o.write(f"  {a}: require('../assets/ses/{a}.wav'),\n")
        o.write('};\n')
    print(len(adlar), 'ses')
