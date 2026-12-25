# ElevenLabs ses seti v4'ü oyuna koyar (26 Aralık 2026, Murat: "tüm ses setimizi ElevenLabs'la üretelim, çocuksu olmasın, kalitesi yüksek olsun").
#   python3 araclar/ses-elevenlabs/yerlestir.py <aday klasörü (<ad>_<no>.wav)> araclar/ses-elevenlabs/secilen.txt <çıkış klasörü | oyun>
#   'oyun' verilirse assets/ses + oyun/sesListesi.js + assets/ses-bildirim yazılır. Müzik ayrı: muzik.py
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
k.KES.update({'ui': .4, 'meyve': .75, 'nesne': 1.6, 'ozel': 2.2, 'buyuk': 3.8})
k.KES2.update({'ui': .5, 'meyve': 1.0, 'nesne': 1.8, 'ozel': 2.6, 'buyuk': 4.3})
k.YANKI.update({'ui': (.2, .03), 'meyve': (.5, .10), 'nesne': (.6, .09), 'ozel': (.9, .12), 'buyuk': (1.2, .10)})

def sinirla(y, hedef, tavan=10 ** (-2.5 / 20)):
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    g = 10 ** ((hedef - k.lufs(y)) / 20); z = y * min(g, 60 / (np.abs(y).max() + 1e-9))
    e = maximum_filter1d(np.abs(z), 265); return z * uniform_filter1d(np.minimum(1, tavan / (e + 1e-9)), 265)

def bul(ad, n):
    a, b = n.split(':') if ':' in n else (ad, n)
    return os.path.join(D, f'{a}_{b}.wav')

def basla(y):
    """Oyunda ses dokunuşla birlikte duyulsun: asıl vuruştan önceki sessizliği / hışırtıyı at (yavaş yükselenlerde 60 ms pay)."""
    env = np.sqrt(np.convolve(y ** 2, np.ones(441) / 441, 'same')); m = env.max()
    a = np.where(env > .06 * m)[0][0]; b = np.where(env > .22 * m)[0][0]
    i = max(a - int(.006 * SR), b - int(.06 * SR), 0)
    y = y[i:].copy(); n = int(.004 * SR if b - a < .03 * SR else .02 * SR); y[:n] *= np.linspace(0, 1, n)
    return y

def tizlik(y):
    S = np.abs(np.fft.rfft(y)) ** 2; fr = np.fft.rfftfreq(len(y), 1 / SR); return S[fr > 5000].sum() / S.sum(), S, fr

def hoparlor(y):
    """Telefon hoparlörü 300 Hz altını neredeyse çalmaz: ağırlığı çok kalın sesleri dengele (kalını kıs + yumuşak doygunlukla duyulur üst seslerini ekle)."""
    hp = butter(3, 350, 'hp', fs=SR, output='sos')
    for _ in range(4):
        fark = k.lufs(sosfilt(hp, y)) - k.lufs(y)
        if fark > -6: break
        alt = y - sosfilt(butter(1, 260, 'hp', fs=SR, output='sos'), y)
        n = y / (np.abs(y).max() + 1e-9); doy = sosfilt(hp, np.tanh(5 * n) + .5 * np.tanh(4 * np.abs(n))) * np.abs(y).max()
        y = y - alt * .55 + doy * min(.5, .06 * -fark)
    return y

def hazirla(f, cek=0, en=5):
    y = basla(k.oku(f)); t, S, fr = tizlik(y)
    if t > .25:  # yalnız gerçekten tiz ağırlıklı seste, ölçülü kısma (parlaklık kalsın, kulak tırmalamasın)
        y = y - sosfilt(butter(1, 5000, 'hp', fs=SR, output='sos'), y) * (1 - 10 ** (-min(11, 2 + 11 * t) / 20)); t, S, fr = tizlik(y)
    if cek:
        kk = (fr > 180) & (fr < 4500); f0 = fr[kk][S[kk].argmax()]; d = 12 * np.log2(cek / f0)
        print(f'  {os.path.basename(f)} {f0:.0f} Hz -> {cek:.0f}, {d:+.2f} yarım ton')
        assert abs(d) <= en, f
        y = resample_poly(y, 1000, int(round(1000 * 2 ** (d / 12))))
    return hoparlor(y)

if C == 'oyun':
    for f in glob.glob(os.path.join(k.SES, '*.wav')):
        if not os.path.basename(f).startswith('sessiz'): os.remove(f)
for s in open(L, encoding='utf-8'):
    if not s.strip() or s[0] == '#': continue
    p = s.split(); ad, snf, no, cek = p[0], p[1], p[2], float(p[3])
    if snf == 'ovgu':  # konuşma: dokunma, yalnız kırp + düzey + çok hafif yankı
        y = k.kirp(k.oku(bul(ad, no)), -45); hedef = {'nice': -17, 'great': -16, 'amazing': -15.5, 'fantastic': -15, 'garden': -15, 'level': -15.5}[ad[5:]]
        y = np.r_[y, np.zeros(int(.35 * SR))]; from scipy.signal import fftconvolve
        w = np.stack([y + .10 * fftconvolve(y, ir)[:len(y)] for ir in k.yanki_ir('ozel')], 1)
        w[-int(.1 * SR):] *= np.linspace(1, 0, int(.1 * SR))[:, None]
        w *= 10 ** ((hedef - k.lufs(w.mean(1))) / 20); pk = np.abs(w).max()
        if pk > .84: w = np.tanh(w / .84 * .9) / np.tanh(.9) * .84 if pk < 1.3 else w * .84 / pk
        k.yaz(ad, w, 2); continue
    if ad.startswith('meyve_'):
        ton = sinirla(hazirla(bul(ad, no), cek), -20); pat = sinirla(hazirla(bul(ad, p[4].split('=')[1])), -23)
        n = int(.75 * SR); y = np.zeros(n)
        ton = ton[:n] * np.exp(-np.arange(min(n, len(ton))) / SR / .33); y[:len(ton)] += ton
        pat = pat[:int(.45 * SR)].copy(); m = len(pat) // 3; pat[-m:] *= np.linspace(1, 0, m); y[:len(pat)] += pat
        y = sinirla(y, k.HEDEF['meyve'] + 1)
        for yan, q in (('sol', -.3), ('orta', 0), ('sag', .3)): k.yaz(f'{ad}_{yan}', k.isle(y, 'meyve', q), 2)
        continue
    y = sinirla(hazirla(bul(ad, no), cek), k.HEDEF[snf] + 1); db = float(p[4]) if len(p) > 4 else 0
    if ad == 'prism_bildirim':
        o = k.isle(y, 'ozel').mean(1); o = o / np.abs(o).max() * 10 ** (-3 / 20)
        h = os.path.join(KOK, 'assets', 'ses-bildirim') if C == 'oyun' else C
        with wave.open(os.path.join(h, ad + '.wav'), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o * 32767).astype('<i2').tobytes())
        continue
    k.HEDEF[snf] += db; o = k.isle(y, snf); k.HEDEF[snf] -= db
    k.yaz(ad, o.mean(1) if snf == 'nesne' else o, 1 if snf == 'nesne' else 2)
    if ad == 'pling':
        # zincir ve yıldız notaları bir oktav aşağıdan (Do5) başlar: yüksek zincirde bile tiz kalmaz
        for i, a in enumerate([0, 2, 4, 7, 9, 12]):
            z = k.perde(y, a - 12)[:int(.9 * SR)].copy(); n = int(len(z) * .35); z[-n:] *= np.linspace(1, 0, n) ** 2
            k.yaz(f'zincir_{i + 1}', k.isle(z, 'ozel'), 2)
        for i, a in enumerate([0, 4, 7]):
            z = k.perde(y, a - 12)[:int(1.4 * SR)].copy(); n = int(len(z) * .35); z[-n:] *= np.linspace(1, 0, n) ** 2
            k.yaz(f'yildiz_{i + 1}', k.isle(z, 'ozel'), 2)
if C == 'oyun':
    adlar = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(k.SES, '*.wav')))
    with open(os.path.join(KOK, 'oyun', 'sesListesi.js'), 'w', encoding='utf-8') as o:
        o.write('// araclar/ses-elevenlabs/yerlestir.py tarafından üretildi; elle değiştirme.\nexport const SES_DOSYALARI = {\n')
        for a in adlar: o.write(f"  {a}: require('../assets/ses/{a}.wav'),\n")
        o.write('};\n')
    print(len(adlar), 'ses')
