# meyve-oyunu — çalışma notları

Murat'ın meyve temalı 3'lü eşleştirme oyunu (Kasım 2026). Global ad "Prism Orchard" (26 Kasım, Murat). Paket adı com.murat5561.prismorchard (Android + iOS; imza com.murat5561 kalsın, Murat). Expo slug meyve-oyunu kalır
(adaylar: Prism Orchard, Glimmer Grove, Glintberry; "Crystal …" adları dolu).

## TASARIM İLKESİ (15 Aralık 2026, Murat; HER İŞTEN ÖNCE)
OYUN ÖNCELİKLE GÖRENLERİ HEDEFLER. Görsellik, yapı ve tasarım her zaman gören oyuncuya göre kurulur (Candy Crush tarzı zengin harita, animasyon,
efekt, renk). Ekran okuyucuyla da tam oynanabilir olmalı, ama VoiceOver kolaylığı uğruna görüntüden ödün verilmez: önce gören oyuncu için tasarla,
sonra VoiceOver'ı aynı ekranın üstüne bağla (etiket, gruplama, gizleme). Örnek: haritada kilitli bölümler taşlarıyla tam çizilir, VO'da tek öğe.
GALAKTİK KURALLARIYLA DEĞERLENDİRME (17 Aralık, Murat): ekran okuyucu açık diye animasyon, efekt, ses ya da görsel KAPATILMAZ/KISALTILMAZ; VO kullanan da aynı oyunu görür,
yalnız etiket/duyuru eklenir. Tek istisna telefonun kendi "hareketi azalt" ayarı.

## GÖRSEL TUTARLILIK KURALLARI (20 Aralık 2026, Murat: "ilerde ekleyebileceğimiz her şey için çalışma notlarında tut ki gözümüzden kaçmasın; görme engelli olduğum için göremem")
Murat ekranı göremez: BÜTÜN görsel tutarlılık denetimi BENDE. Her yeni ekran/kart/düğme/rozet şu kurallara uyar; teslimden önce web denemesinde ekran görüntüsü alıp
var olan bir ekranla (ana ekran, Ayarlar, seviye giriş kartı) YAN YANA karşılaştır, uymayanı düzelt, Murat'a ne farklı olduğunu söyle.
- KART BAŞLIĞI: her kart `<GirisKart baslik={...}>` ile → pembe saten kurdele (gorsel.js KurdeleBaslik, kartın üstüne taşar, kart 40 px aşağı iner; uzun yazıda 25/21 px).
  Kart içine düz `<Text style={st.kartBaslik}>` başlık YAZMA. (Ayarlar ve Dil KurdeleBaslik'i doğrudan kullanıyor, görünüm aynı.)
- DÜĞMELER: asıl iş yeşil şeker `SekerDugme` (tur 'yesil'), ikincil iş tahta hap (tur 'tahta'); yuvarlak simge düğmesi `TahtaDaire`. Düz renkli/beyaz RN düğmesi yok.
- KUTU / ROZET: krem tahta çerçeve `PanoArka` (öne çıkacaksa tur "altin"). Beyaz yarı saydam yuvarlak köşeli kutu YOK (20 Aralık can rozeti böyleydi, düzeltildi).
- SİMGELER: görünen her simge PNG (ARAYUZ_RESIM / NESNE_RESIM); emoji yalnız kodla çizim yedeğinde. Yeni simge gerekirse ElevenLabs'ta marka kiti (9SXtWKiOce6awPZueDP8)
  + stil düğümüyle şeffaf sayfa üret, kes (beyaz zemin gelirse renk farkı maskesi), assets/arayuz'a koy.
- SEÇİLMİŞ PARÇALAR (22 Aralık 2026 tasarım denetimi; yenisini çizme, bunları kullan): Kapat / Vazgeç / Geri HER kartta tahta düğme (yeşil yalnız ilerleten iş; silme gibi tehlikeli onayda
  yeşil = Vazgeç). Kart genişliği tek: kartGenislik(EG) (GirisKart kendisi verir). Başlıklar cümle düzeni ("Bulut kaydı", "Bulut Kaydı" değil). Güçlendirici dairesi GucDaire (altın kenarlı), menü
  düğmesi TahtaDaire. Kaç tane rozeti SayiRozet (krem). Ödül adedi "×1" biçimi, süre "30 dk". Tanıtım / ödül kutusu PanoArka altın. Bölüm adı arayuz.js BolumAdi (tahta hap). Hata / uyarı yazısı
  st.kartUyari (kırmızı), ikincil bilgi st.kartAlt (#8f6b48). Kalp hep kristal (arayuz/kalp, kalp_sure, kalp_kirik, kalp_sonsuz). Tam sayfa başlığı <KurdeleBaslik sayfa>; krem afiş yalnız oyun logosu.
- YAZI: oy() ile PrismBahce; gövde kahve #5a2c0c, kurdele üstü beyaz + pembe gölge, yeşil düğme beyaz + yeşil gölge. Başlık iki satıra bölünmesin (numberOfLines 1 + küçülme).
- YERLEŞİM: kartlar ortalı; kısa ekranda (iPhone SE, EY<700) ScrollView + küçük resim; tablet/iPad'de yeşil düğme SekerDugme'nin onLayout ölçüsüyle (YesilArka'ya dokunma).
- VO: görsel kural VO için bozulmaz; etiket/gruplama üstüne eklenir (TASARIM İLKESİ).
BİLİNEN FARKLILIKLAR (giderilince sil): "Bot: Kapalı/Açık" beyaz hap (yalnız Murat'ın hesabında görünür).

## YOL HARİTASI (29 Kasım 2026, Murat; sıra değişmez, Murat "başla" demeden bir sonraki adıma geçme)
1. SEVİYELER: ÇİFT BÖLÜMLERİ BİTTİ (15 Aralık gece): 1280 bölüm, 12.800 seviye, 128 diyar (111-1280 çift/şenlik; kalite kurallarına uyan çiftler tükendi). Sonrası ancak yeni mekanikli elle bölümlerle. Bekleyen kararlar: karışık bölüm kuralı gevşesin mi
   (öneri: 8 yeni mekanikte 2 karışık); harita diyarlara bölündü (15 Aralık). 501-1100 telefonda denenmedi.
2. PNG VE SESLER (seviyeler bittikten sonra): DENEME SETİ YAPILDI (16 Aralık, Murat "Başla. Şeffaf pngler ürettirmeyi unutma"): ElevenLabs akışı xuolYFbLSNQzAcbrOA2v, stil referansı çilek; taşlar TEK SAYFADA 4x2 (16:9, 2K, background transparent; 4 varyasyondan 4.'sü seçildi, sayfa başı 151 kredi) → kesilip 256 px assets/tas/*.png (buz, kasa, kasa2, kar, fici, sis, tohum, harita_tas); buzun ortası kodla yarı saydam yapıldı (distanceTransform, iç alfa %34). Arka plan 9:16 opak (4'ten 3.'sü; 4.'sü tahta çizmişti) → assets/sahne/bolum01.jpg 1080x1912. İNDİRME: ortam elevenlabsusercontent'e erişemez; Deneme deposu `prism-gorsel` dalına adresler.txt ("ad url" satırları) gönder → iş akışı adaylar/*.png yazar. Kod: gorsel.js sonunda RESIMLI_TAS/TAS_RESIM/TasResmi, eski çizimler …Kod adıyla yedek; sahne.js ARKA_RESIM (resim varsa gök/tepe çizilmez, uçuşan parçacıklar kalır); HaritaEkrani Tas resimli (sayı ayrı mutlak katmanda). Murat'ın onayı + gören birinin bakışı bekleniyor; sonra toplu üretim. ARAYÜZ (16 Aralık, Murat "Başla"): aynı akıştan tek sayfa (arayuz_3) → assets/arayuz/: pano_krem_*/pano_altin_* (9 parça, köşe 72 px), dugme_sol/orta/sag (tahta hap), yuvarlak.png (güçlendirici zemini), ipucu/cekic/karistir/kum_saati (160 px). Kod: gorsel.js sonunda RESIMLI_ARAYUZ, ARAYUZ_RESIM, PanoArka (Kutu/HedefKutusu: krem, Hamle altın), DugmeArka (Geri); Oyun.js GucDugmesi `ad` ile simge resmi (+3 = kum saati). Yazılar kodda, VO etiketleri aynı. Web taklidinde Image stretch=fill, Text position relative. YAZISIZ ÜST BÖLÜM (16 Aralık, Murat "Yap"): Hedef yazısı ve güçlendirici adları kalktı (VO etiketleri aynı), "Hamle" yazısı kaldı; Puan = sayı + PuanCubugu (gorsel.js: bal oluk 3 parça cubuk_bos/cubuk_dolu, 3 yıldız sabit yerde (%30, %62, son; dolgu parça parça ölçekli): 1. hedef tamam, 2./3. seviye.yildiz eşikleri; Hedef simgesi tek hedefte 40, ikide 32 px; VO "Puan N, k yıldız"); Geri yerine tahta daire + duraklat simgesi → "Duraklatıldı" kartı (Devam et / geriAd, oynat/ev simgeleri; Oyun durakli state). Resimler sayfa cubuk_3 → yildiz_dolu/bos, tahta_daire, duraklat, oynat, ev. ANA EKRAN + HARİTA (16 Aralık, Murat "gereken her yere png, yazı gerekmeyen yerlerde yazıyı kaldır"): sayfa ana_4 → assets/arayuz/kilit, kalp, harita, sepet, disli, geri, onay (160 px), yesil_hap.png (yeşil şeker düğme TEK PARÇA 480x252; 3 parçalı uzatma telefonda dikiş gösterdi, Oyna düğmesi 236x110); opak 9:16 çayır (cayir_3) → assets/sahne/harita_cayir.jpg 1080x1912. Kod: gorsel.js Simge, YesilArka, TahtaDaire; arayuz.js GucSimge (kalp/çekiç/karıştır/kum saati resim), HaritaSimge, YuvarlakZemin = tahta daire. Ana ekran: alt düğme yazıları kalktı (simge: harita parşömeni, sepet, dişli), rozetler krem pano, Oyna yeşil şeker düğme. Harita: üst çubuk şeffaf, Geri = tahta daire + ok, "Harita" başlığı yalnız VO, Diyar seç = tahta daire + parşömen, diyar adı krem panoda, yıldız altın pano; bantlar, alt boşluk ve diyar düğmesi şeridi çayır resmi (alt alta, her ikincisi ters) + bölüm rengi %16 / gece koyu perde; kilitli taşta kilit resmi; önceki/sonraki diyar tahta hap "▲ 5. Diyar"; Diyar seç listesinde kilit/onay/yıldız resmi. KARTLAR + GÜNLÜK (16 Aralık): GirisKart krem pano (st.kartResim); gorsel.js SekerDugme (tur 'yesil' asıl iş: Başla/Devam/Sonraki/+5/Oyna, 'tahta' ikincil: Kapat/Vazgeç/Tekrar/ana ekran; simge ARAYUZ_RESIM adı) bütün kartlarda; seviye giriş kartında hedef cümlesi ve "N hamle" görünmez (simgeler yeter; VO 1 px öğe aynı cümleyi okur; puan hedefinde yazı kalır); bölüm ödülü emoji yerine resim. Sayfa gunluk_2 → sepet_kapali/acik, sandik_kapali/acik, parilti (256), ses/zil (128, Ayarlar satırları), raf_sol/orta/sag (sağ = sol aynası). arayuz.js Sepet/Sandik/Raf resimli (ResimliOdul, parlak = parıltı arkada); GunlukEkrani geri tahta daire, dolap/sayaç/not krem pano. HARİTA TEMALARI (16 Aralık, Murat "Başla"): her bölüm bandı temasının zemin resmiyle (yukarıdan bakış, kenarlar süslü, orta boş, alt alta döşenir): assets/sahne/harita_<tema>.jpg 1080x1912, temalar cayir, sonbahar, hasat, kis, tropik, kiraz, aksam, gece, kristal, orman, gol (yazısı silindi), kumsal, uzay, senlik; sahne.js tret artık `taban` yazar, haritaTemasi(bolum) (HARITA_TEMA elle 0-31; 16'dan türeyen göl, 29'dan türeyen şenlik); gorsel.js HARITA_ZEMIN {tema: [resim, ort. renk]}; HaritaEkrani CayirZemin tema alır, bölüm rengi perdesi yalnız çayırda; diyar düğmesi şeritleri ve alt boşluk komşu bandın temasında. 13 tema × 4 varyasyon ≈ 15,7 bin kredi. NESNE TAŞLARI (16 Aralık, Murat "Yap"): 7 şeffaf sayfa (4x2, nA-nG, sayfa başı 1208 kredi) → assets/nesne/*.png 256 px 8 bit palet (56 resim ~1 MB; en büyük parça tutulur, cv2 connectedComponents): can, salyangoz, sincap, findik, vagon, hayalet, kavanoz, yilan (baş), matruska, ampul0/1, sapka, robot, yumak, bomba, yapboz, mum0/1, tavuk, asma_kilit (web paketinde arayuz/kilit.png ile ad çakışmasın), saksagan, misir, basinc, pompa, tirtil, koza, karinca, ayi (uyuyan), fisek, labut, top, orumcek, ejderha, fidan0-3, kart (arka), miknatis, firildak, hy0-5 (çiftlik hayvanları), karadelik, paratoner, kt0-5 (kart yüzleri), bilardo, kapi. Kod: gorsel2.js RESIMLI_NESNE, NESNE_RESIM, Nesne, Rozet (sayı/yön sağ altta), resimliParca (YeniParca başında; null dönenler eski çizim: kapalı bölge, yılan gövdesi, prizma, dondurma, çamur, kömür, boru, kazan, boya, ayna); renk kodla (renk kapısı zemini, mıknatıs/hayvan halkası, mısır ısısı, paratoner parıltısı). Hedef simgeleri ik(e, ad) resimli. Web: 35 seviye tahtası, sayfa hatası yok. Telefonda denenmedi. ÖRTÜLER + KALAN ÇİZİMLER (16 Aralık, Murat "Devam"): 5 sayfa daha (nH-nL; H sayfası düzensiz çıktı, bileşenler elle kesildi) → assets/nesne'ye 39 resim (toplam 95): kurdele, kopuk, zincir, ag, atesb, balik, kostebek, tas_blok, lav_kare, cit (kapalı bölge), yilan2 (gövde), camur, komur/komur1, kazan, boru, kova, ayna (kullanılmadı: yön çizgisi kodla kalır), mantar, yumurta/yumurta1, civciv, kafes, anahtar, domino (yatayda 90° döner), kartopu, ist0/ist1, kovan, fener0/1, kurbaga, balon (tek renk), sarmasik, sandik_altin, kelebek, saat, un, kristal. NESNE_RESIM anahtarları camelCase (tas_blok → tasBlok). gorsel.js: Mantar/Kafes/SarmasikKatman, Yumurta, Civciv, Anahtar, Domino, Kartopu, Istiridye, Kovan, Fener, Kurbaga, Balon ve ikonları resimli sarmalayıcı (eskileri …Kod); gorsel2 EkKatman resimli dalı (ip yarn KODLA kaldı: resim meyveyi örtüyordu). Kodla kalanlar: ip, kristal kapak (renkli), su, prizma, dondurma, ayna, zemin katmanları (bal, kum, çiçek, mozaik…), bukalemun halesi. Sıradaki: sahne arka planları, can bitti paneli kalp, açılış/simge. KRİSTAL MEYVELER + ÖZEL PARÇALAR + ZEMİNLER (16 Aralık, Murat "Ürettir"): 6 meyve kristal tarzda yeniden (sayfa k2: yarı saydam cam gövde, kesik yüzler, prizma parıltısı, aynı yüz) → assets/meyve/*.png (eskiler git geçmişinde); YENİ STİL ÖRNEĞİ bu sayfa (üretim kimliği NMBpxrE3TCJsz3G1FelI; sonraki üretimlerde creative_add_flow_asset_node ile düğüm yap, eski çilek düğümü KzqJo815Iz63PA2ClGnK yerine onu bağla). Sayfa p1 + z2 → assets/zemin/: gokkusagi, cizgili (320x110, dikeyde 90° döner, stretch), halka (bomba, meyvenin ÜSTÜNDE döner, zIndex 2), kivilcim; zeminler bal, kum, kuru, recel, batak, pist, kaya1/2, toz, mozaik (renk kodla yarı saydam kare), yuva, nota (numara kodla). Kod: gorsel.js sonunda OZEL_RESIM + Cizgiler/BombaHale/GokkusagiKure (eskiler …Kod), gorsel2.js ZEMIN_RESIM + ZeminResim; kar zaten resimliydi. Web'de tintColor çalışmıyor (kullanma). Kodla kalanlar: ip, ayna, kristal kapak, prizma, dondurma, bukalemun halesi, yankı, gün/ay, kum saati karesi, başlıktaki ☀️/🌙. KÜÇÜK RESİMLER (16 Aralık, Murat "Yap"): yeni stil düğümü zT4jpjUFckp6uP8b6pF0 (kristal meyve sayfası) bağlandı; sayfa u2 → assets/nesne/gunes, ay, bulut, isik_kulesi, istasyon, karinca_yuvasi, olta, damla (NESNE_RESIM gunes, ay, bulut, isikKulesi, istasyon, karincaYuvasi, olta, damla); gorsel2 şerit emojileri (BulutSerit, IsikHatti, Ray, KarincaYolu, SelaleSerit, OltaSerit) ve GunAyZemin artık resim; GunesIkon/AyIkon resimli. Telefonda denenmedi. BÖLÜM ARKA PLANLARI (16 Aralık, Murat "Birer seçenek ile"): stil düğümü ViqKT09YPUueRTcJ1dxB (bolum01.jpg, GitHub raw'dan eklendi); 31 sahne birer üretim (9:16 2K, ~302 kredi; hepsi ilk denemede temiz) → assets/sahne/bolum02..bolum32.jpg 1080x1912 q80 (toplam ~5,8 MB); sahne.js ARKA_RESIM 0-31, türetilen sahneler (tret) `renk.taban` resmini kullanır. Sahne 32+ (33. bölüm ve sonrası, çift bölümleri) tabanın resmiyle. Sahnedeki kelebekler resimli (nesne/kelebek; kodla çizim telefonda duraklat simgesine benziyordu). Web: 6 seviye, sayfa hatası yok. KALP + LOGO + SİMGE (16 Aralık, Murat "Yap"): şeffaf sayfa (kalp_1) → assets/arayuz/kalp_kirik (kaybetme kartında, yalnız can harcanan seviyelerde), kalp_sure (CanYokPaneli can yokken; can varken kalp), logo_agac (400 px) + logo_afis (720x325): AnaEkran ResimliLogo (nefes alan kristal ağaç + afiş üstünde "Prism Orchard" başlığı, VO header). Uygulama simgesi assets/simge.png 1024 (opak, kristal çilek + limon + üzüm; simge_3), magaza/play/simge.png 512; Android uyarlanır simge: simge-arka.png (simge %74 + kenar yansıtmalı bulanık dolgu) + boş simge-on.png; açılış assets/acilis.png (ağaç) app.json splash #d6e8ff. SİMGE VE AÇILIŞ YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir (Murat'a sormadan derleme yok). KALAN ÇİZİMLER RESİMLİ (16 Aralık, Murat "Bunu yap"): sayfalar q2 (dondurma0-5 topları, kulah, prizma), r3 (kkapak0-5 renkli kristal kafes, buk_halka, bukalemun_bas), w3 (ayna_cubuk 320x137, yun, dev_cerceve, catlak1-3) → assets/nesne. gorsel2 resimliParca: PRIZMA (resim + renk noktaları kodla), DONDURMA (külah + toplar), AYNA_T (çubuk ±45°); EkKatman 'ip' → yun (opak 0,78), /^kr\d/ → kkapak<renk> (eski startsWith('kr') karınca 'krn'yi de yakalıyordu); DevMeyve altın çerçeve + çatlak resmi + krem rozet; gorsel.js BukalemunHale halka + bukalemun başı; Oyun.js başlıkta ☀️/🌙 yerine GunesIkon/AyIkon. Web: 8 seviye, sayfa hatası yok. Kodla kalan yalnız ateşli/rozet gibi küçük yazılar. GÖREN OYUNU GİBİ SON DOKUNUŞLAR (16 Aralık, Murat "İkisini de yap"): Oyun.js TanitimKutusu (YENİ! kurdelesi + zıplayan büyük mekanik resmi TANITIM_RESIM[yeni] + başlık + yalnız ilk cümle; VO tam metni okur; çift bölümünde tanitim.yeniler = iki bölümün yeni anahtarı (seviyeKaynagi bolumYenisi), iki resim arasında +); HaritaEkrani DiyarSecici satırlarında sahne küçük resmi (sahne.js sahneResmi, kilitliyse koyu perde) + krem satır; emoji hedef simgeleri resimli (gorsel2 ik artık 'z:<zemin>' ve {kaynak, donus} alır; DevIkon çerçeve+çilek, KelimeIkon ABC rozeti, ok/terazi tahta ok resmi); KarIkon kar taşı; başlıkta yerçekimi oku ve yasak renk resimli; sipariş özel simgeleri resim; ana ekranda bölüm adı tahta tabelada. AYARLAR (16 Aralık, Murat "görenlerin oyununda nasılsa öyle"): Paneller.js AyarlarPaneli resimli: tahta dairede yuvarlak simge anahtarları (ses, titresim; kapalıyken soluk + kırmızı çizgi; VO switch "Ses efektleri"), yan yana küçük tahta Destek (mailto tiryakimurat5555@gmail.com) / Gizlilik (GitHub Pages gizlilik.html) düğmeleri, yeşil Kapat, altta "Sürüm 1.0.0 · güncelleme tarihi" (app.json + Updates.createdAt). Sayfa ayar_4 → assets/arayuz/muzik (müzik gelince Müzik anahtarı), titresim, destek, gizlilik (160). Ses düzeyi kaydırıcısı ve hareketi azalt EKLENMEDİ (bu tür oyunlarda yok; hareket telefon ayarına uyuyor), ipucu süresi ayarı yok (Murat). ÇİZGİLİ MEYVELER (16 Aralık, Murat "nasıl gerekiyorsa"): Candy Crush gibi çizgiler meyvenin üstüne boyalı: assets/meyve/<ad>_satir.png (yatay) / _sutun.png (dikey), 4+4 sayfadan seçildi (model bazı meyveleri çizgisiz bırakıyordu; elma/erik ayrı 2x2 sayfa). gorsel.js MEYVELER[i].satir/.sutun, parça resmi p.ozel'e göre; üstteki eski şerit (Cizgiler) yalnız kodla çizimde, resimlide yerine CizgiParilti (köşede yanıp sönen kıvılcım). Hedef kutusunda tamamlanan hedef: HedefSayi → onay.png rozeti. OYUN YAZISI (16 Aralık, Murat; Lilita One indirmesine izin verdi): assets/font/PrismBahce.ttf = Lilita One (OFL, ayrılmış ad "Lilita" → yeniden adlandırıldı) + fontTools ile eklenen ş Ş ğ Ğ İ (Lilita'da yoktu; çengel cedilla'dan, nokta i'den, breve elle çizildi; betik oturumluktu); OFL.txt yanında. App.js useFonts (yüklenmezse sistem yazısı), gorsel.js OYUN_YAZI='PrismBahce' + oy(stil) (fontWeight normal) + kahve tonları (sayılar #5a2c0c, Seviye başlığı beyaz + kahve gölge). Web denemesi expo-font taklidi + @font-face. Ana ekran, harita, günlük ödül, paneller ve tabela da oy() ile (tek satırlık stillerde kahve renkler; logo beyaz + kahve gölge 48 px). TASARIM DİLİ KURULDU (15 Aralık, Murat): araclar/SANAT_KITABI.md + ElevenLabs marka kiti "Prism Orchard" (9SXtWKiOce6awPZueDP8; Galaktik'inki zfAFztm0cBhjD4ILTQtp). Her PNG bu kit + onaylı örneklerle; yeni onaylanan tür kite örnek eklenir. PNG LİSTESİ (15 Aralık): araclar/PNG_LISTESI.md, TOPLAM 364 (228 taş, 22 arayüz, 111 arka plan: 110 bölüm + ana ekran, 3 mağaza/açılış; 6 meyve hazır, sayılmadı). ~98 kredi/resim ≈ 36 bin kredi. bütün PNG'ler ELEVENLABS ile (2 Aralık 2026, Murat: model bytedance-seedream-5.5, şeffaf zemin;
   taş başına ~98 kredi; Creator planı aylık ~196 bin kredi, ~12'sinde yenilenir; sesler de aynı krediden; Higgsfield yedek) topluca (PNG PLANI aşağıda: ~90-100 taş + 20-30 ortak arka plan,
   1000 kredi içinde), bütün eksik sesler ElevenLabs ile topluca. SESLER YAPILDI (17 Aralık, aşağıda SES KİTABI).
3. REKLAM VE GİRİŞ (en son): GİRİŞ PLANI (16 Aralık 2026, Murat): ÜYELİK ŞART DEĞİL; oyuncu indirip hemen oynar (ilerleme telefonda), isterse Ayarlar'dan hesabını Google, Apple ya da FACEBOOK'a bağlar (bulut kaydı, telefon değişince ilerleme döner). Reklam geliri girişe bağlı değil. (Facebook 17 Aralık'ta plandan çıkarıldı; Apple/Google aşağıda BULUT KAYDI.) ödüllü reklam (AdMob; Galaktik'teki gibi ödülü sunucu verir: +5 hamle, can vb.), sunucu (aynı Cloudflare
   hesabında ayrı Worker), Apple ve Google ile giriş + bulut kaydı. Anahtarlar: Apple ASC anahtarı 2J7JQ64YXC (takım düzeyi) Apple ile girişi
   açıp profilleri kurmakta kullanılır; hesap silme için Sign in with Apple anahtarı muhtemelen Galaktik'le aynı gruptan paylaşılır (kurarken
   denetle). Google giriş kimlikleri pakete özel: AYRI Google Cloud projesinde yeni Android/iOS istemci kimliği (onay ekranında "Prism Orchard"
   yazsın), Murat konsolda oluşturur, adım adım bağlantılarla anlat. ANAHTARLAR YALNIZ ÖZEL Deneme DEPOSUNDA, bu açık depoya ASLA girmez.
   Mağaza formları (Veri güvenliği, gizlilik politikası, Uygulama erişimi, IARC reklam) o zaman güncellenir.
   DAVET PLANI (16 Aralık 2026, Murat "Ekle"): ödüllü arkadaş daveti, KOD YAZDIRMADAN linkle: davet düğmesi oyuncunun kendi bağlantısını paylaşır (mesajda kısa kod da yazılı).
   Android: Play bağlantısına `&referrer=<kod>`, oyun ilk açılışta Play Install Referrer ile okur (yerel modül → mağaza derlemesi). iPhone: bağlantı önce bizim sayfamıza gider,
   sayfa kodu panoya kopyalar + App Store'a yollar, oyun ilk açılışta panoyu okur (iOS "Yapıştırmaya izin ver" sorar; reddedilirse kod kaybolur). Tanınmazsa Ayarlar'da yedek kod alanı.
   Oyun kuruluysa bağlantı oyunu açar (universal link / şema). Ödülü SUNUCU verir (Galaktik davet.js kalıbı: arkadaş birkaç gün oynayınca ikisine de; aynı telefon/kurulum kimliği sayılmaz,
   davet sınırı). Ücretli tanıma hizmeti (Branch vb.) yok; Firebase Dynamic Links 2025'te kapandı. Facebook bağlanınca "Facebook arkadaşlarını davet et" + haritada arkadaşlar da düşünülebilir.
   Basit paylaşma düğmesi (ödülsüz) oyun mağazada herkese açılınca da eklenebilir.
   SUNUCU (16 Aralık 2026, Murat sordu): Galaktik'in Cloudflare hesabı ve Workers Paid aboneliği (hesap düzeyinde, ek ücret yok; kotalar paylaşılır) kullanılır, ama AYRI Worker + AYRI
   Durable Object (Galaktik'in koduna/dünya kaydına girmez; biri bozulsa öbürü etkilenmez). Adres: workers.dev bazı mobil operatörlerde engelli çıkmıştı (Galaktik, Kasım 2026),
   davet sayfası da orada olacağı için kendi alan adı önerildi (ya da galaktikimparatorluk.com alt alanı); Murat karar verecek.
   SUNUCU KURULDU (16 Aralık 2026, Murat "Bağla"; şimdilik ücretsiz adres, mağaza yayınına yakın kendi alan adı alınacak): https://prism-orchard.tiryakimurat5555.workers.dev
   Kod özel Deneme deposunun ORPHAN `prism-sunucu` dalında (prism-sunucu/wrangler.toml + src/index.js; Worker + SQLite Durable Object `Bahce` "dunya"). Dala gönderim
   (.github/workflows/prism-sunucu.yml) Cloudflare'e yükler + sağlık denetimi (Galaktik'e dokunmaz; Galaktik Workers Builds yalnız Deneme main). Uçlar: GET /saglik, POST /olay
   {i kimlik, p, v "sürüm/güncelleme", o:[{t a|b|k|y|c, n seviye, k kalan, y yıldız, e ek hamle, g güçlendirici, r neden hamle|saat|su|diger}]} (en çok 60), POST /hata {i,p,v,m,y},
   POST /okuma (X-Okuma = Deneme gizli/prism-okuma.txt; kodda yalnız SHA-256). Tablolar oyuncu, seviye_gun, oyuncu_seviye (ilk kazanca deneme), neden_gun, hata (en çok 300).
   OKUMA: bu ortam workers.dev'e ulaşamaz → prism-sunucu dalında oku/istek.txt'yi değiştirip gönder → prism-oku.yml özeti Deneme `prism-veri` dalına ozet.json yazar
   (oyuncu sayıları, huni (en az N. seviyeyi açan), seviyeler: başla/kazan/kaybet/çıkış/ek hamle/ort. kalan/yıldız/ilk kazanca deneme/takılan (3 gündür gelmeyen), günlük, hatalar).
   İstemci oyun/sunucu.js: kimlik 'meyve-kimlik-v1' (32 hex), kuyruk 'meyve-kuyruk-v1' (en çok 300, 50'lik partiler, 30 sn'de bir + seviye sonu + arka plan), hata yakalayıcı
   (ErrorUtils, oturumda en çok 10). App.js: açılış 'a', seviyeBasladi 'b', bitince 'k'/'y' (Oyun bitince kalan/ek/neden verir), geri/tekrar/sonraki ortada 'c'; BOT OYUNLARI SAYILMAZ.
   Web denemesinde (document var) hiçbir şey gönderilmez. Gizlilik sayfası güncellendi (isimsiz istatistik). PLAY VERİ GÜVENLİĞİ (16 Aralık, Murat "Veriyorum"): Deneme prism dalı
   magaza/play/prism_veri_guvenligi.csv (kullanıcı etkileşimi, çökme kaydı, cihaz kimliği; yalnız toplanır, analiz, şifreli; hesap yok PSL_ACM_NONE, silme DATA_DELETION_NO),
   play-islem.yml paket prismorchard iken VG ile bu dosyayı okur; `islem=veriGuvenligi paket=com.murat5561.prismorchard` KAYDEDILDI. DİKKAT: ilk denemede dal gönderimi reddedilmişti,
   iş akışı eski haliyle Galaktik'in formunu Prism'e yazdı; 3 dk sonra doğrusu üstüne yazıldı. Dala gönderdikten sonra git ls-remote ile doğrulamadan çalıştırma.

## SES KİTABI VE YENİ SESLER (17 Aralık 2026, Murat: "PNG'de olduğu gibi ses tasarım dili oluştur, bütün sesleri baştan sona ürettir, kulak tırmalayan ses istemiyorum, görme engelliler için ekleme yapma")
araclar/SES_KITABI.md: "keçe tokmaklı ahşap + yumuşak cam"; 5 kHz üstü yok, Do pentatonik, sınıflar ui/meyve/nesne/ozel/buyuk (süre ve LUFS hedefleri), prompt kalıbı, yasak sözcükler.
Ekran okuyucuya özel ses YOK (Murat). BÜTÜN SESLER YENİ (övgü seslendirmeleri ovgu_* ve sessiz hariç): 152 ses ElevenLabs eleven_text_to_sound_v3, akış yicfa4mDoSgcHg66xemZ,
her ses 2-3 aday (~12 kredi); seçim ElevenLabs sandbox'ında (5 kHz üstü enerji ×120 + tepe/ortalama + parlaklık + süre cezası, en düşüğü), işlem: 80 Hz yüksek geçiren, 5 kHz üstü −6 dB,
9 kHz alçak geçiren, kırpma + sınıf süresi + kuyruk sönümü, sınıf LUFS'u, tepe ≤ −3 dB. zincir_1-6 / yildiz_1-3 pling'den perde kaydırma. Gürültü/doku promptları (kum, toz, cızırtı) tiz çıkıyordu:
çalgıya bağlı prompt ("muffled, felt mallet, marimba/harp, no hiss") çözdü. Sınırda kalanlar (%10-20 tiz enerji): firildak, kapi, ok_kir, lav_sogu, recel, yagmur, bukalemun, hayvan_ye, secim, boya.
Seçilenler 1 sn arayla tek mp3'te birleştirildi → Deneme prism-gorsel dalı adaylar/prism_sesler.png (aslında mp3, 402 sn); araclar/ses-kesitleri.txt (ad başlangıç uzunluk örnek),
`python3 araclar/sesleri-yerlestir.py <tum.mp3> araclar/ses-kesitleri.txt` assets/ses'i baştan yazar (meyve_* sol/orta/sağ) + oyun/sesListesi.js. araclar/ses-listesi.json: ad, sınıf, prompt, aday üretim kimlikleri.
ESKİ araclar/sesleri-isle.py ARTIK KULLANILMAZ (çalıştırılırsa yeni sesleri ezer). Oyun.js EK_SES / OLAY_SES her mekaniğe kendi sesini çalar (önceden ödünç sesler); açılış animasyonu 'acilis' ezgisi.
KAYIPSIZ YOL (17 Aralık, Murat "seslerin kalitesi artsın", "İsterim"): ilk set birleşik dosya yüzünden İKİ KEZ mp3'ten geçmişti. Artık ElevenLabs'in ÖZGÜN mp3'leri
(üretimin preview_url'si = özgün baytlar, md5 doğrulandı; sandbox çıktısı/varlık önizlemesi yeniden sıkıştırır ya da küçük resim verir, KULLANMA) Deneme prism-gorsel dalına adresler.txt
(ozgun_<ad> url) ile indirilir (adaylar/ozgun_*.png = mp3), `python3 araclar/sesleri-kayipsiz.py <klasör> araclar/ses-secilen.txt` (ad sınıf üretim kimliği) yerelde işler (ffmpeg+numpy+scipy,
BS.1770 100 ms blok) ve assets/ses + sesListesi.js yazar; tepe <-30 dB olan özgün dosyada UYARI verir. sesleri-yerlestir.py + ses-kesitleri.txt ESKİ yol.
HATA BULUNDU VE DÜZELDİ: tiz ölçütü neredeyse boş üretimleri seçmişti (ilk sette secim, cekic, findik, ip_kes oyunda fiilen SESSİZDİ; balon_uc, gecersiz, meyve_limon çok kısıktı);
ses düzeyi kapısı (tepe ≥ -30 dB) eklendi, 6 ses duyulur adayla değişti. kum, ruzgar özgünleri kısık (-35 dB) ama yükseltildi; istenirse yeniden üretilir.
zincir/yildiz artık pling'den yeniden örneklemeyle (perde + süre birlikte, faz yapaylığı yok).
Yeni ses eklenecekse: kitaptaki kalıpla üret, aynı ölçütle seç, ses-secilen.txt'ye ekle, özgününü indir. TELEFONDA DENENMEDİ.

## SES v2 + MÜZİK (17 Aralık 2026, Murat: "ses efektleri çok basit, modern oyun havası yok" → "önerilerini yap, ElevenLabs'tan hallet")
araclar/SES_KITABI.md "v2" bölümü geçerli: parıltı açık (dinamik tiz yumuşatma), yankı + stereo, katmanlar (araclar/ses-katman.txt; katman_* özgünleri Deneme prism-gorsel
adaylar/katman_*.png, akış düğümleri katman_*), kazanma/kaybetme yeni ezgi. oyun/ses.js: her çalışta perde/düzey değişimi (setPlaybackRate + shouldCorrectPitch=false; TELEFONDA DENENMEDİ),
müzik çalar muzik('menu'|'oyun') + muzikAyari, kazanma/kaybetme/açılışta kısılır, arka planda durur. App.js ekran.ad'a göre müzik; ayar.muzik ('meyve-ayar-v1');
Paneller AyarlarPaneli 3. SimgeAnahtar "Müzik". Müzik: assets/muzik/menu.m4a + oyun.m4a (araclar/muzik-dongu.py; özgünler adaylar/muzik_menu1/oyun2.png, kullanılmayanlar menu2/oyun1).
Boyut: assets/ses 33 MB (nesne sesleri tek kanal), müzik 4,2 MB. Krediler: katmanlar ~290, müzik 4480.

## GÜÇLENDİRİCİ RAFI (17 Aralık 2026, Murat: "Görenlerin oyununda düzen nasılsa öyle olsun")
Güçlendiriciler (çekiç, karıştır, +3) ekranın EN ALTINDA, tahta rafın (arayuz.js Raf) üstünde (Oyun.js yst.gucRaf; arada flex:1 boşluk); seviye 5'ten önce raf hiç yok.
İPUCU DÜĞMESİ KALDIRILDI (bu türde yok): ipucu yalnız kendiliğinden (5 sn hamlesizlikte iki meyve nabız atar). Ekran okuyucu ipucunu KENDİLİĞİNDEN OKUMAZ, aç/kapat ayarı da YOK (Murat).
Bot düğmesi (yalnız geliştirme) tahtanın hemen altında.

## BULUT KAYDI / HESAP BAĞLAMA (17 Aralık 2026, Murat: "Facebook işini plandan çıkardım. Google ve Apple işini yapalım önce. Oyuncu istediğinde hesabını ayarlardan bağlayabilsin")
FACEBOOK PLANDAN ÇIKTI. Üyelik yok; Ayarlar > "Bulut kaydı" (tahta düğme, yalnız HESAP_VAR iken) → oyun/HesapPaneli.js: bağlı değilken açıklama + Apple'ın kendi düğmesi
(AppleAuthenticationButton CONTINUE/BLACK) + Google beyaz düğmesi (assets/arayuz/google_g.png, ARAYUZ_RESIM.googleG); bağlıyken "Apple/Google hesabına bağlı" + son kayıt +
"Bağlantıyı kes" + "Hesabımı sil" (onaylı; Apple'da Apple ile yeniden onay ister). oyun/hesap.js: yerel modül yoksa (eski derleme, web) requireOptionalNativeModule ile
APPLE_VAR/GOOGLE_VAR false → düğme hiç görünmez, çökmez (paketler lazy require). Durum 'meyve-hesap-v1' {o oturum, saglayici, son}. oyun/kayitBirlestir.js (AYNISI sunucuda):
birleştirme ilerleme kaybettirmez (acik/yıldız/enIyi en büyüğü, bolumOdul birleşimi; guc/can/gunluk daha yeni z'den). App.js kaydet artık ilerlemeye z yazar; bağlıyken
15 sn sonra + arka plana geçince + açılışta esitle → bulutUygula. oyun/girisAyarlari.js GOOGLE_IOS_ISTEMCI 1024237471450-ehvlvdv8m68ole4n9r1ki1epeotidl2a / GOOGLE_ANDROID_ISTEMCI 1024237471450-bjlhegeu08jvpckcoorkvk66k6bjnt8v
(.apps.googleusercontent.com; Google Cloud projesi "Prism Orchard", Murat 17 Aralık kurdu: Branding ana sayfa docs/index.html + gizlilik, yetkili alan tiryakimurat5555-ton.github.io,
External, In production). app.json scheme: prismorchard, com.murat5561.prismorchard, com.googleusercontent.apps.<iOS kimliği>. Android istemcisi: paket + SHA-1 C2:86:24:AF:97:90:89:E2:23:D7:D4:1E:5F:42:9B:99:07:9D:78:43 (Play imzası V3.0;
hibrit klasik c293c1b8…, Expo yükleme 40135d22…; Deneme play-islem `imza` işlemi okur) + "Enable custom URI scheme". Paketler (Galaktik'le aynı): expo-apple-authentication ~58.0.2,
expo-auth-session ~58.0.14, expo-crypto ~58.0.7, expo-web-browser ~58.0.6; app.json ios.usesAppleSignIn + plugin. APPLE: Bundle ID'ye APPLE_ID_AUTH eklendi, yeni App Store profili
2MF8X4Z73A Expo'da (Deneme prism_ios.mjs kimlik, ANAHTAR_ATLA=1). SUNUCU (prism-sunucu, SURUM 2): /hesap/bagla (jeton Worker'da doğrulanır: src/kimlik.js Galaktik'ten; aud
Apple = paket, Google = GOOGLE_ISTEMCILERI (index.js: iOS + Android kimliği)), /hesap/esitle, /hesap/cik, /hesap/sil (+ /hesap/kim iç). Tablolar hesap (id "apple:sub",
kayit JSON, acik, yildiz), oturum (ozet = SHA-256(oturum), en çok 20/hesap). AD/E-POSTA SAKLANMAZ (yalnız e-posta özeti). Okuma özetinde `hesaplar`. Apple yetki iptali (hesap silinince) için
APPLE_TEAM_ID/APPLE_KEY_ID/APPLE_PRIVATE_KEY gerekir: Deneme gizlilerinde YOK (Galaktik'te de boşmuş); Murat "Sign in with Apple" anahtarı açarsa eklenir, yoksa silme yine çalışır.
Gizlilik sayfası güncellendi (bulut kaydı bölümü). E-POSTAYLA SİLME (17 Aralık): Apple EMAIL kapsamı istenir; sunucu e-postanın yalnız SHA-256 özetini (hesap.eo) tutar;
POST /yonet {silEposta} (X-Okuma) eşleşen hesabı siler → Deneme prism-sunucu dalında oku/sil.txt'ye adresi yaz + gönder (prism-sil.yml; sonra dosyayı boşalt). Sayfa
docs/hesap-silme.html (Play'in hesap silme adresi). PLAY VERİ GÜVENLİĞİ GÜNCELLENDİ (17 Aralık, prism_veri_guvenligi.csv: PSL_ACM_OAUTH, DATA_DELETION_YES + silme adresi,
User IDs + e-posta isteğe bağlı/uygulama işlevi + hesap yönetimi) KAYDEDILDI. MAĞAZA DERLEMESİ YAPILDI (17 Aralık, Murat "Başlat"): iOS 1.0.0 (6) VALID, TestFlight iç testte (ilk deneme
xcodebuild -showBuildSettings zaman aşımı → ios-derle.yml FASTLANE_XCODEBUILD_SETTINGS_TIMEOUT 90); Android sürüm kodu 4 (android-3 sürümü) Play alpha'ya gönderildi.
Açılış resmi artık expo-splash-screen eklentisiyle (SDK 58'de üst düzey "splash" geçersiz; eski yapılarda açılış resmi YOKTU); expo-asset doğrudan bağımlılık. YAPILACAK: App Store gizlilik etiketi (App Store'a göndermeden önce; API yok, Murat ASC'de: User ID +
E-posta + Gameplay Content, kimliğe bağlı, uygulama işlevi). Web denemesi: araclar/web-deneme/hesap-dene.cjs (globalThis.__denemeHesap). TELEFONDA DENENMEDİ.

## AYARLAR v2 (17 Aralık 2026, Murat: "gerçek bir oyun tasarımına getir, png gerekiyorsa ürettir, müzik için sürgü")
Paneller.js AyarlarPaneli: pembe saten KurdeleBaslik ("Ayarlar" kartın üstüne taşar), açık tahta kutuda 3 AyarSatiri (tahta dairede simge + ad + denetim):
Müzik = Surgu (bal oluğu cubukBos/cubukDolu + kristal topuz surgu_topuz; PanResponder: dokunulan yer locationX + sürüklemede dx; sürerken canli → ses.js muzikDuzeyi,
bırakınca degistir({muzikDuzey})), Sesler = Surgu (sesDuzeyi; bırakınca pling), Titreşim = ResimliAnahtar (anahtar_acik yeşil şeker / anahtar_kapali tahta, inci topuz).
VO: sürgü accessibilityRole adjustable ("Müzik, yüzde 60"; yukarı/aşağı ±%10), anahtar switch. Sonra Bulut kaydı, Destek/Gizlilik, Kapat, sürüm.
ses.js: MUZIK_TAVAN 0,85 × muzikSurgu (varsayılan 0,6), efektSurgu (cal düzeyi çarpanı; 0 = sessiz). App.js AYAR_BOS {muzikDuzey 0.6, sesDuzey 1}, ayarUygula;
eski kayıtta ses/muzik false → sürgü 0. PNG: sayfa ayar_ogeleri (ElevenLabs düğüm KjrtXUMfytpBhDDab2oG, üretim krgGABMJEBZTcjenGohd; Deneme adaylar/ayarlar_1.png
(ESKİ ayar_4 aynı adla yazılmıştı: indirmeden sonra iş akışının bitmesini bekle)) → assets/arayuz/baslik_kurdele (640; nesne/kurdele.png ile ad çakışmasın), surgu_topuz,
anahtar_acik/kapali (200x110). Krediler ~1200. Web: araclar/web-deneme ayar denemesi (sürükleme 0,77, titreşim kaydı), sayfa hatası yok. TELEFONDA DENENMEDİ.

## AÇILIŞ ANİMASYONU (17 Aralık 2026, Murat "Yap")
oyun/Acilis.js (App.js `acilis` durumu, her uygulama açılışında bir kez, en üst katman zIndex 100): zemin #d6e8ff (sistem açılış resmiyle aynı), arkada parıltı,
kristal ağaç yaylanarak büyür, 6 meyve 110 ms arayla dallardan fırlayıp dönerek afişin altına sıralanır (ses yildiz_1), 1,25 sn'de afiş iner + "Prism Orchard" (ses yildiz_3),
2,8 sn'de solar (ses: 'acilis' ezgisi, 17 Aralık). Dokununca geçer. Hareketi azalt: animasyonsuz 1,2 sn. EKRAN OKUYUCU AÇIKKEN DE AYNEN OYNAR (Murat 17 Aralık: "galaktik kurallarıyla değerlendirme"); VO'da tek öğe "Prism Orchard". Web taklidinde Animated.stagger
ve Animated.Image yok (setTimeout ile sıralandı). Mağaza derlemesi gerekmez (JS). Telefonda denenmedi.

## ANDROID EMÜLATÖR DENEMESİ (17 Aralık 2026, Murat: "oyunun her yerine bak, pngler düzgün mü")
.github/workflows/emulator-dene.yml (elle; girdi `seviyeler` boşluklu liste, boşsa her elle bölümün ilk seviyesi + birkaç çift): expo prebuild + gradlew assembleRelease
(yalnız x86_64, ~10 dk) → API 34 Pixel 6 emülatörü (reactivecircus) → araclar/emulator/cek.sh ekranları çeker (~50 dk) → `emulator-ekran` dalına ekran/*.jpg (720 px), kayit.txt,
logcat.txt, hatalar.txt (dal baştan yazılır). Okuma: `git clone -q --depth 1 -b emulator-ekran https://github.com/tiryakimurat5555-ton/meyve-oyunu.git /tmp/em/r`.
DENEME PAKETİ: EXPO_PUBLIC_DENEME=1 yalnız bu derlemede (mağaza/OTA paketinde yok): bütün seviyeler açık, 9'ar güçlendirici, 999 can, sunucuya veri gitmez, app.json updates kapalı.
Bağlantılar (App.js denemeRef): prismorchard://seviye/N, prismorchard://ekran/ana|harita|gunluk|ayarlar|hesap, ekran/basla|durakla|devam (Oyun denemeIstek), ekran/bot.
uiautomator dökümü animasyonlu ekranda eski kalıyordu (dokunma yanlış yere): Başla'ya bağlantıyla basılır. Üç çalıştırma: çökme/JS hatası yok. Emülatörde "Pixel Launcher yanıt vermiyor" penceresi çıkıyordu: cek.sh başlatıcıyı kapatır + hide_error_dialogs. "Diyar seç" düğmesi uiautomator'la bulunamıyor (animasyon).
Bulunanlar (17 Aralık): Günlük ödül "Aç" düğmesinin resmi Android'de sağa taşıyordu → Aç'a sabit genişlik 260 (DİKKAT: YesilArka'dan width/height '100%' kaldırmak resmi DEV yaptı, ~2 saat yayında kaldı, geri alındı; YesilArka'ya dokunma); Diyar seç küçük resimleri geç
yükleniyordu (assets/sahne/kucuk/kNN.jpg 108x192, sahne.js sahneKucuk); tanıtım kartında büyük resmi olmayan 9 mekanik (şekilli tahta, çiçek, rüzgâr, akıntı kapısı, uzay,
panayır, kuyruklu yıldız, terazi, ışınlanma) → 17 Aralık gece (Murat "Ürettir") tek 3x3 sayfa (düğüm Oabs1a8GtaaTMjyx62VA, üretim 9qyiMAJwRNOBonHsk01j, 302 kredi; şeffaf istendi ama BEYAZ zeminli geldi: kenardan taşma dolgusu + yumuşak kenar ile ayıklandı; Deneme adaylar/tanitim_1.png) → assets/nesne/tn_*.png, NESNE_RESIM tn*, TANITIM_RESIM delik/cicek/bant/kapi/uzay/panayir/terazi/kuyruklu/portal; zincir hedef simgesi ince zincir şeridiydi → asma kilit (gorsel2 ZincirIkon); krem pano kutularında (hedef kutusu vb.) iç kenarda soluk dikiş çizgisi (9 parça); Android açılışta sistem açılışından sonra kısa boş mavi ekran (yavaş emülatör olabilir).

## iPHONE SİMÜLATÖR DENEMESİ (18 Aralık 2026, Murat "Bak")
.github/workflows/ios-sim-dene.yml (macos-15-intel, Xcode 26.3, iOS 26.2): expo prebuild + pod install + xcodebuild Release iphonesimulator (CODE_SIGNING_ALLOWED=NO) → araclar/emulator/ios-cek.sh
iPhone SE (3rd gen) + iPhone 17 Pro Max → `ios-ekran` dalı. simctl openurl ÖZEL ŞEMADA "Open in Prism Orchard?" ONAY PENCERESİ çıkarır (kullanılamaz): deneme paketi EXPO_PUBLIC_DENEME_TUR=1 ile
kendi turunu oynar (App.js turBasladi; EXPO_PUBLIC_DENEME_SEVIYELER), her adımda AsyncStorage 'deneme-adim' = "i:ad" yazar, betik manifest.json'u izleyip görüntü alır. Yavaş simülatörde
görüntüler 1-3 adım GECİKMELİ (adlar kayık; adım 4,5+12 sn beklese de). Tur ~2 saat. Sonuç 18 Aralık: SE'de ayarlar/tahta/raf sığıyor, Pro Max'te Apple+Google düğmeleri, harita, kartlar düzgün; çökme yok
(hata kaydında yalnız simülatörün ses aygıtı hataları).

## EMÜLATÖR VİDEO DENEMESİ (18 Aralık 2026, Murat: "video kaydı almalıydın, kaydırmalı, haritaya bakmalı, meyveleri kaydırıp animasyonlara bakmalıydın")
.github/workflows/emulator-video.yml → araclar/emulator/video.sh: GERÇEK dokunma (input motionevent DOWN/UP, her dokunuştan sonra kanıt görüntüsü dokunus_NN_ad.png) ve kaydırma,
adb screenrecord (720x1600, 175 sn parçalar) → `emulator-video` dalı (mp4 + png). Ölçüler 720 genişliğe göre ×1,5 (Pixel 6). araclar/emulator/hamle.py: ekran görüntüsünden meyveleri
HSV rengiyle tanıyıp geçerli takas bulur (tahta ilk hücre 90,660 adım 127,5 cihaz px; seviye 1/9 düzeni); iş akışı opencv-python-headless kurar (ilk turda yoktu: kaydırma olmadı).
Açılıştan sonra 20 sn bekle (14 sn'de dokunuşlar boşa gitti). Kare kare inceleme: ffmpeg fps=1 + yan yana sayfa. Sonuç: ayarlar (titreşim, ses sürgüsü), günlük Aç, harita kaydırma,
Diyar seç → 125. diyar, seviye 1/9 parmakla hamle (meyveler düşüyor, Nice!), bot seviyeleri (uzay, tren, yılan, çift; +5 hamle sayacı sayarak artıyor) düzgün; çökme yok.
Emülatörde dokunuşa tepki 3-10 sn gecikmeli (yazılımsal GPU; animasyonların hepsi useNativeDriver: true) — gerçek Android'de ayrıca bakılmalı. Harita teması resmi yavaş cihazda
~2 sn ortalama renkle (düz zeytin yeşili) görünüp sonra geliyor.

## TABLETLER (18 Aralık 2026, Murat: "Android ve Apple tabletlerde de düzgün çalışacak mı")
iPad: app.json ios.supportsTablet true (tam ekran iPad uygulaması), dikey; tahta en çok 560 nokta (Oyun.js TAHTA), çevresi sahne. ANDROID 16+ TABLET (sw600dp): hedef API 36'da
dikey kilit YOK SAYILIR, istisna oyun kategorisi → plugins/oyun-kategorisi.js (android:appCategory="game"; app.json plugins) — YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir.
Emülatörde (pixel_tablet, API 36; emulator-dene girdileri cihaz/api) oyun dikey kalıp yanları siyah (letterbox) açıldı; ilk açılışta sistemin "See and do more" penceresi çıkar.
BULUNAN HATA: yeşil düğme resmi (YesilArka, width/height '%100') Android tablette ve iPad'de düğmeden sağa taşıyordu (Başla, Kapat, Devam et) → SekerDugme onLayout ile ölçüp
YesilArka'ya g/y sayıları verir, ana ekran Oyna 236x110 sabit (c8de374; Android telefon + tablet emülatöründe doğrulandı). ios-sim-dene girdisi cihazlar: se max ipad ipadk.
Büyük iPad simülatöründe ilk dakikalarda ana ekran (springboard) görünüyor: yavaş ilk açılış, çökme yok.

## DİLLER (18 Aralık 2026, Murat: "5 dili de ekle eksiksiz")
Türkçe + İngilizce, İspanyolca, Portekizce (Brezilya), Almanca, Fransızca. oyun/dil.js: t('Türkçe metin', {değişken}) — ANAHTAR TÜRKÇE METNİN KENDİSİ; K('...') veri tablolarında
yalnız işaret (çeviri kullanılırken t ile). Sözlük oyun/diller/: arayuz, oyun, nesne, hedef, tanitim1-3, bolum.js biçimi { 'anahtar': [en, es, pt, de, fr] }; {n}'li anahtarda öğe
[tekil, çoğul] olabilir (fr/pt 0-1 tekil). diller/tr.js yalnız dilden bağımsız kalıpları Türkçe sıraya çevirir ('{ad}: {n} kaldı' → '{n} {ad} kaldı', '{h}daki'). ilkBuyuk/ilkKucuk
(Almancada adlar büyük kalır), liste() "a, b ve c". Dil seçimi: ayar.dil ('oto' = telefonun dili: Hermes Intl / iOS SettingsManager / Android I18nManager, desteklenmeyen dilde en);
App.js dilAyarla + dilDinle, içerik <React.Fragment key={dilK}> ile yeniden kurulur. Ayarlar'da 🌐 Dil satırı → DilPaneli ("Telefonun dili" + 6 dil, onay işareti); kısa ekranda (EY<760) ayarlar kartı
sıkışık kip. Bölüm adları seviyeKaynagi.bolumAdi/adCevir (çift "A + B" ikisi ayrı çevrilir, şenlik "Ad N", "N Bin Meyve Şenliği" → '{sayi} Meyve Şenliği'), tanıtım tanitimAl(seviye)
(TANITIM başlığı "Yeni: " olmadan anahtar). Kelime bahçesi kelimeleri her dilde aynı uzunlukta karşılık (dil.js KELIMELER). Övgüler (Nice!, Garden Party!) her dilde İngilizce kalır.
YENİ YAZI EKLERKEN: t() ile sar, `bun araclar/dil-denetle.mjs` çalıştır (eksik/fazla anahtar, değişken uyuşmazlığı, sarılmamış Türkçe), 5 dile çevir. Fonksiyon içinde `t` adlı yerel
değişken TANIMLAMA (t() gölgelenir: Paneller'de TDZ hatası, Oyun cozumle döngüsünde t dizisi olmuştu). Web denemesi araclar/web-deneme/dil-dene.cjs (6 dil × telefon/SE, Türkçe kalan etiket sayar).
iOS: app.json infoPlist CFBundleLocalizations (Apple düğmesinin dili) YALNIZ YENİ MAĞAZA DERLEMESİYLE. Mağaza metinleri magaza/play/liste/{en-US,tr-TR,es-ES,es-419,pt-BR,de-DE,fr-FR}.txt
(güncellendi: 12.800 seviye, can var, bulut kaydı); Deneme prism play.mjs listeAdres artık bu dilleri yükler (ekran/<dil>/ varsa o klasör). MAĞAZA GÖRSELLERİ YENİLENDİ (18 Aralık, Murat "görenlerin dikkatini çekecek"): .github/workflows/magaza-ekran.yml (6 dil paralel emülatör, EXPO_PUBLIC_MAGAZA=1: 58. seviyede yıldızlı ilerleme, günlük 4. gün, Bot düğmesi gizli; prismorchard://dil/<kod> bağlantısı; araclar/emulator/magaza.sh) → `magaza-ekran-<dil>` dalları (ham kareler); araclar/magaza/plan.json (8 görüntü, dile göre kare seçimi + 6 dilde başlık) + cerceve.py (1080x1920, renkli zemin, PrismBahce başlık, süs meyveleri) → magaza/play/ekran/<locale>/1-8.jpg; one_cikan.py yeni öne çıkan görsel. Play'e listeAdres ile 7 dilde 8'er görüntü KAYDEDILDI. MAĞAZA VİDEOSU (18 Aralık, Murat "oyun içi güzel anlardan"): oyun/yavas.js (EXPO_PUBLIC_YAVAS=K: setTimeout/setInterval, Animated.timing/delay ×K, spring stiffness/K², damping/K; yalnız deneme derlemesi) ile emülatörde ağır çekim kayıt, K kat hızlandırınca ~24 fps akıcı; .github/workflows/magaza-video.yml (girdiler dil, betik video-magaza|video-vitrin, k=6) → dal magaza-video-<dil>-<betik>; oyun/vitrin.js + prismorchard://vitrin/<ad> (hazır tahta: özel meyve birleşimleri) ve prismorchard://hamle/r1c1r2c2 (DİKKAT: önceki parçada açılan bot açık kalıyor, hazır tahtayı kendisi oynuyor). Kurgu araclar/magaza/video_kur.py (parça listesi, bulanık yan bant, oyun sesleri + müzik) + son_kart.py → magaza/video/Prism Orchard tanitim.mp4 (29,9 sn, 1080x1920, İngilizce arayüz). YouTube: https://www.youtube.com/watch?v=GcT2Nx9AUFI (Murat yükledi, Shorts) → magaza/play/video.txt; Deneme play.mjs listeAdres video.txt'yi 7 dile yazar, 18 Aralık KAYDEDILDI. App Store önizlemesi ayrı (886x1920, 15-30 sn, çerçevesiz).
App Store sayfası henüz doldurulmadı (yerelleştirme o zaman). TELEFONDA DENENMEDİ.

## BAŞARIMLAR (19 Aralık 2026, Murat: "Başarımlar: Game Center ve Google Play Games'te rozetler"; 40-50 başarım, rozetler ElevenLabs, düğme Ayarlar'da)
50 başarım oyun/basarim.js BASARIMLAR {k, s kaynak, h hedef, b Google adım birimi, tek, gizli}: 14 seviye, 8 yıldız, 3 üç yıldız, 6 özel meyve, 5 birleşim, 4 meyve patlatma,
fant (5'li zincir), senlik10, gun7 (seri), gun30, guc10/100, gizli 4 (sonhamle, ikinci, gece, bulut). Seviye/yıldız ilerleme kaydından; ötekiler yerel sayaç 'meyve-basarim-v1'
(bulut kaydına girmez). Oyun.js istRef (meyve, özel parçalar, birleşim, fantastic, şenlik) → bitince ist → App seviyeIstatistigi; bot oyunları sayılmaz. Bildirim yalnız artışta,
1,5 sn toplu. Ayarlar: "Başarımlar" tahta düğme (kupa simgesi assets/arayuz/kupa.png), yalnız BASARIM_VAR iken (yerel modül + Android'de kimlikler).
YEREL MODÜL modules/oyun-basarim (Expo otomatik bağlar): iOS GameKit (giriş, GKAchievement yüzde, GKAccessPoint başarımlar), Android play-services-games-v2 21.0.0
(PlayGamesSdk ilk girişte; setStepsImmediate / unlockImmediate; res/values/oyun_basarim.xml game_services_project_id 1024237471450 (PGS projesi 19 Aralık kuruldu, bulut projesi prism-orchard)).
app.json ios.entitlements com.apple.developer.game-center. Basarim dalında; emülatör + iOS simülatör derlemesi geçti (19 Aralık). YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir.
Metinler araclar/basarim/metinler.json (metinler_yap.py: 6 dil ad/açıklama, Apple puanı toplam 990/1000). Rozetler araclar/basarim/rozet/<k>.jpg 512 (rozet_kes.py; 6 sayfa
3x3, ElevenLabs üretimleri rozet_promptlari.json'da; Deneme adaylar/rozet_b1-b6.png; gun7 = takvim yedeği). APPLE: Deneme prism-ios.yml islem=gc ref=<dal>
(araclar/prism_gc.mjs: Game Center ayrıntısı, 50 başarım vendor po_<k>, 6 yerel, resim; tekrar çalıştırılabilir; gc-durum yalnız sayar). Başarımlar App Store'da sürümle incelemeye gider.
GOOGLE (19 Aralık): PGS projesi kuruldu (bulut projesi prism-orchard, Android kimlik bilgisi = bulut kaydının Android OAuth istemcisi bjlheg…, korsanlık koruması KAPALI, 20 Aralık Murat yayınladı). Games Configuration API hizmet hesabının projesinde (galaktik-511206 / 71399090730) Murat açtı. Deneme prism-ios islem=pgs (araclar/prism_pgs.mjs; pgs-durum listeler; güncellemede GET'teki token şart) → 50 başarım TASLAK, kimlikler oyun/basarimKimlik.js. DİLLER: Google başarımları YALNIZ İNGİLİZCE KALACAK (19 Aralık, Murat: "Dilleri eklemek istemiyorum, ingilizce kalsın"); PGS'ye dil ekletme. (Game Center'da 6 dil var.) SİMGELER: upload/…/images/<id>/imageType/ACHIEVEMENT_ICON her biçimde 503 (iki adres, jpg/png/octet; 19 Aralık) → 20 Aralık 2026: taslaklar silindi, Play Console > Hedefler içe aktarımıyla (zip: başlıksız AchievementsMetadata.csv 7 sütun Ad,Açıklama,True/False,adım,Hidden|Revealed,puan,sıra + AchievementsIconsMappings.csv Ad,dosya.jpg + 512 jpg rozetler) 50 başarım RESİMLİ yeniden kuruldu, kimlikler değişti (oyun/basarimKimlik.js ada göre güncellendi). Murat Yapılandırma (Bulmaca, simge, özellik grafiği, İngilizce açıklama) + Yayınla'yı YAPTI (20 Aralık, "Bunu hallettim"); pgs-durum: 50 başarım, hepsi simgeli. API ile yeniden kurma: Google token'ı saklamaz, var olanı kimlikten tanı yoksa kopya açar. TELEFONDA DENENMEDİ.

## ARKADAŞ DAVETİ (20 Aralık 2026, Murat: ödül "Yalnız sınırsız can", koşul "arkadaş 10. seviyeyi geçince", düğme "ana ekranda simge")
Ödül: davet edilen 10. seviyeyi geçince İKİSİNE DE 2 saat (120 dk) sınırsız can; ödülü SUNUCU verir. SUNUCU (prism-sunucu SURUM 3, canlı): GET /d/<KOD> davet sayfası (6 dil, Accept-Language;
Android → Play `&referrer=davet%3DKOD`, iPhone → "PRISM-KOD" panoya + App Store id6847753353 (sayfa henüz herkese açık değil), "oyun yüklüyse aç" prismorchard://davet/KOD), POST /davet/durum {i}
→ {kod, adres, davetEdilen, kazanilan, bagli null|bekliyor|tamam, oduller [{no, dk, neden davet|davetli}]} (dönen ödüller alındı işaretlenir), POST /davet/bagla {i, kod, acik} hata kod|zaten|kendi|eski
(acik>10)|karsilikli|sinir (30 davet). Tablolar davet, davetli, odul; ödül tetiği /olay t:'k' n>=10 (davetTetik). Kod 6 harf ABCDEFGHJKLMNPQRSTUVWXYZ23456789. Okuma özetinde `davetler`.
İSTEMCİ: oyun/davet.js (KAYIT 'meyve-davet-v1', ilk açılış bayrağı 'meyve-davet-ilk-v1'; ilkAcilisKodu(yeni): yalnız acik<=2 yeni oyuncuda, Android ExpoApplication.getInstallReferrerAsync,
iOS ExpoClipboard (iOS yapıştırma izni sorar); requireOptionalNativeModule → eski derlemede atlanır, panelden kod elle girilir), oyun/DavetPaneli.js (DavetPaneli: sarılan meyveler, kod kutusu
(VO harf harf), yeşil "Davet et" → Share, sayılar, acik<=10 ve bağlı değilse "Davet kodun var mı?" alanı; kısa ekranda küçük resim + ScrollView; DavetBilgiKarti: bagli/davet/davetli/hata),
AnaEkran 4. alt düğme (davetHediye; Günlük ile Ayarlar arası; davetAc yoksa görünmez). App.js: açılıştan 3,5 sn sonra kod/yenile, öne gelişte (60 sn'de bir) ve 10+ seviye kazanınca 5 sn sonra
davetYenile → odulVer {sinirsiz: dk} + kart kuyruğu (oyun ekranında beklenir); gerçek Linking dinleyicisi prismorchard://davet/KOD. DENEME paketinde ve webde (globalThis.__denemeDavet yoksa) KAPALI.
Resimler assets/arayuz/davet_hediye, davet_dostlar, davet_zarf, kalp_sonsuz (ElevenLabs sayfa davet_1, düğüm JUFulRq0n5YNvJx8MnH0, üretim igWB9jgjMIeheAT77XUJ; Deneme adaylar/davet_1.png).
Paketler expo-application ~58.1.2, expo-clipboard ~58.0.4: KODU OTOMATİK TANIMA YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir (OTA'da düğme, panel, elle kod, ödüller çalışır). Gizlilik sayfasına davet bölümü eklendi.
Web denemesi araclar/web-deneme/davet-dene.cjs (taklit sunucu; web taklidinde yeşil düğmenin simgesi resmin altında kalıyor, telefonda değil). Mağaza formlarında (Veri güvenliği) davet için yeni veri türü yok
(rastgele kimlik zaten beyanlı). 20 Aralık Murat'ın iPhone'unda: hediye düğmesi ve panel açıldı, sunucudan kod geldi (7G23BH); başlık iki satıra bölünüp sola yaslanıyordu → Ayarlar/Dil gibi pembe KurdeleBaslik (Paneller.js'ten dışa açık; yazı uzunluğuna göre 30/25/21 px), kod kutusu altın pano; ana ekrandaki can rozeti beyaz haptan krem tahta panoya (öteki rozetlerle aynı). Aynı gün bütün kartlar (Bulut Kaydı, Can bitti/doldu, Duraklatıldı, Diyar seç, seviye giriş/teklif/sonuç) GirisKart baslik → kurdele; kurallar GÖRSEL TUTARLILIK KURALLARI'nda. Arkadaşla uçtan uca ödül henüz denenmedi. PAYLAŞIM MESAJI (20 Aralık, Murat "profesyonel tarzda"): oyun/davet.js davetPaylas çok satırlı: "Prism Orchard'a davetlisin! 🍓 / 12.800 seviye … / 🎁 Davet ödülü … / İndir: {adres} / Davet kodu: {kod}" (6 dil, arayuz.js).

## GEÇİŞ REKLAMI + İNTERNET KURALI (20 Aralık 2026, Murat: "her onuncu seviyenin sonunda otomatik açılan reklam"; seçimler: reklam noktasında dursun, yalnız ilk geçişte, 20. seviyeden)
Oyun İNTERNETSİZ OYNANIR. 20, 30, 40… seviye İLK KEZ kazanılınca (bot/deneme paketi hariç) ilerlemeye `reklam: <seviye>` borcu yazılır (App.js seviyeBitti, reklamSeviyesi);
sonuç kartından çıkarken (Sonraki / Tekrar / geri) ve borç varken her `oyna` öncesi App.js `reklamliGec` → oyun/reklam.js `reklamGoster()`: 'gosterildi' → borç silinir;
'internet' (internet yok) → Paneller `InternetYokPaneli` (kurdele "İnternet gerekli", assets/arayuz/internet_yok.png, Yeniden dene / Ana ekran): REKLAM İZLENMEDEN İLERLENMEZ;
'yok' (yerel modül yok = eski derleme, reklam dolmadı/12 sn, izin yok, Rusya saat dilimi) → oyuncu TAKILMAZ, borç silinir. Yüklenirken ReklamBekleme (koyu perde + gösterge).
İnternet denetimi Google'ın connectivitycheck.gstatic.com/generate_204 adresiyle (kendi sunucumuz DEĞİL: workers.dev bazı operatörlerde engelli). 20/30… seviye başlarken reklam önceden yüklenir.
Reklam açıkken müzik susar (ses.js muzikDuraklat). Paket react-native-google-mobile-ads 17.4.0 (Galaktik'le aynı; Avrupa izin penceresi AdsConsent.gatherConsent, kişiselleştirilmiş izinli).
YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir; eski derlemelerde borç sessizce silinir. Web denemesi araclar/web-deneme/reklam-dene.cjs (__denemeReklam / __denemeInternet taklidi).
ANDROID AdMob (20 Aralık, Murat): uygulama ca-app-pub-3991418751573529~5326662374 (mağazada yayında değil diye elle eklendi; yayınlanınca AdMob'da Play'e bağlanacak), Geçiş birimi "Seviye arasi" ca-app-pub-3991418751573529/4751947306 → app.json + reklamAyarlari.js YAZILDI. iOS AdMob: uygulama ca-app-pub-3991418751573529~6939126941, Geçiş "Seviye arasi" ca-app-pub-3991418751573529/8116477245 YAZILDI (madde 1 TAMAM).
MAĞAZA DERLEMESİNDEN ÖNCE YAPILACAK: (1) Murat AdMob'da (aynı hesap pub-3991418751573529, İKİNCİ HESAP AÇMA) Prism Orchard için Android + iOS uygulaması ve birer "Geçiş" (interstitial)
birimi açar → app.json eklentisindeki DENEME uygulama kimlikleri (ca-app-pub-3940256099942544~…) ve oyun/reklamAyarlari.js REKLAM_BIRIM değişir (boşsa Google deneme birimi);
(2) Play Console reklam beyanı "Evet" + reklam kimliği beyanı, Veri güvenliği CSV'ye cihaz kimliği/reklam (Galaktik'teki gibi); (3) App Store gizlilik etiketine Device ID + Advertising Data;
(4) gizlilik sayfasına reklam bölümü; (5) app-ads.txt: mağaza sayfasındaki web sitesinin kökünde (Galaktik'in sitesinde aynı yayıncı satırı var; Prism'in Play/App Store web sitesi oraya çevrilebilir).
(0) TAMAM (25 Aralık: prismorchard.com, yukarıda ALAN ADI). Eski not: ALAN ADI (20 Aralık 2026, Murat: "Gerçek mağazalarda yayınlamadan önce bir alan adı alacağız unutma"): HERKESE AÇIK YAYINDAN ÖNCE kendi alan adı alınacak (Murat alır; ad henüz seçilmedi).
Değişecekler: sunucu adresi (oyun/sunucu.js, davet.js, hesap.js: prism-orchard.tiryakimurat5555.workers.dev → alan adı; Cloudflare'de Worker'a özel alan bağlanır), davet bağlantıları /d/KOD,
app-ads.txt (alan adının kökü), Play/App Store "web sitesi" alanı, gizlilik/destek/hesap silme sayfaları (şimdi GitHub Pages; istenirse alan adına taşınır, Google OAuth yetkili alanı da güncellenir),
ileride iPhone universal link (apple-app-site-association). Eski workers.dev adresi bir süre açık kalsın (eski sürümler ona bağlanır). Murat'a yayından önce hatırlat.
(6) AB İZİN MESAJI (20 Aralık, Murat telefonda yatay + masaüstü görünümle kurdu): AdMob Gizlilik ve Mesajlaşma > Avrupa tüzükleri: taslakta 2 uygulama seçili, hedef "GDPR'ye tabi ülkeler",
seçimler İzin/Seçenekleri yönet/Kapat açık; genel ayarlar meşru menfaat açık, izin modu kapalı. AMA "Taslağı kaydet" ve "Yayınla" SOLUK (neden belirsiz: uygulamalar elle eklendi/mağazaya
bağlı değil olabilir). Mağazaya bağlayınca yeniden dene.
(8) ÖDÜLLÜ REKLAM BİRİMLERİ: İKİ AYRI BİRİM (Murat: "Can" ödül 1, "Hamle" ödül 5; AdMob miktarı yalnız bilgi, oyun sabit verir) → oyun/reklamAyarlari.js REKLAM_ODULLU {can, hamle}×{android, ios}, odulluGoster(tur). Android Can ca-app-pub-3991418751573529/7882516836, Android Hamle ca-app-pub-3991418751573529/2064561444, iOS Can ca-app-pub-3991418751573529/5385180156, iOS Hamle ca-app-pub-3991418751573529/5620663075 YAZILDI (20 Aralık; dördü TAMAM).
ÖDÜLLÜ REKLAM (20 Aralık 2026, Murat: "canlar tamamen tükenince reklamla 1 can; ek 5 hamle de reklamla, şu an bedava"): oyun/reklam.js odulluVarMi/odulluOnYukle/odulluGoster
('kazanildi' | 'kapandi' erken kapatıldı | 'internet' | 'yok') + odulluHataMetni; ödülü TELEFON verir (EARNED_REWARD; sunucu doğrulaması yok, küçük ödüller). CanYokPaneli: can 0 iken yeşil "+1 Can / Reklam izle"
(App canKazan → canEkle 1; sonra "Canın doldu!" + Oyna), sınır yok. Oyun.js teklif kartı: "+5 Hamle / Reklam izle" (ekHamleReklam; yüklenirken gösterge, hata metni kartta, Vazgeç).
Reklam yapılamayan yerde (eski derleme, web, EXPO_PUBLIC_DENEME, Rusya) +5 eskisi gibi ÜCRETSİZ ve can düğmesi yok; bot +5'i ücretsiz alır. Web: araclar/web-deneme/odullu-dene.cjs (__denemeOdullu).
(7) AYARLAR'A "GİZLİLİK SEÇENEKLERİ" DÜĞMESİ: UMP zorunlu tutuyor (AdsConsent.getPrivacyOptionsRequirementStatus REQUIRED iken göster, AdsConsent.showPrivacyOptionsForm aç); yalnız yeni derlemede.
TELEFONDA DENENMEDİ.

## KAZANMA SERİSİ + SEVİYE ÖNCESİ GÜÇLENDİRİCİLER (20 Aralık 2026, Murat: "İki ve üçü yap şimdi. Oyunun dengesini bozmayacaksa")
oyun/seri.js. SERİ: yalnız SIRADAKİ seviyede (no === acik, no ≥ 21, bot değil) sayılır; kazanınca ilerleme.seri+1, kaybedince ya da seviyeden ortada çıkınca 0
(App seviyeBitti / seviyedenCik, surenSeviye.seri); tekrar oynanan eski seviyeler seriyi etkilemez. Ödül (seriOdulu): 1 → 1 çizgili, 2 → 2 çizgili, 3+ → 2 çizgili + 1 bomba;
ZOR SEVİYEDE BOMBA YOK (en çok 2 çizgili). Giriş kartında SeriCubugu (altın/krem pano, 3 basamak: çizgili, çizgili, bomba simgesi; yananlar bu seviyeye gelen ödül).
SEVİYE ÖNCESİ GÜÇLENDİRİCİ: guc.basCizgili / guc.basBomba; giriş kartında BasSecici (TahtaDaire + parça simgesi + krem pano sayı rozeti, seçilince onay), hak Başla'da harcanır
(gucHarca). Seviye 25'ten (BAS_SEVIYE) görünür. Kaynaklar: 25. seviyeye ulaşınca bir kez 2'şer (ilerleme.basHediye; eski oyuncuya açılışta), bölüm sonu ödülüne +1 (tek onlukta çizgili,
çift onlukta bomba), hakkı yokken TAKILDIĞI seviyede (ilerleme.takildi = son kaybedilen sıradaki seviye) ödüllü reklamla o deneme için bir tane (AdMob 'hamle' birimi kullanılır;
web/eski derlemede reklam seçeneği yok). Başla'dan sonra meyveler düşünce mantik.baslangicOzelleri (ortaya yakın sade meyveler, aynı satır/sütunda iki özel yok) parlayarak dönüşür
(Oyun baslangicUygula, ses ozel_olustu, VO "Başlangıç özel meyveleri: ..."). Bulut kaydı (kayitBirlestir, istemci + sunucu SURUM 4) basCizgili/basBomba'yı korur; seri/takildi yerel.
OYUNU KAPATMA AÇIĞI KAPANDI (21 Aralık 2026, Murat "Düzelt"): seri sayılan seviye başlarken ilerleme.seriAcik = no yazılır, bitince/çıkınca silinir; oyun bu işaretle açılırsa (seviye ortasında uygulamadan zorla çıkılmış) seri 0, takildi = o seviye. Web'de denendi (başla → sayfayı yenile → seri 0).
DENGE (araclar/seri-olc.mjs, ~200 örnek seviye, 20 oyun): bot geçme normal 300+ %59 → 1 çizgili %63, 2 çizgili %67, 2 çizgili+bomba %70, iki güçlendirici %68, hepsi %73;
zor %40 → %44 / %48 / (%55, verilmiyor) ; iki güçlendirici %51. Seri kayıpta sıfırlandığı için ortalama etki ~+4-5 puan; güçlendiriciler sınırlı (≈10 seviyede 1).
Web: araclar/web-deneme/seri-dene.cjs (57 normal seri 3, 58 zor, SE, 22 seri 0; tahtada 3 çizgili + 2 bomba doğrulandı). OTA ile gelir (reklam seçeneği yeni derlemede). TELEFONDA DENENMEDİ.

## YARIM SEVİYE KAYDI (21 Aralık 2026, Murat "sekiz ile dördü yapalım": 8)
Telefon oyunu arka planda kapatırsa seviye kaybolmasın: Oyun.js yarimYaz() oyun aşamasında, tahta durgunken (mesgul/güç kipi/bot değil) 1,5 sn'de bir ve arka plana geçince
anlık görüntü yazar (imza değişmişse): {no, hedef JSON, t, oz, engel, zemin, hamle, puan, toplanan, ist, ekHamle, sayac {mantar, cark, ek, yon}, mantik: M.oyunDurumuAl() (yerYonu,
gunduz, yasakSira, aktifSiparis), zaman} → App yarimKaydet → AsyncStorage 'meyve-yarim-v1' (+ seri, harcanan can). Teklif kartı (+5) açılınca, seviye bitince ya da çıkınca silinir.
Açılışta geçerliyse (seviye var, hedef aynı, hamle > 0, deneme paketi değil) ana ekranda Paneller DevamPaneli (kurdele "Yarım kalan seviye", oynat simgesi, "N hamle", seri
varsa uyarı; yeşil Devam et / tahta Vazgeç). Devam et → Oyun devam prop'u: parçalar yerinde kurulur, giriş kartı atlanır, VO "Seviye N, kaldığın yerden devam ediyorsun". Vazgeç = seviyeden
çıkmak (seri 0, takildi). seriAcik açığı: kayıt aynı seviyeye aitse seri sıfırlanmaz (karar karta kalır). Can harcanmışsa yeniden düşülmez (harcanan). Animasyon ortasındaki son
1,5 sn kaybolabilir (en son durgun tahta döner). Web: araclar/web-deneme/yarim-dene.cjs (hamle → yenile → kart → tahta/hamle/puan birebir; SE'de Vazgeç seriyi sıfırlar). OTA ile gelir. TELEFONDA DENENMEDİ.

## GÜNLÜK GÖREVLER (21 Aralık 2026, Murat "sekiz ile dördü yapalım": 4)
oyun/gorev.js (saf): her gün 3 görev, tarihten tohumla (aynı gün herkes/hep aynı): 1 meyve (N meyve ya da N çilek/limon/... patlat), 1 özel (çizgili/bomba/gökkuşağı yap, iki özel birleştir),
1 seviye (N seviye kazan, N yıldız topla, 3 yıldızla geç). Zorluk açık seviyeye göre (<60 / <300 / sonrası). Ödüller: meyve görevi 1 +3 hamle, özel 1 çekiç, seviye 1 can (acik≤20 karıştır);
üçü alınınca SANDIK: 1 başlangıç çizgilisi + 30 dk sınırsız can (acik<25: çekiç + karıştır). Ödüller panelde "Al" ile alınır. Seviye 10'dan (GOREV_SEVIYE).
Sayım App seviyeBitti'de (bot değil): seviyeSayaclari(ist) — Oyun istRef'e meyve türü sayacı `tur` eklendi; kaybedilen seviyede de meyve/özel sayılır, kazan/yıldız yalnız kazanınca (eski seviye tekrarı da sayılır).
Biten görev VO'da duyurulur. Kayıt 'meyve-gorev-v1' {gun, liste, ilerleme, alindi, sandik} (bulut kaydına girmez). oyun/GorevPaneli.js: kurdele "Günlük görevler", krem pano satırlar (biten altın), görev simgesi
(meyve/özel resimleri, kupa, yıldız), bal çubuk + "21/35", ödül simgesi ya da küçük yeşil "Al", alınmışsa onay; altta Sandik + ödül, "Sandığı aç", "Yeni görevler: N saat", tahta Kapat; kısa ekranda ScrollView.
Ana ekran: 5. alt düğme (Günlük ile Davet arası) assets/arayuz/gorev.png (parşömen + yüzlü çilek; ElevenLabs akış xuolYFbLSNQzAcbrOA2v düğüm gZRHNbVWWNGq4GViCnO3, üretim V6S4TFilkgiyhEXpjGav,
Deneme adaylar/gorev_2.png), alınacak ödül varken kırmızı "!"; 5 düğme sığsın diye düğme boyu düğme sayısına göre, ara 5 px. Paneller odulMetni basCizgili/basBomba adlarını da bilir.
Web: araclar/web-deneme/gorev-dene.cjs (telefon + SE; hamle → sayaç, Al → çekiç +1). OTA ile gelir. TELEFONDA DENENMEDİ.

## SIRALAMA TABLOLARI + REKLAM İZİNLERİ (21 Aralık 2026, Murat: "4. Yapalım. Yeni paket ile gelecek tüm özellikleri ekleyelim ki tek seferde paketleriz"; seçimler: üç tablo, iPhone takip izni sorulsun)
TABLOLAR: en yüksek seviye (kazanılan en büyük seviye no), toplam yıldız, haftalık puan (bu hafta kazanılan seviyelerin puan toplamı; hafta = pazartesi 00:00 UTC, basarim.js haftaAnahtari,
sayac haftaAnahtar/haftaPuan, seviyeIstatistigi puan alır). basarim.js SIRALAMALAR/SIRALAMA_VAR (yerel modülde skor varsa), bildir() artınca yerel.skor (bildirilen 'lb:<id>[:hafta]'),
siralamalariGoster. Yerel modül modules/oyun-basarim: skor(kimlik, deger) + siralama() (iOS GKLeaderboard.submitScore + GKAccessPoint .leaderboards; Android LeaderboardsClient submitScore +
allLeaderboardsIntent). APPLE (Deneme prism-ios islem=lb, araclar/prism_lb.mjs; lb-durum listeler): po_lb_seviye, po_lb_yildiz, po_lb_hafta (TEKRARLI: recurrenceDuration 'PT168H', rule
'FREQ=DAILY;INTERVAL=7' (WEEKLY kabul edilmiyor), başlangıç gelecekteki ilk pazartesi = 28 Aralık 2026; öncesinde haftalık puan Game Center'da görünmeyebilir), 6 dil ad + birim eki, 512 jpg resim
(araclar/basarim/siralama.json + siralama/<k>.jpg). GOOGLE (islem=pgslb, prism_pgs_lb.mjs; YALNIZ İNGİLİZCE): CgkI2o2-yucdEAIQZQ seviye / ZQ… → oyun/basarimKimlik.js GOOGLE_SIRALAMA; TASLAK, simge
yüklemesi 503 (başarımlardaki gibi): Murat Play Console'da Sıralama tablolarını yayınlamalı (simge gerekirse araclar/basarim/siralama/*.jpg). Ayarlar: "Kupalar" tahta düğme (SIRALAMA_VAR iken;
yoksa eskisi gibi Başarımlar) → Paneller KupaPaneli (kurdele "Kupalar", kupa + kürsü resmi assets/arayuz/siralama.png (ElevenLabs üretim aerjQIyc3bwX5bFveXuH, Deneme adaylar/siralama_2.png),
yeşil Başarımlar / Sıralamalar, tahta Kapat). Web: araclar/web-deneme/kupa-dene.cjs (globalThis.__denemeYerel = { OyunBasarim: {...} }; expo-taklit requireOptionalNativeModule bunu döndürür).
REKLAM İZİNLERİ: reklam.js hazirla() UMP gatherConsent sonra iPhone ATT (expo-tracking-transparency ~58.0.2, requireOptionalNativeModule('ExpoTrackingTransparency') ile; izin metni google-mobile-ads
eklentisinin userTrackingUsageDescription'ı, İngilizce; skAdNetworkItems cstr6suwn9). App: acik ≥ 15 iken ana ekranda 2,5 sn sonra bir kez reklamIzinleri() (pencereler oyun sırasında çıkmasın).
Ayarlar'da "Reklam izinleri" tahta düğmesi yalnız UMP privacyOptionsRequirementStatus REQUIRED iken (gizlilikSecenekleriGerekli/Ac; web __denemeGizlilikSecenek). Gizlilik sayfası: Reklamlar,
Game Center/Play Games, Bildirimler bölümleri (EN+TR). PLAY VERİ GÜVENLİĞİ 21 Aralık KAYDEDILDI: cihaz kimliği reklam için paylaşılır, yaklaşık konum + performans tanılama (Galaktik'teki gibi).
MURAT'IN ELLE YAPACAKLARI (derlemeden önce/sonra): Play Console "Reklamlar: Evet" + "Reklam kimliği" beyanı, Play Games sıralamalarını yayınla, App Store gizlilik etiketi (Takip: Device ID +
Advertising Data; ayrıca User ID, E-posta, Gameplay Content), app-ads.txt (alan adı alınınca). YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir. TELEFONDA DENENMEDİ.
ZAMANLAMA (21 Aralık 2026, Murat): "Mağaza aşamalarını playstore test süreci bitince yapacağız. Şu an 11. gündeyiz. Appstore yüklemesini de o zaman yapacağız." → Play kapalı test 14 günü
dolana dek (~24 Aralık) YENİ MAĞAZA DERLEMESİ YOK, Play Console beyanları ve App Store gizlilik etiketi de o zaman. O güne dek yalnız OTA (JS) işler.

## EL İLE GÖSTERME (21 Aralık 2026, Murat seçti)
Oyun.js ElGosterge: yeni mekaniğin ilk seviyesinde (tanitimAl(seviye) varsa) ve 1-3. seviyelerde, seviye İLK KEZ oynanıyorsa (enIyi yok, yarım kayıttan devam değil, bot değil) Başla'dan sonra
ilk hamle yerine el çıkar: M.enIyiHamle (hedefe en çok yarayan; yoksa ipucu hamlesi) iki hücresi altın çerçeveyle nabız atar, beyaz eldiven el (assets/arayuz/el.png, ElevenLabs üretim
029Wu4zuTQHaUyIuvYlq, Deneme adaylar/el_1.png; parmak ucu resmin x %35,5 / üst) ilk meyveye basıp öbürüne kaydırır, döngü. Oyuncunun ilk hamlesinde (hamleYap, ayna değil) kaybolur, sonra
normal ipucu. VO'dan gizli (ekran okuyucu ipucu kendiliğinden okunmaz kuralı). Web: araclar/web-deneme/el-dene.cjs (globalThis.__denemeElKare sabit kare; 1 ve 41'de var, kazanılmış 41'de yok).
ELEVENLABS KREDİSİ BİTTİ (21 Aralık, 77 kredi kaldı; plan ~12'sinde yenilenir): yeni resim üretilemez. OTA ile gelir. TELEFONDA DENENMEDİ.

## ADİL BOT ÖLÇÜMÜ + VİDEO DÜZELTMELERİ (22 Aralık 2026, Murat 1-6. seviyelerin videosunu gönderdi)
ÖLÇÜM HATASI: araclar/bot.mjs seçtiği hamlenin benzetimini (düşecek rastgele meyveler dahil) aynen uyguluyordu → bot geleceği görüyordu, BÜTÜN eski bot yüzdeleri iyimser.
`ADIL=5` ortam değişkeni: hamle 5 rastgele düşüşün ortalamasıyla seçilir, sonra yeni rastgele düşüşle oynanır. BUNDAN SONRA DENGE ÖLÇÜMÜ ADIL=5 İLE. (Varsayılan hâlâ eski; kivam/zorlastir eski ölçümle ayarlandı.)
Sonuç: 1-50 ort. %91 → ~%80; en kötüler puan hedefliler: 24 %92→%30, 29 %88→%28, 34 %87→%35. 51+ 50 örnek: %57 → %45. Uygulandı: aşağıda DENGE v2.
Oyun: Garden Party tek satır + oyun yazısı (Ovgu), PanoArka/Hap3 parçaları 1 px üst üste (dikiş çizgisi), GirisKart resimler yüklenince açılır (en geç 350 ms), App SahneAlti (seviye geçişinde mavi parlama),
M.enIyiHamle 3 düşüş ortalaması, 5. seviye tanıtımının ilk cümlesi kısa. TELEFONDA DENENMEDİ.

## DENGE v2: ADİL BOTLA YENİDEN AYAR (22 Aralık 2026, Murat "İkisini de yap") — GÜNCEL DENGE BU, ZORLUK EĞRİSİ / HEDEF KIVAMI'ndaki bot yüzdeleri ESKİ (iyimser) ölçüm
ARAÇ araclar/denge.mjs (+ bot.mjs egriOlc: oyun bol hamleyle bir kez oynanır, kazanmak için gereken en az hamle yazılır → tek ölçüm bütün hamle sayılarının oranı). Paralel
.github/workflows/denge.yml (72 parça, ~25 dk) → araclar/denge/z*.json → `bun araclar/denge.mjs uygula araclar/denge/*.json`. zorlastir.mjs / kivam.mjs / seviye-testi eski (geleceği gören) ölçüm: DENGE İÇİN KULLANMA.
BOT: puan hedefinde oluşan özel meyve değerli (250/400/600), acikHedef (seviyeler.js): tamamlanan hedefi toplamaya devam etmez (oyundaki bot + gösteren el de).
1-50: yalnız kolaylaştı, hepsi ≥%86 (24 %56→%87: 30 hamle, 4750 puan). 37, 40, 43, 46, 49, 50, 27, 30, 42 hafifletildi (hamle yığmak yerine hedef). Yıldız eşikleri yalnız düştü.
DİKKAT: elle seviyeler çift bölümlerine KAYNAK: hedef/düzen değişirse eski hali `bagis: { hedef, duzen }` alanında kalmalı (seviyeKaynagi BAGISCI), yoksa ileri seviyeler değişir ya da kurulamaz (2328 çöküyordu).
51+: hedefOran aynı; 12.750 seviye. normal ort. %50 → %59 (hamle ~19→21), zor %29 → %39 (hamle ~15→17); %20 altı 834 seviyeden 0'a (ölçümde). Yıldızlar yeniden, 3★ en çok 2★'ın 2 katı
(eskiden 800.000 puan isteyen seviye vardı). Bağımsız tohumla 220 örnek: normal %60, zor %40, kazananda yıldız 1/2/3 = %41/34/25. Yarım kayıt eski hedefliyse geçersiz olur (yalnız hedefi değişen 1-50). TELEFONDA DENENMEDİ.

HEDEF KUTUSU (22 Aralık): 4+ hedefli 2257 seviyede üst kutular ekranın yanlarından taşıyordu → Oyun.js HedefKutusu ikiSira (22 px simge, 14 px sayı, iki sıra); 375 ve 390 genişlikte denendi.

## OYUN GENEL DENETİMİ (22 Aralık 2026, Murat: "baştan sona incele, tutarsızlıkları saçma yerleri bul düzelt, gerçek bir oyuna dönüştür")
DÜZELENLER: giriş kartında geri düğmesi (önceden çıkmak için Başla'ya basıp can kaybetmek gerekiyordu); Duraklatıldı kartında "Çıkarsan 1 can gider. Kazanma serin sıfırlanır." (Oyun cikisKaybi);
kaybetme kartında puan yok, yeşil "Tekrar dene", "1 can gitti."; kartlarda kalan hedef cümle yerine KartHedefi (HedefKutusu); "Biraz kaldı!" yalnız azKaldi (≤%20) iken; teklif kartında elindeki +3 Hamle
kullanılabilir; bölüm sonu ödülünde başlangıç güçlendiricisi de görünür; kart açıkken güçlendirici rafı karartmanın ÜSTÜNDE parlıyordu (zIndex; perde artık zIndex 60, raf içinde zIndex VERME); duraklatınca bot bekler;
ANDROID GERİ TUŞU (App geriRef + Oyun geriTusu; önceden her yerde uygulamadan çıkıyordu); kazanınca can iadesi canIade (oynarken dolan can 5'i aştırıyordu); ana ekranda yıldız "n / 38400" → n; kilitli düğmeye ve boş
güçlendiriciye basınca yazılı kutu; Günlük Ödül arka planı ana ekranla aynı sahne; çift tanıtımı kısa ("A + B", "İki bahçe bir arada!"); 106 şenlik bölümünün sahnesi adına uyar (Kar Tanesi kışta, Fener Alayı gecede…);
hayvan/dev hedef simgesi tahtadaki tür; HEDEFSİZ NESNELER: seviyeKaynagi hedefTamamla (nota, hazine, mozaik, güneş/ay, terazi tahtadaysa hedefte; 210 seviye, denge.mjs ile yeniden: %46→%59).
Yardımcı/engel olan hedefsiz nesneler (çark, kazan, çan, kuyruklu yıldız, örümcek…) bilerek öyle. DENEME: araclar/web-deneme/tur.cjs (bütün ekranlar, telefon + SE), geri-dene.cjs. TELEFONDA DENENMEDİ.

## TASARIM DENETİMİ (22 Aralık 2026, Murat: "tasarımı baştan sona incele, birbirine uymayan yerleri düzelt")
Bütün ekranlar telefon + SE boyunda yan yana karşılaştırıldı; kararlar GÖRSEL TUTARLILIK KURALLARI > SEÇİLMİŞ PARÇALAR'da. Yeni resimler araclar/tasarim-resimleri.py ile kredisiz üretildi: kalp (sonsuz kalpten),
bulut_kayit (damlasız), kure (dil; önce emojiydi), nesne/ari (arı efekti; önce emojiydi). Ayarlar alt düğmeleri eşit boyda ikişerli; ana ekran rozetleri tek satır (SE + iki haneli sayılarla denendi).
Web taklidi: onLayout artık offsetWidth (yeşil düğme küçük görünme hatası bitti), kısa ekranda güvenli alan 20/0; web'de düğme yazısı iki satıra bölünebilir (telefonda tek satır + küçülür). TELEFONDA DENENMEDİ.

## TELEFON VİDEOSU DÜZELTMELERİ (22 Aralık 2026 akşam, Murat'ın 129 sn ekran kaydı: ana, günlük, ayarlar, harita, diyar seç, seviye 29)
Video tasarım denetiminin telefonda doğru göründüğünü doğruladı. Bulunup düzelenler: (1) ekran değişirken ~100 ms açık mavi parlama → App SahneAlti artık HER ekranın altında hep duruyor (AnaEkran/Günlük kökü
saydam) + gorsel.js Beliren (130 ms bekle + 200 ms solma; harita 220); (2) kart önce yalnız yazılarla açılıyordu (çerçeve resmi ~600 ms'de geldi, yedek süre 350 ms'ydi) → çerçeve yüklenince +140 ms, yedek 1200 ms;
(3) açılış animasyonunda "Prism Orchard" sistem yazısıyla kalıyordu → Text key/opacity yazı tipi hazır olunca; (4) harita zemini: her ikinci resim TERS döşeniyordu (baş aşağı ağaçlar) → araclar/harita-dose.py
ile 14 tema dikişsiz (1080x1292, HARITA_ORAN), geçişler gecis_<tema>.png (çizgi çizgi görünüyordu), üstteki mavi şerit ve alttaki boş çayır gitti (özgün 1080x1912 resimler git geçmişinde: 73076a3);
(5) Diyar seç listesi kurdelenin altında kesiliyordu; (6) Ayarlar'da düğme sayısı tekse ilk düğme satırı doldurur; (7) puan hedefli seviyenin giriş kartı da simgeli (yıldız + sayı; VO cümlesi aynı);
(8) BEDAVA ÇIKIŞ: hiç hamle yapılmadan ve güçlendirici harcanmadan çıkılırsa can ve seri geri gelir (Oyun bedavaCikis → geri(true) → App seviyedenCik(true)); (9) VO: kart açılınca imleç kurdele başlığına
gider (KurdeleBaslik, 900 ms, sendAccessibilityEvent 'focus'; önce arkadaki tahta karesinde kalıyordu). Web: bedava-cikis-dene.cjs. (1)(2)(3)(9) webde ölçülemez, TELEFONDA DENENMEDİ.

## SUNUCU VERİSİ + FENER SEVİYELERİ (22 Aralık 2026 gece, Murat "3 ve 5")
VERİ (ozet.json 22 Aralık): 6 kayıt; 1 iPhone (Murat, 25+ seviye), 5 Android hepsi yalnız 1. seviyeyi açmış, hiç bitirmemiş (büyük olasılıkla Google'ın yükleme sonrası otomatik denemesi; kanıt yok). Hata kaydı 0.
Yani İNSAN TEST KULLANICISI verisi YOK; denge hâlâ yalnız bota dayanıyor. HATA DÜZELDİ: kazanınca `kalan` hep 0 gidiyordu (şenlik hamleyi sıfırlıyor) → Oyun kazanKalan; "son hamle" gizli başarımı her galibiyette
açılıyordu → yeni sayaç sonhamle2. 22 Aralık öncesi ortKalan verisi geçersiz.
OKUMA DİKKAT: ~/prism-sunucu-wt orphan dal; `git pull` KULLANMA (Deneme main'i içine karıştırdı): `git fetch origin prism-sunucu && git reset --hard FETCH_HEAD`, sonra `git push origin HEAD:prism-sunucu`.
FENER 231-240: yeni alan seviye.hazir = [[r,c,'satir'|'sutun'|'bomba']] (mantik.duzenliTahta etkinSeviye'den okur; cift.js TEMEL_ALAN'da, çift bölümlerine geçmez): seviye hazır özel meyveyle başlar, oyuncu fenere nişan alır.
Hamle 36/45/38/55/32/45/43/55 → 14/22/17/17/26/24/24/20 (231-237, 240; 238, 239 aynı); adil bot %60-74, bağımsız tohum 100 oyun. Eski hedef/düzen `bagis`'te; öteki 12.792 seviye özet karşılaştırmasıyla birebir aynı.
Web: araclar/web-deneme/fener-dene.cjs. TELEFONDA DENENMEDİ.

## MAĞAZA GÖRSELLERİ v2 (22 Aralık 2026 gece, Murat "Tüm mağaza görüntülerini hazırla") — GÜNCEL SET BU, 18 Aralık'takiler ve magaza-ekran.yml ESKİ
İKİ MAĞAZA SAYFASINA DA YAZILDI (23 Aralık, aşağıda MAĞAZA SAYFALARI). Bütün set `magaza-gorseller` dalında (main'de yalnız telefon): play/ekran (1080x1920), play/tablet (1440x2560; 7+10 inç), appstore/iphone-69 (1320x2868),
appstore/ipad-13 (2064x2752); 6 dil (es iki kez: es-419 / es-MX) × 8: patlama, kombo, harita, tanıtım, gece bahçesi (234), 3 yıldız, günlük ödül, günlük görevler. "İnternetsiz oyna" görseli KALDIRILDI (reklamlı sürümde
her 10 seviyede internet gerekiyor; mağaza metninde de bu söz yok). Öne çıkan görsel, simge ve video aynı kaldı.
PLAY'E GÖNDERME: play-islem islem=listeAdres hedef=https://raw.githubusercontent.com/tiryakimurat5555-ton/meyve-oyunu/magaza-gorseller/play (Deneme prism play.mjs artık tablet/<dil> görüntülerini de yükler; 23 Aralık çalıştı).
YENİDEN ÜRETME: .github/workflows/magaza-tur.yml (girdi sahneler, ör. "patla kombo" → dallar magaza-<cihaz>ek-<dil>; boşsa hepsi → magaza-<cihaz>-<dil>), ~1 saat. Tek Android emülatörü `wm size/density` ile dört cihazın nokta ölçüsünde
(iPhone simülatörü kare başına 30 sn sürüyordu; gerçek iPhone simülatör karesiyle yan yana yerleşim aynı, durum çubuğu kırpılır). App.js EXPO_PUBLIC_MAGAZA_TUR turu + EXPO_PUBLIC_YAVAS ağır çekim; hazır hamle tahta durulunca yapılır.
Sonra kareler araclar/magaza/plan.json `kaynak`ta seçilir (tablet/iPad yakınlaştırma `yakin`), `python3 araclar/magaza/cerceve.py plan.json <telefon|tablet|max|ipad> <ham> <çıkış>`.

## MAĞAZA SAYFALARI (23 Aralık 2026, Murat: "Asıl üretime başvurmadık ama mağaza sayfalarını şimdiden hazırlayabilir miyiz")
METİNLER: araclar/magaza/metin_yap.py Play listelerini (günlük görev, seri, davet bölümü; "rahat zorluk" sözü çıktı) günceller, App Store metinlerini magaza/appstore/metin.json'a üretir (TalkBack yok, Game Center satırı var).
Değişince liste/*.txt ve metin.json'u `magaza-gorseller` dalına da kopyala (raw önbelleği ~5 dk).
APP STORE (taslak, 1.0.0 PREPARE_FOR_SUBMISSION, releaseType MANUAL): Deneme prism-ios `islem=magaza` (araclar/prism_magaza.mjs; magaza-durum yalnız okur): 7 yerel × ad, alt başlık, açıklama, anahtar, tanıtım, destek/gizlilik adresi,
Oyunlar > Bulmaca + Gündelik, 8 iPhone + 8 iPad görüntüsü. İncelemeye GÖNDERMEZ.
APP STORE'DA KALAN: yeni derlemeyi bağla, fiyat (ücretsiz) + ülkeler (Galaktik'te Çin hariç), yaş derecesi, içerik hakları, inceleme iletişimi, gizlilik etiketi (Murat ASC'de), başarım + sıralamaları sürüme ekle.
PLAY: listeAdres ile 7 dil KAYDEDILDI (telefon 8, tablet 7+10 inç 8'er, web sitesi GitHub Pages). DİKKAT: play-islem `kuru` girdisi yalnız "evet" kabul eder; "true" yazınca gerçekten kaydeder. listeAdres'te metin=<site> verilmezse site silinir.

## YILDIZ SANDIĞI + TAKILANA YARDIM (23 Aralık 2026, Murat "Yap")
KARŞILAŞTIRMA RAPORU (23 Aralık): https://claude.ai/artifact/Va4xhffFKkdU81a9BoujxS (benzer oyunlara göre eksikler; önerilip SEÇİLMEYENLER: süreli etkinlik, para, "reklamları kaldır", ilk zorunlu reklamı 30-40'a almak).
oyun/yildizSandigi.js (saf): her 20 yeni yıldızda bir sandık, SANDIK_SEVIYE 5'ten görünür. Yıldız harcanmaz; ilerleme.yildizSandik = açılan sandık sayısı. Ödüller beşli döner: çekiç+can / karıştır+15 dk sınırsız /
+3 hamle+can / başlangıç çizgilisi+15 dk / BÜYÜK (çekiç, karıştır, +3, başlangıç bombası, 60 dk); 21'den önce can, 25'ten önce başlangıç meyvesi yerine çekiç/karıştır. Eski oyuncuya en çok 3 sandık (kayitBirlestir sandikSayisi:
alan yoksa floor(yıldız/20)-3). BULUT: yildizSandik birleştirmede en büyüğü; aynı dosya sunucuda da güncellendi. oyun/SandikPaneli.js: SandikSatiri (ana ekranda Oyna'nın üstünde krem pano + çubuk; hazırken altın + zıplar),
SandikPaneli (kart; içindekiler, Sandığı aç, Sıradaki sandık), SandikDolus (kazanma kartında çubuk, yeni yıldızlar uçar). GorevPaneli Cubuk/OdulSimge artık dışa açık (basBomba simgesi eklendi).
TAKILANA YARDIM: hiç geçilmemiş aynı seviyede 3 kayıptan sonra +2, 5'ten sonra +4 hamle (ilerleme.kayip {no, n}; kazanınca ya da başka seviyede kaybedince sıfırlanır; bot sayılmaz; ortada çıkmak sayılmaz). Oyuncuya söylenmez;
App.js surenSv seviyenin hamlesi artmış kopyasını verir (kart ve VO doğru sayıyı söyler). ÖLÇÜM (araclar/yardim-olc.mjs, adil bot, 120 seviye × 20 oyun): normal %56 → +2 %64 → +4 %71; zor %39 → %46 → %56.
Sandık ~10 seviyede bir güçlendirici demek: tek seviyede +3 hamle ≈ +11 puan, ortalamada ~+1 puan (hesap, ayrıca ölçülmedi). Web: araclar/web-deneme/sandik-dene.cjs (telefon, SE, tablet, 5 dil). OTA ile gelir.
23 Aralık 09:15 Murat'ın iPhone videosu (66 sn): iki sandık açıldı, ödüller sayaca geçti (çekiç 5→6, karıştır 0→1, 15 dk sınırsız), VO ödülü okuyor. Düzelen: sandık açılınca kart kısalıp zıplıyordu (çubuk ve düğme kayboluyordu)
→ çubuk ve düğme yeri sabit. Takılana yardım TELEFONDA DENENMEDİ. VO SESİNİ YAZIYA DÖKME: kayıtta VO sesi varsa faster-whisper (pip; model huggingface'ten iner) kısa parçalarla.

## ŞENLİK PUANI DÜZELTMESİ (23 Aralık 2026, Murat'ın 09:30 videosu: seviye 29'u 18 hamle artırıp 7130 puanla 1 yıldız aldı)
HATA: yıldız eşikleri kalan hamleyi 220 puan sayıyordu (bot.mjs), oyunda ise şenlik tahtayı bir kez temizlediği için kazanç ~1450'de doyuyordu (15 hamle: varsayım 3300, gerçek ~1450). Çok hamle artıran az yıldız alıyordu.
DÜZELTME: Oyun.js SENLIK_PUAN 100: çizgiliye dönüşen her hamle de +100 (meyvenin üstünde "+100"); fazlası zaten 100'dü. ÖLÇÜM araclar/senlik-olc.mjs (ARALIK=ilk-son-adet), kazananda yıldız 1/2/3:
1-50 %67/26/7 → %44/33/23 (tasarım 37/37/26); 51+ %48/32/21 → %33/37/31 (tasarım 44/31/25). Eşikler değişmedi. Yıldızla dolan sandık ve yıldız başarımları da hızlanır. Web: senlik-dene.cjs (7 hamle → +700).
VİDEODA DOĞRULANAN: kazanma kartında yıldız sandığa uçuyor, çubuk 1/20 → 2/20, ana ekran 42 yıldız, VO "Yıldız sandığı, 20 yıldızdan 2 tanesi toplandı". "+100" TELEFONDA DENENMEDİ.

## MEYVE ALBÜMÜ (23 Aralık 2026, Murat "Beşi yapalım")
oyun/album.js (saf): 109 kart, 5 sayfa: Meyveler 9 (6 meyve + çizgili, bomba, gökkuşağı), Engeller 26, Hayvanlar 19, Yardımcılar 24, Sürprizler 31. Kart = TANITIM anahtarı; onu getiren seviye GEÇİLİNCE bulunur (acik > seviye; ayrı kayıt yok,
eski oyuncununkiler hazır). ilerleme.album = albüm son açıldığındaki acik → arada bulunanlar "!" (yalnız telefonda). Albümde olmayan: guc, kar2, fici_odul. YENİ MEKANİK EKLENİNCE anahtarını SAYFALAR'a ekle.
oyun/AlbumEkrani.js: tam sayfa (kök TAM), kurdele, doluluk çubuğu, 5 sekme (seçili GucDaire altın, ötekiler TahtaDaire), krem pano sayfa, kart → GirisKart (büyük resim, açıklama = tanıtım metni, ilk görünüş; meyvelerde "N tane patlattın").
AlbumHaberi: tanıtım seviyesi ilk kez geçilince kazanma kartının üstünden altın "Albüme eklendi!" iner. Ana ekranda rozetlerin altında sağda yan düğme (seviye 5'ten; alt sıra dolu). Meyve sayıları basarim.js tur0-5 (bugünden sayar, bot sayılmaz).
SAYFA ÖDÜLÜ (23 Aralık, Murat "Ekle"): tamamlanan her sayfa BİR KEZ 1 çekiç + 30 dk sınırsız can (acik ≤ 20: 1 çekiç + 1 karıştır); sayfanın altında şerit (SayfaOdulu; hazırken altın + "Al"), sekmede ve ana ekranda "!".
Alınanlar ilerleme.albumOdul {sayfa: true}; kayitBirlestir'de birleşim (istemci + sunucu aynı dosya). Meyveler sayfası 9. seviye geçilince dolar; hayvanlar 961, sürprizler 1061, engeller 1071, yardımcılar 1081.
Sunucudaki kayitBirlestir CANLI (prism-sunucu 51de45f, 23 Aralık akşam; öğlen Deneme'nin GitHub Actions ödeme/harcama sınırı işleri durdurmuştu, sonra düzeldi). DENEME NOTU: file:// sayfasında reload bazen
localStorage'ı siler (oyun hatası değil), kaydı yeni sayfaya elle taşı. 
TELEFON VİDEOSU (23 Aralık 17:08, Murat, 236 sn, ödül şeridinden ÖNCEKİ sürüm): albüm, kartlar, sekmeler, kilitli kart notu, kaydırma ve VO etiketleri düzgün. DÜZELEN: kart kapanınca VO imleci boşta kalıyordu →
gorsel.js okuyucuOdak(oge, bekle) (KurdeleBaslik da kullanır): imleç açılan karta, ödül alınınca şeride gider.
İKİNCİ VİDEO (17:41, 38 sn): sayfa ödülü TELEFONDA ÇALIŞIYOR (çekiç 6→7, 30 dk sınırsız can, imleç şeride geçti, "!" kalktı). DÜZELEN: son sıranın iki satırlık adları şeridin altında kesiliyordu → üç sıralık sayfada kartlar
sığacak kadar küçülür (AlbumEkrani kucult); "Kazandın" duyurusu imleç geçişiyle yarıda kesiliyordu → duyuru yok, şerit "Sayfa ödülü alındı: 1 çekiç, 30 dakika sınırsız can" der. DERS: imleç taşınan yerde ayrı duyuru yapma,
bilgiyi imlecin gittiği öğenin etiketine koy. Bu ikisi ve kart kapanınca imlecin dönüşü TELEFONDA DENENMEDİ.
oyun/tanitimResmi.js: mekanik büyük resimleri (Oyun.js'ten taşındı, albümle ortak). araclar/album-resimleri.py: album.png simgesi + 11 al_*.png (ok, yasak, kelime, dev, ikiz, kristal, köpük,
bomba, zincir, şelale, yankı) var olan resimlerden, kredisiz; giriş kartı tanıtımlarında da bunlar görünür. Web: araclar/web-deneme/album-dene.cjs (telefon, SE, tablet, Almanca). OTA ile gelir. TELEFONDA DENENMEDİ.

## OYUN EKRANI ÜST KUTULARI + KÖŞE SÜSLERİ (23 Aralık 2026, Murat'ın 20:26 seviye 30 ekran görüntüsü, yazısız)
Bulunup düzelenler: (1) iki hedefin sayıları farklı hizadaydı (24 aşağıda, 10 yukarıda) → gorsel.js IkonKutu (Buz/Kasa/Fıçı/Tohum simgesi hep verilen boyda kutu), HedefSayi sabit satır yüksekliği (onay işaretiyle aynı);
(2) puan çubuğunun sağ ucu düz kesikti ve bal dolgusunun sol ucunda kahverengi parça vardı (16 Aralık'ta yanlış kesilmiş PNG'ler; sandık, görev, albüm çubukları da) → cubuk_bos_sag, cubuk_dolu_sol/orta yeniden;
(3) hedef ve puan kutusu farklı boydaydı → st.kutuResim minHeight 92; (4) tahta köşelerindeki kodla çizilmiş çiçekler ekran kenarında kesiliyordu ve resimli tarza uymuyordu → KoseSusu (assets/arayuz/kose_cicek, kose_yaprak:
arılı çiçek + sarmaşıktan). Hepsi araclar/cerceve-resimleri.py ile kredisiz. Web: araclar/web-deneme/ust-dene.cjs (30, 24, 7831, 91; SE; iPad). Seviye 30 sayıları doğru (24 buz, 10 kasa, 41 hamle). TELEFONDA DENENMEDİ.

## YAZI BOYU SABİT + SEVİYE 30 VİDEOSU (23 Aralık 2026 20:42, Murat, 118 sn, yazısız)
KÖK NEDEN: Murat'ın telefonunda yazı büyüklüğü ~1,3 kat; oyun yazıları da büyüyordu (web hep 1,0 idi, görünmedi): bölüm ödülü satırı altın çerçeveden taştı, onay işareti gelince buz simgesi ~7 pt aşağı kaydı.
→ oyun/Yazi.js: Text / TextInput allowFontScaling={false}. KURAL: yeni dosyada Text'i 'react-native'den DEĞİL ./Yazi'den al; Animated.Text'e allowFontScaling={false} yaz.
Deneme: araclar/web-deneme/yazi-dene.cjs (window.__yaziOlcek 1.35; büyüyen yazı listesi BOŞ olmalı). Ayrıca 5 ödüllü satır biraz sıkıştı, puan çubuğunun orta parçasındaki dikiş gitti (cubuk_bos_orta).
VİDEODA DOĞRULANAN: ee5a35f üst kutular, köşe çiçekleri, "+100" şenlik puanı, bölüm sonu ödülü (çekiç 8→9…), yıldız sandığı 2→3, Kış Bahçesi'ne geçiş.
UYGULANDI (23 Aralık 21:02, Murat "Yap"): şenlikte 15'ten sonraki her artan hamle 100 yerine 200 puan (Oyun.js SENLIK_FAZLA_PUAN; toplamı tahtanın ortasında "+N" görünür; yıldız eşikleri değişmedi). Sebep: bot 30'u 23 hamle artırıp 1 yıldız aldı. ÖLÇÜM (araclar/yildiz-hizli-olc.mjs, adil bot), 11-50'de
hamlelerin ≥%40'ını artırıp kazananda yıldız 1/2/3: şimdi 75/57/32 → fazlası 200 puan olursa 43/67/54 (300: 28/47/89). 51+ neredeyse etkilenmez. Web: HAMLE=30 senlik-dene.cjs. Telefonda görüldü (seviye 31 videosu).

## SEVİYE 31 VİDEOSU (23 Aralık 2026 21:17, Murat, 47 sn, yazısız)
TELEFONDA DOĞRULANAN: yazı boyu sabit (hiçbir şey taşmıyor), onay gelince simge kaymıyor, puan çubuğu dikişsiz, şenlikte 15×"+100" ve ortada "+400" (17 hamle arttı; 4150 puan, 2 yıldız), "Albüme eklendi! Kar", kazanma serisinin
başlangıç çizgilisi, el ile gösterme, sandık 3→5.
DÜZELEN: (1) sonuç kartında VO yıldız ve puanı hiç okumadı: imleç "Tekrar" düğmesine düştü, duyuru kesildi → ayrı duyuru yok; GirisKart/KurdeleBaslik `okuma` (başlığın etiketi "Seviye 31 tamam! 2 yıldız. Puanın 4150."),
imleç başlığa 900 ve 1800 ms'de iki kez; gorsel.js siraliDuyur (queue: true) → "Günlük görev tamamlandı" ve "Albüme eklendi" okunanı kesmez. (2) haritadan girilen seviyede "Harita" düğmesinde ev simgesi vardı → geriSimge.
(3) bot seviye bitmeden kapatılınca oyun bot oyunu sayılmıyordu (görev, başarım, sunucu verisi ilerliyordu) → bot bir kez açıldıysa s.bot; seri değişmez. Web: araclar/web-deneme/sonuc-dene.cjs (VO=1). TELEFONDA DENENMEDİ.

## ŞENLİĞİ GEÇME + SONUCU PAYLAŞMA (24 Aralık 2026, Murat "3 ve 4. Paylaşım linkinin metni profesyonel olsun yine")
ŞENLİK: ekranın herhangi bir yerine dokununca geçilir (Oyun.js senlikGec; ilk 500 ms dokunuş sayılmaz); altta altın pano "Geçmek için dokun". Kurallar aynen işler, yalnız beklemeler biter (modül düzeyi hizli / sureli / bekle / oynat;
efekt ve ses susar: ses.js efektSus) → puan ve yıldız izlenen şenlikle aynı hesaplanır. YENİ KOD: animasyon beklerken bekle()/oynat() kullan, çıplak Promise yazma (geçilemez). VO: tam ekran düğme, imleç ona gider
("Hedef tamam! Kalan hamleler şenliğe dönüşüyor. Şenliği geç"). PAYLAŞ: kazanma kartında puanın sağında tahta daire + zarf → davet.js sonucPaylas: seviye, yıldızlar, puan / rekor, davet ödülü, bağlantı + kod (6 dil; kod yoksa bağlantısız).
BAĞLANTI ÖNİZLEMESİ: davet sayfasında (prism-sunucu) og:image docs/onizleme.jpg (GitHub Pages) + başlık/açıklama; adrese ?l=<dil> eklenir, önizleme paylaşanın dilinde. Alan adı alınınca ONIZLEME adresi de taşınabilir.
Web: araclar/web-deneme/gec-dene.cjs (SE=1, GEC=0, VO=1, DIL=de). Mağaza sayfaları açılana dek bağlantıdaki indirme düğmeleri test dışındakilere çalışmaz. TELEFONDA DENENMEDİ.

## SEVİYE 37 VİDEOSU (24 Aralık 2026 08:58, Murat, 125 sn, yazısız) — ESKİ SÜRÜM (ee67434'ten önce: eski kar çizimi, şenliği geçme / paylaşma yok)
Güncelleme telefona inmemişti: sürüm yalnız ana ekrandayken arka plana geçince ya da soğuk açılışta gelir; hep seviyede kalınca gelmez. VİDEODA SÜRÜMÜ ANLA: kar yığınında mavi nokta varsa eski.
TELEFONDA DOĞRULANAN: sonuç kartında VO imleci başlığa gidiyor ve "Seviye 37 tamam! 1 yıldız. Puanın 4320." okuyor; yıldız sandığı 11→12; seri başlangıç meyveleri. DÜZELEN: sağ kenar sütununda "+100" yazısının ucu
tahta kenarında kesiliyordu (PuanYazisi içeri çekilir); inmiş güncelleme varken daha yenisine bakılmıyordu (guncelleme.js).

## PLAY ÜRETİM BAŞVURUSU (25 Aralık 2026 09:26, Murat gönderdi) — SONUÇ: DAHA ÇOK TEST İSTENDİ (25 Aralık 19:22 e-postası; e-posta uygulama adı yazmıyor)
Google'ın yazdığı olası nedenler: test kullanıcıları uygulamayla ilgilenmemiş; geri bildirim toplayıp güncellemeyle uygulama yapılmamış. Yeniden başvurmadan önce gerçek kişilerle 14 gün daha kapalı test (en erken ~8 Ocak 2027).
Murat 26 Aralık 22:05'te öğrendi. Aşağısı başvuru öncesi notlar.
Kapalı test şartı doldu (12 kişi / 14 gün). Yanıtlar yalnız gerçek bilgilerle yazıldı: TalkBack kullanan bir arkadaşı oynadı, erişilebilirliği birlikte geliştirdiler; Vitals'ta çökme yok; yükleme 0-10.000.
Sunucu verisi 16 Aralık akşamı başladı: daha önce oynayıp bırakan test kullanıcıları orada GÖRÜNMEZ. Sonuç gelene dek testçiler testten çıkmasın. Red gelirse: daha çok kişiye oynat, yeniden başvur.
Onay ≠ yayın: üretime sürüm Murat onaylayınca gönderilir.

## ALAN ADI prismorchard.com (25 Aralık 2026, Murat Cloudflare'den aldı: 11,17 $/yıl; CANLI)
prism-sunucu Worker'ına özel alan bağlı (www de; eski workers.dev adresi eski sürümler için AÇIK KALIR). Durağan sayfalar prism-sunucu/site/: /, /gizlilik, /hesap-silme, app-ads.txt, simge, onizleme.
gizlilik ve hesap-silme docs/ ile AYNI tutulur (GitHub Pages kopyası da açık: Google OAuth markası ve Play formu hâlâ orayı gösteriyor); birini değiştirince ötekini de değiştir.
OYUN: sunucu.js ADRES, gizlilik düğmesi, davet bağlantıları https://prismorchard.com/d/KOD (sunucu verir). BAĞLANTI OYUNU AÇAR (yalnız yeni paketle): app.json ios.associatedDomains + android.intentFilters (/d/), sunucuda
/.well-known/apple-app-site-association (takım FK88387JD7) + assetlinks.json (Play + Expo sertifikaları); Apple'da ASSOCIATED_DOMAINS yetkisi, yeni profil BK8F686YFT. TELEFONDA DENENMEDİ.
KALAN (paketle birlikte): Play web sitesi + Veri güvenliği silme adresi + App Store adreslerini prismorchard.com'a yaz (Deneme araçlarında adres hazır, çalıştırılmadı); mağaza sayfası açılınca AdMob app-ads denetimi.

## FIREBASE (25 Aralık 2026, Murat kurdu; Android duyuruları için)
Firebase, var olan Google Cloud projesi prism-orchard'a eklendi (Analytics istenmedi; projeyi SİLME: Google girişi de gider), Android uygulaması com.murat5561.prismorchard. google-services.json bu depoda YOK:
Deneme prism dalı gizli/prism-google-services.json → prism-ios `islem=firebase` Expo değişkeni GOOGLE_SERVICES_B64'e (production, sensitive) yazar → araclar/firebase-al.sh okur → app.config.js derlemeye ekler.
firebase-denetle.yml derlemeden denetler; android-derle.yml dosya pakete girmezse düşer. FCM V1 gizli anahtarını Murat Expo'ya kendisi yükledi (25 Aralık 10:03; sohbete/depoya gelmedi); prism-ios `islem=fcm` denetler: firebase-adminsdk-fbsvc@prism-orchard bağlı.
FIREBASE İŞİ TAMAM; Android'de gerçek duyuru yeni paketle denenecek (TELEFONDA DENENMEDİ).

## 3B MOTORU PAKETE GİRDİ (25 Aralık 2026, Murat: "Ekle ama henüz paketlemeleri yapma"; bahçe ekranı AYRI KARAR, onaylanmadı)
expo-gl ~58.0.4 (yalnız yerel motor; oyunda kullanan kod yok, görünür değişiklik yok, yeni izin yok). three.js package.json'da YOK: bahçeye başlanınca eklenir (JS, OTA ile gelir; eski paketlerde
requireOptionalNativeModule ile gizle). HATA BULUNDU: Android R8 küçültmesi GLView kurucusunu siliyordu, 3B ekran açılınca oyun açılış resminde donuyordu → plugins/gl-koru.js (-keep class expo.modules.gl.**). KURAL: yeni yerel
görünüm paketi eklenince Android RELEASE derlemesinde emülatörde aç (R8 yalnız orada görünür).
DENEME `gl-dene` dalında (gl-dene.js + gl-dene.yml): 16 bahçe ürünü, gölge; Android'de gece ışığı ve arka plandan dönüş de çalıştı; iPhone 17 Pro simülatöründe gündüz sahnesi çizildi (ilk karede bir kez GL hatası 1282, sonra 0).
Yazılımsal çizim yüzünden hız ölçülemedi (Android 4 kare/sn, iPhone simülatöründe ilk kare 183 sn): GERÇEK TELEFONDA HIZ BİLİNMİYOR. Android arm64 kitaplığı 0,83 MB.

## YENİ PAKET HAZIR (26 Aralık 2026 gece, Murat "Evet": bildirim sesi onaylı, iPhone + Android paketi derlensin, iPhone TestFlight'a) — aşağıdaki PAKET BEKLİYOR / HENÜZ BAŞLATILMADI notları ESKİ
iOS 1.0.0 (7) VALID, TestFlight iç testte (ios-derle 51998500822; Apple uyarısı: Nisan 2027'den sonra Xcode 27 / iOS 27 SDK şart). Android: android-4 sürümü (prism-orchard.aab, Firebase pakette, AD_ID izni var) PLAY'E YÜKLENMEDİ:
önce Murat Play Console'da "Reklamlar: Evet" + "Reklam kimliği" beyanı. Sonra play-islem yukle, kanal alpha.
SIRA: Murat iPhone'da birkaç gün dener → düzeltmeler (JS ise OTA) → gizlilik etiketi (Murat) + öteki formlar → Bot düğmesi gizlenir → Murat onaylayınca Apple incelemesi. expo-web-browser iki sürüm yükleniyordu → overrides.
GRUP E-POSTASI (test çağrısı) metni hazır, Murat henüz ONAYLAMADI (26 Aralık 22:36). Grup 21 üye; adresler bu depoya YAZILMAZ.

## KUPALAR KARTI GÖRÜNTÜSÜ (26 Aralık 2026 23:32, Murat, yazısız) — YENİ PAKET (7) TELEFONDA
TELEFONDA DOĞRULANAN: Kupalar kartı açılıyor, Game Center başarım bildirimi Türkçe ve rozetiyle geldi ("Dolu Sepet, 50. seviyeyi geç."). DÜZELENLER (araclar/kupa-resimleri.py): kupanın kulp araları beyazdı, resim 160 px / 256 renkti;
terazi (tn_terazi) zincir araları ve gezegen (tn_uzay) halkasının içi de beyazdı. KURAL: beyaz zeminden kesilen resimde kapalı boşluklara (kulp, halka, zincir arası) bak. 23:44: SIRALAMALAR ekranı açıldı, üç tablo Türkçe adı ve resmiyle; ama hepsinde kum saati + "Sıralama yok" (tablolar Apple'da
henüz yayında değil; aynı durumu başka geliştiriciler de yazıyor: puan hatasız gidiyor ama görünmüyor. KESİN NEDEN BİLİNMİYOR). basarim.js skorlariBildir: puanlar artık 50 başarımdan ÖNCE, üçü birlikte gider; Sıralamalar'a basınca
yeniden gönderilir (en çok 3 sn bekler); Apple reddederse nedeni sunucu hata listesine düşer ("siralama <k>: …"; ozet.json hatalar). Haftalık tablo 28 Aralık'ta başlar. TELEFONDA DENENMEDİ.

## iPHONE ÇÖKMESİ (26 Aralık 2026 ~23:45, Murat: ekran görüntüsünü yüklemek için çıktı, dönünce çökme raporu geldi, Paylaş'a bastı) — NEDEN KANITLANMADI
En olası neden: b2ca336 güncellemesi 23:37'de çıkmıştı; oyun ana ekrandayken arka plana geçince guncelleme.js Updates.reloadAsync ile kendini yeniden başlatıyordu (sunucudaki son sürüm 01a2b412 = b2ca336).
KALDIRILDI: reloadAsync hiç çağrılmaz, inen sürüm yalnız sonraki soğuk açılışta gelir (aşağıdaki eski "arka plana geçince yüklenir" notları GEÇERSİZ). KURAL: çalışan oyunda reloadAsync kullanma.
RAPOR OKUMA: Deneme prism-ios `islem=cokme` (araclar/prism_cokme.mjs; tam günlük iş kaydında). 27 Aralık 00:05'te Apple'da henüz rapor yoktu: yeniden bak. Yerel çökmeler sunucudaki hata listesine DÜŞMEZ.

## "HAMLELER BİTTİ" KARTI + REKLAM (27 Aralık 2026 00:07, Murat, yazısız: seviye 51, "Şu an reklam yok")
Kart telefonda düzgün. DÜZELEN: kart açıkken saat / pil siyah kalıyordu → KurdeleBaslik kart başlığında <StatusBar style="light">. REKLAM GELMEMESİ BEKLENEN: Google yardım sayfası (admob/answer/9469204): iOS uygulaması App Store'da
listelenene dek Google reklamı göstermez; yayından sonra inceleme sürerken de sınırlı gelir. reklam.js reklamHatasi: neden sunucu hata listesine ("reklam <tür>: …"). SORULDU (yanıt bekleniyor): yayına dek Google DENEME reklamı
(REKLAM_BIRIM / REKLAM_ODULLU boş = deneme birimi; Apple'a başvurmadan önce gerçek kimliklere dön). AÇIK KARAR: yayının ilk günlerinde reklam dolmazsa oyuncu +5'i alamıyor (bedava verilsin mi).
DENEME NOTU: araclar/web-deneme/odullu-dene.cjs seviyede beyaz kalıyor (eski taklitte eksik bileşen, bu değişiklikten önce de); tahta için araclar/gercek kullan.

## TEKRAR DENE → DOĞRUDAN OYUN (27 Aralık 2026 00:27, Murat, seviye 51 videosu: "Tekrar dene dedikten sonra tekrar tanıtım kartı gelmemeli. Direkt oyuna geçmeliyiz.")
Tekrar dene (kaybedince) ve Tekrar (kazanınca) giriş kartını atlar: App ekran.hemen {secim} → Oyun `hemen`; 380 ms sonra basla(). El ile gösterme de yinelenmez. Başlangıç güçlendiricileri (BasSecici, takılana reklamla olan da) bu yüzden kaybetme
kartına taşındı, seçim yeni denemeye geçer. Can bittiyse can kartından sonra da kart çıkmaz. Ana ekran / haritadan girince kart eskisi gibi. Deneme: tur.cjs `oyun` (kayip_secili, tekrar_tahta). TELEFONDA DENENMEDİ.

## APP STORE BAŞVURUSU (27 Aralık 2026 10:51 Murat: "Oyunumuzu app store a göndersek diyorum"; 10:58: "Bot düğmesi sadece bende aktif olsa… Paketlemeden önce iyice kontrol et")
BOT YALNIZ MURAT'TA: oyun/sahip.js (bulut kaydı tiryakimurat5555@gmail.com'lu Apple / Google hesabına bağlanınca durum.sahip, ya da davet kodu 7G23BH); App botVar → botDegistir null ise Oyun'da düğme ve yeri yok. Deneme paketi / web'de var
(web'de gizlemek: globalThis.__denemeBotsuz). İnceleme notunda Apple'a yazılır. REKLAM GELMEZSE ('yok') +5 hamle ve +1 can ÜCRETSİZ; internet yoksa ya da reklam erken kapatılırsa verilmez. Başvuru GERÇEK reklam kimlikleriyle, deneme reklamı YOK.
PAKET DENETİMİNDE BULUNAN: paylaşma penceresindeki "Resmi Kaydet" için NSPhotoLibraryAddUsageDescription YOKTU (iPhone'da izin yazısı yoksa uygulama kapanır) → app.json + yerel/*.json 6 dil; YALNIZ YENİ PAKETLE (yapı 7'de "Resmi Kaydet"e basma).
Yapı 7 içindeki ilk sürümde Bot + reloadAsync var: başvuruya uygun değil. Apple'ın yapı 7 e-postası yalnız Xcode 27 uyarısı (Nisan 2027).
Deneme prism-ios `islem=basvuru-durum` okur, `islem=basvuru-yaz` boş alanları doldurur (İNCELEMEYE GÖNDERMEZ). GÖNDERMEDEN ÖNCE MURAT'A SOR. Yayın elle (releaseType MANUAL). Murat: gizlilik etiketi.
YAPILDI (27 Aralık 12:00): iOS 1.0.0 (8) TestFlight'ta ve App Store sürümüne bağlı; Android android-5 (Bot düzeltmeli; android-4 yerine BUNU yükle). Fiyat ücretsiz, 174 ülke (Çin hariç), yaş 4+, içerik hakkı, inceleme iletişimi + not, prismorchard.com
adresleri dolu. `islem=basvuru-hazirla`: inceleme TASLAĞINDA 50 başarım + 3 sıralama var; oyun sürümü "cannot be reviewed" ile eklenemedi (büyük olasılıkla gizlilik etiketi boş). SIRA: Murat etiketi yayınlar + yapı 8'i dener →
basvuru-hazirla yeniden → Murat'a son onay sorusu → submitted:true (betikte bilerek yok).

12:15: Murat gizlilik etiketini YAYINLADI, oyun sürümü inceleme taslağına girdi (54 öge). APPLE İNCELEMESİNE GÖNDERİLDİ (12:33, Murat 12:32 "Gönder"): 1.0.0 (8), WAITING_FOR_REVIEW.
Durum: prism-ios `islem=basvuru-durum`. Onaylansa da kendiliğinden yayınlanmaz (MANUAL): Murat "yayınla" deyince. İnceleme sürerken OTA ile büyük değişiklik gönderme (inceleyen de alır). Ret gelirse nedenini oku, düzelt, yeniden göndermeden sor.

## SİTE prismorchard.com (27 Aralık 2026, Murat: "Hazırla yayınla. Tasarımı özgün yap, klasik yapayzeka tasarımına benzemesin") — CANLI
Kaynak Deneme deposu prism-sunucu dalı prism-sunucu/sayfa/ (metin.json 6 dil, sayfa.css, sayfa.js, gorseller.py, uret.py); `python3 uret.py` site/ altına index (en), tr, es, pt, de, fr yazar; dala gönderim yayınlar.
Sayfa yukarıdan bakılan tek bir bahçe haritası: yol boyunca gerçek bölüm tahtaları, kaydırdıkça taştan taşa zıplayan çilek, en üstte oynanabilir 6x6 tahta (dokunma, fare, klavye, ekran okuyucu etiketleri). Mağaza yerinde "Yakında".
OYUN MAĞAZADA AÇILINCA: uret.py MAGAZA'ya bağlantıları yaz (App Store https://apps.apple.com/app/id6847753353; Play id=com.murat5561.prismorchard), üret, gönder. Gerçek telefonda ve VoiceOver ile DENENMEDİ.

## YÖNETİM PANELİ (27 Aralık 2026 13:57, Murat: "Bana özel panel yapar mısın tıpkı galaktik oyunumuzda olduğu gibi")
Ayarlar > "Yönetim" düğmesi yalnız sahipte (sahipMi; web denemesi globalThis.__denemeYonetim) → oyun/yonetim.js POST /panel/bilet {i, o} → uygulama içi tarayıcıda https://prismorchard.com/panel#BİLET (tek kullanımlık, 3 dk) → 12 saatlik
oturum. YETKİYİ SUNUCU DENETLER (prism-sunucu src/panelVeri.js: hesap e-posta özeti ya da 7G23BH kodunun kurulumu). Sayfa src/panel.js (ters eğik çizgi, ters tırnak, dolar-süslü YOK; metinler textContent ile, hata metinleri güvenilmez).
Sekmeler: Genel (çevrimiçi = son 10 dk), Oyuncular (sıra numarası; kurulum kimliği sayfaya gitmez), Seviyeler, Hatalar, İstatistik, Duyuru (ben / Türkçe / hepsi), Hediye (sınırsız can 30 dk - 1 gün). Duyuru ve hediyede önce kişi sayısı,
sonra onay; aynı işlem iki kez uygulanmaz. Hediye davet ödülü yolundan gelir (odul neden 'hediye' → "Hediyen var" kartı). Yeni tablolar oyuncu_gun (günlük oynayan, geri dönenler), panel_islem, panel_anahtar. SURUM 6.
Yerel deneme: `npx wrangler dev` + örnek veri. TELEFONDA DENENMEDİ.

## MAĞAZA SETİ v3 (2 Ocak 2027, Murat: "görselleri yazıları etiketleri her dilde güncel mi" → "Evet") — GÜNCEL SET BU
`magaza-gorseller` dalı (ekran, tablet, App Store iPhone/iPad, metinler). Yeni: yeni patlama efektleri, telefon 7. görsel meyve albümü (tablette yarı boş duruyor: orada günlük ödül kaldı), açıklamalarda yıldız sandığı + 109 kartlık albüm, öne çıkan görsel.
PLAY'E YAZILDI (site prismorchard.com). APP STORE'A YAZILMADI: inceleme sürerken sürüm kilitli → SONRAKİ SÜRÜMDE prism-ios `islem=magaza`; Game Center Portekizce "fase" metinleri de (metinler.json hazır, `islem=gc`). O zamana dek App Store'da 22 Aralık seti durur.
ÇEKİM: `magaza-cekim` dalı (App.js tur: albüm sahnesi, 34. seviye sonucu) ile magaza-tur.yml `ref=magaza-cekim`; kare seçimi araclar/magaza/kare_sec.py (patlama tahtası bütün dillere aynı kareden), sonra cerceve.py. Denetim (yalnız okur): play-islem `magazaDenetle`, prism-ios `magaza-durum`.
main'e magaza/** gönderirken "[skip ci]" yaz: yoksa oyun güncellemesi çıkar.
BOT SERİYE SAYILMAZ: 2 Ocak 14:20 Murat'a anlatıldı, böyle kalıyor.

## TANITIM VİDEOSU v2 (2 Ocak 2027, Murat: "Yeni görünümle hazırla, patlamalı çatlamalı hareketli bir video olsun") — GÜNCEL
magaza/video/Prism Orchard tanitim.mp4 (29,4 sn, 1080x1920, İngilizce arayüz, yanlarda bant yok). Emülatörsüz, ~5 dk: node araclar/gercek/yap.cjs /tmp/gercek + sozluk.mjs → bun araclar/magaza/video-plan.mjs > plan.json (gerçek seviyelerin
tahtası + özel meyveler, `tohum` = düşen meyveler) → node araclar/magaza/video-cek.cjs <klasör> plan.json [ad,ad] [kare atlama: bakış] (saat elle ilerler, kare kare; oyunun çaldığı sesler zamanıyla yazılır) → python3 araclar/magaza/video_kur2.py
<klasör> <çıkış> (kesmeler 0,6 sn'lik vuruşta, sarsıntı, kapanış). magaza-video.yml, video_kur.py, son_kart.py ESKİ. KALAN: Murat YouTube'a yükler (Herkese açık ya da Liste dışı, çocuklara özel DEĞİL, para kazanma kapalı) → magaza/play/video.txt → listeAdres (7 dil).

## OYUN İÇİ DESTEK MESAJI (31 Aralık 2026 22:47, Murat: "Hazırla") — HAZIR, YAYINLANMADI (`destek` dalı; sunucu Deneme `prism-destek` dalı)
Ayarlar > Destek artık e-posta yerine oyun/DestekPaneli.js (konuşma, yazma alanı, Gönder, Mesajları sil); oyun/destek.js. Okunmamış yanıt davet durumuyla gelir (v.destek) → Ayarlar düğmesinde ve Destek'te "!". Sunucu src/destek.js (SURUM 7):
/destek/liste, /gonder (saatte 6, günde 20; k anahtarıyla iki kez yazılmaz), /sil; 12 ay saklanır; yeni mesajda yalnız Murat'a bildirim, yanıtta oyuncuya bildirim. Panelde "Mesajlar" sekmesi (yanıtla, yanıt gerekmiyor, sil). okuma özetinde yalnız destek.bekleyen.
ONAY (31 Aralık 23:00, Murat "Olur"): APPLE İNCELEMESİ BİTİNCE sunucuya + oyuna yayınla ve Play veri beyanını güncelle; yeniden sorma. İnceleme sürerken YAYINLAMA. (Oyunun kendisini App Store'da yayınlamak ayrı: "yayınla" beklenir.)
YAYINLARKEN: prism-destek → prism-sunucu dalına, destek → main; Play veri güvenliği (Deneme prism dalı CSV'de "Other in-app messages" hazır: play-islem veriGuvenligi); Murat ASC gizlilik etiketine Customer Support ekler (API yok). Klavye açıkken görünüş TELEFONDA DENENMEDİ.

## APP STORE'DA YAYINA ÇIKINCA YAPILACAK (27 Aralık 2026 13:19, Murat: "Unutma") — MURAT "yayınla" DEYİNCE BU LİSTEYİ KENDİN AÇ, O SORMADAN HATIRLAT
1. AdMob (https://apps.admob.com): iPhone uygulamasını (~6939126941) App Store sayfasına bağla (6847753353); bağlanmadan Google incelemez, reklam sınırlı gelir (inceleme genelde 2-3 gün).
2. app-ads.txt denetimi (prismorchard.com/app-ads.txt hazır). 3. AB izin mesajı: "Yayınla" 20 Aralık'ta soluktu, yeniden dene. 4. Murat kendi gerçek reklamlarına DOKUNMASIN.
5. Android: aynı bağlama, Play'de herkese açılınca (kapalı testteki uygulama bağlanamaz). Adım adım, bağlantı vererek anlat.

## PAKET BEKLİYOR: SES EFEKTLERİ GÜNCELLENEBİLİR (25 Aralık 2026 12:43, Murat: "Paket başlatma çünkü tüm ses efektlerini güncelleyebiliriz, haliyle bildirim sesimiz de değişebilir")
Yeni paket, seslere karar verilip bildirim sesi kesinleşene dek BAŞLATILMAZ (sonra da Murat'ın açık onayıyla). Oyun içi sesler OTA ile değişir; pakete bağlı tek ses bildirim sesi (assets/ses-bildirim). Sesler değişirse
araclar/bildirim-sesi.py yeni setten yeniden üretilir. Ses güncellemesi henüz "başla" denmiş bir iş DEĞİL.
YENİ SES YÖNÜ (25 Aralık 12:45, Murat: "Ses efektleri müzikler falan çok çocuksu duruyor. Bahtiyar'ın Gemini yapay zekasına ürettireceğim muhtemelen"): SES_KITABI'ndaki marimba/kalimba/ukulele/oyuncak dili ESKİDİ; hedef şık, modern,
yetişkinlere de hitap eden hava (kristal, yumuşak piyano, sıcak synth, derin bas). İstek metni araclar/ses-istegi.py (PROMPTSUZ, Murat 12:49: yalnız oyunun tarzı + 161 seslik liste, tarifi öteki yapay zeka kendi kurar; dosya adları oyundakiyle aynı) → Murat'a "Prism Orchard ses istegi.txt" verildi.
Sesler gelince: süre/düzey/tepe ölç, sesleri işle, muzik-dongu.py ile döngüle, OTA ile koy; prism_bildirim → assets/ses-bildirim (paketle). Kullanım hakkını sor (ticari kullanım).

## REDDEDİLEN SES PAKETİ (25 Aralık 2026 14:23, Murat: "Bunları ekleme. Kod ile üretilmiş sesmiş, yeni fark ettim")
prism_orchard_sesler.zip (161 WAV) EKLENMEDİ: sesler kodla hesaplanmış sentezdi. Yanlışlıkla gönderilen commit 4e05edf aynı dakikalarda geri alındı; oyunda ESKİ SES SETİ (SES v2) duruyor. KODLA ÜRETİLMİŞ SES İSTENMİYOR.
Yeni paket gelirse ÖNCE ölç (saf ton + gürültü, müzikte 4 kHz üstü boş, birebir tekrar eden bölümler = kodla üretilmiş) ve Murat'a söyle; onayı gelmeden oyuna KOYMA. İşleme betiği gerekirse: git show 4e05edf:araclar/sesleri-disaridan.py

## ANA EKRAN + TAHTA + SONUÇ KARTI GÖRÜNTÜLERİ (25 Aralık 2026 17:57-18:01, Murat, yazısız)
Giriş kartındaki 4 düzeltme (b07821b) TELEFONDA DOĞRULANDI. YENİ DÜZELENLER (araclar/anaekran-resimleri.py <kalp_1.png>, kredisiz): ana ekran afişi ve ağacı 256 renge indirilmişti, afiş leke lekeydi → asıldan tam renkli
(KURAL: büyük, yumuşak geçişli resmi 256 renge indirme); "Prism Orchard" yazısı afişin altındaydı → ortada, açılış ve paylaşma resminde de; uçuşan yapraklar düz renkli kutuydu → YAPRAK_RESIM (oyun/yaprakResim.js, renk başına resim:
sahneye yeni yaprak rengi eklenince betiği çalıştır); alt sırada sepet ötekilerden büyüktü → hepsi eşit; sandık kutudan taşıyordu; "Dolu" rozetinin sağı boştu; Oyna yazısının gölgesi kahveydi → yeşil.
TAHTA: çerçeve düz renkli kutuydu, üstte/altta kesik çizgiler vardı → PanoArka (yst.cerceveResim); üç üst kutu eşit genişlik (en az 106); bolum05.jpg'deki iki arı silindi (birinin ayakları puan kutusunun altından çıkıyordu).
SONUÇ KARTI: "Tekrar" düğmesine simge (assets/arayuz/tekrar.png), iki alt düğme eşit genişlik; 11 harften uzun başlık 23 px (taşlara değiyordu). Puan çubuğu 3. yıldız alınmadan en çok %90 dolar (seviye 42'de 2 yıldızken dolu görünüyordu). Gerçekçi önizleme: iPhone, SE, küçük Android, iPad. TELEFONDA DENENMEDİ.

## YILDIZ SANDIĞI KARTI GÖRÜNTÜSÜ (25 Aralık 2026 18:23, Murat, yazısız; ana ekran henüz 3fc61ff'ten önceki sürüm)
DÜZELENLER: bulanık yazı gölgesi yazı kutusunun sağında düz kesiliyordu ("20/20", harita sayıları, taş rozetleri) → stile padding 5 + margin -5 (KURAL: textShadowRadius > 0 olan dar yazıya bunu ekle); "!" rozeti büyüyüp
küçülürken iPhone'da tırtıklıydı → gorsel.js UnlemRozet (iç içe iki daire, kenarlık yok; bunu kullan); sandıktaki ödüllerin arası açıldı, kum saati / çizgili ile "×1" arası eşitlendi. TELEFONDA DENENMEDİ.

## SEVİYE 41 EKRAN GÖRÜNTÜSÜ (25 Aralık 2026 17:46, Murat, yazısız: giriş kartı)
DÜZELENLER: (1) kurdele yazısı aşağıdaydı, "y" kuyruğu altın şeride değiyordu (KurdeleBaslik marginTop -28, bütün kartlar); (2) hedef / kutu sayılarında krem üstünde beyaz sert gölge saçak gibi duruyordu → gölge yok
(KURAL: krem zeminde sayıya beyaz gölge verme); (3) başlangıç güçlendiricisi simgesi dairede 3 nokta aşağıdaydı; (4) YENİ! rozeti tohumun yapraklarına değiyordu (paddingTop 24). Gerçekçi önizleme: iPhone tr + SE de. TELEFONDA DENENMEDİ.

## SEVİYE 45 GÖRÜNTÜSÜ (26 Aralık 2026 07:25, Murat, yazısız; tahta)
DÜZELENLER (araclar/cizgili-tazele.py, asıl sayfalardan, kredisiz): çizgili üzümde (yatay) şerit yalnız yüzün çevresindeydi, çizgili limonlar renk bantlı ve yaprağı kesikti, dikey çizgili erikte orta şerit yoktu → dördü yeni;
alt rafın sağ ucu 1-2 nokta aşağı kayıktı → sağ uç = sol ucun aynası, orta = sol ucun son sütunu; kutu ve çubuk kenarlarında minik koyu noktalar (parça bindirmesi 1 noktaydı) → BINDIR = hairlineWidth (KURAL: 9 / 3 parçalı
resimlerde bunu kullan); tahta çerçevesinin iç kenarını düz renk kapatıyordu → yarı saydam; köşe çiçeğinin yaprağı hedef kutusuna değiyordu → küçüldü, indi; kar zemini köşeleri yuvarlak kesilir. iPhone, SE, iPad önizlemesi temiz. TELEFONDA DENENMEDİ.

## SEVİYE 51 GÖRÜNTÜLERİ (26 Aralık 2026 18:51, Murat, yazısız: giriş kartı + tahta)
DÜZELENLER: (1) elin gösterdiği iki meyve buzlu gibi soluktu: yarı saydam zeminli View'e verilen gölgeyi iPhone çerçevenin içine de çiziyor (önizlemede GÖRÜNMEZ) → AltinCerceve (gorsel.js; assets/efekt/secim.webp,
araclar/secim-cercevesi.py; ortası tam saydam), seçilen meyvenin halkası da bu. KURAL: tahtanın üstündeki çerçeveye yarı saydam zemin + shadow verme. (2) tahtanın üst kenarında soluk düz bant: eski kodla çizilen çerçevenin
parlak şeridi (CerceveSusu) resimli çerçevenin üstünde kalmıştı, altta da koyu şerit → resimlide çizilmez. (3) Kazanma serisinde bomba simgesi çileğe yakındı. iPhone, SE, 640'lık Android, iPad önizlemesi temiz. TELEFONDA DENENMEDİ.

## DÖRDÜNCÜ TARAMA (26 Aralık 2026 akşam, Murat: "Sen yine oyunu tarar mısın yapabildiğin en iyi şekilde"; öncesinde "Çok yoruldum, psikolojik olarak": raporları KISA ve sakin tut, kusur sayma)
Bütün menüler (iPhone tr, SE es) + 150 seviyenin tahtası (110 bahçenin hepsi + çiftler); kodda iPhone'a özgü gölge hatası da arandı (kalmamış). DÜZELENLER: sipariş seviyelerinde "1/4" sırası kutunun çerçevesine biniyordu;
şekilli tahtaların delikleri düz kahverengi kutuydu → kabartma ahşap, komşu delikler birleşir (DelikKare); ışık yolu kareleri, renkli kapı ve prizma zemini, nota ve mozaik hedef simgeleri yeniden (hepsi araclar/tahta-parcalari.py,
kredisiz); karanlık karelerde kar çerçeveleri parlıyordu → soluk; karanlığın köşesindeki çentik; sarı rozet sayısı krem üstünde okunmuyordu → kahve; kalan süs döngüleri de oyuna dönünce yeniden kurulur
(useDonusSayisi bağımlılığı; yeni döngüde useSusDongu). DERS: yeni eklenen kodda içe aktarılmamış ad önizlemede yakalandı; değişen her mekaniğin seviyesini önizlemede AÇMADAN yayınlama.
iPhone, SE, 640'lık Android (de), iPad önizlemesi temiz. TELEFONDA DENENMEDİ.

## ALBÜM / GÖREV / GÜNLÜK ÖDÜL / AYARLAR / DAVET VİDEOSU (26 Aralık 2026 14:47, Murat, 168 sn, yazısız) — YENİ SÜRÜM (b280208)
TELEFONDA DOĞRULANAN: ana ekran, albüm ve kartı, görev ödülü alma, günlük ödül (2. gün), Ayarlar, Dil, davet kartı, paylaşma penceresi, WhatsApp'ta mesaj + resimli prismorchard.com önizlemesi; süsler hareketli. Seviye oynanmadı: yeni PATLAMA
EFEKTLERİNİN AKICILIĞI HÂLÂ GÖRÜLMEDİ. DÜZELENLER: albüm listesi üstte ve altta düz kesiliyordu → SolmaKenar (gorsel.js; yeni kaydırılan listede bunu kullan); bakılan kartın "!" işareti hemen kalkar; günlük ödül notunda "1 artı 3 hamle" →
"+3 Hamle" (sözle yazılan biçim yalnız VO'da); ödül alınınca raflar 2 nokta yukarı kayıyordu; davet yazısı "2 / saat" diye bölünüyordu → yetimsiz() sayı ile birimi ayırmaz; Ayarlar / Dil / Günlük görevler kutusu kurdeleye fazla yakındı.
Deneme: araclar/gercek/album-dene.cjs. TELEFONDA DENENMEDİ.

## SEVİYE 47-48 VİDEOLARI (26 Aralık 2026 14:32 ve 14:37, Murat, yazısız) — İKİSİ DE 3752903'TEN ÖNCEKİ SÜRÜM (düz ışın, beyaz halka, kontursuz "+100"; yeni sürüm hâlâ telefona inmemiş)
BULUNAN: 47. seviyede kelebek ve yapraklar tam başlangıç yerinde donmuştu (sarı yaprak Hamle kutusunun altında yarım duruyordu); 48'de uçuyorlardı. Büyük olasılıkla iPhone arka planda sürekli yerel döngüyü bırakıyor (KANITLANMADI) →
sakin.js useDonusSayisi: oyuna her dönüşte (AppState active) useSusDongu ve useDonguDeger (sahne.js useDongu + useDonus) yeniden kurulur, kaldığı yerden sürer. KURAL: sürekli süs döngüsünü çıplak Animated.loop ile kurma.
Ayrıca: biten güçlendirici saydamdı (bahçe görünüyordu) → daire dolu, simge soluk; puan yazıları ışınların altındaydı → en üstte çizilir; damlalar ilk anda dikey yığılıyordu. Deneme araclar/gercek/donus-dene.cjs. TELEFONDA DENENMEDİ.

## ÜÇÜNCÜ TARAMA: YÜKSEK ÇÖZÜNÜRLÜK + PATLAMA EFEKTLERİ (26 Aralık 2026, Murat: "Baştan sona tekrar yüksek çözünürlükle incele")
Menü ve kartlar neredeyse gerçek boyda, 66 giriş kartı, 24 yeni tahta (çift bölümleri dahil), 32 arka plan, 14 harita teması, ağır çekimde özel meyve birleşimleri.
DÜZELENLER: (1) EFEKTLER düz çizimdi → assets/efekt (araclar/efekt-resimleri.py; 9 renk × ışın, halka, damla + parlama, yildiz), gorsel.js EFEKT / efektTakimi(hex → en yakın renk): Isin (patlayan meyveden iki yana açılır),
Dalga, GokkusagiIsinlari, Donusum, Patlama. YENİ EFEKT bunları kullansın. EfektOnYukle resimleri tahta açılırken yükler. (2) "+100" yazısı soluktu → beyaz + meyvenin koyu renginde kontur; birleşim puanı alanın ortasında ve büyük.
(3) siparişteki çizgili meyve simgesi krem kutuda görünmüyordu → çizgili çilek. (4) son satırda tek sözcük kalmasın: yetimsiz(metin). (5) arka plan: kırmızı muz ve yeşil ördekler sarı, bolum15 ve bolum18'de yarım görünen kuş /
kelebek silindi (araclar/sahne-renk.py, bir kez çalışır). DENEME: node araclar/gercek/efekt.cjs <çıktı> [gc,gm,gg,bb,cb,cc,uc] (10 kat ağır çekim kareler). TELEFONDA DENENMEDİ (özellikle büyük patlamada akıcılığa bak).

## İKİNCİ TOPLU GÖRSEL TARAMA (26 Aralık 2026 sabah, Murat: "Tekrar tara tüm oyunu. Görsel eksiklikleri tespit et")
Bu kez önce BÜTÜN RESİM DOSYALARI tek tek büyütüldü (geçen tarama yalnız ekranlara bakmıştı), sonra menüler + 97 seviye tahtası (elle bölümlerin hemen hepsi).
DÜZELENLER: (1) 19 leke leke resim asıl sayfadan (araclar/renk-tazele2.py: SIFT ile bulur, saydamlığı korur), uyuyan ayının kesik kulağı, pikselli altı renkli çiçek + ışınlanma kapıları (cicek-tazele.py).
(2) kodla çizilmiş düz şeyler resim oldu: tahtayı basan su, tren rayı, karınca yolu, yankı halkası, çit (su-ray.py), arı, dil küresi, yasak / yankı tanıtımı, mıknatıs + hayvan halkası halka0-5 (parlak-simgeler.py),
saatli meyvenin rozeti artık çalar saat (kafes-saat.py). ElevenLabs 2 sayfa, 604 kredi (parlak_1, su_ray_1; Deneme adaylar).
(3) yüzü kapatanlar: kafes çubukları yarı saydam (kafes_ust), zincir ikiye ayrıldı (üst / alt), çiçek zemini kareye sığar, mantar komşu kareye taşmaz. (4) karanlık bölümde kenar yumuşak solar (KaranlikKenar).
(5) kutu büyüyüp küçülürken dokuz parçanın arasında ince çizgi → PanoArka ve DugmeArka'da astar. (6) övgü yazısına koyu kontur. (7) harita: alt alta taşlarda yol kopuktu; Diyar seç listesinin altı solar.
(8) Ayarlar / Dil / Günlük görevler kutusu kurdeleye değiyordu; Günlük ödülde onay rozeti sepete bağlı; 640'lık Android'de alt raf kesikti. (9) bolum18 / bolum26'da üst kutulardan yarım çıkan arı ve kelebekler silindi (sahne-temizle.py).
iPhone, SE, 640'lık Android (de), iPad önizlemesi temiz. YENİ RESİM EKLENİNCE dosyayı da büyütüp bak. TELEFONDA DENENMEDİ.

## TOPLU GÖRSEL TARAMA (25 Aralık 2026 gece, Murat: "Biz sürekli görsel hatalarıyla mı uğraşacağız" → "Başla")
Bütün menü ve kartlar + 85 seviyenin tahtası telefon çözünürlüğünde (OLCEK=3) büyütülerek tarandı. BUNDAN SONRA: yeni ekran/mekanik eklenince tur.cjs'yi OLCEK=3 ile çalıştır, görüntüyü ikiye bölüp GÖZLE bak; Murat'tan ekran ekran görüntü bekleme.
DÜZELENLER: (1) 146 taş/nesne resmi 256 renge kaba indirilmiş, leke lekeydi → araclar/renk-tazele.py asıl sayfalardan yeniden (6 meyve tam renk, ötekiler titremeli; ~27 resim eşleşmedi, eskisi kaldı: tn_*, limon_satir/sutun, bulut, ayi…).
(2) harita: temalar arası düz renk şerit → üst temanın zemini aşağı doğru solar (kenar_<tema>.webp, araclar/harita-kenar.py; gecis_*.png silindi), çayır perdesi kalktı, taşın içindeki sayı/kilit ortalandı, 4-5 haneli sayı taşa sığar, rozet boyları eşit.
(3) tahta üst katmanı (Oyun.js, kırpılmaz): gösteren el dipte kesiliyordu; bulut / damla / olta (SutunBasi) ve ışık kulesi / istasyon / karınca yuvası (KenarNesne) meyvelerin arkasında kalıyordu. YENİ kenar nesnesi buraya konur.
(4) rozet sayıları ve "+100" oyun yazısıyla; ray, ayna / terazi çizgisi, ışık yolu, çit, boya kovası yeniden; domino ve boru resmi eğikti; bulunmamış gömülü sandık kumun arasından görünüyordu; bomba halkası meyvenin yüzünün önünden dönüyordu → hafif sallanır.
(5) kartlar: "Zor seviye!" kurdeleye değiyordu, tanıtım kutusu hep aynı genişlik, resmin arkasında düz daire yerine parıltı; Kupalar ve Dil boşlukları; Günlük ödülde simgeler rafa değiyordu; kilitli düğmeler saydam yerine soluk simge; sınırsız canda kristal kalp.
iPhone, SE, küçük Android (de), iPad önizlemesi temiz. TELEFONDA DENENMEDİ.

## ELEVENLABS SES SETİ v4 (26 Aralık 2026, Murat: "Elevenlabs kredimiz var onunla üretelim tüm ses setimizi. Prontları güzel ayarla, çocuksu sesler istemiyorum. Ses kaliteleri yüksek olsun") — GÜNCEL SET BU
Efektlerin hepsi, 6 övgü sesi (eleven_v4, ses DellaRayne 7H4vk4UjjbKDZiGTgH8K), menü + oyun müziği (eleven_music_v2_5, ikisi de Do majör, 84 ve 100 BPM) ve bildirim sesi yeni. Akış OPvWzslTID11QZAbDUyW.
araclar/ses-elevenlabs/: tarifler.txt (bütün promptlar), secilen.txt (ad sınıf aday nota), kimlikler.txt (üretim kimlikleri), yerlestir.py (işleme + oyuna yazma), muzik.py (döngü: menu_2 84 10.0 128, oyun_2 100 22.8 144).
Ham adaylar Deneme prism-gorsel adaylar/el4_<ad>_<no>.png (= mp3). Tek ses değişecekse: üret, indir, wav'a çevir, secilen.txt satırını değiştir, `yerlestir.py <wav klasörü> secilen.txt oyun`.
MEYVELER: kristal ton (Do4 Mi4 Sol4 Do5 Sol5 Do6) + o meyvenin gerçek sulu patlaması. Zincir / yıldız pling'den bir oktav aşağıda (Do5'ten). TELEFON HOPARLÖRÜ: 300 Hz altı duyulmaz; yerlestir.py hoparlor() dengeler (KURAL: yeni kalın sesi
350 Hz üstü düzeyiyle ölç). DERS: promptta "warm / muted / soft / low" sözleri sesi kısık ve boğuk yapıyor; kısa, somut foley tarifi + "close-mic, loud" iyi. Liste düğümü oturumu durumda yalnız 20 üretimin adresini verir: listeyi 20'de tut,
aynı anda en çok 5 düğüm çalıştır (429). Ölçerek seçildi (CLAP uyumu, tizlik, düzey, vuruş gecikmesi), KULAKLA DİNLENMEDİ. Beğenilmezse bu commit'in öncesi Stable Audio seti. Bildirim sesi yalnız yeni paketle gelir. TELEFONDA DENENMEDİ.

## STABLE AUDIO SES SETİ (25 Aralık 2026 akşam, Murat: "Full paket üretip oyuna yerleştirir misin. Oynayarak deneyeyim") — ESKİDİ, yerine ELEVENLABS SES SETİ v4 geçti
152 efektin hepsi Stable Audio 3 medium ile (kredisiz). ÖVGÜ SESLERİ, MÜZİK, BİLDİRİM SESİ ESKİ (prism_bildirim adayı hazır: secilen.txt; onaylarsa pakete). BEĞENMEZSE: assets/ses + oyun/sesListesi.js bu commit'in bir öncesinden geri alınır.
araclar/stable-audio/: liste.txt + liste-ek.txt (tarifler; ek liste aday no 11-13, 21-24), toplu.py (üretim), puan.py (CLAP uyumu + ölçü), sec.py (sıralama), secilen.txt (ad sınıf aday nota dB),
yerlestir.py (tiz kısma, tepe sınırlama, düzey, nota: portakal Do4, çilek Mi4, elma Sol4, limon Do5, erik Sol5, üzüm Do6; zincir/yıldız pling'den). Seçilen hamlar Deneme deposu `stable-audio-ham` dalında.
Tek ses değişecekse: yeni tarifle üret, secilen.txt satırını değiştir, `yerlestir.py <aday klasörü> secilen.txt oyun`. Uyum puanı en zayıflar: gokkusagi, yildiz_dus, ozel_olustu, kapi, sandik, gunes_dogus. TELEFONDA DENENMEDİ.

## STABLE AUDIO 3 DENEMESİ (25 Aralık 2026 15:19, Murat "Evet": yalnız dinlemesi için; oyuna KONMADI, karar bekleniyor)
Kredisiz, bu ortamda ÇALIŞIYOR: github Stability-AI/stable-audio-3 optimized/tflite (uv venv python 3.13 + requirements), model medium + --decoder same-l (kapısız resmî depo stabilityai/stable-audio-3-optimized kendisi iner, ~3 GB).
Ses başına ~8-10 sn. sm-sfx kısa seslerde KÖTÜ (uğultu), medium iyi. Örnek: araclar/stable-audio/ornek-uret.sh (seçilenler buzA_12, buzB_15, bombaA_15/11, takasA_15/13). Cam sesleri tiz çıkıyor: 6 kHz üstü kısılmalı.
LİSANS: yıllık gelir < 1 milyon $ ise ticari ücretsiz, çıktılar bizim; ticari kullanımda https://stability.ai/community-license kaydı istenir. "Powered by Stability AI" yazısı modeli ya da onu kullanan ürünü dağıtırken istenir (yalnız ses dosyası için gerekip gerekmediği belirsiz).

## PAKETE DÖRT EKLEME DAHA (25 Aralık 2026, Murat "Evet"; paket HENÜZ BAŞLATILMADI) — hepsi YALNIZ YENİ PAKETLE gelir
(1) iPhone OYUN MODU: infoPlist LSSupportsGameMode + GCSupportsGameMode + LSApplicationCategoryType puzzle-games (açılıp açılmayacağına iOS karar verir). (2) BİLDİRİM SESİ: assets/ses-bildirim/prism_bildirim.wav
(yildiz_1-3 arpeji, 1,8 sn; araclar/bildirim-sesi.py), expo-notifications `sounds`; bildirim.js SES iki kanalda ve hatırlatmalarda. DİKKAT: Android'de kanal sesi kanal ilk kurulduktan sonra DEĞİŞMEZ (değişecekse yeni kanal adı).
KALAN: sunucu duyurularında (prism-sunucu src/index.js) sound 'default' → 'prism_bildirim.wav' paketle birlikte, Murat'a sorarak (iPhone için; Android kanaldan alır). (3) SİMGELER: ios.icon light/dark/tinted (simge-koyu, simge-tek),
Android monochromeImage simge-tema (araclar/tema-simgeleri.py). simge.png değişirse bunları da yeniden üret. (4) expo-navigation-bar: yalnız parça; ÇUBUK GİZLENMİYOR (NavigationBar.setHidden(true) ile OTA'dan açılabilir; eski
paketlerde requireOptionalNativeModule('ExpoNavigationBar') ile koru). İlk gizlemede Android bir kez kendi "Viewing full screen" uyarısını gösterir. Karar Murat'ın.
DENENDİ (`paket-dene` dalı): Android emülatöründe bildirim çilek simgesiyle geldi, iki kanalın sesi bizim dosya, çubuk gizlendi; iPhone paketinde üç simge, ses ve anahtarlar var. Sesin duyulması, koyu/temalı simgenin ana ekranda
görünüşü, Oyun Modu ve iPhone bildirimi TELEFONDA DENENMEDİ.

## YENİ PAKET İÇERİĞİ (24 Aralık 2026, Murat: "sürekli paketleme yapmak zorunda kalmayalım" → liste sunuldu, "Evet"; paket HENÜZ BAŞLATILMADI)
Mağaza paketini başlatmadan önce bu listeye bak; yerel modül / app.json değişikliği yalnız paketle gelir. Kod main'de (JS kısmı eski derlemede sessiz kalır).
BULUNAN VE DÜZELEN: (1) iPhone imza profilinde bildirim yetkisi YOKTU (expo-notifications aps-environment yazar: paket düşerdi) → Deneme prism-ios `islem=kimlik` PUSH_NOTIFICATIONS ekledi, yeni profil 622S2BRK8N;
`islem=profil` profilin izinlerini yazar, `islem=push` hesaptaki APNs anahtarını (ZM5VP972AW, takım düzeyi, Galaktik'inki) Prism'e bağladı. (2) Android bildirim simgesi tanımsızdı → assets/bildirim-simge.png
(araclar/bildirim-simgesi.py). (3) iPad yan dönüyordu → requireFullScreen + yalnız dikey. (4) SYSTEM_ALERT_WINDOW ve depolama izinleri blockedPermissions. (5) Takip izni yazısı 6 dilde (yerel/*.json, app.json locales).
(6) SKAdNetwork listesi Google'ın 50 kimliği.
EKLENEN: PUAN İSTEME oyun/puanlama.js (expo-store-review; 3 yıldızlı galibiyetin kartından çıkarken, seviye 15+, kurulumdan 2 gün sonra, 60 günde bir, en çok 4; TestFlight'ta hiç çıkmaz).
RESİMLİ PAYLAŞMA oyun/SonucResmi.js (react-native-view-shot 6.1.1, 1080x1350; iPhone RN Share url+yazı, Android OyunBasarim.resimPaylas + kendi FileProvider'ı; yoksa eskisi gibi yazı). Önizleme araclar/gercek/paylas-dene.cjs;
emülatörde prismorchard://ekran/paylas. DUYURU ALTYAPISI: bildirim.js bildirimKaydi (Expo push token, izin varsa; Ayarlar anahtarı kapanınca silinir) → sunucu POST /bildirim (SURUM 5), gönderim Deneme prism-sunucu
oku/duyuru.json (hedef say = göndermez / kod:ABC123 = tek kişi / herkes = YALNIZ MURAT ONAYLARSA; metin 6 dil; aynı `no` iki kez gitmez). Gizlilik sayfası güncellendi.
KALAN: (a) sunucu SURUM 5 CANLI (24 Aralık 23:35, Murat onayladı; prism-sunucu ec887c1); gerçek telefona duyuru henüz denenmedi (yeni paket gerekir, önce hedef kod:7G23BH); (b) Firebase TAMAM (25 Aralık, yukarıda FIREBASE); (c) alan adı + bağlantı ayarları TAMAM (25 Aralık); (d) Murat'ın kararı: widget, satın alma, mevsimlik simge (önerilmedi).
DENENDİ (24 Aralık): Android emülatöründe resim + yazı paylaşma penceresine geldi; iPhone SE ve iPad simülatöründe derlendi, çökme yok, resim paylaşma penceresine gitti (kayıttan; görüntüyü takip izni penceresi örttü).
Puan penceresi, duyuru ve bildirim simgesi gerçek telefonda DENENMEDİ. Paketin yazılı hali: `npx expo prebuild` geçici klasörde denetlenir.

## GERÇEKÇİ ÖNİZLEME + KUSUR TARAMASI (24 Aralık 2026 öğlen, Murat: "galaktikte yaptığın gibi tarayıcıda gerçekçi görünüm testine alıp kusurları tespit et") — GÖRSEL DENETİM ARTIK BUNUNLA
araclar/gercek/: telefonun yerleşim motoru (yoga-layout, 3x ızgara), ölçülen yazılar (küçülme, kesilme), gerçek süreli Animated. Murat'ın videosuyla yan yana birebir. araclar/web-deneme (CSS taklidi) yalnız davranış denemesi için kaldı:
yerleşim hatalarını GÖSTERMEZ. Kullanım: `node araclar/gercek/yap.cjs /tmp/gercek && bun araclar/gercek/sozluk.mjs /tmp/gercek/sozluk.json`, sonra `node araclar/gercek/tur.cjs <çıktı> <iphone|se|androidk|android|mini|max|ipad|tablet> <tr-TR|de-DE|…> [süzgeç|sev]`
(SEV="101 151" seviye listesi, GIRIS=1 yalnız giriş kartı); olc.js KESİK / ÇERÇEVE / ÇAKIŞMA / DÜĞME DIŞARIDA / KÜÇÜK yazar ("Duraklatıldı"/"Seviye 57 … pano" uyarısı karartılmış arka planla karışan yanlış alarm). Resimlere yine GÖZLE bak.
TARANAN: menü ve kartların hepsi × iPhone, iPhone SE, 640'lık Android, iPad (tr) + küçük ekranda de, fr, es, pt, en; 85 seviyenin giriş kartı ve tahtası.
DÜZELENLER: iPhone SE ve küçük Android: güçlendirici rafı ve sayıları ekranın altında kalıyordu (tahta artık kalan boya göre), ana ekranda ağaç rozetlerin / Oyna alt düğmelerin üstüne biniyordu (orta blok birlikte küçülür), Günlük görevler satırları dar +
Kapat kesikti, uzun tanıtım kartları üstten alttan taşıyordu (GirisKart sığmazsa küçülür), Ayarlar adları bölünüyordu. Her telefonda: giriş kartında meyve sayısı buzunkinden 4 px aşağıdaydı, sipariş sayacı hizayı bozuyordu; ağ, prizma, köpük, ay hedef simgeleri
krem kutuda görünmüyordu (koyuZemin); rüzgâr okları buzun altındaydı (BantOk); akıntı kapısı ince mavi çizgiydi (kuyu resmi), ışınlanma düz halkaydı (isin_kapi0-2), tek yön / robot / fırıldak okları minikti (OkRozet), ışık kulesi minikti, bal ve çiçekler,
çark göbeği kodla çizilmişti; tahtadaki emojiler (☄ ⌛ ☀ ☾ 🧩) resim oldu. Yeni resimler araclar/kusur-resimleri.py ile kredisiz. TELEFONDA DENENMEDİ.
ÇEVİRİ DENETİMİ (24 Aralık akşam, Murat "Tüm dillerin çevirilerine bak hataları düzelt"): 1341 metin × 5 dil baştan sona okundu, ~180 girdi düzeldi. SÖZLÜK KURALLARI: pt seviye = "fase" (nível değil; Game Center başarım metinleri hâlâ "nível");
ödül = es premio / pt prêmio / fr récompense; engel = en obstacle; de satır = "Zeile", eşleşme = "Reihe"; de çizgili = Streifenfrucht; de bulut kaydı = Cloud-Spielstand; güçlendirici = booster / potenciador / reforço / Booster / bonus.
CİNSİYET: {ad}/{meyve}/{renk} yanına sıfat koyma (fresa/limón), "de color {renk}", "en hielo" gibi cinssiz yaz. Onaydaki "Vazgeç" ayrı anahtar 'Vazgeç (silme)' = Cancel; seviyedeki 'Vazgeç' = Give up. Toplu değişiklikte \b Türkçe/Portekizce harfte sözcük ORTASINI da yakalar.
TANITIM KARTI KISA METNİ (24 Aralık, Murat "İsterim"): giriş kartında gören oyuncuya görünen tek cümle artık ne yapılacağını söyler: oyun/tanitimKisa.js KISA {anahtar: cümle} (95 mekanik), çevirisi oyun/diller/kisa.js. Ekran okuyucu ve albüm
TANITIM'daki tam metni kullanır (değişmedi). KISA'da olmayan 11 mekanikte tam metnin ilk cümlesi görünür (zaten yönerge). YENİ MEKANİK EKLENİNCE KISA'ya da yaz (en çok ~65 harf). Denendi: 107 kart iPhone tr + 640'lık Android de, 18 kart SE fr. TELEFONDA DENENMEDİ.

## SEVİYE 38 VİDEOSU (24 Aralık 2026 09:21, Murat, 125 sn, yazısız) — YENİ SÜRÜM (36ed86a ailesi)
TELEFONDA DOĞRULANAN: resimli kar yığını, yarım kalan seviye kartı (devam edince tahta ve 31 hamle geri geldi; kart açılınca imleç başlıkta), şenlik başlayınca imleç geçme alanında, şenlik geçildi (sonuç kartı ~1 sn sonra), paylaş düğmesi
görünüyor ve okunuyor, sandık 12→13. PAYLAŞMA PENCERESİ AÇILMADI (denenmedi). Sonuç kartında imleç "Ana ekran"a düştü, başlık okunmadı: büyük olasılıkla parmak ekrandaydı (imleç parmağın yerini izliyor); kesin değil, sonraki videoda bak.
DÜZELEN: şenlikteki "Geçmek için dokun" ve çekiçteki "Kırmak istediğin parçaya dokun" altın kutusu telefonda ezikti, yazısı görünmüyordu (kapsayıcı 22 boyunda; Yoga çocuğu ona sığdırır, web sığdırmaz) → sabit 40 boy + mutlak yer.
KURAL: sabit boylu kutudan bilerek taşan içerik mutlak yerleşsin ve boyu yazılsın; webde görünmez, `yoga-layout` npm paketiyle ölçülebilir. Düzeltme TELEFONDA DENENMEDİ.

## SEVİYE 35 EKRAN GÖRÜNTÜLERİ (24 Aralık 2026 00:28, Murat, yazısız: giriş kartı + tahta)
DÜZELENLER: (1) "Mavi kenarlı kar" anlatan tanıtım kartında resim düz kardı → assets/tas/kar2.png, metin kısaldı; (2) YENİ! rozeti güçlendirici sayısına değiyordu → BasSecici alt boşluk; (3) tahtada meyvenin önündeki kar
(KarUst) ve kum (KumUst) hâlâ kodla çizilmişti (düz beyaz, göz gibi mavi noktalar, kalın karda ağız kapalı + boş daire) → resimli OrtuResmi (kar_ust, kum_ust; araclar/ortu-resimleri.py, kredisiz). Kodla kalan benzerleri: BalUst, CicekUst.
(4) VO imleci girişte Geri'de, Başla'dan sonra Duraklat'ta kalıyordu: kart başlığına odak artık kart GERÇEKTEN açılınca (GirisKart acildi), Başla'dan sonra hedef kutusuna (etiketi 6 sn "Seviye 35 başladı. … 26 hamle."; ayrı duyuru yok,
başlangıç özel meyveleri sıraya girer). TanitimKutusu zıplaması da sakin kipe uyar. Web: araclar/web-deneme/kar-dene.cjs. İmleç TELEFONDA DENENMEDİ.

## PİL (23 Aralık 2026, Murat: "Oyunumuz biraz fazla şarj yiyor sanki. Bunun için bir optimizasyon var mıdır")
En büyük yük SÜREKLİ ÇİZİM (süs döngüleri), JS değil. YAPILANLAR: (1) SAKİN KİP oyun/sakin.js: 30 sn dokunulmazsa ve oyundan ses gelmezse uçuşanlar solar, süs döngüleri (Oyna nefesi, "!", logo, sandık, harita taşı, bomba/gökkuşağı/çizgili
parıltısı, meyve zıplaması) durur; ilk dokunuş ya da ses.js cal() ile döner. HERKESTE AYNI, ekran okuyucuya bağlı değil; 5 sn ipucu nabzı ve oyun animasyonları DURMAZ. KURAL: yeni süs döngüsünü useSusDongu / useDonus ile kur.
(2) arka plan resmi iki kez çiziliyordu → yalnız App SahneAlti çizer (Sahne resmi çizmez). (3) Parca React.memo + `imza` (parcaImza: p'nin bütün ilkel alanları; parçaya nesne/dizi alanı eklenirse imzaya da kat, yoksa ESKİ GÖRÜNÜR),
Kareler/PanoArka/Raf memo, bot zamanlayıcısı yalnız bot açıkken. (4) ses.js: durum olayı 60 sn'de bir (500 ms'ydi), müzik çalarken sessiz döngü susar (iPhone), sessiz.wav 20 sn.
ÖLÇÜM (.github/workflows/pil-olc.yml, `-f ref=main eski=<TAM commit> yeni=<dal ya da tam commit>`, sonuç `pil-olcum` dalı, ~35 dk; sıra eski-yeni-yeni-eski, İLK TUR hep düşük çıkıyor): Android emülatörü, bir çekirdeğin yüzdesi:
ana ekran 40 sn dokunulmadan %35-50 → %4; seviye %49-63 → %14,5; bot oynarken JS ort. %11 → %6, TOPLAM aynı (~%75). Yani asıl kazanç beklerken; oynarken küçük. Emülatör çizimi yazılımla yapar: iPhone pilini KANITLAMAZ.
Web: araclar/web-deneme/sakin-dene.cjs. TELEFONDA DENENMEDİ.

## 3B BAHÇE: ŞİMDİLİK VAZGEÇİLDİ (23 Aralık 2026 15:56, Murat: "Bu plandan şimdilik vazgeçelim. Eklediğin butonu da kaldır oyundan")
Düğme, oyun/bahce.js ve çevirileri oyundan KALDIRILDI. Kaynak bahce/ ve sayfa docs/bahce duruyor (oyundan bağlantı yok). Murat istemeden geri açma. Dönülürse öneri: aynı three.js kodu + expo-gl (SDK 58: ~58.0.3), yeni mağaza
derlemesiyle; Godot (@borndotcom/react-native-godot) son sürümü Kasım 2025, RN 0.88 riski. Aşağısı denemenin geçmişi.

## (GEÇMİŞ) 3B BAHÇE DENEMESİ (23 Aralık 2026, Murat: "tam 3D… ürünleri istediği yöne çevirip istediği yere yerleştirsin", "benim hesabım için aç, ürünler şu an bedava")
Yıldızla bahçe kurma fikrinin denemesi. three.js (0.180) tarayıcı sayfası: kaynak bahce/ (urunler.js = kodla kurulan 16 ürün, ana.js, index.html), `bash bahce/derle.sh` → docs/bahce (GitHub Pages;
https://tiryakimurat5555-ton.github.io/meyve-oyunu/bahce/). Oyunun paketine three GİRMEZ. oyun/bahce.js: ana ekranda "3D bahçe" tahta düğmesi YALNIZ davet kodu DENEYEN listesindeki telefonda (7G23BH) görünür,
sayfayı expo-web-browser ile oyunun içinde açar (17 Aralık derlemesinde modül var; yeni derleme gerekmez). DOĞRUDAN ADRESİ BİLEN HERKES AÇABİLİR (gizli veri yok, noindex).
10x10 kare ada; ekle, dokunup sürükle, 45° (kare kapalıyken 15°) çevir + 5° sürgü, kopya, kaldır, geri al, gece (fenerler yanar), fotoğraf, boşalt. Çakışma denetimi dönmüş dikdörtgenle; gölet ve yol yassı (üstüne köprü konur).
VO: 100 saydam kare düğmesi ("Çeşme, öne bakıyor, 5. sıra 5. sütun"), seçilen ürün etkinleştirilen boş kareye taşınır. Kayıt localStorage 'prism-bahce-v1' (oyun kaydından ve buluttan ayrı).
HERKESE AÇILIRSA: yerli 3B modül (yeni derleme) ya da WebView, fiyat/yıldız düzeni, oyun kaydına bağlama, 6 dil. Herkese açık yayından önce düğmeyi kaldır ya da karar ver.
Web: araclar/web-deneme/bahce-dene.cjs.
TELEFON VİDEOSU (23 Aralık 12:29, Murat, 140 sn, VO açık): düğme, sayfa, ekleme, sürgüyle çevirme, ok düğmeleri, gece çalışıyor; çizim akıcı. DÜZELENLER: ilk açılış ~8-9 sn beyazdı (ağ) → "Bahçe hazırlanıyor…" + sw.js önbelleği
(ikinci açılış); çit / taş yol küçük resmi krem üstünde görünmüyordu → gök + çimen zemin; çimen fazla parlaktı; ok düğmesi dolu yerin üstünden sessizce atlıyordu → "Çeşme atlandı, 4. sıra…"; yeni ürün önce tamamen boş
kareye konur (yolun üstüne geliyordu); Yön sürgüsü 15° adım (kare kapalıyken 5°); gizli başlıkların VO çerçevesi dağınıktı (nowrap), "bölge" sözleri kalktı; yönü belli olmayan üründe "öne bakıyor" denmez;
Kamera düğmesi üç bakış: tüm bahçe / yakın / üstten. Düzeltmeler TELEFONDA DENENMEDİ. Adres çubuğu (SFSafariViewController) kaldırılamaz; ancak yerli sürümde gider.

## YEREL BİLDİRİMLER (20 Aralık 2026, Murat "Başla"; anahtar/sunucu YOK, hatırlatmaları telefon kendisi kurar)
oyun/bildirim.js (expo-notifications ~58.1.6 + app.json eklentisi, renk #e0457b): uygulama ARKA PLANA GEÇİNCE (App.js bildirimRef) hepsi silinip yeniden kurulur:
"Canların doldu!" (acik>20 ve can<5 iken dolacağı an), "Günlük ödülün hazır" (seviye 5'ten; alınmadıysa bugün, alındıysa yarın 19:00), "Meyveler seni özledi" (3 gün, 18:00),
"Bahçende yeni bir gün" (7 gün). Oyun açıkken gelen bildirim gösterilmez. İZİN ilk açılışta SORULMAZ: ilk kez canı bitince (CanYok, 1,2 sn sonra) ya da ilk günlük ödül alınınca, bir kez
('meyve-bildirim-v1' soruldu). Ayarlar'da zil simgeli "Bildirimler" anahtarı (ayar.bildirim; açınca izin yeniden istenir, telefon ayarında kapalıysa not + dokununca telefon ayarları);
yalnız BILDIRIM_VAR iken görünür (yerel modül; deneme paketinde ve webde yok, web denemesi globalThis.__denemeBildirim ile yalnız satırı gösterir: araclar/web-deneme/bildirim-dene.cjs).
6 dilde metinler arayuz.js (Almanca satır adı "Mitteilungen": uzun ad anahtarı taşırıyordu). Veri toplanmaz, mağaza formları değişmez.
YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir (OTA'da hiçbir şey görünmez). TELEFONDA DENENMEDİ.

## ZORLUK EĞRİSİ (20 Aralık 2026, Murat: "ilk başlarda kolay olabilir ama gittikçe zorlaşmalı, yoksa oyuncunun hiç canı bitmez, reklam izlemez, arkadaş davet etmez")
oyun/zorluk.js: ilk 50 seviyeye DOKUNULMAZ. zorMu(no): 51'den sonra her bölümün 8. seviyesi, 300'den sonra 10. seviyesi de ZOR SEVİYE (bot hedefi %55 → 3000. seviyede %47).
hedefOran(no): normal seviyeler ortalama %84'ten (51) %72'ye (3000+) iner, bölüm içi RITIM (kolay başlar, sona sıkılaşır), sınır %62-92.
araclar/zorlastir.mjs: her seviyede 3 tohum × 10 oyun; oran hedefin üstündeyse hedefi tutan EN AZ hamle (ikili arama; özgünün %55'i ve 10 hamlenin altına inmez); hedefin
altındaysa dokunmaz (çok düşükse +2'şer, en çok +10); yıldızlar yeniden. Yalnız ZORLAŞTIRIR. Paralel: .github/workflows/zorlastir.yml (parca=150, ilk/son; ~15 dk) → main
araclar/zorluk/z*.json → `bun araclar/zorlastir.mjs uygula araclar/zorluk/*.json` (seviyeler.js + ciftBolumleri.js). İŞARET: haritada mor taş (assets/tas/harita_tas_zor.png,
numara beyaz), giriş kartında mor kurdele (assets/arayuz/baslik_kurdele_zor.png; GirisKart/KurdeleBaslik `zor`) + nabız atan "Zor seviye!"; VO taşta ", zor seviye".
UYGULANDI (20 Aralık): 9912 seviye değişti (9204 çift + 708 elle); zor seviyeler bot %76 → %60 (hamle ~%74'ü; 10 hamle/%55 tabanı yüzünden hedefin biraz üstünde),
normal %88 → %81 (hamle ~%79'u). HATA DÜZELDİ: araclar/bot.mjs duzenliTahta'yı seviyeKur'dan ÖNCE çağırıyordu (her ölçümün ilk oyunu önceki seviyenin hayvan/zincir/yılan
listeleriyle kuruluyordu; hayvanlı seviyede çöküyordu); Oyun.js zaten doğru sıradaydı. 2. TUR (20 Aralık, Murat "Zorlaştır"): hedefler normal 51-300 %70→%66, 300+ %62→%55, zor %40→%35; taban şimdikinin %40'ı / en az 8 hamle. 11699 seviye değişti:
zor %61 → %47, normal >300 %80 → %67, normal ≤300 %85 → %78 (hamle ~%80'i). 2946 seviye 8 hamle TABANINDA ve bot yine %70-90 geçiyor: bunlar hedefi küçük seviyeler,
daha da zorlaşmaları için hamle değil HEDEF (toplanacak sayı) artmalı (yapılmadı, Murat'a önerildi). Web denemesi araclar/web-deneme/zor-dene.cjs (locale tr-TR). Sonra gerçek veriyle (sunucu özeti: ilk kazanca deneme, takılan) ince ayar. TELEFONDA DENENMEDİ.

## HEDEF KIVAMI (20 Aralık 2026, Murat: "Gerçek oyun hedefleri kıvamına getir. Güzel bir algoritma oluştur")
Zorluk artık hamleyi kısarak değil HEDEFİ büyüterek: oyun/kivam.js. kivamHamle(no, zor): normal 51'de 16, 300'de 20, 3000'de 28 (+3 zor, ±2 çeşit). kivamHarfi: seviyede buz/kar/kasa/sis
varsa o, yoksa buz. kivamAdaylari: '.' kareler, listelerde anılanlar (hayvan, zincir, nota…; dev/çark 2x2, ray/ışık satırı) hariç, SİMETRİK çiftler (r,c)+(r,7-c), orta satırlar (2-5) önce,
kümeleşerek (yakınlık sırası, seviye no tohumlu, deterministik). kivamTavan: oynanır karelerin en çok %55'i engelli. kivamUygula(sv, [harf, çift]) düzen + hedef (duzenSayilari) yeniden.
VERİ: çift tarifinde 7. öğe [harf, çift]; elle seviyede `kivam: ['b', n]` alanı (seviyeKaynagi.seviyeAl bir kez uygular, ELLE map'te yeni nesne; cift.js TEMEL_ALAN'da 'kivam' →
bağışçı/katalog değişmez, bağışçılar HAM düzenle). araclar/kivam.mjs: M hamlede hedefOran'a inen EN AZ ek çift (ikili arama), engelsiz zaten zorsa hamle M'ye doğru açılır, tavanda kolaysa
hamle aşağı; çok düştüyse +4'e kadar hamle; oran <%20 ise dokunmaz. Paralel .github/workflows/kivam.yml (150 parça, ~80 dk) → araclar/kivam/z*.json → `bun araclar/kivam.mjs uygula araclar/kivam/*.json`.
UYGULANDI (20 Aralık): 12203 seviye (11364 çift + 839 elle); ort. hamle normal 12,9 → 18,2 (+19,5 engel), zor 12,2 → 15,4 (+16,9 engel); bot oranı normal %69 → %53, zor %48 → %33;
harf b 8383, s 1887, k 1434, g 125; 374 seviye engelsiz (yalnız hamle). Doğrulama: 12 örnekte uygulanan seviye = ölçülen oran birebir; seviyeDenetle 12.750 seviyede hatasız.
Web: 6701 (34 buz, 17 hamle), 6708 zor (32 kasa duvarı, 24 hamle) düzgün. TELEFONDA DENENMEDİ.

## SEVİYE 24 + 231-240 DENGE BAKIŞI (20 Aralık 2026, Murat: "24. Bölüme bir bakar mısın dengesizlik var mı" → seviye 24 ekran görüntüsü; "Nasıl uygun olacaksa öyle yap")
SEVİYE 24 (puan 6000, 26 hamle): bot %88, 3. bölüm (21-30) %72-100 arası; ilk 50 seviye bilerek kolay (dokunulmadı). GÖRSEL DENGESİZLİK bulundu: puan hedefli seviyelerde sol hedef kutusu
yıldız + sayı YAN YANA + boş bir puan çubuğu gösteriyordu (sağdaki puan kutusundaki çubuğun tekrarı), kutu öbür ikisinden kısa ve aşağıda kalıyordu → Oyun.js HedefKutusu puan dalı artık
öteki hedefler gibi üstte 40 px yıldız, altta sayı (çubuk kaldırıldı; VO etiketi aynı). Web'de 24 ve 25 yan yana: üç kutu aynı hizada.
231-240 (yanlış anlaşılıp bakıldı, Murat onayladı): 233 42→44 hamle (bot %57 → %68-75, hedef %68), 235 24→22 (%82 → %58-78, hedef %71), 237 39→34 (%77 → %61, hedef %64); yıldızlar yeniden.
Fener seviyeleri gürültülü (aynı hamlede ±10) ve uzun (34-45 hamle): fener yalnız özel parça/çekiçle yanar, bot planlamaz; insana kolay ve uzun gelebilir. Önerildi (yapılmadı): kısaltıp fener sayısını azaltmak.

## SON DURUM (15 Aralık 2026; yeni sohbet buradan başlar; ÇİFT ÜRETİCİSİ, TOHUM SİSTEMİ, HARİTA (diyarlar) ve İLK 100 ÇİFT BÖLÜMÜ yapıldı)
- Yayında 1280 bölüm / 12.800 seviye / 128 diyar (111-1280 çift/şenlik, 15 Aralık gece; aşağıda SON PARTİ). Öncesi: 610 bölüm. Elle son bölümler: 101-110 (commit aa434ed). Expo güncellemesi başarılı. 501-1100 telefonda denenmedi.
- MURAT'IN ONAYINI BEKLEYEN ÖNERİ (1 Aralık 2026; Murat "Böyle yaparsak..." planını hatırlattı, sıra önerildi, henüz "başla" demedi):
  ÇİFT BÖLÜMLERİ: 111. bölümden itibaren her bölüm iki eski mekaniği birleştirir ("Yılan + Bataklık" gibi). ~100 mekanikten uyumlu 1.000-2.000 çift →
  10.000-20.000 seviye (Candy Crush ölçeği). Arada yeni mekanikli bölümler sürer; 10'un katları şenlik (karışık) kalır. Önerilen sıra:
  (1) HARİTA: 10 bölümlük diyarlar, yalnız yakın bölümler çizilir, VO bölüm başlıkları, "Diyar seç", kilitli bölümler tek öğe (zorunlu);
  (2) ÇİFT ÜRETİCİSİ: iki mekanikten 10 seviye kuran, uymayan çiftleri eleyen, botla ayarlayan tek üretici (/tmp/sv betikleri oturumluktu, yeniden yazılacak);
  (3) TOHUM SİSTEMİ: seviyeler dosyada değil telefonda tohumdan kurulur (20.000 seviye seviyeler.js'te 6 MB'ı geçerdi; şu an 1100 seviye 316 KB);
  (4) 111'den itibaren çift bölümleri, kolay çiftler önce.
  15 Aralık 2026 Murat "2. yi yap": (2) ÇİFT ÜRETİCİSİ YAPILDI (haritadan önce, Murat'ın seçimi). Aynı gün "Tohumu yap": (3) TOHUM SİSTEMİ YAPILDI.
  Aynı gün "Başla": (1) HARİTA YAPILDI. (4) İLK PARTİ YAPILDI (15 Aralık akşam, Murat "Başla"): 111-210. bölümler = 1000 seviye (1101-2100), oyunda 2100 seviye / 210 bölüm / 21 diyar.
  `bun araclar/cift-uretici.mjs bolumle N` (sayı ZORUNLU; oyun/ciftBolumleri.js sonuna ekler, kullanılmış çiftleri atlar, bölüm no devam eder):
  ozet.json sırası (kolaydan zora), ELE: 2+ seviyesi "8 hamlede ≥%97" ya da ort. oran >%90 ya da ort. hamle <14 (EN_AZ_ORT; 101-110 bölümleri 11-24 hamleydi,
  ilk denemede 8-10 hamlelik bölümler geldi, Murat'a sormadan elendi). Mekanik son 2 çift bölümünde geçtiyse ya da partide 3 kez kullanıldıysa atlanır (77 mekanik kullanıldı).
  10'un katı = ŞENLİK: sıradaki 10 çiftin k.'sından k. seviye (çiftler birbirinden farklı mekanikli), ad/sahne/renk SENLIK listesinden (120 Kristal Meyve Şenliği …
  200 İki Bin Meyve Şenliği, 210 Bahçe Şöleni; sahneler eski şenlik bölümlerininki 29,39,…,109). ciftBolumleri.js 34 KB.
  TANITIM: bölümün ilk seviyesinde seviye.tanitim (seviyeKaynagi): çift "İki bahçe bir arada: A + B" + açıklama; şenlik "Şenlik bölümü! …". Oyun.js giriş kartı
  seviye.tanitim || TANITIM[seviye.yeni]. Çift seviyesine sv.bolumAd da konur.
  DENEME: kaynak-testi (1000 seviye kur+denetle+bot 8 oyun: ort %86, hata yok; AYRINTI=1 bölüm bölüm), cift-dene OYUN=1 BOLUMLER=111,120,… (20 bölümün 1. seviyesi oyun
  ekranında açıldı, tanıtım kartı göründü, bot hepsini bitirdi, sayfa hatası yok), harita acik=1195: 12. diyar 10 bölüm adıyla, Diyar seç 21 diyar. TELEFONDA DENENMEDİ.
  İKİNCİ PARTİ (15 Aralık 18:15, Murat "Ekle" → "Sonraki 100 bölüm"): 211-310 (2101-3100); oyunda 3100 seviye / 310 bölüm / 31 diyar. kaynak-testi 2000 çift seviyesi
  hatasız (yeni parti bot ort %85); cift-dene 10 bölüm oyun ekranında, sayfa hatası yok. ciftBolumleri.js 68 KB.
  ŞENLİK ADI senlikAdi(bolum): yüzün katı "<N> Bin Meyve Şenliği" (200 İki Bin, 300 Üç Bin; sahne 109); ötekiler SENLIK listesinden (9 ad) sırayla, liste dönünce
  sıra no ("Kristal Meyve Şenliği 2"). İlk partinin adları aynı kaldı.
  ÜÇÜNCÜ PARTİ (15 Aralık 18:35, Murat "Ekle"): 311-410 (3101-4100); oyunda 4100 seviye / 410 bölüm / 41 diyar. kaynak-testi 3000 çift seviyesi hatasız
  (yeni parti bot ort %85, 6 oyunda %50 altı 11 seviye: az deneme gürültüsü, üretimde 80 oyunla ≥%65), cift-dene 10 bölüm oyun ekranında, sayfa hatası yok. ciftBolumleri.js 103 KB.
  DÖRDÜNCÜ PARTİ (15 Aralık 19:07, Murat "Devam"): 411-510 (4101-5100); oyunda 5100 seviye / 510 bölüm / 51 diyar; 500 = Beş Bin Meyve Şenliği.
  kaynak-testi 4000 seviye kur+denetle hatasız, bot yalnız yeni parti (BOT_ILK=4101): ort %85; cift-dene 10 bölüm, sayfa hatası yok (4271'i oyunun botu kaybetti: normal).
  ciftBolumleri.js 137 KB. Test komutu: `BOT_ILK=<ilk yeni seviye> AYRINTI=1 DENEME=6 bun araclar/kaynak-testi.mjs`.
  BEŞİNCİ PARTİ (15 Aralık 19:16, Murat "Devam"): 511-610 (5101-6100); oyunda 6100 seviye / 610 bölüm / 61 diyar; 600 = Altı Bin Meyve Şenliği. kaynak-testi 5000 seviye
  hatasız, yeni parti bot ort %85; cift-dene 10 bölüm, sayfa hatası yok (5281 uzun seviye: 30 sn yetmedi, 90 sn'de kazandı). ciftBolumleri.js 171 KB.
  SON PARTİ (15 Aralık gece, Murat: "Mümkün olan bütün bölümleri ekle, baştan savma olmasın"): 611-1280 (6101-12800). bolumle'ye kalite kuralları eklendi:
  ort. hamle ≤35 (EN_COK_ORT), hiçbir seviye >45 hamle (EN_COK_SEVIYE) (ilk denemede kuyrukta 56-60 hamlelik seviyeler birikiyordu); DENGE: aday penceresi
  40 çift (PENCERE), oran = kullanım/havuz en küçük olan seçilir, her 100 bölümlük dilimde (111-210, 211-310…) bir mekanik en çok 14 kez (DILIM_TAVAN)
  (yoksa sona Şelale/Fener yığılıyordu). Sonuç: komşu bölümler hiç mekanik paylaşmıyor, 98 mekaniğin hepsi kullanıldı, ortanca hamle 14'ten (111-210) 32'ye
  (1200'ler) yavaşça artıyor. Elenen çiftler: ~790 kısa (ort <14 hamle), ~120 çok kolay, uzunlar, dilim sınırına takılan ~40. 1281-1289 da üretildi ama
  kesildi: son diyar 10 bölüm olsun, şenlikle (1280 Kar Tanesi Şenliği 12) bitsin.
  SAĞLAMLAŞTIRMA (araclar/saglamlastir.mjs): üretimde tek tohumla ≤%74'e ayarlanmış 1340 seviye 2 başka tohum × 20 oyunla yeniden ölçüldü; %65 altına düşen 349'una
  %70'e dek 2'şer hamle eklendi (en çok +10), yıldız eşikleri yeniden hesaplandı. Ek hamlenin işe yaramadığı 12 seviye (hepsi Saat Kulesi çifti: saat hamleden
  bağımsız kaybettirir) eski hamlesine döndü; bunlar bot %55-70 (insan saati planlar, bot planlamaz). Komutlar: `PARCA=0/2 bun araclar/saglamlastir.mjs > /tmp/s0.json`,
  `bun araclar/saglamlastir.mjs uygula /tmp/s0.json /tmp/s1.json`. kaynak-testi (BOT_ILK=6101, 4 oyun): ort %83, 6790 seviyede yarıdan az geçilen 116 (4 oyun gürültüsü);
  kuruluş/denetim 11.700 çift seviyesinde hatasız. cift-dene 11 bölüm (611…1289) oyun ekranında, sayfa hatası yok; harita acik 6105 ve 12881'de (gerçek veriyle) ~0,25 sn,
  Diyar seç doğru. ciftBolumleri.js ~400 KB. TELEFONDA DENENMEDİ (açılış hızına özellikle bakılmalı).
  (Eski not) Sonraki parti: `bolumle N` artık kuralları geçen çift bulamıyor. Arada yeni mekanikli elle bölüm eklenecekse önce ona yer aç (seviyeKaynagi elle bölümleri araya alır).
  ÜRETİM BİTTİ (15 Aralık 16:52, commit cbd3c30): 4718 yapıca uygun çiftten 4622 UYGUN (≈46.000 seviye), 96 uymayan (hepsi "N. seviye kurulamadı").
  araclar/cift/ozet.json kolaylık sırası (ortOran − ortHamle). DİKKAT: listenin başı ÇOK KOLAY (85+87 gibi: 8 hamle %100); 16 çiftte ≥5, 46 çiftte ≥3 seviye
  "8 hamlede ≥%97". Seçerken bunları at (önerim: en çok 2 çok kolay seviyeli 4576 çift; ort. 23,8 hamle, bot %84,6).
  HARİTA (oyun/HaritaEkrani.js): DİYAR = 10 bölüm (diyarlariKur: seviyesi olan bölümler bolumListesi sırasıyla 10'arlı; DIYAR_BOLUM). Bir seferde YALNIZ BİR DİYAR çizilir
  (DiyarGorunumu, key=diyar; en çok 100 taş); kilitli bölümler (b.ilk > acik) GÖRENLER İÇİN taşlarıyla tam çizilir, VO'da bant tek öğe ("…, seviye a ile b arası, kilitli";
  iç kısım no-hide-descendants). (İlk sürümde taşsız kart yapmıştım; Murat: oyun görenler için, düzeltildi.)
  AŞAĞIDAN YUKARI (15 Aralık, Murat): diyarın ilk bölümü en altta, bölümde ilk seviye altta (y = yükseklik − UST_BOSLUK − SATIR/2 − i·SATIR), tabela yolun
  başında bandın ALTINDA (VO'dan gizli); VO başlığı bandın tepesinde görünmez öğe (VO ekranı yukarıdan okur). Tepede "▲ Sonraki diyar" (son diyarda
  "Yeni seviyeler yakında"), en altta "▼ Önceki diyar" + bandın renginde alt boşluk. Açılış: sıradaki bu diyardaysa ona, değilse en alta (scrollToEnd; webde scrollTo 1e7).
  Üst çubuk 2 satır (onLayout ile ölçülür): Geri/Harita/can/yıldız + "N. Diyar / Seviye a–b" (VO başlık: "…, 12 diyardan 12.") + "Diyar seç" düğmesi →
  DiyarSecici (GirisKart içinde bütün diyarlar: ✅ tamamlandı / ⭐ sıradaki burada / 🔒 kilitli (seçilemez), yıldız x/300, gösterilen vurgulu, açılınca ona kayar).
  Bantların üstünde/altında "Önceki diyar" / "Sonraki diyar" (kilitliyse pasif); son diyarda "Yeni seviyeler yakında". Açılışta sıradaki seviyenin diyarı + ona kayar.
  Taş numarası 4-5 haneli olunca küçülür. Deneme: araclar/web-deneme/harita-dene.cjs (yeni oyuncu; 5 çift bölümüyle seviye 1123: 12 diyar, diyar seç, geçişler,
  taşa basınca seviye açılıyor; YÜK: 1890 çift bölümü ≈ 20.000 seviye, seviye 15000: 200 diyar, harita ~0,2-0,3 sn'de açılır, 100 taş, Diyar seç 200 satır). Sayfa hatası yok.
  Harita + tohum sistemi 15 Aralık'ta Expo güncellemesiyle yayınlandı (oyunda hâlâ 1100 seviye, 11 diyar). TELEFONDA DENENMEDİ.
  TOHUM SİSTEMİ (seviye kaynağı): oyun/seviyeKaynagi.js tek kapı: seviyeAl(no) (elle seviye aynı nesne; çift seviyesi ciftBolumleri.js tarifinden ilk açılışta
  C.ciftSeviyesi ile kurulur, Map'te saklanır: Oyun hep aynı nesneyi alır), seviyeSayisi(), bolumListesi() (elle BOLUMLER + çift bölümleri, ad "A + B", renk/sahne
  A'nın bölümünden), bolumBul, seviyeNolari(b), seviyeVarMi, sahneSirasi(seviye, bolumNo) (seviye.sahne varsa o). App/AnaEkran/HaritaEkrani/Oyun artık SEVIYELER/BOLUMLER
  yerine bunu kullanır (Oyun'da bolumNo(seviye.no) → sahneSirasi; harita bandı b.sahne). oyun/ciftBolumleri.js: CIFT_BOLUMLERI = [{ bolum, cift:[A,B], s:[[a,b,hamle,2★,3★,tür]×10] }]
  ŞU AN BOŞ (oyunda hâlâ 1100 seviye); `bun araclar/cift-uretici.mjs yaz N` (BASLANGIC=111, CIKIS=) ozet.json sırasıyla yazar. Bölüm no n → seviyeler (n-1)*10+1..n*10;
  elle bölümler araya da girebilir (ELLE Map; harita boş bölümü atlar). Mekanik kataloğu ilk çift seviyesinde bir kez hesaplanır.
  Denemeler: `bun araclar/kaynak-testi.mjs` (elle seviyeler aynen; tariflerdeki bütün çiftler 111'den deneme bölümü: kur + seviyeDenetle + bot), tarayıcıda
  araclar/web-deneme/cift-dene.cjs (globalThis.__denemeCift ile deneme bölümleri; ana ekrandan "Oyna", Başla, oyunun kendi botu; SEVIYELER=1,10 SURE=40).
  15 Aralık sonuç: 5 çiftin 1., 6., 10. seviyeleri oyun ekranında açıldı, bot oynadı, sayfa hatası yok; harita 1150 taş + "A + B" başlıklarıyla açıldı.
  (araclar/web-deneme/seviye-dene.cjs eskiden beri "Seviyeler" düğmesini arayıp çöküyor: değişiklikten önce de aynı.) TELEFONDA DENENMEDİ.
  ÇİFT ÜRETİCİSİ: oyun/cift.js (saf, telefonda da çalışır) + araclar/cift-uretici.mjs + araclar/bot.mjs (bot döngüsü ve seviyeDenetle; seviye-testi de bunu kullanır,
  çıktısı birebir aynı kaldı). MEKANİK = bir özelliği ('d:'düzen harfi, 'a:'alan, 'h:'hedef) ilk getiren bölüm; kimliği bölüm no (98 mekanik, 16'sı yardımcı: kendi hedefi yok).
  + bölümün 10'da 9 seviyesindeki eski özellikler (57 karınca → buz, 93 renkli kapı → X). Yalnız eski hedefe yeni harf getiren bölüm sahibine katılır (3: 'K' → 2).
  Çift seviyesi = A'nın bölümünden bir bağışçı seviye + B'nin bölümünden bir bağışçı seviye; her birinden yalnız kendi mekaniği kalır (ayikla), DOLGU (buz/kasa/kar
  'bkKsS') iki mekaniğin kaplamadığı karelere konur (zorluğu çoğu bölümde dolgu veriyordu; dolgusuz hep 8 hamlede %99'du). Hücre/satır/sütun çakışması, UYUMSUZ listesi
  (uzay+kapı/balon/su/şelale/yapboz, gündüz-gece+karanlık, delik+bant/ray/yol) ve seviyeDenetle eler. Hedef: iki mekaniğin hedefleri + düzenden yeniden sayılanlar.
  TARİF (seviye başına): { a, b, hamle, yildiz, tur, oran } → C.ciftSeviyesi(tarif, SEVIYELER, katalog) seviyeyi kurar (3. adım tohum sistemi bunu kullanacak; 20.000 seviye birkaç yüz KB).
  Bot ayarı: ortak tohumla ikili arama → HEDEF_ORAN eğrisi [.92 .88 .84 .80 .90 .80 .76 .72 .86 .70] tutan en az hamle (8-60), 80 oyunla doğrulama (≥ hedef-0,06, hiçbiri <%65);
  en az hamlede bile çok kolay birleşim yedekte tutulur. Komutlar: `bun araclar/cift-uretici.mjs tara` (katalog.json: 4718 çift yapıca uygun, 35 elendi; BOT=1 ARALIK=a-b
  kısa bot taraması), `uret A B` (→ araclar/cift/tarifler/A-B.json; uymazsa araclar/cift/uymayan.json), `dene A B` (tarifleri yeniden kurup doğrular).
  Örnek tarifler (+ 44-92 Boya+Köpük, 2-12 Yaz+Saat): 23-81 Kurbağa+Yılan (8-31 hamle, %69-95), 5-25 Tohum+Uzay (17-47, %69-98; 6 dk sürdü: inen parça botu iki hamle ileri bakıyor), 21-104 Bal+Robot (12-52, %73-96).
  Çift başı 1-6 dk. TOPLU ÜRETİM GITHUB'DA (15 Aralık, Murat: "açık depoda dakika sınırsız, Expo dakikası harcama"): .github/workflows/cift-uret.yml
  (elle başlat, parca=80 makine, aynı anda 18 (20 iş sınırı: Expo güncellemesine 2 yer kalsın); her biri `PARCA=i/80 SURE_DK=330 bun araclar/cift-uretici.mjs toplu`; topla işi sonuçları main'e araclar/cift/ altına
  gönderir + ozet.json: kolaydan zora sıralı çiftler). Yarıda kalırsa yeniden başlat: tarifi/uymayan kaydı olan çift atlanır. Başlatma: `gh workflow run cift-uret.yml -f parca=80`.
  Sonuç çift başına dosya: tarifler/A-B.json, uymayan/A-B.txt. Expo iş akışı araclar/**, docs/**, .github/** değişikliklerinde ÇALIŞMAZ (Expo'ya yük yok).
  Ayar düzeltmeleri: yalnız botla denenen aday sayılır (en çok 8; yapıca çakışan sayılmaz), bağışçı seviye en çok 3 kez; kendi kaybettiren mekaniklerde (saat, su,
  saatli bomba) hedef oran tavana (60 hamledeki oran −0,04) çekilir (yoksa hamle boşuna 60'a çıkıyordu); bol hamlede geçilemeyen birleşim tekrar denenmez. ÇİFT SEVİYELERİ OYUN EKRANINDA (Oyun.js) HİÇ DENENMEDİ:
  4. adımda web-deneme ile her çiftin bir seviyesini aç, sahne/tanıtım/bölüm adı ("Kurbağa Gölü + Yılan Bahçesi") ekle.
- TEST KULLANICISI: Play kapalı testi galaktik-imparatorluk@googlegroups.com grubuna açık. Murat'ın gözlemi (Galaktik'te): test bağlantısında
  "Test kullanıcısı ol" diyen herkes (iPhone'dan da, indirmeden de) Play sayacına sayılır. Önerildi (onay yok): grup e-postası + Galaktik oyuncularına
  oyun içi duyuru (Deneme panel köprüsü, yalnız Murat isterse). Grup üye listesini göremiyorum (Gmail'de gruptan e-posta yok); Murat:
  https://groups.google.com/g/galaktik-imparatorluk/members . Katılım: https://play.google.com/apps/testing/com.murat5561.prismorchard

## Kararlar (Murat'ın)
- React Native / Expo; Expo Go'da denenir. Ağırlıklı olarak GÖRENLERE hitap eder; ama tam erişilebilir olacak (VoiceOver).
- Tema: meyve bahçesi, yüzlü sevimli meyveler. Hedef tarz: "kristal meyveler" (cam gibi parlak) + şıkır şıkır cam/çan sesleri.
  Şu anki resimler Higgsfield Seedream 5.5 ile üretilen "tombul parlak" yüzlü meyveler (assets/meyve, 256 px, şeffaf).
- Renkler: çilek kırmızı, limon sarı, üzüm mor, portakal turuncu, elma yeşil, erik lacivert. Koyu zeminde üzüm/erik kaybolur:
  tahta zemini açık renk kalmalı.
- Yapı: seviyeli (hedef + hamle sınırı + 1-3 yıldız). Denge sayıları Murat'a önerilir, onaylarsa uygulanır.
  25 Kasım ONAYLANDI: özel parçalar (4'lü = çizgili: yatay eşleşme satırı, dikey sütunu temizler; L/T = bomba 3x3;
  5 düz = gökkuşağı), birleşimler (çizgili+çizgili artı, çizgili+bomba 3 satır+3 sütun, bomba+bomba 5x5,
  gökkuşağı+meyve o rengin hepsi, gökkuşağı+özel o renk özel parçaya dönüşüp patlar, gökkuşağı+gökkuşağı tahta),
  puan 30/60/100 × zincir + özel parçanın temizlediği meyve başına 20 × zincir, seviye sonu şenliği (kalan hamleler
  çizgiliye dönüşüp patlar, en çok 15; fazlası 100 puan), can sistemi (27 Kasım'dan beri var, aşağıda CAN SİSTEMİ), ilk 3 seviye 5 tür meyve,
  ilk 10 seviye oyun/seviyeler.js'teki gibi. Özel parçalar seviye 4 (çizgili), 6 (bomba), 9 (gökkuşağı) itibarıyla açılır.
  25 Kasım: 7. seviye 20 hamle, 9. seviye 22 hamle/3500 puan (yıldız 4500/6000), 10. seviye 28 hamle (onaylandı).
  İLKE (Murat): uzun soluklu oyun; ilk seviyelerde oyuncu zorlanmaz, zorluk çok yavaş artar, arada kolay seviyeler.
  Bot simülasyonu: `bun araclar/seviye-testi.mjs` (SEVIYE='{"no":9,"hamle":22}' ile tek seviye denenir).
- Engeller (25 Kasım onaylandı): BUZ = buzlu meyve yer değiştiremez, eşleşmeye katılınca, yanında eşleşme olunca ya da özel
  parça değince kırılır, meyve kalır. KASA = meyve değil (tur M.KASA), takas/eşleşme yok, yerçekimiyle düşer, yanında eşleşme
  ya da özel parça değince bir kat azalır; iki katlı (K) iki vuruş ister. Seviye düzeni 8 satır metin: '.', 'b', 'k', 'K'.
  11-30. seviyeler oyun/seviyeler.js'te; bölümler: 1-10 İlkbahar, 11-20 Yaz, 21-30 Sonbahar Bahçesi.
- HEDEF: 10 bölüm × 10 = 100 seviye (Murat 25 Kasım onayladı). Plan: 4 Kış (kar), 5 Çiçek (tohum), 6 Tropik (sarmaşık: kesilmezse
  yayılır), 7 Kiraz Çiçeği (dinlenme, iki katlı kar), 8 Bağ Bozumu (fıçı: 3 vuruş, bazısından özel meyve), 9 Gece (sis: gizler,
  VoiceOver "sisli" der), 10 Kristal Bahçe (final, hepsi). Bot geçme: 31-50 ≥%75, 51-80 ≥%70, 81-100 ≥%65; bölüm başı tanıtım,
  4-5 seviyede bir dinlenme. Parça parça: 4-5 (31-50), 6 (51-60), 7 Kiraz Çiçeği (61-70, dinlenme: karışık engeller, bot %74-100), 8 Bağ Bozumu (71-80, bot %73-95), 9 Gece Bahçesi (81-90, bot %72-100) YAPILDI (25 Kasım);
  25 Kasım Murat: SON BÖLÜM YOK. 100 seviye sınır değil; bölüm çeşitliliği olabildiğince artırılacak (her bölüm yeni bir mekanik/tema).
  Murat'ın onayladığı sıra (25 Kasım): 10 Kristal Bahçe (şekilli tahtalar) YAPILDI (91-100, bot %65-99); 11 Arı Bahçesi (101-110, %69-97) ve 12 Saat Kulesi (111-120, %70-98)
  13 Rüzgârlı Tepe (121-130, %78-99), 14 Mantar Ormanı (131-140, %76-100),
  15 Kuş Yuvası (141-150, %67-95), 16 Göl Kıyısı (151-160, %71-100), 17 Gizli Bahçe (161-170, %75-96),
  18 Bukalemun Bahçesi (171-180, %79-100), 19 Balon Festivali (181-190, %70-97), 20 Hasat Pazarı (191-200, %70-98), 21 Bal Kovanı (201-210, %70-97),
  22 Kartopu Tepesi (211-220, 26 Kasım Kış Dönüşü'nden çevrildi; sahne 21 kış), 23 Kurbağa Gölü (221-230, %72-100),
  24 Fener Bahçesi (231-240, %66-93), 25 Uzay Bahçesi (241-250, %77-100),
  26 Kovan Arıları (251-260, %79-99), 27 İnci Koyu (261-270, 26 Kasım Yaz Dönüşü'nden çevrildi; sahne 26 kumsal),
  28 Domino Bahçesi (271-280, %72-100), 29 Ayna Gölü (281-290, %69-100), 30 Büyük Hasat (291-300, karışık şenlik, %75-97; sahne 29 altın hasat) YAPILDI (26 Kasım). YAPILACAK (26 Kasım Murat ekletti): 31 Değirmen Tepesi (301-310, %67-100) YAPILDI (26 Kasım),
  32 Define Adası (311-320, %75-100) YAPILDI (26 Kasım), 33-50 YAPILDI (26 Kasım; aşağıda 33-50. BÖLÜMLER). 33 Dev Meyve Bahçesi (2x2 dev meyve,
  yanında eşleşme = çatlar, 4 vuruşta kırılır, o rengin hepsini patlatır), 34 İkiz Bahçe (kurdeleli meyve çifti: biri eşleşince öbürü
  de patlar), 35 Renkli Kristaller (renkli kapak yalnız kendi rengindeki eşleşmeyle kırılır; VO "Kırmızı kristalli elma"),
  36 Çan Kulesi (yardımcı: yanında eşleşme = satır+sütun temizler), 37 Yağmur Bulutu (bulutun altındaki sütunda eşleşme = yağar, kuru toprağı sular; hedef kuru toprak),
  38 Salyangoz Yarışı (yanında eşleşme = bir kare sağa; sağ kenarda bitiş), 39 Sihirli Kazan (yanındaki eşleşme kazana atar;
  dolunca özel parça saçar), 40 Kış Masalı (31-39 karışık, 400. seviye). Sonrası için yeni öneriler Murat'a sunulacak.
  KURAL (26 Kasım Murat): KARIŞIK (mevsim dönüşü / şenlik) BÖLÜMLER YALNIZ 10'UN KATLARINDA (40, 50, 60...). Diğer her bölüm yeni mekanik.
  YAPILACAK 41-50 (26 Kasım Murat ekletti): 41 Tren İstasyonu (vagon önündeki engeller temizlendikçe ilerler, istasyonda toplanır),
  42 Lav Adası (lav her 4 hamlede ilerler, değdiğini taşa çevirir; yanında eşleşme soğutur), 43 Hayalet Bahçesi (hayalet meyve her hamle
  görünür/görünmez; yalnız görünürken eşleşir), 44 Boya Atölyesi (yardımcı: boya kovası patlayınca çevreyi kendi rengine boyar),
  45 Panayır Çarkı (her 5 hamlede çark döner: rastgele ödül ya da küçük engel; VO söyler), 46 Işık Kulesi (ışık geçtiği buzu eritir;
  aynaların yanında eşleşme aynayı döndürür), 47 Sincap Ormanı (sincap birkaç hamlede bir meyveyi fındığa çevirir; fındık iner, toplanır;
  yanında eşleşme sincabı kaçırır), 48 Terazi Pazarı (sol/sağ yarıda eşit toplama; VO denge söyler), 49 Kuyruklu Yıldız Gecesi
  (her 5 hamlede yıldız düşüp sütun temizler; yıldız tozu toplanır; gece), 50 Yarı Yol Şenliği (41-49 karışık, 500. seviye). Sırada: yeni mekanikler / mevsim dönüşleri (19. bölüm, 181-). Plan: 11 Arı Bahçesi (çiçek
  tozu: üstünde eşleşme = tozlanır), 12 Saat Kulesi (geri sayımlı meyve, sıfırda kaybedilir), 13 Rüzgârlı Tepe (taşıyıcı bant),
  14 Mantar Ormanı (her 3 hamlede çoğalır), 15 Kuş Yuvası (yumurta 2 vuruş → civciv, tohum gibi iner), 16 Göl Kıyısı (akıntı kapıları),
  17 Kafes ve Anahtar, 18 Bukalemun Bahçesi (renk değiştiren meyve); sonra mevsim dönüşleri + yeni mekanikler.
  26 Kasım Murat: "Bütün bölümleri benden onay beklemeden yap" — bölümleri sırayla onay beklemeden yap, her biri bitince yayınla.
- ORTAK ALTYAPI (26 Kasım): mantik.js'te hamleDegeri (bot puanı, HEDEF_AGIRLIK), sayacEkle, duzenSayilari (DUZEN_HEDEF: düzen harfi →
  hedef), kalanlariYaz (KALAN_ENGEL: yayılan engellerde tahtada kalan), seviyeKur(seviye) (seviyeye özel ayar: saat başlangıcı vb.),
  hamleSonrasiKurallar (sarmaşık yayılması, saat azalması; ileride bant/mantar/bukalemun) — seviye-testi bunları kullanır; Oyun.js
  aynı kuralları animasyonlu uygular. serbestMi(e): takası engellemeyen engel (null, saat). seviyeler.hedefTamam genel (KALAN_HEDEF).
  Oyun.js EK_HEDEF tablosu: yeni hedeflerin anlatımı/kalan/olay/simgesi tek yerde. Yeni sesler ElevenLabs'ta topluca üretildi
  (cicek, saat_tik, saat_alarm, ruzgar, mantar, yumurta, civciv, kapi, anahtar, bukalemun; ham adaylar /tmp'de, seçilenler ham-sesler).
- ÇİÇEK (101-110, Arı Bahçesi): zemin değeri M.CICEK(10)+tür; düzen '1'-'6' (çilek, limon, üzüm, portakal, elma, erik). Eşleşmede yalnız
  kendi rengindeki meyve tozlar; özel parça patlaması her rengi tozlar (karEriyen t ile). Kasa kırılması tozlamaz. hedef.cicek.
  Çizim CicekZemin + CicekUst (renk rozeti), AriEfekt. VO "Elma çiçeğinde çilek". Ses 'cicek'. Sahne 10 (UcanAri).
- SAAT (111-120, Saat Kulesi): engel 'saat<n>' (Oyun.js p.saat), düzen 'z', başlangıç seviye.saat. Takas edilir (serbestMi), özel parça
  saatli hücreye konmaz. Temizlenince hedef.saat sayılır. Her çekiçsiz hamlede bir azalır; 0 olursa kaybedilir ("Saat doldu", +5 teklifi yok).
  SaatRozet (≤3 kırmızı). VO "Çilek, saatli, 5 hamle"; ≤3 iken duyuru. Sesler saat_tik / saat_alarm. Sahne 11 gün batımı.
- BANT / RÜZGÂR (121-130, Rüzgârlı Tepe): seviye.bant = [{ satir, yon }]; her çekiçsiz hamleden sonra o satırlar bir kare kayar (sarma),
  meyve engeli/özel haliyle taşınır, zemin kalır; sonra zincirCoz ile eşleşmeler çözülür (Oyun: bantKaydir + cozumle, sonucBirlestir).
  Çizim BantSerit (mavi şerit + »/« okları). VO hücre etiketine ", rüzgâr sağa/sola". Ses 'ruzgar'. Bant bedava eşleşme ürettiği için
  hamleler kısa tutuldu. mantik.zincirCoz: hamle dışı zincir çözümü; sayacBirlestir (iç, topla iç içe) ≠ sayacEkle (toplanan, düz).
- MANTAR (131-140, Mantar Ormanı): engel 'mantar' (Oyun.js p.mantar), ortuMu (sarmaşık gibi kesilir, meyve kalır). Kesilse de
  kesilmese de her M.MANTAR_ARALIK (3) çekiçsiz hamlede bir yayılır (sarmasikYay(..., 'mantar'); Oyun mantarSayac). Hedef kalan-sayılı
  (toplanan.mantarKalan, KALAN_ENGEL/KALAN_HEDEF). Düzen 'm'. MantarKatman/MantarIkon. VO "Mantarlı elma", duyuruda "Mantarlar N hamle
  sonra çoğalacak". Ses 'mantar'. Sahne 13 orman (sporlar).
- YUMURTA / CİVCİV (141-150, Kuş Yuvası): M.YUMURTA=24 (kasaMi, 2 kat; düzen 'y'), kırılınca yerinde M.CIVCIV=25 olur. Civciv INEN
  listesinde (tohum gibi: eşleşmez, takas edilir, en alt deliksiz satıra inince toplanır, sayac.civciv). hedef.civciv = yumurta sayısı.
  Bot: inen parça iki hamle ileri bakış civcivi de kapsar; yumurta vuruşu ödüllü. Çizim Yumurta (yuvada, çatlak), Civciv, CivcivIkon.
  VO "Yumurta, 2 kat" / "Çatlak yumurta" / "Civciv". Sesler 'yumurta', 'civciv'. Sahne 14 sabah.
- AKINTI KAPISI (151-160, Göl Kıyısı): seviye.kapilar = [{ giris: [r,c] (sütunun en alt deliksiz hücresi), cikis: [r,c] (bir sütunun en üst
  hücresi) }]. mantik.akisZincirleri: yerçekimi artık zincirler üzerinden (delik atlanır, kapı girişi çıkışa bağlanır); tohum/civciv
  zincirin dibinde (batak hücre) toplanır. Kapılar DÖNGÜ kurmamalı (seviye-testi denetler). seviyeKur kapıları kurar (Oyun da çağırır).
  Oyun: kapıdan geçen parça çıkış sütununun üstünden düşer (ses 'kapi'). KapiIsareti (numaralı renkli şerit, meyvelerin üstünde).
  VO hücre etiketine ", 1. akıntı kapısı girişi, meyveler 7. sütuna akar" / "çıkışı".
- KAFES / ANAHTAR (161-170, Gizli Bahçe): engel 'kafes' (Oyun.js p.kafes; düzen 'c'): takas yok, eşleşme/özel parça/çekiç açmaz, kafesli
  meyve temizlenmez (cozumAdimi hücrelerden çıkarır). M.ANAHTAR=26 (düzen 'a') INEN listesinde; en alta inince bütün kafesler açılır
  (sayac.kafes). DİKKAT: anahtarın sütununda altında kafes olmamalı (takılır; seviye-testi denetler). KafesKatman, Anahtar, KafesIkon.
  VO "Kafesli çilek", "Anahtar"; çekiçte "Kafes çekiçle kırılmaz". Ses 'anahtar'. Sahne 16 lila.
- BUKALEMUN (171-180, Bukalemun Bahçesi): engel 'buk' (Oyun.js p.buk; düzen 'u'), serbestMi (takas edilir); her çekiçsiz hamleden sonra
  bir sonraki renge geçer (bukalemunDegistir; Oyun bukalemunDegistir + cozumle), özel parça bukalemun hücresine konmaz. Temizlenince
  hedef.bukalemun. BukalemunHale (gökkuşağı halka + göz). VO "Bukalemun çilek", "Bukalemunlar renk değiştirdi". Ses 'bukalemun'.
- BALON (181-190, Balon Festivali): M.BALON=27 (düzen 'o'). Yerçekimi onu delik gibi atlar (gecilmez), takas edilmez. Eşleşmeye komşu ya da
  özel parça alanındaysa (cozumAdimi.balonlar) bir kare yükselir: üstündeki parçayla yer değiştirir (balonYukselt); en üstteyse uçar
  (sayac.balon, hedef.balon). Oyun: balon yükselme animasyonu + BalonUcus efekti. VO "Balon". Sahne 18 şenlik.
- SİPARİŞ (191-200, Hasat Pazarı): seviye.siparisler = [{ tur, n } | { ozel: 'cizgili'|'bomba'|'gokkusagi', n }]; hedef.siparis = sayısı.
  Sırayla; yalnız açık sipariş sayılır (fazlası geçmez). toplanan.siparis / siparisAdim. mantik.siparisIlerlet (kurallar ve Oyun
  hamleSonrasi), aktifSiparis (bot puanı), adimUygula sayac.ozel_<ad> (oluşan özel parça). Oyun: HedefKutusu açık siparişi simgeyle
  + "2/5" gösterir; tamamlanınca 'yildiz_2' sesi ve "Sipariş tamam! Sıradaki: 12 limon". Not: tarayıcı deneme betiği botu ayrı
  modülde çalıştırdığı için M.seviyeKur + siparisIlerlet ile açık siparişi bildirmek gerekir.
- BAL (201-210, Bal Kovanı): zemin değeri M.BAL=20 (düzen 'h'); karEriyen ile silinir (sayac.bal); hamlede hiç bal silinmezse balYay
  yanına yayılır. Hedef kalan-sayılı: kalanlariYaz(toplanan, engel, zemin) → balKalan (KALAN_HEDEF 'bal'). BalZemin/BalUst/BalIkon.
  VO "Ballı çilek", "Bal yayıldı, ...". Sahne 20 (arılar).
- KURBAĞA (221-230, Kurbağa Gölü): M.KURBAGA=28 (düzen 'q'), engel 'kurb<n>' (serbestMi: takas edilir), eşleşmez, düşer. Her çekiçsiz
  hamleden sonra kurbagaBeslen: komşu sade meyveyi yer (topla sayılır), KURBAGA_DOY (5) olunca 3x3 patlar (hedef.kurbaga). mantik
  yercekimiUygula (t/oz/engel birlikte); Oyun dusurDoldur() (cozumle'den ayrıldı) + kurbagaBeslen animasyonu. Kurbag, "n/5" rozeti.
  VO "Kurbağa, 3 meyve yedi, doymasına 2 kaldı". Bölüm dost mekanik olduğu için kolay; zorluk engellerden.
- FENER (231-240, Fener Bahçesi): M.FENER=29 (düzen 'l'); takas yok, eşleşmez, düşer; komşu eşleşme işlemez, yalnız özel parça alanı /
  çekiç (cozumAdimi.fenerler = g.hucreler içindeki fenerler) yakar → gider (hedef.fener). Bot özel parça yapmayı ödüllendirir ama
  planlamadığı için zayıf; hamleler uzun (34-46). Fener/FenerIkon/FenerYanma. VO "Sönük fener". Sahne 23 gece (RENKLER.gece).
- UZAY / YERÇEKİMİ YÖNÜ (241-250, Uzay Bahçesi): seviye.yercekimi = { yonler: ['asagi','sol',...], aralik }; her `aralik` çekiçsiz hamlede
  sıradaki yön. mantik yerYonu (yonAyarla/yercekimiYonu), akisZincirleri döndürülmüş çerçevede (gercekHucre) → düşme, yeni meyvenin
  geldiği kenar ve tohumun toplandığı kenar yöne uyar. Kapılar yalnız 'asagi'da (uzayda kapı/balon kullanma). seviyeKur yönü sıfırlar
  (seviye-testi her denemede çağırır). Oyun: dusurDoldur yeni meyveyi ters kenardan sokar; başlıkta ⬇️⬆️⬅️➡️, VO "yerçekimi sola",
  dönüşte "Yerçekimi döndü, meyveler artık sola düşüyor". Sahne 24 uzay (gece).
- ARI KOVANI (251-260, Kovan Arıları): M.KOVAN=31 (kasaMi, engel 9; düzen 'w'), kırılmaz; vuruluşta sayac.ari, zincirCoz bir sonraki
  adımın ek'ine ariHedefleri (rastgele engelli/zeminli/kasa/fener hücreleri) koyar. Oyun: kasaVurus'ta kovan → ariSay, dusurDoldur sonrası
  ekler = arı hedefleri + 'ari' efekti. Kovan çizimi. Arılar güçlü: hamleler kısa (10-15).
- DOMİNO (271-280, Domino Bahçesi): M.DOMINO=32, engel 'domy'/'domd' (düzen 'd'/'D'); takas yok, düşer. Komşu eşleşme / özel parça
  alanı → bitişik aynı yöndeki dizinin tamamı devrilir (cozumAdimi.dominolar), dizinin iki ucundaki meyveler hücrelere eklenir.
  hedef.domino. Domino/DominoIkon. VO "Yatay domino". Zincir devrilme güçlü: hamleler kısa.
- AYNA (281-290, Ayna Gölü): seviye.ayna = true. Oyuncunun hamlesinin aynası (sütun → 7-sütun) geçerli bir eşleşme hamlesiyse
  hamleSonrasi başında kendiliğinden yapılır (hamle harcamaz; mantik.aynaHamlesi, kurallar ctx.sonHamle; Oyun hamleYap(a,b,true),
  sonHamle ref). Ortada dikey ayna çizgisi. VO "Ayna hamlesi yapıldı". Ses 'kapi'. Sahne 28 göl (parıltı). Engeller karışık.
- KARTOPU (211-220, Kartopu Tepesi): M.KARTOPU=33, engel 'kt<n>' (boy 1-3; serbestMi), INEN listesinde (tohum gibi iner, takas edilir,
  eşleşmez). Yanında eşleşme = büyür (cozumAdimi.buyuyen, en çok 3). En alta inince toplanır (sayac.kartopu, hedef.kartopu) ve
  kartopuAlani(r,c,boy) bir sonraki adımın ek'i olur: boy 1 artı, 2 3x3, 3 5x5. Düzen 'n'. Kartopu çizimi (boy rozeti). VO "Küçük/Orta/Büyük kartopu".
- İSTİRİDYE (261-270, İnci Koyu): M.ISTIRIDYE=34, engel 'ist0' kapalı / 'ist1' açık; gecilmez (yerçekimi atlar, takas yok). Her çekiçsiz
  hamleden sonra hepsi açılır/kapanır (istiridyeDegistir; Oyun hamleSonrasi). Açıkken komşu eşleşme ya da özel parça alanı → inci verir,
  gider (cozumAdimi.istiridyeler, hedef.istiridye). Düzen 'i' / 'I'. Istiridye çizimi. VO "Açık/Kapalı istiridye", "İstiridyeler döndü, 2 tanesi açık".
- DEĞİRMEN (301-310, Değirmen Tepesi): seviye.carklar = [[r, c]] (2x2 çarkın sol üst hücresi). Her M.CARK_ARALIK (2) çekiçsiz hamlede
  çarktaki parçalar (engel/özel haliyle) saat yönünde döner (mantik.carkDondur, carkSirasi; zemin kalır), sonra zincirCoz. Çark hücresinde
  patlayan renkli meyve = 1 çuval un (sayac.un, hedef.un; mantik carkHucreMi seviyeKur'da kurulur; Oyun unSay). Oyun carkDondur + carkSayac.
  CarkCerceve (altta ahşap çerçeve + göbek), UnIkon. VO hücreye ", değirmen çarkı"; "Çarklar döndü" / "Çarklar bir hamle sonra dönecek".
  Sahne 30: buğday tepeleri + iki dönen yel değirmeni (Degirmen). Tanıtım 'cark' (301).
- KUM / SANDIK (311-320, Define Adası): zemin değeri M.KUM=40 (düzen 'r'), kar gibi tek kat silinir (sayac.kum). seviye.sandiklar =
  [[r, c, 'y'|'d']] kumun altındaki 2 karelik sandık; hücreleri kumlu olmalı (seviye-testi denetler). Bütün kumu gidince bulunur: hedef.sandik
  KALAN_HEDEF (toplanan.sandikKalan = M.sandikKalan(zemin), etkinSeviye'den). sayac.sandik = sandık hücresinde kalkan kum (bot ağırlığı).
  Oyun: eriyen döngüsünde KUM dalı, sandikBulunan → 'Sandık bulundu!' (yildiz_3), sarmasikGuncelle hedef.sandik için de çalışır.
  Çizim: GomuluSandik (kumun ALTINDA; bulununca altın), KumZemin/KumUst, SandikIkon. VO "Kumlu elma", açılan sandık hücresi ", sandık". Sahne 31 kumsal ada.
- 33-50. BÖLÜMLER (321-500; 26 Kasım, Murat "bana sormadan planladığımız tüm bölümleri eksiksiz yap"): ortak altyapı mantik.js sonunda
  ("33-49. bölümlerin nesneleri"): t türleri DEV 35, CAN 36, SALYANGOZ 37, KAZAN 38, VAGON 39, BOYA 41, AYNA_T 42, SINCAP 43, FINDIK 44 (INEN),
  HAYALET 45; zemin KURU 50, TOZ 51. Nesneler (NESNE) gecilmez + kilitli; vuruluş yeniCozum → adim.nesneler. Adımın yeni kısmı ekAdim
  (adımdan ÖNCEKİ ızgaralarla; kalan/degis/zemin/sayac/alan/etiket/efekt) hem adimUygula'da hem Oyun cozumle'de çağrılır (Oyun hucreEsitle ile
  uygular). Hamle sonrası yeni kurallar ekKurallar (hayalet, lav yayılması, sincap, tren, panayır, kuyruklu yıldız, ışık kulesi) hem
  hamleSonrasiKurallar'da hem Oyun hamleSonrasi'nda (ekSayac; tasimalar animasyonu, sonra hucreEsitle + cozumle). Oyun'da yeni engeller
  parçada ham olarak p.ek (M.yeniEngelMi); engelIzgarasi önce p.ek döner. Çizimler oyun/gorsel2.js (YeniParca, EkKatman, DevMeyve, KuruZemin,
  TozZemin, BulutSerit, IsikHatti, Ray, TeraziCizgi, emoji simgeler; PNG gelince değişecek). VO adları Oyun yeniAd/ekOn, duyurular ekOlayMetni.
  Düzen harfleri: C çan, L salyangoz, Q kazan, V vagon, R lav, H/G görünür/görünmez hayalet, B boya (renk seviye.boyalar), M/N ayna, J sincap,
  p yıldız tozu, T kuru toprak. Listeler: devler [[r,c,tür]], ikizler [[[r,c],[r,c]]], kristaller [[r,c,tür]], boyalar, bulutlar [sütun],
  ray (satır), isik (satır), terazi/panayir/kuyruklu: true. Hedefler: dev, kurdele, kristal, can, toprak (KALAN), salyangoz, kazan, vagon,
  lav (KALAN: lav+taş), hayalet, boya, findik, toz, sol/sag. Sahne 32-49 var olanlardan türetildi (sahne.js tret). Seviyeler /tmp/sv/uret.py
  ile üretildi, /tmp/sv/ayar.py ile bot ayarlandı (hamle ±, sonra eşik). Telefonda denenmedi.
- 51-60. BÖLÜMLER (501-600; 27 Kasım 2026, Murat "Yayınla"): 51 Su Basan Bahçe, 52 Tırtıl Yolu, 53 Gizli Kapılar, 54 Mozaik Bahçe, 55 Mıknatıs Tepesi,
  56 Şelale, 57 Karınca Kervanı, 58 Fırtınalı Gece, 59 Uykucu Ayı, 60 Altmış Çiçek Bayramı (karışık). mantik.js "51-59. bölümler" sabitleri: t KAVANOZ 46 (INEN),
  KAPALI 47 (gecilmez), BASINC 48, POMPA 49, TIRTIL 52, MIKNATIS 53, KARINCA 54, KOMUR 55 (kasaMi, 2 kat), PARATONER 56, AYI 57 (hepsi NESNE); zemin KAYA1/KAYA2 52/53
  (şelale taşı), MOZAIK 60+tür (karEriyen bunları atlar; ekAdim aşındırır/boyar). Engeller: 'su' (ortuMu), 'pmp', 'tr0'/'tr1', 'bs', 'mk<tür>_<n>', 'krn', 'pt<n>', 'ayi'.
  Düzen: W su, P pompa, U tırtıl, X kapalı, Y basınç taşı, Z mıknatıs (seviye.miknatislar [[r,c,tür]]), O 2 kat taş, A karınca (seviye.yol [[r,c]...], son hücre yuva),
  7 kömür, 8 paratoner, e kavanoz, j ayı; seviye.mozaik (8 satır '1'-'6'), seviye.su, seviye.selale [[sütun, tür]] (yercekimi SELALE_SANS 0,45), seviye.firtina.
  Kurallar ekAdim (su/taş/mozaik, pompa satır+sütun suyu boşaltır, tırtıl→koza→kelebek, basınç taşı kapalı bölgeyi açar, mıknatıs/paratoner dolar,
  bomba/gökkuşağı ayıyı uyandırır → 3 kasa) ve ekKurallar (su SU_ARALIK 3'te yükselir, SU_SINIR satırına varırsa kaybet; tırtıl 2 hamlede iner, altta ceza 1 hamle;
  mıknatıs çeker/yutar, 5'te patlar; karınca yolda ilerler; şimşek SIMSEK_ARALIK 4: dolu paratoner sütunu temizler, yoksa meyve kömür). ekKurallar dönüşü ceza/kaybet;
  hamleSonrasiKurallar ceza döner, seviye-testi hamleden düşer; Oyun hamleRef'ten düşer, ekKayip 'su' → "Su tahtayı bastı". Hedefler pompa, kelebek, kapi, mozaik,
  miknatis, kaya, karinca, komur, kavanoz (EK_HEDEF). Çizimler gorsel2 (yeniParcaMi, KayaZemin, MozaikZemin, KarincaYolu, SelaleSerit). Yeni sesler (ElevenLabs, ben seçtim):
  su_yuksel, pompa, kelebek, gizli_kapi, miknatis, simsek, ayi_uyan. Seviyeler /tmp/sv/uret51.py, bot ayar.py (%69-100). Telefonda denenmedi.
- 61-70. BÖLÜMLER (601-700; 27 Kasım 2026, Murat "Onayladım"; YENİ SES ÜRETİLMEDİ, Murat: "ses üretme, olanları kullan, en son hepsini birden üreteceğiz"):
  61 Örümcek Ağı, 62 Müzik Kutusu, 63 Hazine Haritası, 64 Köstebek Avı, 65 Su Boruları, 66 Filiz ve Ağaç, 67 Rüzgâr Fırıldağı, 68 Gece ve Gündüz, 69 Ejderha Yavrusu,
  70 Yetmiş Yıldız Şenliği (karışık). mantik.js: t ORUMCEK 58 ('org'), BORU 59 ('bry'/'brd'), FIDAN 61 ('fd0'-'fd3', 3 = ağaç), FIRILDAK 62 ('fr0'-'fr3' yön), EJDERHA 63 ('ejd'),
  hepsi NESNE; engeller 'ag' (örtü, KALAN hedef ag), 'kos' (köstebek, örtü); zemin NOTA 70-73, HAZINE 80 (çizilmez, VO söylemez), YUVA 81, GUNES 82, AY 83.
  Düzen: '@' örümcek, '#' ağ, '-'/'|' boru, '9' filiz, '*' fırıldak, '&' ejderha, '0' köstebek yuvası; listeler notalar [[r,c,k]], hazineler, gunesler, aylar;
  seviye.gunduzGece. Nota yalnız sıradaki (tahtadaki en küçük) numarada sayılır. Boru: bir sıradaki bitişik boruların hepsi 'bry' olunca sıra temizlenir.
  ekKurallar: örümcek AG_ARALIK 3'te ağ örer, köstebek her hamle başka yuvaya, ağaç AGAC_ARALIK 3'te yanına özel meyve, fırıldak döner, gündüz/gece GUN_ARALIK 4
  (mantik modül durumu gunduz; seviyeKur sıfırlar), ejderha dolaşır, hazine ipucu (ctx.sonHamle; Oyun sonTakas ref) soğuk/ılık/sıcak/çok sıcak.
  Oyun: sarmasikGuncelle hedef.ag için de; ZeminRozet (♪n, ☀/☾) meyvenin üstünde; başlıkta ☀️/🌙. Seviyeler /tmp/sv/uret61.py, bot %70-100. Telefonda denenmedi.
- 71-80. BÖLÜMLER (701-800; 27 Kasım 2026, Murat "Onaylıyorum"; yeni ses yok): 71 Hafıza Kartları, 72 Çiftlik Hayvanları, 73 Reçel Mutfağı, 74 Havai Fişek Gecesi,
  75 Balık Tutma, 76 Bowling Pisti, 77 Buz Pisti, 78 Ateşböcekleri, 79 Yankı Mağarası, 80 Seksen Fener Şenliği. mantik.js: t KART 64 ('hk<resim>_<0|1|2>'; açık kart 2 hamle
  açık kalır, aynı resimli iki açık kart toplanır, KART_RESIM), HAYVAN 65 ('cf<tür>_<n>', yalnız sevdiği renkteki komşu eşleşmeyle doyar, HAYVAN_DOY 2), FISEK 66 (sütun +
  tepede 3x3), LABUT 67, TOP 68 (sağa yuvarlanır, sırayı temizler); engeller 'blk' (balık, örtü; yalnız seviye.oltalar sütununda yakalanır, her hamle sola yüzer),
  'ab' (ateşböceği, serbest; seviye.karanlik iken karanlikMi; gorunurTahta karanlığı sis gibi gizler; seviye.atesbocegi sayısı korunur); zemin RECEL 84 (seviye.recel,
  KALAN hedef recel = reçelsiz kare; reçele değen eşleşme kendine ve komşularına yayar), YANKI1/2 86/87 (seviye.yanki: her grup ortasına yankı, 2 hamle sonra artı patlar).
  Buz pisti: düzende '_' (seviyeKur → pistHucre); pistHareket/pistTakasla: itilen meyve pistte kayar (hamleSonucu, tumHamleler iki yön, Oyun hamleYap animasyonlu).
  Düzen: '?' kart (resimler çift çift karışık), '^' hayvan (seviye.hayvanlar [[r,c,tür]]), '%' fişek, '!' labut, '$' top, '~' balık, '+' ateşböceği, '=' reçel.
  Oyun: ekDuyuru ref (açılan kart duyurusu), karanlıkta VO "Karanlık", KaranlikKatman, PistZemin, OltaSerit. Seviyeler /tmp/sv/uret71.py, bot %72-100. Telefonda denenmedi.
- 81-90. BÖLÜMLER (801-900; 28 Kasım 2026, Murat "Yayınla"; yeni ses yok): 81 Yılan Bahçesi, 82 Kara Delik, 83 Matruşka Bebekleri, 84 Kum Saatleri, 85 Işınlanma Kapıları,
  86 Elektrik Devresi, 87 Sihirli Şapka, 88 Çit Labirenti, 89 Prizma Bahçesi, 90 Doksan Prizma Şenliği. mantik.js "81-89. bölümler": t YILAN 69 ('yl<id>_<k>', k 0 baş; seviye.yilanlar
  [[r,c]...] baş önce; ekKurallar her hamle başı komşu meyveye ilerletir (tasimalar her eski hücreden bir kez), YILAN_ARALIK 3'te uzar (en çok 6); herhangi parçası vurulunca kuyruk düşer,
  tek parça kalmışsa kaçar = hedef yilan), KARADELIK 70 ('kb<n>', düzen '{', başta 3, KARADELIK_ARALIK 2'de +1 en çok 5; komşu eşleşme -1, özel parça alanı -2), MATRUSKA 71 ('mt3'-'mt1',
  düzen '(', en küçüğü yerinde özel meyve), AMPUL 72 ('el<devre>_<0|1>', seviye.devreler; devrenin hepsi yanınca ampuller gider + artı alanları), SAPKA 73 ('spk', düzen '}', sayaç/hedef
  sihir: tavşan 3x3 alan, güvercin 2 rastgele engel, konfeti 2 özel meyve; efekt tavsan/guvercin/konfeti → ekDuyuru), PRIZMA 74 ('pz<bit>', düzen '<'; komşu grup rengi bit, etkinTur
  bitin hepsi → satır+sütun+çaprazlar). Zemin KUMSAAT 88 (düzen ':'; patlayınca +KUM_HAMLE 2: Oyun ekA bloğunda hamleRef, seviye-testi hamle += sayac.kumsaati), CIT 90+bit (1 sağ, 2 alt;
  seviye.citler [[r,c,'s'|'a']]; citArasi takası engeller: tumHamleler(t,oz,engel,zemin), Oyun hamleYap + ipucu/hamleVar; temizlenen karenin kenar çitleri kırılır, hedef cit).
  Işınlanma seviye.portallar [[[r,c],[r,c]]]: bir kapıya komşu grup öbür kapıya kaydırılıp alan olur. Çizim gorsel2 (YeniParca, KumSaatZemin, CitCizgi, PortalIsareti, DevreKablo).
  Seviyeler /tmp/sv/uret81.py, bot %66-100 (818 ve 884 elle +4 hamle). Telefonda denenmedi.
- 91-100. BÖLÜMLER (901-1000; 28 Kasım 2026, Murat "Onayladım"; yeni ses yok): 91 Bilardo Masası, 92 Köpük Banyosu, 93 Renkli Kapılar, 94 Bataklık, 95 Kaçak Tavuklar,
  96 Zincirli Meyveler, 97 Hırsız Saksağan, 98 Patlamış Mısır, 99 Kelime Bahçesi, 100 Bin Meyve Şenliği (1000. seviye). mantik.js "91-99. bölümler" (KUMSAAT'ın altında): t BILARDO 75
  (düzen ')', 'bil'; vurulunca çapraz 12 adım seker, alan), RKAPI 76 ('rk<tür>_<kalan>', seviye.renkKapilari [[r,c,tür,n]], o renkten patlayan meyveyle azalır, sıfırda komşu KAPALI
  bölge açılır), CAMUR 77 (kasaMi; bataklıkta batan meyve; sayac camur, Oyun kasa sayılmaz), TAVUK 78 (düzen '/', ekKurallar son takastan (ctx.sonHamle) uzaklaşan komşuya kaçar),
  KILIT 79 ('kl<id>', seviye.zincirler [{ kilit, hucreler }]; zincirli 'zn<id>' kafes gibi: kafesliMi cozumAdimi'nde), SAKSAGAN 80 (düzen ']', 'ssk<n>'; SAKSAGAN_ARALIK 3'te bir
  özel meyveyi çalar, vurulunca n özel geri saçar), MISIR 81 (düzen ',', 'ms<ısı>', 3. vuruşta 3x3 alan → komşu mısırlar zincirleme). Engel 'kpk' köpük (düzen ';', serbest; patlayınca
  komşu köpüklüler alan). Zemin BATAK 89 (düzen '[', seviye.batak; BATAK_ARALIK 2'de sade meyve çamur olur; üstünde ya da yanında eşleşme kurutur, hedef bataklik), HARF 100+i
  (seviye.kelime + harfler [[r,c]], nota gibi yalnız sıradaki; M.etkinKelime, ZeminRozet harf, sıradaki kırmızı). Seviyeler /tmp/sv/uret91.py, bot %70-100 (922, 927 elle +2/+3). Telefonda denenmedi.
- 101-110. BÖLÜMLER (1001-1100; 28 Kasım 2026, Murat "Onay veriyorum"; yeni ses yok; PNG'ler en sonda topluca, Murat onayladı): 101 Dondurma Kulesi, 102 Tek Yön Okları,
  103 Yasak Renk, 104 Robot Bahçıvan, 105 Yün Yumağı (önerilen "Falcı Bahçesi" yerine: önceden görünen meyve akışı bot benzetimini bozuyordu), 106 Saatli Bombalar, 107 Yapboz Parçaları,
  108 Göktaşı Yağmuru, 109 Mum Gecesi, 110 Bin Yüz Şenliği. mantik.js "101-109. bölümler": t DONDURMA 82 ('dd<renk rakamları>', seviye.dondurmalar [[r,c,'012']]; komşu grup en üst renkte ya da
  özel parça alanı → üst top gider), ROBOT 83 ('rb<yön>', seviye.robotlar; vurulunca 3 kare yürür, geçtiği kareler alan, engelde durup ona vurur, kenarda döner), YUMAK 84 ('ym', seviye.yumaklar;
  her hamle yuvarlanır, bıraktığı meyveye 'ip' örtüsü), SAATBOMBA 85 ('sb<n>', seviye.bombalar [[r,c,n]]; sıfırda 3x3 meyve 'tas' olur; olay her hamle bombaSay/bombaUyari),
  YAPBOZ 86 (INEN; 'yp<sütun>' serbest, seviye.yapbozlar [[r,c,sütun]]; yalnız kendi sütununun dibinde toplanır, yanlış dipte kendi sütununa kayar), MUM 87 ('mm0/mm1', seviye.mumlar;
  MUM_ARALIK 3'te biri söner; hepsi yanınca sayac mum = hedef mum: 1). Zemin OKZ 120+yön (seviye.oklar [[r,c,yön]]; takasEngelli = çit + ok; kırılır, hedef ok), GOKTAS 124
  (seviye.goktasi = aynı anda kaç; GOKTAS_ARALIK 4: 2 hamle önce işaret, düşünce 'tas'). Yasak renk seviye.yasaklar, YASAK_ARALIK 4 (modül yasakSira, seviyeKur sıfırlar; sayac yasak →
  hamle cezası: Oyun hamleSonrasi başı, seviye-testi). DÜZELTME: Oyun ekKurallar sonrası zemin.current = y.zemin (yankılar Oyun'da hiç patlamıyordu). Seviyeler /tmp/sv/uret101.py, bot %67-100
  (1019, 1066 elle +2/+4; dondurma ve yapboz seviyelerinde bot zayıf, hamleler uzun 24-55). Telefonda denenmedi.
- 26 Kasım Murat onayı ("Yap"): 19 Balon, 20 Hasat Pazarı (sırayla sipariş), 21 Bal Kovanı (bal lekesi yayılır), 22 Kış Dönüşü (karışık),
  23 Kurbağa Gölü, 24 Fener Bahçesi (yalnız özel parça yakar), 25 Uzay Bahçesi (yerçekimi yönü), 26 Kovan Arıları (yardımcı arılar),
  27 Yaz Dönüşü (karışık), 28 Domino, 29 Ayna Gölü (hamle aynalanır), 30 Büyük Hasat (karışık, 300. seviye).
- DELİK (91-100, Kristal Bahçe): t[r][c] = M.DELIK (30), düzen 'x'. Sabit; eşleşmez, takas edilmez (hamleBul/tumHamleler kilitli),
  genislet atlar (özel parçalar deliği temizlemez), yercekimi sütunda deliksiz hücreler üzerinden: meyve deliğin üstünden atlar.
  karistir yalnız renkli meyveleri karıştırır (diğer her şey yerinde). Tohum sütunun en alt deliksiz satırında toplanır (M.enAltSatir).
  Oyun.js: delik parçası çizilmez, karesi çerçeve ahşabı (#c88442) ile dolu; VO "Boş"; dokununca "Boş kare". Sahne 9: Kristal (Parilti).

- KAR (31-40): zemin katmanı (Oyun.js zemin ref, mantik zemin[r][c]=kat), parçayla düşmez. Üstündeki parça temizlenince / orada özel
  parça oluşunca / üstündeki kasa kırılınca bir kat erir (karEriyen); buz kırılması eritmez; komşu eşleşme eritmez. Düzen 's'/'S'.
  Çizim: KarZemin (altta) + KarUst (meyvenin üstünde alt kenar kar yığını + mavi kenar). VO: "Karlı çilek", "İki kat karlı ...".
- TOHUM (41-50): M.TOHUM=21; eşleşmez, patlamaz, özel parça işlemez, takas edilebilir, düşer; en alt sıraya inince toplanır
  (cozumAdimi.tohumlar, çiçek efekti). Çekiç tohuma işlemez. Düzen 't' (en alt sırada başlamaz). Bot (mantik.enIyiHamle ve
  seviye-testi) tohum seviyelerinde 2 hamle ileri bakar (1 hamlelik bot tohumu alt sıranın üstünde takılı bırakıyordu).
- SARMAŞIK (51-60, Tropik Bahçe; 25 Kasım): engel 'sarmasik' (Oyun.js p.sarmasik), buz gibi: takas edilemez, eşleşme / komşu eşleşme /
  özel parça / çekiç keser, meyve kalır (kar eritmez). Hamlede hiç kesilmezse M.sarmasikYay komşu sade meyveye yayılır (çekiçte yayılmaz;
  yayıldıktan sonra hamle kalmayacaksa o yer seçilmez). Hedef tahtada kalan: toplanan.sarmasikKalan (hedefTamam buna bakar).
  Düzen 'v'. Sesler sarmasik_kes / sarmasik_yay (ElevenLabs). VO: "Sarmaşıklı elma", "Sarmaşık yayıldı, 4. satır 3. sütun".
  Bot hedefi: 1-10 ≥%88, 11-20 ≥%85, 21-30 ≥%75 geçme; yıldız eşikleri bottan (2★ ≈ %40'lık, 3★ ≈ %75'lik puan).
  Simülasyon mulberry32 üreteci kullanır (eski LCG tekrarlı dizilerle sonuçları çarpıtıyordu).
- FIÇI (71-80, Bağ Bozumu; 25 Kasım): M.FICI=22, M.FICI_ODUL=23; kasa gibi (M.kasaMi ortak kontrol: takas/eşleşme yok, düşer, komşu
  eşleşme / özel parça / çekiç bir kat azaltır) ama 3 kat; ödüllü fıçı (altın yıldızlı) kırılınca yerinde rastgele satir/sutun/bomba meyve
  çıkar. Hedef hedef.fici, sayaç toplanan.fici. Düzen 'f'/'F'. Çizim gorsel.js Fici (çatlaklar kat azaldıkça), FiciIkon. Sesler kasa_vur/kasa_kir.
  VO: "Fıçı, 3 kat", "Ödüllü fıçı, 2 kat". Tanıtım 'fici' (71), 'fici_odul' (73). Sahne 7: akşamüstü bağ.
- SİS (81-90, Gece Bahçesi; 25 Kasım): engel 'sis' (Oyun.js p.sis), buz gibi (M.ortuMu: buz/sarmasik/sis) ama meyveyi GİZLER (SisKatman opak).
  Eşleşme / komşu eşleşme / özel parça / çekiç dağıtır. Hedef hedef.sis, toplanan.sis. Düzen 'g'. VO yalnız "Sisli" (meyve adı söylenmez).
  Bot ve ipucu sisin altını görmez: M.gorunurTahta (sisli hücre = benzersiz 100+ değer) ile karar verir (enIyiHamle ve seviye-testi).
  Ses 'sis' (ElevenLabs, ham sis_2). Sahne 8 gece: RENKLER.gece, Ay (uykulu yüz), Yildizlar, AtesBocegi; geceMi(bolum) ile başlık ve
  güçlendirici yazıları beyaz (koyu gökte okunsun).
- PNG PLANI (26 Kasım, Murat): Higgsfield kredisi gelince (1000 kredi, Seedream 5.5: taş 2,5 / arka plan 3,5 kredi) promptları ben yazar,
  üretir, tutarlılığı kontrol ederim (ortak tarz metni + mevcut meyveler referans). PNG: meyve/engel taşları (256, şeffaf), 30 arka plan
  (9:16 2K, önemli şeyler ortada; tablette kesilir), simge/açılış ekranı, arayüz süs/simgeleri (güçlendirici simgeleri emoji yerine, yıldız,
  kilit, dişli, düğme zemini, kutu çerçevesi, seviye düğmesi, günlük ödül sepetleri + raf, tahta çerçevesi). Yazı/sayı/efekt kodla. Kod çizimleri yedek kalır.
  Liste: Murat'a verilen higgsfield-png-listesi.txt. Sıra: arka planlar → buz/kasa/kar/fıçı/sis → diğer taşlar → simge/açılış.
- Zincir övgü yazıları İngilizce (Nice!, Great!, Amazing!, Fantastic!), şenlik yazısı 'Garden Party!' — Murat: global oyun. Ödüllü reklam sonraki aşama.
- Ekranda VoiceOver'a özel uyarı yazıları olmasın.
- 25 Kasım ONAYLANDI (güçlendiriciler/günlük ödül): Çekiç (tek parça/buz/kasa kırar), Karıştır, +3 Hamle; hamle harcamazlar;
  seviye 5'ten açılır (L5 tanıtım 'guc'), başlangıç hediyesi 2'şer. Günlük ödül 7 gün: çekiç, karıştır, +3, çekiç, karıştır, +3,
  her birinden 2; gün kaçarsa 1. güne döner; seviye 5 açılınca listede gösterilir. Bölüm sonu (10/20/30 ilk geçiş) 1'er.
  Kaybedince +5 hamle teklifi her denemede 1 kez, 20 Aralık'tan beri ödüllü reklamla (yeni derlemede; eskisinde ücretsiz). İpucu 5 sn (kendiliğinden; İpucu düğmesi 17 Aralık'ta kaldırıldı). Ayarlar (sol üst dişli): ses efektleri, titreşim ('meyve-ayar-v1'). Müzik henüz yok.
- CAN SİSTEMİ (27 Kasım, Murat onayladı): oyun/can.js (saf; test araclar/can-testi.mjs). En çok 5 can, her 30 dk'da 1 dolar (2,5 sa'te dolu), ödülle 5 üstü olabilir
  (sayaç yalnız 5 altında). ilk 20 seviye can harcamaz (canGerekli). Can seviye BAŞLARKEN düşülür (Oyun basla → prop basladi → App seviyeBasladi),
  kazanınca geri verilir (harcanan ref) → kaybedince ya da ortada çıkınca gider. Can yoksa App oyna() yerine CanYokPaneli (Paneller.js; can dolunca Oyna düğmesi).
  Kayıt ilerleme.can {n, zaman, sinirsiz}. CanGostergesi (kalp+sayı+süre, VO canSoz) ana ekran ve harita üstünde, yalnız acik>20. Günlük ödül her gün +1 can,
  7. gün 60 dk sınırsız can (GUNLUK_ODUL 'can'/'sinirsiz', App odulVer); bölüm sonu ödülüne +1 can. Saat telefondan (hile mümkün; sunucu gelince). Reklamla can sonra.
- BOT düğmesi (25 Kasım, Murat istedi): oyun ekranında tahtanın altında "Bot: Kapalı/Açık"; açıkken M.enIyiHamle ile
  1,1 sn arayla kendi oynar (ekran görüntüsü/video için). Tam otomatik: giriş kartında 1,8 sn sonra Başla'ya basar, sonuç
  kartından 4,5 sn sonra sonraki seviyeye geçer (kaybederse tekrar dener). Bot düğmesi Başla'dan sonra açılır (kart üstünü kapatır). Sağ üstte Expo Go dişlisi
  olduğu için oraya düğme koyma. MAĞAZA SÜRÜMÜNDEN ÖNCE kaldırılmalı ya da gizlenmeli (Murat'a sor).
  17 Aralık (Murat: sesleri dinlemek için): Oyun.js BOT_GORUNUR = true (TestFlight/Play testinde de görünür; herkese açık yayından önce false), tempo gören oyuncu gibi: tahta durulunca 1,6-3,2 sn rastgele düşünme (BOT_DUSUN_*), giriş kartı 2,5 sn, sonuç 5 sn.

## Yayın
- Murat'ın Expo derleme dakikası yok. main'e her gönderimde `.github/workflows/expo-guncelleme.yml` GitHub Actions'ta
  `eas update --branch main` çalıştırır (depo açık: Actions dakikası ücretsiz). EXPO_TOKEN gizli anahtarı gerekir.
- app.json'da proje kimliği yoksa iş akışı `eas init` ile bağlar, app.json'u kendisi gönderir (önce `git pull` yap).
- Sonuç ve Expo Go bağlantısı `yayin-kaydi` dalındaki yayin-kaydi.txt'de: `git fetch origin +yayin-kaydi:refs/remotes/origin/yayin-kaydi && git show origin/yayin-kaydi:yayin-kaydi.txt` (dal her seferinde baştan yazılır; + şart). Çalışma listesi: `gh api repos/tiryakimurat5555-ton/meyve-oyunu/actions/runs`.
- Expo derlemesi (build) Murat'a sormadan başlatılmaz.
- iOS / TESTFLIGHT (15 Aralık 2026, Murat): App Store Connect kaydı Prism Orchard, ascAppId 6847753353 (eas.json submit.production.ios). Kimlik/profil/grup Deneme deposunda (özel) `prism-ios.yml`
  (`prism` dalında `araclar/prism_ios.mjs`; `gh api -X POST repos/tiryakimurat5555-ton/Deneme/actions/workflows/prism-ios.yml/dispatches -f ref=prism -f 'inputs[islem]=<kimlik|durum|grup>'`).
  Derleme bu depoda `ios-derle.yml` (eas build --local + eas submit; girdiler gonder, makine, xcode). macos-15 (arm) kuyruğu çoğu zaman dolu ("not acquired"):
  `makine=macos-15-intel`, `xcode=26.3` ile derle (26.2 düştü; Xcode 16 SDK 58'i derlemez). Paket sürümleri Galaktik'in çalışan takımına SABİTLENDİ (expo 58.0.20, RN 0.88.0,
  resolutions/overrides expo-modules-jsi 58.0.20 vb.; 58.0.24 Xcode 26.3'te "sending 'slot' risks causing data races" hatası). İLK YAPI: 1.0.0 (3) VALID 15 Aralık, "Murat Test" dahili grubunda
  (Murat eklendi) + Team (Expo). Dahili test eden olarak eklenince Apple "INVITED" bırakır: TestFlight'ta görünmesi için Murat'ın e-postadaki davet bağlantısını iPhone'da açması gerekir (15 Aralık, Gmail'de "MURAT TIRYAKI has invited you to test Prism Orchard"). prism-ios `durum` test edenlerin durumunu ve yapının iç test durumunu yazar. 16 Aralık: Murat TestFlight'tan kurdu, "gayet hızlı açılıyor" (12.800 seviyeyle açılış hızı iyi).
- UYGULAMA İÇİ GÜNCELLEME (16 Aralık, Murat'ın telefonuna düzeltmeler iki açılışta geliyordu): oyun/guncelleme.js guncellemeyiIzle (App.js): açılışta ve her öne gelişte checkForUpdateAsync + fetchUpdateAsync; yeni sürüm indiyse uygulama arka plana geçince Updates.reloadAsync (oyun ortasında kesmez). Web taklidinde expo-updates expo-taklit.js (isEnabled false; Bot düğmesi webde görünür). DÜZELTME (20 Aralık, Murat: seviye ortasında uygulamadan çıkıp dönünce ana ekrana atıyordu): sebep bu yeniden yükleme (o gün çok güncelleme vardı); artık guncellemeyiIzle(uygun) yalnız ekran.ad === 'ana' iken yükler (App.js ekranAdRef), değilse sürüm sonraki soğuk açılışta gelir. iOS/Android belleği için uygulamayı kendisi kapatırsa yine ana ekran açılır (seviye kaydı yok).
- eas-cli SABİT 28.3.1, npm -g ile kurulur (15 Aralık: expo-github-action yarn ile kuruyordu, yarn aynası "@babel/helpers ^7.29.20" bulamadı). Sonra latest'e dönmeyi dene.
- PLAY (26 Kasım): Android paketi `.github/workflows/android-derle.yml` ile GitHub'da derlenir (eas build --local, imza anahtarı Expo'da;
  sonuç GitHub sürümü android-<n>/prism-orchard.aab). Play işlemleri Deneme deposunun `prism` DALINDAKİ play-islem.yml ile (anahtarlar
  orada kalır, buraya ASLA kopyalanmaz): `gh api -X POST repos/tiryakimurat5555-ton/Deneme/actions/workflows/play-islem.yml/dispatches
  -f ref=prism -f 'inputs[islem]=yukle' -f 'inputs[paket]=com.murat5561.prismorchard' -f 'inputs[hedef]=<aab adresi>' -f 'inputs[kanal]=alpha'
  -f 'inputs[grup]=galaktik-imparatorluk@googlegroups.com'`; mağaza sayfası islem listeAdres, hedef
  https://raw.githubusercontent.com/tiryakimurat5555-ton/meyve-oyunu/main/magaza/play (liste/*.txt, simge.png, one_cikan.png, ekran/N.jpg).
  Sürüm kodu 2 kapalı teste yüklendi; Murat formları doldurup 26 Kasım 18:26 incelemeye gönderdi, 26 Kasım akşam ONAYLANDI (alpha completed; 14 gün sayacı 12 test kullanıcısı katılınca) (hedef kitle 13+, veri toplanmıyor,
  oturum açma yok — oturum açmalı sürümde Uygulama erişimi + Veri güvenliği + gizlilik güncellenecek). Katılım: https://play.google.com/apps/testing/com.murat5561.prismorchard Gizlilik: docs/gizlilik.html (GitHub Pages, Murat açacak).
  Mağaza paketinde Bot düğmesi gizli (expo-updates kanalı 'production'). Simge assets/simge.png (kodla, geçici; PNG gelince değişir).

## Dosyalar
- `App.js`: kök; ekran (liste/oyun), ilerleme kaydı (AsyncStorage 'meyve-ilerleme-v1': acik, yildiz, enIyi, guc, gunluk{son,seri},
  bolumOdul), ayarlar, günlük ödül. `oyun/Paneller.js`: GunlukOdulPaneli, AyarlarPaneli, GUNLUK_ODUL.
- EKRANLAR (26 Kasım, Murat onayladı): App ekran.ad = 'ana' | 'harita' | 'gunluk' | 'oyun' (oyun ekran.nereden'e döner; Oyun geriAd).
  `oyun/AnaEkran.js`: logo (şimdilik zıplayan meyveler + "Prism Orchard"), yıldız + güçlendirici rozetleri, büyük "Oyna · Seviye N",
  altta üç yuvarlak düğme: Harita, Günlük ödül (ortada, sepet; alınabilirse kırmızı "!" noktası; seviye 5'ten önce kilitli), Ayarlar.
  Günlük ödül ARTIK KENDİLİĞİNDEN AÇILMAZ (Murat). `oyun/GunlukEkrani.js`: rafta 7 sepet (7. gün sandık), bugünkü zıplar, "Aç" →
  ödül simgeleri sayaca uçar, "Yarın gel: ..." notu; VO her gün ayrı ("4. gün, bugün, açılmadı, 1 çekiç"). App.gunlukDurum/gunlukAl.
  `oyun/HaritaEkrani.js`: diyarlar (10 bölüm; ayrıntı SON DURUM'da), bölüm bantları (gök renginden geçiş), Tabela, zikzak patika noktaları, taşlar (sıradaki parlar);
  açılınca sıradakine kayar (kök absolute dolgu şart: web denemesinde ScrollView ancak öyle kayıyor). Eski ListeEkrani silindi.
  `oyun/bolumler.js`: BOLUMLER (yeni bölüm eklenince BURAYA ekle), bolumBul. `oyun/arayuz.js`: kodla çizilen Sepet, Sandik, Raf,
  HaritaSimge, YuvarlakZemin, Tabela, GucSimge — PNG gelince yerlerine geçecek.
- `oyun/Oyun.js`: bir seviye. Parçalar kimlikli nesneler (tur, ozel, poz ValueXY hücre biriminde, olcek, ez, don, zip);
  `izgara` ref'i kimlikleri tutar. Aşamalar: giris (hedef kartı + tanıtım) → oyun (→ teklif: +5 hamle) → senlik → sonuc (yıldızlar).
  Güçlendirici sırası tahtanın altında (GucDugmesi); çekiç kipinde dokunulan hücre cozumle({ek}) ile kırılır.
  Görerek kipte PanResponder (kaydır = takas, dokun = seç). VoiceOver kipinde 64 hücre Pressable
  ("Çilek bomba seçili, 3. satır 5. sütun"), seç + komşuya dokun = takas; sonuçlar announceForAccessibility ile.
  Bilgisayar denemesi için globalThis.__denemeTahta (hazır tahta) ve __denemeOyun kancası (telefonda yok).
- `oyun/gorsel.js`: MEYVELER, TAM, özel parça görünümleri (Cizgiler, BombaHale, GokkusagiKure — kodla), efektler
  (Patlama, Isin, Dalga, GokkusagiIsinlari, Donusum, PuanYazisi, Ovgu), Kutu, GirisKart, Yildiz, ortak stiller st.
  Not: StyleSheet.absoluteFillObject bu RN sürümünde YOK; TAM kullan.
- `oyun/sahne.js`: kodla canlı bahçe sahnesi (renk geçişli gök, yüzlü güneş, bulutlar, tepeler, ağaçlar, çiçekler; İlkbahar taç
  yaprağı+kelebek, Yaz kelebek, Sonbahar düşen yaprak). bolumNo(seviyeNo). Hareketi azalt açıksa durgun. Tahta: ahşap çerçeve
  (yst.cerceve/cerceveIc, köşelerde yaprak+çiçek), kareler yarı saydam açık renk. Resimli arka planlar gelince gök/tepe yerine resim.
- `oyun/mantik.js`: saf mantık + özel parçalar (ozelOlusumlari, etkiAlani, birlesim, genislet, cozumAdimi).
  Testler: `bun araclar/mantik-testi.mjs`, `bun araclar/ozel-testi.mjs`, `bun araclar/engel-testi.mjs`, `bun araclar/seviye-testi.mjs` (bot;
  ARALIK=11-30, DENEME=200, TOHUM=n, SEVIYE='{...}'). Tarayıcıda engel denemesi: araclar/web-deneme/engel-dene.cjs (NO=20, VO=1).
- `oyun/seviyeler.js`: SEVIYELER (elle seviyeler), TANITIM, yildizHesapla, hedefTamam. Ekranlar seviyeleri `oyun/seviyeKaynagi.js`'ten alır (tohum sistemi).
- `oyun/ses.js`: expo-audio havuzu + expo-haptics. Meyve sesi sütuna göre sol/orta/sağ. YALNIZ iPhone'da (Platform.OS==='ios';
  Android eski davranışta kalır, bozulmasın diye): setIsAudioActiveAsync, keepAudioSessionActive, sessiz.wav sürekli döngü
  (AppState active'de yeniden), basaSarVeCal (seekTo sözü bitince çal, en geç 120 ms), havuz 3 (Android 2) yalnız SIK seslere
  (meyve, zincir, takas...), diğerlerine 1 çalar (25 Kasım: 160 çalar iPhone açılışını ağırlaştırıyordu). 27 Kasım (Murat: 27 yeni sesten
  sonra açılışta hiçbir düğme basılmıyordu, ~147 çalar): çalarlar açılıştan 300 ms sonra 60 ms'de 3'er kurulur (havuzKur), kurulmamış ses istenirse o an kurulur.
- SESLER (25 Kasım): ElevenLabs Sound Effects v3 ile "Kristal Bahçe" teması (araclar/ses-tema.md: promptlar). Her meyve ayrı
  çalgı + ayrı nota (erik Sol4, portakal Do5, elma Do6, limon Mi6, çilek Mi7, üzüm şıngırtı). Seçilen ham adaylar
  araclar/ham-sesler/*.mp3; `python3 araclar/sesleri-isle.py` kırpar, perde kaydırır, eşitler, sol/orta/sağ + zincir/yıldız
  notalarını (pling'den) üretir, sesListesi.js'i yazar. ElevenLabs akışı: OBjuJE2oZVloNRL2PvNY. Bu ortam ElevenLabs depolamasına
  erişemez: adaylar Murat'ın onayıyla `ses-istek` dalındaki ses-indir.yml iş akışıyla indirildi (adaylar/).
  araclar/sesleri-uret.py eski sentez sesler (artık kullanılmıyor).
- TOK MEYVE SESLERİ (27 Kasım, Murat: "daha tok, kulağı tırmalamayan"): erik marimba Sol3 (tok_erik_1), portakal vibrafon Do4 (tok_portakal_1),
  elma kalimba Mi4 (tok_elma_4), limon eski cam bardak Do5'e indirildi, çilek eski çan Sol5'e, üzüm tahta boncuk (tok_uzum_4, tanh sıkıştırma);
  hepsi Butterworth alçak geçiren (3-4,5 kHz, yumusat) + 4 ms yumuşak başlangıç, -17 dB. Eski (tiz) sesler git geçmişinde.
- DIŞARIDAN SESLER (27 Kasım, Murat başka bir yapay zekaya ürettirdi, sesler.zip, 94 WAV 48 kHz mono): araclar/disaridan/*.wav; sesleri-isle.py en sonda
  bunları işler (esitle -17, kazandin/kaybettin -14; meyve_* sol/orta/sağ) ve aynı adlı eski sesin YERİNE GEÇER (tok meyve sesleri de dahil; ovgu_* ve sessiz
  dışarıdan gelmedi, eskisi kaldı). Yeni adlar Oyun.js'e bağlandı: kar_eri, tohum_cicek, fici_odul, yercekimi, ayna_hamle, kafes, balon_yuksel/_uc, siparis,
  bal_temizle/_yay, kartopu_buyu/_patla, kurbaga_ye/_patla, fener_yan, ari_kovan, istiridye_don, inci, domino, un, terazi. Bilgi belgesi: /tmp/prism-orchard-ses-bilgisi.txt (Murat'ta).
- ÖVGÜ SESLENDİRMESİ (25 Kasım, Murat istedi): ElevenLabs eleven_v4, kütüphane sesi "Miranda" (PoHUWWWMHFrA8z7Q88pu, tatlı/neşeli),
  akış csKqxNdVJHGnAhNOObTv. ovgu_nice/great/amazing/fantastic (coşku zincirle artar), ovgu_garden (şenlik), ovgu_level (kazanınca,
  kazandin'dan 250 ms sonra). Zincir sesi hamlenin bütün zinciri bitince en yüksek aşama için bir kez (hamleSonrasi); hedef tamamsa
  yalnız Garden Party. Hafif kristal yankı sesleri-isle.py'de. VoiceOver için ayrı ayar YOK (Murat: doğrudan çalsın).
  SEYREKLEŞTİRME (18 Aralık, Murat: hızlı oynayanda "Nice" çok sık): Oyun.js ovguSoyle — yazı her zincirde; ses Nice en az 12 sn arayla + %35 olasılık, Great en az 6 sn, Amazing/Fantastic her zaman (aynı aşama 3 sn içinde tekrarlanmaz). Garden Party ve ovgu_level değişmedi.
- 31-50. BÖLÜM SESLERİ (27 Kasım, Murat istedi; ben seçtim): 27 ses (can_cal, dev_catla, dev_kir, kurdele, kristal_kir, yagmur, salyangoz_adim/_bitis,
  kazan_dol/_tasma, tren_ilerle/_vardi, lav_yay, lav_sogu, tas_kir, hayalet, boya, panayir (atempo 2 ile hızlandırıldı), isik, ayna_don, sincap, findik,
  yildiz_dus, toz, cark, sandik, kum). Promptlar ses-tema.md sonunda. Oyun.js: ekA efektleri EK_SES listesiyle (adımda en çok 2 ses), ekKurallar olayları OLAY_SES.
- MENÜ TIK SESLERİ (25 Kasım, Murat istedi): 'dugme' (kristal tık; ham dugme_3) ileri giden düğmeler, 'dugme_geri' (dugme_1'in
  kalın kopyası) geri/kapat/vazgeç. App.js'te tikla(f, ses) sarmalayıcısı; Başla ve Vazgeç Oyun.js'te. Oyun içi güçlendirici
  düğmelerinin kendi sesleri var (ipucu pling, çekiç secim, karıştır, +3 ozel_olustu).
- `araclar/web-deneme`: tarayıcı denemesi (animasyonlar anında biter; window.__dondur=0..1 animasyonu o anda dondurur):
  `bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/seviye-dene.cjs /tmp/meyve-web /tmp/meyve-ekran`
- Murat ekran videosu gönderirse ffmpeg ile kare kare incele (Expo Go eski güncellemeyi açabilir: yeşil tepe var mı bak).

## Murat ile çalışma
- RESİM / VİDEO GÖNDERİRSE (25 Aralık 2026, Murat): amacı GÖRSEL HATA ARATMAK. Yakınlaştırıp kusurlara bak (taşma, kesilme, hiza, bulanıklık, uyumsuz parça). VoiceOver imlecinin yeri hata sayılmaz: onu kendisi gezdiriyor; söylemedikçe imleçle uğraşma.
- Yalnızca iPhone'u var, kodu elle düzenleyemez; bütün dosyaları ben yazar, depoya gönderirim. "Şu satırı değiştir" deme.
- Görme engelli, VoiceOver kullanıyor; görselleri kendisi değerlendiremez. Görseli ben ekran görüntüsüyle kontrol ederim,
  gören test kişisi de bakar.
- Kendisinin yapacağı adımlarda doğrudan bağlantı ver. Her şey Türkçe.
- Telefonda denenmemiş şeyi "çalışıyor" diye sunma.
