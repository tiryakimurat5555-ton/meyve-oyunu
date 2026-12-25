# Bildirim sesi: oyunun kendi kristal notaları (yildiz_1-3) kısa arpej, 1,8 sn. python3 araclar/bildirim-sesi.py
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
def al(ad):
    x, hz = sf.read(f'assets/ses/{ad}.wav'); x = x.mean(1) if x.ndim > 1 else x
    b = np.argmax(np.abs(x) > .02 * np.abs(x).max()); return x[max(0, b - 60):], hz
o = None
for ad, t, g in (('yildiz_1', 0, .8), ('yildiz_2', .13, .85), ('yildiz_3', .26, 1)):
    x, hz = al(ad)
    if o is None: o = np.zeros(int(hz * 1.8))
    i = int(t * hz); n = min(len(x), len(o) - i); o[i:i + n] += g * x[:n]
o *= np.minimum(1, (1.8 - np.arange(len(o)) / hz) / .7) ** 1.5
if hz != 44100: o = resample_poly(o, 44100, hz)
o *= 10 ** (-3 / 20) / np.abs(o).max()
sf.write('assets/ses-bildirim/prism_bildirim.wav', o, 44100, subtype='PCM_16')
f = np.abs(np.fft.rfft(o)) ** 2; q = np.fft.rfftfreq(len(o), 1 / 44100); print('5 kHz ustu %', 100 * f[q > 5000].sum() / f.sum(), 'RMS dB', 20 * np.log10(np.sqrt((o[:44100] ** 2).mean())))
