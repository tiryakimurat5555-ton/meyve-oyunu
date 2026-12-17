# Prism Orchard: ElevenLabs müziğinden dikişsiz döngü (17 Aralık 2026). Kullanım:
#   python3 araclar/muzik-dongu.py <özgün mp3> <çıkış .m4a> <başlangıç sn>
# Vuruş aralığı başlangıç zarfının özilintisinden bulunur; döngü uzunluğu tam vuruş sayısına (4'ün katı) yuvarlanır,
# sonun 2 vuruşu başla eşit güçle karıştırılır. Düzey -23 LUFS'a yakın (oyunda ayrıca %50 çalınır). AAC 192 kbps.
import sys, subprocess, numpy as np
from scipy.signal import butter, sosfilt
SR = 44100
src, cik, bas = sys.argv[1], sys.argv[2], float(sys.argv[3])
r = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
y = np.frombuffer(r, np.float32).reshape(-1, 2).astype(np.float64)
y = y[int(bas * SR):]
m = y.mean(1)
# başlangıç zarfı (yaklaşık 11 ms adım)
hop = 512
e = np.array([np.sqrt((m[i:i + 1024] ** 2).mean()) for i in range(0, len(m) - 1024, hop)])
o = np.maximum(0, np.diff(e)); o -= o.mean()
ac = np.correlate(o, o, 'full')[len(o) - 1:]
fr = SR / hop
lo, hi = int(fr * 60 / 160), int(fr * 60 / 70)  # 70-160 BPM
lag = lo + int(np.argmax(ac[lo:hi]))
vurus = lag * hop / SR
n_vurus = int((len(m) / SR - 2 * vurus) / vurus) // 4 * 4
L = int(round(n_vurus * vurus * SR))
X = int(round(2 * vurus * SR))
dongu = y[:L].copy()
t = np.linspace(0, np.pi / 2, X)[:, None]
dongu[:X] = y[:X] * np.sin(t) + y[L:L + X] * np.cos(t)
# düzey: yaklaşık -23 LUFS (RMS ile), tepe -1 dB
rms = np.sqrt((dongu ** 2).mean()); dongu *= 10 ** (-21 / 20) / (rms + 1e-12)
pk = np.abs(dongu).max()
if pk > 10 ** (-1 / 20): dongu *= 10 ** (-1 / 20) / pk
ham = (np.clip(dongu, -1, 1) * 32767).astype('<i2').tobytes()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', cik], input=ham, check=True)
print(f'BPM {60 / vurus:.1f}, döngü {n_vurus} vuruş = {L / SR:.1f} sn')
