# Başka yapay zekaya verilecek oyun tanıtımı + ses listesi (25 Aralık 2026, Murat: "oyunun tarzını anlatan ve tüm ses efektlerinin gerektiği liste; prompt yazma ki o kendi oluştursun"). python3 araclar/ses-istegi.py <çıktı.txt>
import json, sys
G = [('Müzikler', '1,5 ile 2 dakika. Başa sarınca kesinti duyulmasın, sözsüz olsun.', '''muzik_menu: ana ekranda ve haritada çalan müzik. Sakin ve davetkâr.
muzik_oyun: seviye oynanırken çalan müzik. Akıcı, dikkat dağıtmayan, uzun süre dinlenince yormayan.'''),
('Meyve patlamaları', 'Yarım saniye. Oyunda en çok duyulan sesler. Birbirinden ayırt edilsin ama aynı ailedenmiş gibi dursun.', '''meyve_cilek: çilekler eşleşip patlıyor
meyve_limon: limonlar patlıyor
meyve_uzum: üzümler patlıyor
meyve_portakal: portakallar patlıyor
meyve_elma: elmalar patlıyor
meyve_erik: erikler patlıyor'''),
('Dokunma ve düğmeler', 'Çok kısa, 0,1 ile 0,3 saniye. Çok sık duyulur, yormasın.', '''secim: oyuncu bir meyveye dokunup seçiyor
takas: iki meyve yer değiştiriyor
gecersiz: yapılan hamle işe yaramadı, meyveler geri dönüyor
dugme: menüde bir düğmeye basılıyor
dugme_geri: geri, kapat ya da vazgeç düğmesine basılıyor'''),
('Özel meyveler ve güçlendiriciler', '1 ile 1,5 saniye. Etkileyici ve güçlü olsun.', '''pling: tek ve temiz bir nota. Zincirleme patlamalarda ve yıldızlarda yükselen notaları bundan türetiyoruz
ozel_olustu: dört ya da daha çok meyve eşleşti, özel bir meyve oluştu
cizgi: çizgili meyve patlıyor, bütün bir sırayı temizliyor
bomba: bomba meyve patlıyor, çevresini temizliyor
gokkusagi: gökkuşağı meyvesi bir renkteki bütün meyveleri temizliyor
karistir: tahtadaki bütün meyveler karışıyor
cekic: çekiç bir parçayı kırıyor
prizma: prizma ışığı dört bir yana dağıtıyor, satırları ve çaprazları temizliyor'''),
('Oyunun önemli anları', '3 ile 4 saniyelik kısa ezgiler. Bildirim sesi 1,5 saniye.', '''acilis: oyun açılıyor, logo beliriyor
kazandin: seviye kazanıldı
kaybettin: hamleler bitti, seviye geçilemedi. Üzücü değil, yeniden denemeye çağıran
prism_bildirim: oyun kapalıyken telefona gelen bildirim'''),
('Övgü seslendirmeleri', 'İngilizce, hepsi aynı kişiden. Yetişkin, sıcak ve kendinden emin bir ses.', '''ovgu_nice: "Nice!"
ovgu_great: "Great!"
ovgu_amazing: "Amazing!"
ovgu_fantastic: "Fantastic!", en coşkulusu
ovgu_garden: "Garden Party!", seviye sonu şenliği başlıyor
ovgu_level: "Level complete!"'''),
('Engeller ve kırılanlar', 'Yarım ile bir saniye.', '''buz: meyvenin üstündeki buz kırılıyor
kasa_vur: tahta kasaya vuruluyor, kasa daha kırılmadı
kasa_kir: tahta kasa kırılıyor
kar_eri: yerdeki kar eriyor
sarmasik_kes: sarmaşık kesiliyor
sarmasik_yay: sarmaşık yandaki meyveye yayılıyor
sis: sis dağılıyor
mantar: mantarlar çoğalıyor
kafes: kafes açılıyor, içindeki meyve kurtuluyor
anahtar: anahtar kilidi açıyor
bal_temizle: yapışkan bal temizleniyor
bal_yay: bal yandaki kareye yayılıyor
tas_kir: taş kırılıyor
kristal_kir: renkli kristal kapak kırılıyor
zincir_kir: zincir kopuyor
cit_kir: tahta çit kırılıyor
ok_kir: tahta yön oku kırılıyor
ip_kes: meyveye dolanan yün ip kesiliyor
ag_kes: örümcek ağı yırtılıyor
kopuk: sabun köpükleri patlıyor
bataklik: bataklık meyveyi çamura çekiyor
yasak_renk: oyuncu yasak renkli meyveyi patlattı, hamle kaybetti
su_basti: su bütün tahtayı bastı, seviye kaybedildi'''),
('Doğa, su ve hava', 'Yaklaşık bir saniye.', '''ruzgar: rüzgâr bir sıradaki meyveleri kaydırıyor
yagmur: bulut kuru toprağa yağmur yağdırıyor
simsek: şimşek çakıyor, gök gürlüyor
yercekimi: yerçekimi yön değiştiriyor, meyveler başka yöne düşüyor
kapi: su kapısından meyveler akıyor
su_yuksel: su bir sıra yükseliyor
su_bosalt: su boşalıyor
pompa: pompa suyu çekiyor
boru_akis: borulardan su akıyor
lav_yay: lav yayılıyor
lav_sogu: lav soğuyup taşlaşıyor
kum: yerdeki kum temizleniyor
gunes_dogus: gece bitiyor, güneş doğuyor
ay_dogus: gündüz bitiyor, ay çıkıyor
goktasi: gökten göktaşı düşüyor
yildiz_dus: kuyruklu yıldız düşüp bir sütunu temizliyor
toz: yıldız tozu toplanıyor
karadelik: kara delik çevresindeki meyveyi yutuyor
karadelik_kucul: kara delik küçülüyor
yanki: mağarada yankı patlıyor'''),
('Bitkiler ve yiyecekler', 'Yaklaşık bir saniye.', '''tohum_cicek: tohum en alta indi, çiçek açtı
cicek: çiçek tozlanıyor
fidan_buyu: fidan bir boy büyüyor
agac_meyve: büyüyen ağaç yanına özel meyve bırakıyor
dev_catla: dört kare büyüklüğündeki dev meyve çatlıyor
dev_kir: dev meyve parçalanıyor
findik: fındık düşüyor
misir: mısırlar patlıyor
recel: reçel tahtaya sürülüyor
dondurma: dondurmanın üst topu alınıyor
un: değirmenden un çuvalı doluyor'''),
('Hayvanlar', 'Yaklaşık bir saniye. Sevimli olabilir ama çizgi film gibi olmasın.', '''ari_kovan: kovandan arılar çıkıp engellere uçuyor
kurbaga_ye: kurbağa yanındaki meyveyi yiyor
kurbaga_patla: kurbağa doydu, çevresini temizledi
yumurta: yumurta çatlıyor
civciv: civciv yumurtadan çıkıyor
bukalemun: bukalemun renk değiştiriyor
salyangoz_adim: salyangoz bir adım ilerliyor
salyangoz_bitis: salyangoz yarışı bitirdi
sincap: sincap meyveyi fındığa çeviriyor
tirtil_ye: tırtıl yaprak yiyor
koza_ac: koza açılıyor
kelebek: kelebek uçuyor
karinca: karıncalar yürüyor
orumcek: örümcek yeni ağ örüyor
kostebek: köstebek yuvadan çıkıyor
ayi_uyan: uyuyan ayı uyanıyor
balik: oltayla balık yakalanıyor
hayvan_ye: çiftlik hayvanı meyve yiyor
hayvan_doy: çiftlik hayvanı doydu, mutlu
yilan_uza: yılan ilerleyip uzuyor
yilan_kisa: yılana vuruldu, kısaldı
yilan_kac: yılan kaçıyor
tavsan: şapkadan tavşan çıkıyor
guvercin: şapkadan güvercin çıkıyor
saksagan: hırsız saksağan özel meyveyi çalıyor
tavuk: tavuk yandaki kareye kaçıyor'''),
('Nesneler ve makineler', 'Yaklaşık bir saniye.', '''fici_odul: fıçı kırıldı, içinden özel meyve çıktı
siparis: müşterinin siparişi tamamlandı
sandik: hazine sandığı açılıyor
saat_tik: geri sayan saat bir azalıyor
saat_alarm: saat dolmak üzere, uyarı
kum_saati: kum saati çevrildi, ek hamle kazanıldı
saatli_bomba: saatli bomba geri sayıyor
balon_yuksel: balon bir kare yükseliyor
balon_uc: balon en üste varıp uçuyor
kartopu_buyu: kartopu büyüyor
kartopu_patla: kartopu dağılıyor
fener_yan: sönük fener yanıyor
mum_yak: mum yakılıyor
mum_son: mum sönüyor
ampul: ampul yanıyor
isik: ışık kulesinin ışığı bir sırayı tarıyor
paratoner: paratoner elektrikle doluyor
istiridye_don: istiridyeler açılıp kapanıyor
inci: istiridyeden inci çıkıyor
domino: domino taşları sırayla devriliyor
labut: bowling labutları devriliyor
top_yuvarlan: bowling topu yuvarlanıyor
bilardo: bilardo topu kenarlardan sekiyor
terazi: terazinin kefeleri oynuyor
cark: değirmen çarkı dönüyor
panayir: panayırdaki ödül çarkı dönüp duruyor
firildak: rüzgâr fırıldağı dönüyor
can_cal: çan çalıyor, satırı ve sütunu temizliyor
tren_ilerle: tren bir kare ilerliyor
tren_vardi: tren istasyona vardı
robot: bahçıvan robot yürüyor
yumak: yün yumağı yuvarlanıyor
miknatis: mıknatıs meyveleri çekiyor
miknatis_patla: dolan mıknatıs patlıyor
boya: boya kovası dökülüyor, çevresini boyuyor
mozaik: mozaik karesi boyanıyor
kurdele: kurdeleyle bağlı iki meyve çözülüyor
kart_cevir: hafıza kartı çevriliyor
kart_cift: iki aynı kart bulundu
matruska_ac: matruşka bebeği açılıyor, içinden küçüğü çıkıyor
fisek: havai fişek patlıyor
konfeti: konfeti saçılıyor'''),
('Sihir ve gizem', 'Yaklaşık bir saniye.', '''ayna_hamle: ayna, oyuncunun hamlesini karşı tarafta tekrarlıyor
ayna_don: ayna yön değiştiriyor
kazan_dol: sihirli kazana meyve düşüyor
kazan_tasma: kazan doldu, özel meyveler saçıyor
hayalet: hayalet meyve görünüp kayboluyor
isinlanma: meyve bir kapıdan öbürüne ışınlanıyor
gizli_kapi: gizli kapı açılıyor
renk_kapi: renkli kapının kilidi açılıyor''')]
L = json.load(open('araclar/ses-listesi.json')); B = {x['ad'] for x in L} if isinstance(L, list) else set(L)
B |= {'muzik_menu', 'muzik_oyun', 'prism_bildirim'} | {'ovgu_' + x for x in 'nice great amazing fantastic garden level'.split()}
A = [s.split(':')[0] for _, _, t in G for s in t.split('\n')]
assert len(A) == len(set(A)), [a for a in A if A.count(a) > 1]
assert set(A) == B, (B - set(A), set(A) - B)
o = f'''PRISM ORCHARD: OYUN TANITIMI VE SES LİSTESİ

Senden bu mobil oyun için müzikleri ve bütün ses efektlerini üretmeni istiyoruz. Aşağıda oyunun tarzı ve gereken seslerin listesi var. Seslerin nasıl olacağına sen karar ver.


OYUN NASIL BİR OYUN

Prism Orchard, telefonda oynanan bir üçlü eşleştirme oyunu. Türü Candy Crush gibi: oyuncu yan yana duran iki meyvenin yerini değiştirir, aynı meyveden üçü yan yana gelince patlar, üstten yenileri düşer. Her seviyede sınırlı hamleyle bir hedef tamamlanır.

Oyun kristal bir meyve bahçesinde geçer. Meyveler renkli camdan yapılmış gibi parlak ve yarı saydamdır, ışık vurunca gökkuşağı gibi parlar. Bahçeler mevsimden mevsime değişir: ilkbahar, kış, gece, deniz kıyısı, uzay gibi. Oyunda binlerce seviye ve yüze yakın farklı nesne var.


SESLERİN HAVASI

Oyundaki şimdiki sesler ve müzikler fazla çocuksu bulundu. Yenileri her yaştan yetişkine hitap etsin.

- Şık, modern ve kaliteli, büyük bir oyun şirketinin oyunundan çıkmış gibi.
- Parlak ve tatmin edici, ama kulağı tırmalamayan. Oyuncu saatlerce oynayabilir.
- Kristal ve ışık duygusu bütün seslerde hissedilsin.
- Bütün sesler ve müzikler aynı oyuna aitmiş gibi birbirine uysun.
- Oyuncak, çocuk şarkısı ya da çizgi film havası olmasın.


TESLİM KURALLARI

- Her ses ayrı bir dosya olsun. Dosya adı listedeki adla aynı olsun, örneğin bomba.wav.
- WAV tercih edilir, olmazsa MP3.
- Kısa seslerin başında boşluk, arkasında müzik ve konuşma olmasın.
- Notalı sesler ve müzikler aynı tonda, Do majörde olsun. Oyunda üst üste çalıyorlar.
- Sesler özgün olsun. Başka oyunlardan, şarkılardan ya da kayıtlardan alınmasın.
- Hepsi bir defada olmazsa listedeki sırayla, bölüm bölüm üret.


SES LİSTESİ, TOPLAM {len(A)} SES
'''
i = 0
for n, (b, s, t) in enumerate(G, 1):
    q = t.split('\n'); o += f'\n\n{n}. BÖLÜM: {b}, {len(q)} ses\n{s}\n\n'
    for x in q: i += 1; o += f'{i}. {x}\n'
open(sys.argv[1], 'w').write(o); print(len(A), len(o))
