# Ses kitabına göre üretilen sesleri oyuna yerleştirir (17 Aralık 2026).
# Girdi: ElevenLabs sanal makinesinde seçilip işlenen bütün seslerin tek parça kaydı (1 sn boşluklu)
# ve her sesin başlangıç/uzunluk (örnek) listesi. Kullanım:
#   python3 araclar/sesleri-yerlestir.py <tum.mp3> araclar/ses-kesitleri.txt
# Meyve sesleri sol/orta/sağ (±%30) stereo, diğerleri tek kanal. ovgu_* ve sessiz eskisi gibi kalır.
import os, subprocess, sys, wave
import numpy as np

SR = 44100
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEDEF = os.path.join(KOK, 'assets', 'ses')
KORU = ('ovgu_', 'sessiz')
PAN = 0.3

kayit, liste = sys.argv[1], sys.argv[2]
ham = subprocess.run(['ffmpeg', '-v', 'error', '-i', kayit, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                     capture_output=True, check=True).stdout
y = np.frombuffer(ham, dtype=np.float32)


def yaz(ad, sol, sag=None):
    kanal = 1 if sag is None else 2
    v = sol if sag is None else np.stack([sol, sag], 1).reshape(-1)
    v = (np.clip(v, -1, 1) * 32767).astype('<i2')
    with wave.open(os.path.join(HEDEF, ad + '.wav'), 'wb') as w:
        w.setnchannels(kanal)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(v.tobytes())


for f in os.listdir(HEDEF):
    if f.endswith('.wav') and not f.startswith(KORU):
        os.remove(os.path.join(HEDEF, f))

for satir in open(liste):
    ad, bas, uz = satir.split()[:3]
    x = y[int(bas):int(bas) + int(uz)].copy()
    n = min(len(x), int(0.004 * SR))
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    if ad.startswith('meyve_'):
        for yon, p in (('sol', -PAN), ('orta', 0.0), ('sag', PAN)):
            a = (p + 1) * np.pi / 4  # sabit güçte kaydırma
            yaz(f'{ad}_{yon}', x * np.cos(a) * np.sqrt(2), x * np.sin(a) * np.sqrt(2))
    else:
        yaz(ad, x)

hepsi = sorted(f[:-4] for f in os.listdir(HEDEF) if f.endswith('.wav'))
with open(os.path.join(KOK, 'oyun', 'sesListesi.js'), 'w') as f:
    f.write('// araclar/sesleri-yerlestir.py tarafından üretildi; elle değiştirme.\n')
    f.write('export const SES_DOSYALARI = {\n')
    for ad in hepsi:
        f.write(f"  {ad}: require('../assets/ses/{ad}.wav'),\n")
    f.write('};\n')
print(len(hepsi), 'ses')
