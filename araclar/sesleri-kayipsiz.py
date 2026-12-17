# Prism Orchard: seslerin KAYIPSIZ yolu (17 Aralık 2026, Murat "seslerin kalitesi artsın").
# ElevenLabs'in ürettiği ÖZGÜN mp3'leri (ara sıkıştırma yok) alır, SES_KITABI işlemini burada uygular,
# assets/ses/*.wav (16 bit, 44,1 kHz) ve oyun/sesListesi.js yazar. librosa gerekmez (ffmpeg + numpy + scipy).
# Kullanım: python3 araclar/sesleri-kayipsiz.py <özgün mp3 klasörü> araclar/ses-secilen.txt
#   ses-secilen.txt satırı: "<ad> <sınıf> <üretim kimliği>"; klasörde <ad>.mp3 (ya da .png adıyla inen) bulunur.
import sys, os, glob, json, subprocess, re
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly

SR = 44100
HEDEF = {'ui': -24, 'meyve': -20, 'nesne': -19, 'ozel': -17, 'buyuk': -15}
KES = {'ui': 0.45, 'meyve': 0.8, 'nesne': 1.8, 'ozel': 2.2, 'buyuk': 3.5}
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SES = os.path.join(KOK, 'assets', 'ses')


def oku(f):
    ham = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(ham, dtype=np.float32).astype(np.float64)


def kirp(y, esik=-50):
    a = np.abs(y); th = (a.max() + 1e-9) * 10 ** (esik / 20)
    i = np.where(a > th)[0]
    if len(i) == 0: return y
    return y[max(0, i[0] - int(.003 * SR)):i[-1] + int(.02 * SR)]


# ITU-R BS.1770 tümleşik ses yüksekliği; ilk işlemdeki pyloudnorm Meter(block_size=0.1) ile aynı: K-ağırlık, 100 ms blok, %25 bindirme (75 ms adım), -70 / -10 kapı
def _k_agirlik(y):
    from scipy.signal import lfilter
    b1 = [1.53512485958697, -2.69169618940638, 1.19839281085285]; a1 = [1.0, -1.69065929318241, 0.73248077421585]
    b2 = [1.0, -2.0, 1.0]; a2 = [1.0, -1.99004745483398, 0.99007225036621]
    return lfilter(b2, a2, lfilter(b1, a1, y))


def lufs(y):
    z = _k_agirlik(y); n = int(.1 * SR); adim = int(.075 * SR)
    if len(z) < n: z = np.concatenate([z, np.zeros(n - len(z))])
    g = np.array([np.mean(z[i:i + n] ** 2) for i in range(0, len(z) - n + 1, adim)])
    l = -0.691 + 10 * np.log10(g + 1e-12)
    g1 = g[l > -70]
    if len(g1) == 0: return -np.inf
    esik = -0.691 + 10 * np.log10(g1.mean()) - 10
    g2 = g[(l > -70) & (l > esik)]
    return -0.691 + 10 * np.log10(g2.mean())


def isle(y, s):
    y = sosfilt(butter(2, 80, 'hp', fs=SR, output='sos'), y)
    hi = sosfilt(butter(2, 5000, 'hp', fs=SR, output='sos'), y); y = y - hi * (1 - 10 ** (-6 / 20))
    y = sosfilt(butter(4, 9000, 'lp', fs=SR, output='sos'), y)
    y = kirp(y)
    k = int(KES[s] * SR)
    if len(y) > k:
        y = y[:k].copy(); f2 = int(k * .35); y[-f2:] *= np.linspace(1, 0, f2) ** 2
    n = len(y); fi = int(.006 * SR); y[:fi] *= np.linspace(0, 1, fi)
    fo = min(int(.08 * SR), n // 3); y[-fo:] *= np.linspace(1, 0, fo) ** 2
    L = lufs(np.concatenate([y, np.zeros(int(.4 * SR))]) if n < .4 * SR else y)
    if np.isfinite(L): y = y * 10 ** ((HEDEF[s] - L) / 20)
    pk = np.abs(y).max()
    if pk > 10 ** (-3 / 20): y = y * 10 ** (-3 / 20) / pk
    return y


def perde(y, adim):
    # yarım ton kaydırma: yeniden örnekleme (süre de değişir; çan/pling için doğal)
    if adim == 0: return y.copy()
    oran = 2 ** (adim / 12); p, q = 1000, int(round(1000 * oran))
    return resample_poly(y, p, q)


def yaz(ad, y, kanal=1):
    import wave
    v = np.clip(y, -1, 1)
    if kanal == 2: v = v.reshape(-1)
    d = (v * 32767).astype('<i2').tobytes()
    with wave.open(os.path.join(SES, ad + '.wav'), 'wb') as w:
        w.setnchannels(kanal); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d)


def kaydir(y, pan):
    # sabit güç kaydırma ±0,3 (sesleri-yerlestir.py ile aynı)
    a = (pan + 1) * np.pi / 4
    return np.stack([y * np.cos(a) * np.sqrt(2), y * np.sin(a) * np.sqrt(2)], axis=1)


def main():
    klasor, liste = sys.argv[1], sys.argv[2]
    for f in glob.glob(os.path.join(SES, '*.wav')):
        b = os.path.basename(f)
        if not (b.startswith('ovgu_') or b.startswith('sessiz')): os.remove(f)
    hazir = {}
    for satir in open(liste, encoding='utf-8').read().strip().split('\n'):
        ad, s, gid = satir.split()[:3]
        f = (glob.glob(os.path.join(klasor, ad + '.*')) or glob.glob(os.path.join(klasor, gid + '.*')))[0]
        ham = oku(f); tepe = 20 * np.log10(np.abs(ham).max() + 1e-9)
        if tepe < -30: print(f'UYARI {ad}: özgün dosya çok sessiz (tepe {tepe:.0f} dB); başka bir aday seç', file=sys.stderr)
        y = isle(kirp(ham), s)
        hazir[ad] = y
        if ad.startswith('meyve_'):
            for yan, pan in (('sol', -.3), ('orta', 0), ('sag', .3)):
                yaz(f'{ad}_{yan}', kaydir(y, pan), 2)
        else:
            yaz(ad, y)
    # zincir ve yıldız notaları pling'den (yarım ton adımları), ses kitabındaki gibi
    p = kirp(oku((glob.glob(os.path.join(klasor, 'pling.*')))[0]))
    for i, a in enumerate([0, 2, 4, 7, 9, 12]):
        y = perde(p, a)[:int(.9 * SR)].copy(); f2 = int(len(y) * .35); y[-f2:] *= np.linspace(1, 0, f2) ** 2
        yaz(f'zincir_{i + 1}', isle_hedef(y, -18))
    for i, a in enumerate([0, 4, 7]):
        y = perde(p, a)[:int(1.4 * SR)].copy(); f2 = int(len(y) * .35); y[-f2:] *= np.linspace(1, 0, f2) ** 2
        yaz(f'yildiz_{i + 1}', isle_hedef(y, -17))
    adlar = sorted(os.path.splitext(os.path.basename(f))[0] for f in glob.glob(os.path.join(SES, '*.wav')))
    with open(os.path.join(KOK, 'oyun', 'sesListesi.js'), 'w', encoding='utf-8') as o:
        o.write('// araclar/sesleri-kayipsiz.py tarafından üretildi; elle değiştirme.\nexport const SES_DOSYALARI = {\n')
        for a in adlar: o.write(f"  {a}: require('../assets/ses/{a}.wav'),\n")
        o.write('};\n')
    print(len(adlar), 'ses')


def isle_hedef(y, hedef):
    y = sosfilt(butter(2, 80, 'hp', fs=SR, output='sos'), y)
    hi = sosfilt(butter(2, 5000, 'hp', fs=SR, output='sos'), y); y = y - hi * (1 - 10 ** (-6 / 20))
    y = sosfilt(butter(4, 9000, 'lp', fs=SR, output='sos'), y)
    fi = int(.006 * SR); y[:fi] *= np.linspace(0, 1, fi)
    L = lufs(y)
    if np.isfinite(L): y = y * 10 ** ((hedef - L) / 20)
    pk = np.abs(y).max()
    if pk > 10 ** (-3 / 20): y = y * 10 ** (-3 / 20) / pk
    return y


if __name__ == '__main__':
    main()
