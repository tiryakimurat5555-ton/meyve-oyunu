# Bahtiyar'a verilecek ses isteği metni (25 Aralık 2026, Murat: "ses efektleri, müzikler çok çocuksu duruyor"). python3 araclar/ses-istegi.py <çıktı.txt>
import json, re, sys
L = json.load(open('araclar/ses-listesi.json')); L = L if isinstance(L, list) else [dict(ad=k, **v) for k, v in L.items()]
P = {x['ad']: x['prompt'] for x in L}
SON = 'Modern premium mobile puzzle game, elegant and mature, rich detail, clean studio quality, no music, no voice, not childish'
ONCE = [
 ('meyve_cilek','çilek patlaması',.5,'Satisfying juicy crystal pop with a clear glass tone, note C5, tight soft bass thump underneath'),
 ('meyve_limon','limon patlaması',.5,'Satisfying juicy crystal pop with a clear glass tone, note E5, tight soft bass thump underneath'),
 ('meyve_uzum','üzüm patlaması',.5,'Satisfying cluster of three tiny crystal pops, note D5, tight soft bass thump underneath'),
 ('meyve_portakal','portakal patlaması',.5,'Satisfying juicy crystal pop, fuller body, note G4, tight soft bass thump underneath'),
 ('meyve_elma','elma patlaması',.5,'Satisfying crisp juicy crystal pop, note A4, tight soft bass thump underneath'),
 ('meyve_erik','erik patlaması',.5,'Satisfying deep crystal pop, note D4, tight soft bass thump underneath'),
 ('takas','iki meyvenin yer değiştirmesi',.25,'Quick smooth silky swipe, subtle and precise'),
 ('secim','meyveye dokunma',.15,'Very short refined glass tap, subtle'),
 ('gecersiz','olmayan hamle',.3,'Short low muted thud, polite and discreet'),
 ('dugme','düğmeye basma',.2,'Short premium interface click, soft glass and velvet, confident'),
 ('dugme_geri','geri ve kapat düğmesi',.2,'Short premium interface click, slightly lower and softer'),
 ('pling','zincir ve yıldız notası; ötekileri bundan türetiyoruz',1.5,'Single pure crystal glass note C5 with warm felt piano layered, long clean tail, exactly in tune'),
 ('ozel_olustu','özel meyve oluşması',1.0,'Energy gathering and locking into a crystal, rising shimmer ending in a solid soft impact'),
 ('cizgi','çizgili meyvenin satırı temizlemesi',.9,'Powerful clean light beam sweeping across, airy with deep bass body, crystal tail'),
 ('bomba','bomba meyve',1.2,'Deep cinematic soft explosion, punchy sub bass, crystal fragments falling, controlled not harsh'),
 ('gokkusagi','gökkuşağı meyvesi',1.6,'Majestic wave of light, layered crystal chords swelling with deep bass and sparkling tail'),
 ('karistir','tahtayı karıştırma',1.0,'Smooth whirl of crystals moving in a circle, elegant whoosh'),
 ('cekic','çekiç güçlendiricisi',.6,'Solid weighty hammer impact on crystal, tight and satisfying'),
 ('buz','buzun kırılması',.6,'Realistic ice cracking and breaking, detailed, short'),
 ('kasa_vur','kasaya vurma',.4,'Realistic solid knock on a wooden crate, weighty'),
 ('kasa_kir','kasanın kırılması',.8,'Realistic wooden crate breaking, weighty and detailed'),
 ('kazandin','seviyeyi kazanma ezgisi',3.5,'MUSIC: Short triumphant elegant victory, warm felt piano, soft strings and crystal chords in C major, emotional and uplifting, clear ending'),
 ('kaybettin','seviyeyi kaybetme ezgisi',3.0,'MUSIC: Short reflective ending, felt piano and soft pad, falling notes A G E, calm and hopeful, clear ending'),
 ('acilis','oyun açılış ezgisi',3.0,'MUSIC: Short elegant logo reveal, deep soft swell opening into a bright crystal and piano chord in C major'),
 ('prism_bildirim','telefona gelen bildirim sesi',1.5,'Two or three refined crystal and felt piano notes rising, C major, recognisable, gentle, short'),
]
SOZ = [('ovgu_nice','Nice!'),('ovgu_great','Great!'),('ovgu_amazing','Amazing!'),('ovgu_fantastic','Fantastic!'),('ovgu_garden','Garden Party!'),('ovgu_level','Level complete!')]
def yeni(p):
    p = re.sub(r',?\s*(soft felt mallet|warm and (soft|mellow)|gentle( attack)?|no harsh high frequencies|no harsh noise|close-mic|short|not annoying|not scary|friendly|calm)(?=,|$)', '', p)
    p = re.sub(r'\b(cute|cheerful|playful|friendly|toy|tiny|gentle|gently|softly|soft|little|sweet)\b\s*', '', p, flags=re.I)
    p = re.sub(r'\bmarimba\b|\bharp\b|\bcelesta\b', 'crystal', p); p = re.sub(r'\b(and|a|with|with a) *(?=,|$)', '', p)
    p = re.sub(r'\ba (?=[aeio])', 'an ', re.sub(r'\s+', ' ', p)).strip(' ,'); p = p.replace(' ,', ',').replace(', and low', ', low'); return p[0].upper() + p[1:]
o = []; y = o.append
y('PRISM ORCHARD SES İSTEĞİ'); y(''); y('Bu metin oyunun yeni sesleri içindir. Şimdiki sesler fazla çocuksu bulundu.'); y('Yeni hava: yetişkinlere de hitap eden, şık, modern ve kaliteli bir bulmaca oyunu.'); y('')
y('GENEL KURALLAR'); y('')
for s in ['Oyuncak sesi olmasın. Marimba, kalimba, ukulele, ksilofon, glockenspiel, müzik kutusu ve çizgi film sesi kullanılmasın.','Kullanılacak malzeme: kristal ve cam, yumuşak piyano, sıcak synth, derin ve yumuşak bas, yaylılar, gerçek doğa sesleri.','Kulağı tırmalayan tiz çınlama ve sert gürültü olmasın.','Notalı sesler Do majör olsun: Do, Re, Mi, Sol, La.','Her ses ayrı bir dosya olsun. Dosya adı aşağıdaki adın aynısı olsun, örneğin bomba.wav.','WAV en iyisi. Olmuyorsa MP3 de olur.','Sesin başında boşluk olmasın. Kısa seslerde arkada müzik ve insan sesi olmasın.','Süreler yaklaşıktır, biraz uzun gelirse ben keserim.','Sesler yapay zekaya özgün olarak ürettirilsin. Başka oyunlardan ya da şarkılardan alınmış ses olmasın.']: y('- ' + s)
y(''); y('Her sesin altındaki İngilizce satır yapay zekaya olduğu gibi verilebilir.'); y(''); y('')
y('BİRİNCİ KISIM: MÜZİKLER, 2 PARÇA'); y('')
y('1. muzik_menu: ana ekran ve harita müziği, 1,5 ile 2 dakika'); y('Instrumental background music for a premium mobile puzzle game menu. Warm felt piano melody, soft analog synth pads, light strings, crystal textures, deep gentle bass, slow modern beat. 85 BPM, C major. Elegant, relaxing, a little magical, for adults. No vocals, no marimba, no ukulele, no xylophone, no toy sounds. Steady energy from start to end, no intro, no fade out, so it can loop.'); y('')
y('2. muzik_oyun: seviye oynanırken çalan müzik, 1,5 ile 2 dakika'); y('Instrumental background music for playing a premium mobile match puzzle game. Smooth downtempo electronic groove, muted electric piano, soft plucked synth, crystal accents, round bass, light modern drums. 95 BPM, C major. Focused, flowing, stylish, not distracting, for adults. No vocals, no marimba, no ukulele, no xylophone, no toy sounds. Steady energy from start to end, no intro, no fade out, so it can loop.'); y(''); y('')
y(f'İKİNCİ KISIM: EN ÇOK DUYULAN SESLER, {len(ONCE)} SES'); y(''); y('Önce bunlar yapılsın. Oyunun havasını bunlar belirliyor.'); y('')
for i, (a, t, s, p) in enumerate(ONCE, 1):
    m = p.startswith('MUSIC: '); y(f"{i}. {a}: {t}, {str(s).replace('.', ',')} saniye"); y(p[7:] + '. No vocals, not childish.' if m else f'{p}. {SON}.'); y('')
y(''); y('ÜÇÜNCÜ KISIM: ÖVGÜ SESLERİ, 6 SES'); y(''); y('Aynı kişi söylesin. Sakin, sıcak ve kendinden emin bir yetişkin kadın sesi olsun; çocuk ya da çizgi film sesi olmasın.'); y('')
for i, (a, s) in enumerate(SOZ, 1): y(f'{i}. {a}: "{s}"')
K = [x['ad'] for x in L if x['ad'] not in {z[0] for z in ONCE}]
y(''); y(''); y(f'DÖRDÜNCÜ KISIM: ÖTEKİ SESLER, {len(K)} SES'); y(''); y('Bunlar ileriki seviyelerde çıkan nesnelerin sesleri. İlk üç kısım beğenilirse yapılır. Her biri yaklaşık 1 saniye.'); y(f'Her birinin sonuna şunu ekleyin: {SON}, 1 second.'); y('')
for i, a in enumerate(K, 1): y(f'{i}. {a}: {yeni(P[a])}.')
open(sys.argv[1], 'w').write('\n'.join(o) + '\n'); print(len(ONCE), len(K))
