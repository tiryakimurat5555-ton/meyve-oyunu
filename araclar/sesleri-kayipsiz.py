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


# --- SES KİTABI v2 (17 Aralık 2026, Murat: "çok basit, modern oyun havası yok") ---
# Parıltı açık: 9 kHz kesimi ve 5 kHz'lik sabit kısma KALKTI. Tiz batma yerine yalnız 3-8 kHz bandındaki ani tepeler
# sıkıştırılır (dinamik yumuşatma). Üstüne sınıfa göre kısa, sıcak bir yankı (iki kanal ayrı: stereo genişlik).
YANKI = {'ui': (0.25, 0.07), 'meyve': (0.55, 0.13), 'nesne': (0.75, 0.15), 'ozel': (1.1, 0.19), 'buyuk': (1.5, 0.22)}  # (RT60 sn, ıslak oranı)
KES2 = {'ui': 0.55, 'meyve': 1.0, 'nesne': 1.7, 'ozel': 2.6, 'buyuk': 4.0}
KES['nesne'] = 1.4  # v2: mekanik sesleri kısa ve net
TEK_KANAL = {'nesne'}  # boyut için: mekanik sesleri tek kanal (yankı içinde karışık), ötekiler stereo
_IR = {}


def yanki_ir(s):
    if s in _IR: return _IR[s]
    rt, _ = YANKI[s]; n = int(rt * 1.2 * SR); t = np.arange(n) / SR
    rng = np.random.default_rng(7)
    on = int(.012 * SR)  # 12 ms ön gecikme
    ir = []
    for k in range(2):
        g = rng.standard_normal(n) * np.exp(-6.9 * t / rt)
        g = sosfilt(butter(2, 6500, 'lp', fs=SR, output='sos'), g)
        g = sosfilt(butter(1, 250, 'hp', fs=SR, output='sos'), g)
        g = np.concatenate([np.zeros(on), g]); g /= np.sqrt(np.sum(g ** 2)) + 1e-12
        ir.append(g)
    _IR[s] = ir
    return ir


def tiz_yumusat(y):
    from scipy.signal import sosfiltfilt
    bant = sosfiltfilt(butter(2, [3000, 8000], 'bandpass', fs=SR, output='sos'), y)
    a = np.abs(bant); zarf = np.zeros_like(a); r = np.exp(-1 / (0.04 * SR)); v = 0.0
    for i in range(len(a)):  # hızlı atak, 40 ms bırakış
        v = a[i] if a[i] > v else v * r
        zarf[i] = v
    esik = 0.45 * zarf.max() + 1e-9
    kazanc = np.minimum(1.0, (esik / (zarf + 1e-12)) ** (1 - 1 / 3))  # 3:1 sıkıştırma
    return y - bant + bant * kazanc


def isle(y, s, pan=0.0):
    """Mono girdi → stereo (n, 2) çıktı."""
    y = sosfilt(butter(2, 60, 'hp', fs=SR, output='sos'), y)
    y = tiz_yumusat(y)
    # gürültü dokulu sesler (su, kum, reçel...) 8 kHz üstünde çok enerjiliyse eski yumuşak kesim; yoksa parıltı açık
    S = np.abs(np.fft.rfft(y)) ** 2; fr = np.fft.rfftfreq(len(y), 1 / SR)
    ust = 10000 if S[fr > 8000].sum() / (S.sum() + 1e-12) > 0.06 else 15500
    y = sosfilt(butter(2, ust, 'lp', fs=SR, output='sos'), y)
    y = kirp(y)
    k = int(KES[s] * SR)
    if len(y) > k:
        y = y[:k].copy(); f2 = int(k * .35); y[-f2:] *= np.linspace(1, 0, f2) ** 2
    fi = int(.004 * SR); y[:fi] *= np.linspace(0, 1, fi)
    from scipy.signal import fftconvolve
    rt, oran = YANKI[s]; ir = yanki_ir(s)
    n = min(len(y) + len(ir[0]), int(KES2[s] * SR))
    a = (pan + 1) * np.pi / 4
    kuru = np.zeros((n, 2)); m = min(len(y), n)
    kuru[:m, 0] = y[:m] * np.cos(a) * np.sqrt(2); kuru[:m, 1] = y[:m] * np.sin(a) * np.sqrt(2)
    out = kuru * (1 - oran * 0.5)
    for c in range(2):
        w = fftconvolve(y, ir[c])[:n]
        out[:len(w), c] += w * oran * 1.6
    fo = min(int(.12 * SR), n // 3); out[-fo:] *= (np.linspace(1, 0, fo) ** 2)[:, None]
    tek = out.mean(axis=1)
    L = lufs(np.concatenate([tek, np.zeros(int(.4 * SR))]) if n < .4 * SR else tek)
    if np.isfinite(L): out = out * 10 ** ((HEDEF[s] - L) / 20)
    pk = np.abs(out).max()
    if pk > 10 ** (-1.5 / 20): out = out * 10 ** (-1.5 / 20) / pk
    return out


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
    # Katmanlar (SES KİTABI v2): araclar/ses-katman.txt satırı "<ad> <katman dosyası (klasöre göre)> <gecikme ms> <düzey dB>"
    global KATMAN
    KATMAN = {}
    kt = os.path.join(KOK, 'araclar', 'ses-katman.txt')
    if os.path.exists(kt):
        for sat in open(kt, encoding='utf-8'):
            if not sat.strip() or sat.startswith('#'): continue
            a, kf, g, d = sat.split()[:4]
            KATMAN.setdefault(a, []).append((os.path.join(klasor, kf), float(g), None if d == 'yerine' else float(d)))
    for f in glob.glob(os.path.join(SES, '*.wav')):
        b = os.path.basename(f)
        if not (b.startswith('ovgu_') or b.startswith('sessiz')): os.remove(f)
    hazir = {}
    for satir in open(liste, encoding='utf-8').read().strip().split('\n'):
        ad, s, gid = satir.split()[:3]
        f = (glob.glob(os.path.join(klasor, ad + '.*')) or glob.glob(os.path.join(klasor, gid + '.*')))[0]
        ham = oku(f); tepe = 20 * np.log10(np.abs(ham).max() + 1e-9)
        if tepe < -30: print(f'UYARI {ad}: özgün dosya çok sessiz (tepe {tepe:.0f} dB); başka bir aday seç', file=sys.stderr)
        ham = kirp(ham)
        for (kf, gecikme, db) in KATMAN.get(ad, []):
            if db is None:  # 'yerine': gövdenin yerine bu dosya
                ham = kirp(oku(kf)); continue
            ek = kirp(oku(kf)); ek = ek / (np.abs(ek).max() + 1e-9) * np.abs(ham).max() * 10 ** (db / 20)
            o = int(gecikme / 1000 * SR); n = max(len(ham), o + len(ek))
            birlesik = np.zeros(n); birlesik[:len(ham)] += ham; birlesik[o:o + len(ek)] += ek
            ham = birlesik
        if ad.startswith('meyve_'):
            for yan, pan in (('sol', -.3), ('orta', 0), ('sag', .3)):
                yaz(f'{ad}_{yan}', isle(ham, s, pan), 2)
        elif s in TEK_KANAL:
            yaz(ad, isle(ham, s).mean(axis=1), 1)
        else:
            yaz(ad, isle(ham, s), 2)
    # zincir ve yıldız notaları pling'den (yarım ton adımları), ses kitabındaki gibi
    p = kirp(oku((glob.glob(os.path.join(klasor, 'pling.*')))[0]))
    for i, a in enumerate([0, 2, 4, 7, 9, 12]):
        y = perde(p, a)[:int(.9 * SR)].copy(); f2 = int(len(y) * .35); y[-f2:] *= np.linspace(1, 0, f2) ** 2
        yaz(f'zincir_{i + 1}', isle(y, 'ozel'), 2)
    for i, a in enumerate([0, 4, 7]):
        y = perde(p, a)[:int(1.4 * SR)].copy(); f2 = int(len(y) * .35); y[-f2:] *= np.linspace(1, 0, f2) ** 2
        yaz(f'yildiz_{i + 1}', isle(y, 'ozel'), 2)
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
