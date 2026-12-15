# Prism Orchard — sanat kitabı (tasarım dili)

15 Aralık 2026, Murat'ın isteğiyle. ElevenLabs'teki "Prism Orchard" marka kiti bu dosyanın aynısıdır.
Kitin kimliği: aşağıda "ElevenLabs" bölümünde. Her yeni PNG bu kit + onaylı örnek resimlerle üretilir.

## İlke
Oyun öncelikle GÖRENLERİ hedefler (TASARIM İLKESİ, CLAUDE.md). Bütün resimler tek bir sanatçının elinden çıkmış gibi görünmeli:
Candy Crush ölçüsünde parlak, sevimli, okunaklı bir bahçe dünyası. Hedef tarz "kristal meyveler": tombul, cam gibi parlak, yüzlü meyveler.

## Ölçülen renkler (onaylı meyve PNG'lerinden, k-ortalama)
| Meyve | Ana | Gölge/ikinci | Parıltı | Koddaki renk / koyu |
|---|---|---|---|---|
| Çilek | #d12620 | #6c9b1a (yaprak) | #efae90 | #ff3b4e / #a3122a |
| Limon | #fbd72e | #e0a10c | #fbed98 | #ffd21f / #b98a00 |
| Üzüm | #7a3d8f | #451b56 | #d7b7d8 | #a24dff / #5a1fa8 |
| Portakal | #fb9915 | #df580c | #f2c269 | #ff8a1f / #b8540a |
| Elma | #afd031 | #63951a | #dfeca4 | #7ed321 / #3f7d0f |
| Erik | #465c9d | #262f5f | #b0b6d8 | #4263eb / #1c2f8a |

Bahçe ve arayüz (sahne.js, Oyun.js): gök #74c8ff → #dff5ff, güneş #ffe14d, tepe #a6e08e / #c9f0a6, ağaç tacı #5fbf57,
çiçek pembe #ff9cc6, tahta çerçevesi ahşap #c27a3a / kenar #9c5a24, tahta içi krem #f6d7a0, panel krem #fffdf0 / bal #ffe066.
Gece bölümleri: gök #1c2559 → #6a5fa8, ay #fff4c2, gece tepesi #2f4d6b (tahta yine açık renk kalır).

## Kurallar (hepsi)
- Boyalı 3B oyun varlığı, yumuşak stüdyo ışığı; ana ışık SOL ÜSTTEN, yumuşak ortam gölgesi, kenarda ince parlak çizgi.
- Cam/şeker parlaklığı: büyük yumuşak beyaz parıltı sol üstte, hafif yarı saydamlık; plastik oyuncak değil, "kristal şeker".
- Doygun ama temiz renkler; çamurlu, gri, kirli ton yok.
- Resimlerde YAZI, harf, rakam, logo, arayüz, insan yok (yazı/sayı hep kodla).
- Korkutucu, karanlık, gerçekçi fotoğraf, düz vektör, kalın siyah dış çizgi yok.

## Taşlar (meyve, engel, nesne) — 256 px, şeffaf zemin
- Tek nesne, tam şeffaf zemin, ortada, kareyi ~%85 doldurur, kenarda boşluk; önden, hafif yukarıdan.
- 48 px'te bile ne olduğu okunmalı: sade siluet, az ayrıntı.
- Yüz YALNIZ meyvelerde ve canlılarda (kurbağa, civciv, sincap, tavuk, ayı…): iki iri parlak siyah göz (beyaz ışık noktası), küçük gülümseme.
  Buz, kasa, kar, fıçı, sis, kafes gibi engellerde yüz yok.
- Engelin ana rengi 6 meyve renginden biri OLMAMALI (karışmasın); renge bağlı nesneler (renkli kristal, renkli kapı, boya kovası) hariç.
- Örtü engelleri (buz, sarmaşık, ağ, kafes, sis) meyvenin ÜSTÜNE biner: ortası yarı saydam ya da seyrek, meyve altından görünür (sis hariç: opak).
- Zemin katmanları (kar, bal, kum, reçel, bataklık) kare biçiminde, kenardan kenara, kenarları yumuşak.

## Sahneler (arka planlar) — 9:16, 2K
- Aydınlık masal kitabı bahçesi: yumuşak tepeler, yuvarlak ağaçlar, çiçekler, açık gök. Gece bölümleri koyu mavi-mor, hiç saf siyah yok.
- Tahta ekranın ortasını kaplar: orta alan sakin ve az ayrıntılı, önemli şeyler üst ve alt bantta. Tablette yanlar kesilir: kenara önemli şey koyma.
- Her bölüm sahnesi kendi temasını taşır (kış, uzay, göl, değirmen…) ama aynı ışık ve aynı tombul biçim dili.

## Arayüz (çerçeve, düğme, panel, simge)
- Önden, perspektifsiz; ahşap/bal/krem; yuvarlak köşeler; hafif kabartma; şeffaf zemin.
- Güçlendirici simgeleri (çekiç, karıştır, +3) tek nesne gibi, taşlarla aynı parlaklıkta.

## ElevenLabs
- Marka kiti: "Prism Orchard", kimlik 9SXtWKiOce6awPZueDP8 (3 palet, 4 kural grubu, 6 örnek meyve, Miranda sesi). Model bytedance-seedream-5.5, şeffaf zemin, taş başına ~98 kredi.
- Onaylı örnek resimler: assets/meyve/*.png (6 meyve). Yeni bir tür onaylanınca kite örnek olarak eklenir.
- Marka sesi: övgü seslendirmesi "Miranda" (PoHUWWWMHFrA8z7Q88pu).

## İstem kalıbı (İngilizce yazılır)
"Cute glossy 3D game tile of <NESNE> for a bright fruit-garden match-3 game, crystal-candy look, chubby rounded shape,
soft studio light from upper left, large soft white highlight, clean saturated colors, centered, isolated on transparent background,
no text" + yüzlü ise "simple cute face: two big glossy black eyes with white highlights, small smile".
