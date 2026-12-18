# Mağaza videosunu kurgular (18 Aralık 2026): ağır çekimden hızlandırılmış emülatör kayıtlarından seçilen parçalar → 1080x1920 30 fps,
# bulanık zemin + ortada ekran, sonda son kare; müzik (assets/muzik/oyun.m4a) + anlara denk gelen oyun sesleri.
# Kullanım: python3 video_kur.py <kayıt klasörü (mv)> <kayıt klasörü 2 (mv2)> <son_kart.png> <çıkış.mp4>
import subprocess, sys, os
O = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
MV, MV2, KART, CIK = sys.argv[1:5]
# (dosya, başlangıç, bitiş, [(parça içi sn, ses adı, düzey)])
PARCALAR = [
    (f'{MV}/1_acilis_ana.mp4', 0.75, 4.0, [(0.0, 'acilis', 0.9)]),
    (f'{MV}/1_acilis_ana.mp4', 13.0, 14.5, [(0.0, 'dugme', 0.8)]),
    (f'{MV}/1_acilis_ana.mp4', 17.9, 19.5, []),
    (f'{MV2}/v_gg.mp4', 2.4, 7.4, [(0.35, 'ovgu_amazing', 1.0), (2.4, 'gokkusagi', 0.9)]),
    (f'{MV}/6_uzay.mp4', 0.25, 1.8, [(0.0, 'yildiz_1', 0.7)]),
    (f'{MV}/6_uzay.mp4', 9.3, 11.8, []),
    (f'{MV}/2_harita.mp4', 0.0, 1.6, []),
    (f'{MV}/7_kis.mp4', 23.8, 26.9, [(0.6, 'ovgu_garden', 1.0)]),
    (f'{MV2}/s1_c.mp4', 0.3, 3.8, [(0.5, 'kazandin', 0.9), (1.0, 'yildiz_1', 0.7), (1.4, 'yildiz_2', 0.7), (1.8, 'yildiz_3', 0.7), (2.4, 'ovgu_level', 1.0)]),
    (f'{MV}/9_gunluk.mp4', 5.9, 8.6, [(0.9, 'yildiz_3', 0.8)]),
]
KART_SURE = 3.6
gir, fil, sesler = [], [], []
t = 0.0
for i, (f, a, b, ss) in enumerate(PARCALAR):
    gir += ['-ss', f'{a}', '-t', f'{b - a}', '-i', f]
    fil.append(f'[{i}:v]fps=30,scale=1080:2400,setsar=1,split[a{i}][b{i}];'
               f'[a{i}]crop=1080:1920:0:240,boxblur=30:3,eq=brightness=-0.04[z{i}];'
               f'[b{i}]scale=864:1920[o{i}];[z{i}][o{i}]overlay=108:0,setpts=PTS-STARTPTS[v{i}]')
    for (s, ad, d) in ss:
        sesler.append((t + s, ad, d))
    t += b - a
k = len(PARCALAR)
gir += ['-loop', '1', '-t', f'{KART_SURE}', '-i', KART]
fil.append(f'[{k}:v]fps=30,scale=1080:1920,setsar=1,zoompan=z=\'1+0.0006*on\':d=1:s=1080x1920:fps=30,fade=t=in:st=0:d=0.4:color=white,setpts=PTS-STARTPTS[v{k}]')
sesler.append((t + 0.2, 'yildiz_3', 0.8))
toplam = t + KART_SURE
fil.append(''.join(f'[v{i}]' for i in range(k + 1)) + f'concat=n={k + 1}:v=1:a=0,format=yuv420p[v]')
# Ses: müzik + olay sesleri
m = k + 1
gir += ['-i', os.path.join(O, 'assets', 'muzik', 'oyun.m4a')]
fil.append(f'[{m}:a]atrim=0:{toplam},volume=0.55,afade=t=in:d=0.3,afade=t=out:st={toplam - 1.6}:d=1.6,aformat=sample_rates=48000:channel_layouts=stereo[mz]')
etk = []
for j, (s, ad, d) in enumerate(sesler):
    gir += ['-i', os.path.join(O, 'assets', 'ses', ad + '.wav')]
    n = m + 1 + j
    fil.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={d},adelay={int(s * 1000)}|{int(s * 1000)}[e{j}]')
    etk.append(f'[e{j}]')
fil.append('[mz]' + ''.join(etk) + f'amix=inputs={len(etk) + 1}:normalize=0:duration=first,alimiter=limit=0.9[a]')
cmd = ['ffmpeg', '-v', 'error', '-y', *gir, '-filter_complex', ';'.join(fil), '-map', '[v]', '-map', '[a]',
       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', CIK]
subprocess.run(cmd, check=True)
print('sure', round(toplam, 2))
