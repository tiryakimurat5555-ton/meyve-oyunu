# ElevenLabs müziğinden dikişsiz döngü (26 Aralık 2026). python3 muzik.py <özgün mp3/wav> <çıkış.m4a> <BPM> <başlangıç sn> <vuruş sayısı>
# Döngü yeri başın ve sonun birbirine en çok benzediği vuruş (bölüm içi aynı ölçü); 1 vuruş eşit güçlü geçiş. Düzey eski müzikle aynı (-21 dB RMS).
import sys, subprocess, numpy as np
SR = 44100; src, cik, bpm, bas, n = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:6])
y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
L = int(round(n * 60 / bpm * SR)); X = int(60 / bpm * SR); s = int(bas * SR); w = 2205
# sonu vuruşa kilitle: ±50 ms içinde başla en benzer kayma
a = y[s:s + X, :].mean(1); en = max(range(-w, w, 8), key=lambda q: np.dot(a, y[s + L + q:s + L + q + X].mean(1))); L += en
t = np.linspace(0, np.pi / 2, X)[:, None]; d = y[s:s + L].copy()
ben = np.corrcoef(a, y[s + L:s + L + X].mean(1))[0, 1]
g = (np.sin(t), np.cos(t)) if ben < .5 else (np.sin(t) ** 2, np.cos(t) ** 2)
d[:X] = y[s:s + X] * g[0] + y[s + L:s + L + X] * g[1]
d *= 10 ** (-21 / 20) / np.sqrt((d ** 2).mean()); pk = np.abs(d).max(); d *= min(1, 10 ** (-1 / 20) / pk)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', cik], input=(np.clip(d, -1, 1) * 32767).astype('<i2').tobytes(), check=True)
print(cik, f'{L / SR:.2f} sn, kayma {en / SR * 1000:.0f} ms, dikiş benzerliği {ben:.2f}, tepe {20 * np.log10(np.abs(d).max()):.1f} dB')
