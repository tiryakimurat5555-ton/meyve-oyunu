# Prism Orchard — Ses Kitabı (ses tasarım dili)

17 Aralık 2026, Murat: "PNG'de olduğu gibi ses tasarım dili oluştur, bütün sesleri buna göre baştan sona ürettir. Kulak tırmalayan ses istemiyorum."
Oyun görenlere göre tasarlanır; seslerde ekran okuyucu için ayrı bir şey yoktur, sesler her oyuncu için aynıdır.
Her yeni ses bu kitaba uyar. Kitaba uymayan ses oyuna girmez.

## 1. Tek cümlede

**"Keçe tokmakla çalınan ahşap ve yumuşak cam; sıcak, yuvarlak, sakin bir bahçe."**
Sesler parlak ama tiz değil, canlı ama sert değil. Kulakta çınlamaz, kulağı yormaz; saatlerce oynanınca da rahatsız etmez.

## 2. Ses paleti (yalnız bunlar)

| Aile | Ne için | Örnek |
|---|---|---|
| Ahşap vurmalı | meyveler, tıklar, sayaçlar | keçe tokmaklı marimba, kalimba, tahta boncuk, küçük tahta kutu |
| Yumuşak cam | parıltı, özel parça, yıldız | keçe tokmakla vurulmuş cam kâse, uzaktan rüzgâr çanı, yumuşak celesta |
| Telli çekme | ödül, açılış, tamamlama | arp, yumuşak gitar çekmesi, müzik kutusu |
| Nefes / hava | geçiş, rüzgâr, sihir | yumuşak hava süzülmesi, kumaş hışırtısı |
| Doğa | engeller ve bahçe nesneleri | yaprak, toprak, su damlası, kuş/civciv (yumuşak), tahta gıcırtısı |
| Sevimli nesneler | mekanikler | oyuncak tren, mantar "pop", balon, yumuşak tahta bloklar |

## 3. Yasaklar (kulak tırmalayan her şey)

- Tiz çınlama: 5 kHz üstünde baskın enerji, ince cam "ping", ıslık, metal çan uzun çınlaması.
- Metal tıngırtı, zil, alarm, buzzer, siren, dijital bip.
- Sert vuruş: şaklama, tokat, kırbaç, keskin kırılma, sert cam patlaması.
- Gürültü: cızırtı, hışırtı fırtınası, beyaz gürültü patlaması, uzun uğultu.
- Korkutucu ya da ağlak ses, kahkaha, insan sesi (övgü sesleri dışında).
- Uyumsuz notalar: minör, gerilimli akor, kulağı rahatsız eden aralık.

## 4. Müzik kuralı

- Bütün tonlu sesler **Do majör pentatonik** dizidedir: Do, Re, Mi, Sol, La. Böylece aynı anda çalan iki ses asla çatışmaz.
- Meyve sesleri Do4–La5 arasında (çok tiz değil).
- Zincir sesleri (zincir_1–6) ve yıldızlar (yildiz_1–3) tek bir ana notadan pentatonik merdivenle türetilir: zincir büyüdükçe yükselir.
- Kazanma: Do majör, yukarı çıkan kısa ezgi. Kaybetme: yumuşak, aşağı inen (La–Sol–Mi), üzgün değil "olsun, tekrar dene".
- Perde promptta istenir ("in C major pentatonic"); işlemede otomatik perde düzeltmesi YOK (17 Aralık ilk set). Zincir ve yıldız notaları pling'den tam yarım ton adımlarıyla türetilir.

## 5. Zarf ve süre

- Atak yumuşak: en az 5 ms içeri süzülme, ani patlama yok.
- Kuyruk kısa ve temiz; sondaki çınlama kesilip yumuşakça söner.

| Sınıf | Süre | Örnek |
|---|---|---|
| ui | 0,1–0,3 sn | düğme, seçim, takas |
| meyve | 0,3–0,6 sn | meyve patlaması, engel vuruşu |
| nesne | 0,4–1,0 sn | mekanik olayları |
| ozel | 0,8–1,5 sn | çizgili, bomba, gökkuşağı, özel parça oluşması |
| buyuk | 1,5–3 sn | kazanma, kaybetme, şenlik, açılış |

## 6. Frekans ve ses düzeyi

- Enerji 150 Hz–4 kHz arasında toplanır. İşlemede: 80 Hz altı kesilir, 5 kHz üstüne −6 dB raf, 9 kHz alçak geçiren.
- Ses düzeyi hiyerarşisi (LUFS): ui −24, meyve −20, nesne −19, ozel −17, buyuk −15, övgü −16.
  Küçük ve sık sesler kısık, seyrek ve önemli sesler daha dolgun; hiçbir ses ötekini ezmez.
- Mono dosya; meyve sesleri sütuna göre hafif sola/sağa konumlanır (±%30), yalnız mekân hissi için.

## 7. Prompt şablonu (ElevenLabs Sound Effects v3)

`<ne olduğu>, <çalgı / doku>, soft felt mallet, warm and mellow, gentle attack, no harsh high frequencies, close-mic, short`

- "bright", "crisp", "sharp", "high pitch", "ping", "metallic", "shatter" kelimeleri KULLANILMAZ.
- Kırılma sesleri bile "soft muffled", "gentle crumble", "rounded" ile yazılır.
- Bir prompt = tek ses (katmanlar ayrı üretilir, işlemede birleştirilir).

## 8. Seçim (her ses 4 deneme)

Dört denemeden en iyisi ölçümle seçilir (araclar/ses-sec.py):
1. 5 kHz üstü enerji oranı en düşük (en çok %8).
2. Tepe/ortalama (crest) en çok 18 dB: sert atak yok.
3. Süre sınıfına uygun, içinde sessiz boşluk yok.
4. Spektral ağırlık merkezi düşük olan tercih edilir (sıcak ses).
Hiçbiri uymazsa prompt yumuşatılıp yeniden üretilir.

## 9. İşleme zinciri (araclar/ses-isle2.py)

kırp → 80 Hz yüksek geçiren → 5 kHz raf −6 dB → 9 kHz alçak geçiren → (tonluysa) pentatonik perde düzeltmesi →
5 ms içeri süzülme + yumuşak çıkış → sınıf LUFS'üne eşitleme → tepe −3 dB sınırı → 44,1 kHz mono wav.

## 10. Adlandırma

Dosya adı = oyundaki olay adı (assets/ses/<ad>.wav). Liste ve promptlar: araclar/ses-listesi.json.

## Seçim ve kalite (17 Aralık 2026 eki)

- Aday seçiminde ÖNCE ses düzeyi kapısı: özgün dosyanın tepesi −30 dB'den alçaksa aday ELENİR (ElevenLabs bazen neredeyse boş ses üretiyor; tiz ölçütü bunları "en yumuşak" sanıp seçiyordu: ilk sette seçim, çekiç, fındık, balon uçma, geçersiz hamle, limon böyle çıkmıştı).
- KAYIPSIZ YOL: ElevenLabs'in ürettiği özgün mp3 (128 kbps) olduğu gibi indirilir (üretimin preview_url'si özgün baytlardır; sandbox/varlık önizlemesi YENİDEN sıkıştırır, kullanma), işlem `araclar/sesleri-kayipsiz.py` ile yerelde yapılır, oyuna 16 bit 44,1 kHz WAV girer. Araya ikinci bir mp3 adımı girmez.
- Ses yüksekliği BS.1770 (100 ms blok, 75 ms adım, −70/−10 kapı), sınıf hedefleri yukarıdaki gibi.

## v2 (17 Aralık 2026, Murat: "çok basit geliyor, modern oyun havası yok") — BU BÖLÜM ÖNCEKİLERİN ÜSTÜNDEDİR
İlk kitap fazla boğuktu. Yeni ilkeler:
- PARILTI AÇIK: 9 kHz kesimi ve 5 kHz'lik sabit kısma kalktı (yalnız 15,5 kHz yumuşak üst sınır). Tiz batma, 3-8 kHz bandındaki ani tepelerin
  3:1 sıkıştırılmasıyla (dinamik yumuşatma) önlenir. Gürültü dokulu seslerde (8 kHz üstü enerji >%6) üst sınır 10 kHz.
- MEKÂN: her sese sınıfına göre kısa sıcak yankı (iki kanal ayrı → stereo genişlik): ui 0,25 sn %7, meyve 0,55 sn %13, nesne 0,75 sn %15, özel 1,1 sn %19, büyük 1,5 sn %22.
  Mekanik sesleri (nesne) boyut için tek kanal; ötekiler stereo. Tepe ≤ -1,5 dB.
- KATMANLAR (araclar/ses-katman.txt): modern oyunlardaki gibi önemli anlar birden çok sesten kurulur: pop (her meyve eşleşmesi), vın (takas, çizgili, karıştır),
  darbe (bomba, çekiç, kasa), parıltı (özel parça, gökkuşağı, pling → zincir/yıldız notaları, sipariş, sandık, açılış), kristal (buz), tık (düğmeler).
  Kazanma ve kaybetme ezgileri yeni (katman_tada / katman_kayip 'yerine').
- HER ÇALIŞTA DEĞİŞİM (oyun/ses.js degisim): meyve sesleri ±0,35 yarım ton, öteki efektler ±1 yarım ton, düzey %85-100; ezgili sesler yalnız düzey.
- MÜZİK: assets/muzik/menu.m4a (99 BPM, pizzikato, marimba, glockenspiel, flüt) ve oyun.m4a (96 BPM, kalimba, ukulele, fırçalı davul, celesta);
  ElevenLabs eleven_music_v2_5, 2'şer deneme; araclar/muzik-dongu.py vuruşa göre dikişsiz döngü (2 vuruşluk eşit güç geçişi), AAC 192 kbps.
  Oyunda %50 düzeyde; kazanma/kaybetme/açılış ezgisinde kısılır; Ayarlar'da Müzik anahtarı.
