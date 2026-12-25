# Dışarıdan gelen hazır ses paketi (25 Aralık 2026, Murat'ın gönderdiği 161 WAV) → assets/ses, assets/muzik, bildirim sesi.
# Kullanım: python3 araclar/sesleri-disaridan.py <wav klasörü>
# Yankı / katman EKLENMEZ (paketin kendi yankısı var): sessizlik kırpılır, sınıf düzeyine eşitlenir, tırmalayan tiz yumuşatılır, bitiş söndürülür.
import sys, os, glob, subprocess, importlib.util
import numpy as np
from scipy.signal import butter, sosfilt
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sp = importlib.util.spec_from_file_location('k', os.path.join(KOK, 'araclar', 'sesleri-kayipsiz.py'))
k = importlib.util.module_from_spec(sp); sp.loader.exec_module(k)
SR, D = k.SR, sys.argv[1]
SINIF = {s.split()[0]: s.split()[1] for s in open(os.path.join(KOK, 'araclar', 'ses-secilen.txt'), encoding='utf-8') if s.strip()}
OVGU = {'nice': -15.7, 'great': -14.3, 'amazing': -14.5, 'fantastic': -14.3, 'garden': -13.8, 'level': -15.2}  # eskilerle aynı düzey (ölçüldü)

def oku(f):
    h = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(h, np.float32).reshape(-1, 2).astype(float)

def tiz(m):
    S = np.abs(np.fft.rfft(m)) ** 2; f = np.fft.rfftfreq(len(m), 1 / SR); return S[f > 5000].sum() / (S.sum() + 1e-12)

def isle(y, hedef, tavan=-1.5, bas_kirp=True):
    a = np.abs(y).max(1); i = np.where(a > a.max() * 10 ** (-50 / 20))[0]
    y = y[(max(0, i[0] - int(.003 * SR)) if bas_kirp else 0):i[-1] + int(.02 * SR)].copy()
    t = tiz(y.mean(1))
    if t > .15:  # gürültü dokulu sesler: kademeli alçak geçiren
        y = sosfilt(butter(2, 5000 if t > .4 else 7500, 'lp', fs=SR, output='sos'), y, axis=0)
    n = min(int(.03 * SR), len(y) // 4); y[-n:] *= np.linspace(1, 0, n)[:, None] ** 2
    m = y.mean(1); L = k.lufs(np.concatenate([m, np.zeros(int(.4 * SR))]) if len(m) < .4 * SR else m)
    y *= 10 ** ((hedef - L) / 20); p = np.abs(y).max(); s = 10 ** (tavan / 20)
    return (y * s / p if p > s else y), t

def pan(y, x):
    a = (x + 1) * np.pi / 4; return y * np.array([np.cos(a), np.sin(a)]) * np.sqrt(2)

for f in glob.glob(os.path.join(k.SES, '*.wav')):
    if not os.path.basename(f).startswith('sessiz'): os.remove(f)
for f in sorted(glob.glob(os.path.join(D, '*.wav'))):
    ad = os.path.basename(f)[:-4]
    if ad.startswith('muzik_') or ad == 'prism_bildirim': continue
    y = oku(f)
    if ad.startswith('ovgu_'): y, t = isle(y, OVGU[ad[5:]], -.5)
    else: y, t = isle(y, k.HEDEF[SINIF[ad]] - (1.5 if SINIF[ad] == 'buyuk' else 0))
    if t > .15: print('tiz yumuşatıldı', ad, '%%%.0f' % (100 * t))
    if ad.startswith('meyve_'):
        for yan, x in (('sol', -.3), ('orta', 0), ('sag', .3)):
            z = pan(y, x); k.yaz(f'{ad}_{yan}', z / max(1, np.abs(z).max() / .84), 2)
    elif SINIF.get(ad) == 'nesne': k.yaz(ad, y.mean(1), 1)  # boyut: mekanik sesleri tek kanal
    else: k.yaz(ad, y, 2)
# zincir / yıldız notaları paketin "pling" sesinden (Do majör pentatonik; paketteki sesler de Do'da)
p = oku(os.path.join(D, 'pling.wav'))
def nota(a): return np.stack([k.perde(p[:, c], a) for c in range(2)], 1)
for i, a in enumerate([0, 2, 4, 7, 9, 12]): k.yaz(f'zincir_{i + 1}', isle(nota(a)[:int(.9 * SR)], k.HEDEF['ozel'])[0], 2)
for i, a in enumerate([0, 4, 7]): k.yaz(f'yildiz_{i + 1}', isle(nota(a), k.HEDEF['ozel'])[0], 2)
adlar = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(k.SES, '*.wav')))
with open(os.path.join(KOK, 'oyun', 'sesListesi.js'), 'w', encoding='utf-8') as o:
    o.write('// araclar/sesleri-disaridan.py tarafından üretildi; elle değiştirme.\nexport const SES_DOSYALARI = {\n')
    for a in adlar: o.write(f"  {a}: require('../assets/ses/{a}.wav'),\n")
    o.write('};\n')
# Bildirim sesi (yalnız yeni paketle gelir)
b, _ = isle(oku(os.path.join(D, 'prism_bildirim.wav')), -14, -3)
import wave
with wave.open(os.path.join(KOK, 'assets', 'ses-bildirim', 'prism_bildirim.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(b.mean(1), -1, 1) * 32767).astype('<i2').tobytes())
# Müzik: menü 25,6 sn'lik bölümün 4 tekrarı → ilk tekrar atılır (önceki bölümün kuyruğu başta kalsın, dikiş duyulmasın); oyun tam vuruşta bitiyor
for ad, bas in (('menu', 25.6), ('oyun', 0)):
    y = oku(os.path.join(D, f'muzik_{ad}.wav'))[int(round(bas * SR)):]
    y *= 10 ** (-21 / 20) / np.sqrt((y ** 2).mean()); y *= min(1, 10 ** (-1 / 20) / np.abs(y).max())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart',
                    os.path.join(KOK, 'assets', 'muzik', ad + '.m4a')], input=(y * 32767).astype('<i2').tobytes(), check=True)
    print(ad, '%.1f sn' % (len(y) / SR))
print(len(adlar), 'ses')
