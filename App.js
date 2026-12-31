import './oyun/yavas';
// Meyve Oyunu (geçici ad). Ekranlar: ana ekran, harita, günlük ödül ve oyun. İlerleme, güçlendiriciler ve ayarlar telefonda saklanır.
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, AppState, BackHandler, Image, Linking, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Oyun from './oyun/Oyun';
import Acilis from './oyun/Acilis';
import AnaEkran from './oyun/AnaEkran';
import HaritaEkrani from './oyun/HaritaEkrani';
import GunlukEkrani from './oyun/GunlukEkrani';
import { sahneSirasi, seviyeAl, seviyeSayisi, seviyeVarMi } from './oyun/seviyeKaynagi';
import { bolumNo, sahneResmi } from './oyun/sahne';
import { cal, muzik, muzikAyari, muzikDuzeyi, sesAyari, sesDuzeyi, sesleriHazirla, titresimAyari, titret } from './oyun/ses';

// Menü düğmelerinin tık sesi: ileri giden düğmeler 'dugme', geri dönen / kapatan düğmeler 'dugme_geri'
const tikla = (f, ses = 'dugme') => (...a) => {
  cal(ses);
  return f && f(...a);
};
import { st, Beliren, siraliDuyur } from './oyun/gorsel';
import { hareketVar } from './oyun/sakin';
// Her dokunuş sakin kipi bitirir; dokunuşu almaz (false), yalnız haber verir
const dokunusHaber = () => {
  hareketVar();
  return false;
};
import { guncellemeyiIzle } from './oyun/guncelleme';
import { hataYakalayiciKur, olay, sunucuKur } from './oyun/sunucu';
import { AyarlarPaneli, CanYokPaneli, DevamPaneli, GUNLUK_ODUL, InternetYokPaneli, ReklamBekleme, odulMetni } from './oyun/Paneller';
import { HesapPaneli } from './oyun/HesapPaneli';
import { DestekPaneli } from './oyun/DestekPaneli';
import { destekDinle } from './oyun/destek';
import { DavetPaneli, DavetBilgiKarti } from './oyun/DavetPaneli';
import { reklamGoster, reklamIzinleri, reklamOnYukle, reklamSeviyesi } from './oyun/reklam';
import { DAVET_SEVIYE, davetBagla, davetDinle, davetHataMetni, davetYenile, davetYukle, ilkAcilisKodu, kodAyikla } from './oyun/davet';
import { esitle, hesapDinle, hesapYukle } from './oyun/hesap';
import { sahipMi } from './oyun/sahip';
import { kayitBirlestir, kayitTemizle, sandikSayisi } from './oyun/kayitBirlestir';
import { vitrinTahtasi } from './oyun/vitrin';
import AlbumEkrani from './oyun/AlbumEkrani';
import { ALBUM, odulHazir, odulVar, sayfaOdulu, yeniVar } from './oyun/album';
import { basarimlariGuncelle, sayacEkle as basarimSay, seviyeIstatistigi } from './oyun/basarim';
import { BOS_CAN, canDurumu, canEkle, canIade, canGerekli, canHarca, oynanabilir, sinirsizEkle } from './oyun/can';

import { t, dilAyarla, dilDinle, dilKodu } from './oyun/dil';
import { bildirimKaydi, bildirimleriKur, izinIste } from './oyun/bildirim';
import SonucResmi, { RESIM_VAR, resimPaylas } from './oyun/SonucResmi';
import { puanBasla, puanIste } from './oyun/puanlama';
import { BAS_SEVIYE, SERI_ILK } from './oyun/seri';
const KAYIT = 'meyve-ilerleme-v1';
const YARIM_KAYIT = 'meyve-yarim-v1';
import { GOREV_KAYIT, GOREV_SEVIYE, gorevDurumu, gorevIlerlet, gorevMetni, gorevOdulu, sandikOdulu, seviyeSayaclari, alinacakVar, gunAnahtari } from './oyun/gorev';
import { GorevPaneli } from './oyun/GorevPaneli';
import { SandikPaneli } from './oyun/SandikPaneli';
import { SANDIK_SEVIYE, kayipHamlesi, sandikDurumu, toplamYildiz, yildizSandikOdulu } from './oyun/yildizSandigi';
const DENEME = process.env.EXPO_PUBLIC_DENEME === '1';
const MAGAZA_GOREV = () => ({ gun: gunAnahtari(), liste: [{ k: 'tur0', n: 35 }, { k: 'cizgili', n: 4 }, { k: 'yildiz', n: 6 }], ilerleme: [35, 3, 4], alindi: [false, false, false], sandik: false });
const AYAR_KAYIT = 'meyve-ayar-v1';
// Dil: önce telefonun dili (açılış animasyonu sürerken), kayıtlı seçim gelince o (18 Aralık 2026)
dilAyarla('oto');
// muzikDuzey / sesDuzey: Ayarlar sürgüleri (0-1); ses / muzik eski aç-kapa anahtarlarıydı (17 Aralık'tan beri sürgü 0 = kapalı)
const AYAR_BOS = { ses: true, titresim: true, muzik: true, muzikDuzey: 0.6, sesDuzey: 1 };
function ayarUygula(a) {
  sesAyari(a.ses !== false);
  sesDuzeyi(a.sesDuzey);
  titresimAyari(a.titresim);
  muzikAyari(a.muzik !== false);
  muzikDuzeyi(a.muzikDuzey);
  dilAyarla(a.dil || 'oto');
}
// guc: güçlendiriciler (başlangıç hediyesi her birinden 2); gunluk: son alınan gün ve kaçıncı gün; bolumOdul: verilen bölüm ödülleri
const BOS = { acik: 1, yildiz: {}, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 }, gunluk: { son: null, seri: 0 }, bolumOdul: {}, can: BOS_CAN };
const GUC_SEVIYE = 5;

function gunMetni(d) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function bugun() {
  return gunMetni(new Date());
}
function dun() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return gunMetni(d);
}
// Seviye öncesi güçlendirici hediyesi: 2 çizgiliyle başla + 2 bombayla başla (bir kez)
function basHediyeVer(o) {
  return { guc: { ...o.guc, basCizgili: (o.guc.basCizgili || 0) + 2, basBomba: (o.guc.basBomba || 0) + 2 }, basHediye: true };
}
// Ödül ver: güçlendiriciler guc'a, 'can' cana, 'sinirsiz' (dakika) sınırsız cana
function odulVer(o, odul) {
  const guc = { ...o.guc };
  let can = o.can;
  for (const [k, n] of Object.entries(odul)) {
    if (k === 'can') can = canEkle(can, n);
    else if (k === 'sinirsiz') can = sinirsizEkle(can, n);
    else guc[k] = (guc[k] || 0) + n;
  }
  return { ...o, guc, can };
}

// Seviyeler arasında kalan arka plan: Oyun yeniden kurulurken kendi sahnesi yüklenene dek açık mavi parlama oluyordu
function SahneAlti({ kaynak }) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: '#bfe7ff' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Image source={kaynak} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} resizeMode="cover" fadeDuration={0} />
    </View>
  );
}

export default function App() {
  // Oyun yazı tipi (gorsel.js OYUN_YAZI); yüklenemezse sistem yazısıyla devam edilir
  const [yaziYuklendi, yaziHatasi] = useFonts({ PrismBahce: require('./assets/font/PrismBahce.ttf') });
  const yaziHazir = yaziYuklendi || !!yaziHatasi;
  const [ilerleme, setIlerleme] = useState(null);
  const [ekran, setEkran] = useState({ ad: 'ana' });
  // Bot açık kalırsa sonraki seviyede de oynamaya devam eder
  const [bot, setBot] = useState(false);
  const [ayar, setAyar] = useState(AYAR_BOS);
  const [ayarAcik, setAyarAcik] = useState(false);
  // Can bitince açılan kart: { no, nereden } (can dolunca o seviye oynanır)
  const [canYok, setCanYok] = useState(null);
  // Açılış animasyonu (her uygulama açılışında bir kez)
  const [acilis, setAcilis] = useState(true);
  const [dilK, setDilK] = useState(dilKodu());
  useEffect(() => dilDinle(setDilK), []);
  // Bu denemede can harcandı mı (kazanınca geri verilir)
  const harcanan = useRef(null);
  const harcananOnce = useRef(0); // seviye başlamadan önceki can sayısı
  // Yarım seviye kaydı: Oyun hamle durulunca tahtayı verir; seviye bitince/çıkınca silinir
  const [yarim, setYarim] = useState(null);
  const yarimSil = () => {
    setYarim(null);
    AsyncStorage.removeItem(YARIM_KAYIT).catch(() => {});
  };
  // Reklam izinleri (Avrupa izin formu + iPhone takip izni, 21 Aralık 2026): ilk reklamdan (20. seviye) önce, ana ekranda bir kez; oyun sırasında pencere çıkmasın
  const izinSoruldu = useRef(false);
  useEffect(() => {
    if (izinSoruldu.current || acilis || ekran.ad !== 'ana' || !ilerleme || ilerleme.acik < 15 || DENEME) return;
    const z = setTimeout(() => {
      izinSoruldu.current = true;
      reklamIzinleri().catch(() => {});
    }, 2500);
    return () => clearTimeout(z);
  }, [acilis, ekran.ad, ilerleme && ilerleme.acik]);
  // Günlük görevler (21 Aralık 2026): kayıt ayrı ('meyve-gorev-v1'), gün değişince yenilenir
  const [gorev, setGorev] = useState(null);
  const [gorevAcik, setGorevAcik] = useState(false);
  const gorevYaz = (d) => {
    setGorev(d);
    AsyncStorage.setItem(GOREV_KAYIT, JSON.stringify(d)).catch(() => {});
  };
  const gorevGuncel = () => (ilerleme ? gorevDurumu(gorev, ilerleme.acik) : null);
  const yarimKaydet = (snap) => {
    if (!snap) return AsyncStorage.removeItem(YARIM_KAYIT).catch(() => {});
    const s = surenSeviye.current;
    if (!s || s.bot || s.no !== snap.no) return;
    AsyncStorage.setItem(YARIM_KAYIT, JSON.stringify({ ...snap, seri: !!s.seri, harcanan: harcanan.current === snap.no, canOnce: harcananOnce.current })).catch(() => {});
  };

  // Güncelleme yalnız ana ekrandayken arka planda yüklenir: seviye ortasında, haritada ya da günlük ödülde
  // uygulamadan çıkıp dönen oyuncu kaldığı yerde devam eder (20 Aralık 2026, Murat: geri dönünce ana ekrana atıyordu)
  useEffect(() => guncellemeyiIzle(), []);
  // Arka plan müziği: seviyede oyun müziği, öteki ekranlarda menü müziği
  useEffect(() => muzik(ekran.ad === 'oyun' ? 'oyun' : 'menu'), [ekran.ad]);
  // Sunucu (16 Aralık 2026): seviye istatistikleri ve hata günlüğü; bot oyunları sayılmaz
  useEffect(() => {
    hataYakalayiciKur();
    sunucuKur();
    puanBasla();
  }, []);
  const botRef = useRef(false);
  botRef.current = bot;
  // Süren seviye: { no, guc (kullanılan güçlendirici) }; bitince ya da ortada çıkınca boşalır
  const surenSeviye = useRef(null);
  const acilisBildirildi = useRef(false);
  useEffect(() => {
    if (ilerleme && !acilisBildirildi.current) {
      acilisBildirildi.current = true;
      olay({ t: 'a', n: ilerleme.acik });
    }
  }, [ilerleme]);
  // Seviyeden bitmeden çıkılırsa (geri, tekrar, sonraki) çıkış olayı
  // bedava: hiç hamle yapılmadan çıkıldı; can geri gelir, seri bozulmaz
  const seviyedenCik = (bedava = false) => {
    yarimSil();
    const s = surenSeviye.current;
    surenSeviye.current = null;
    if (bedava) {
      const iade = s && harcanan.current === s.no;
      const once = harcananOnce.current;
      harcanan.current = null;
      if (s && !s.bot && !botRef.current) olay({ t: 'c', n: s.no, g: s.guc }, true);
      kaydet((o) => ({ ...o, seriAcik: null, can: iade ? canIade(o.can, once) : o.can }));
      return;
    }
    if (s && !s.bot && !botRef.current) olay({ t: 'c', n: s.no, g: s.guc }, true);
    // Kazanma serisi: sıradaki seviyeden ortada çıkmak kaybetmek sayılır
    if (s && s.seri) kaydet((o) => ({ ...o, seri: 0, takildi: s.no, seriAcik: null }));
  };
  useEffect(() => {
    sesleriHazirla();
    Promise.all([AsyncStorage.getItem(KAYIT), AsyncStorage.getItem(YARIM_KAYIT).catch(() => null), AsyncStorage.getItem(GOREV_KAYIT).catch(() => null)])
      .then(([v, yv, gv]) => {
        try {
          if (gv) setGorev(JSON.parse(gv));
        } catch (e) {}
        const o = v ? JSON.parse(v) : {};
        const yuklenen = { ...BOS, ...o, guc: { ...BOS.guc, ...(o.guc || {}) }, gunluk: o.gunluk || BOS.gunluk, bolumOdul: o.bolumOdul || {}, can: o.can || BOS_CAN };
        // Emülatör denemesi (yalnız GitHub'daki deneme derlemesinde; mağaza/OTA paketinde DENEME yok): her yer açık
        if (DENEME) {
          yuklenen.acik = seviyeSayisi();
          yuklenen.guc = { ...yuklenen.guc, cekic: 9, karistir: 9, hamle3: 9 };
          yuklenen.can = { n: 999, zaman: null, sinirsiz: 0 };
          // Mağaza ekran görüntüsü paketi: gerçek bir oyuncunun ilerlemesi gibi görünsün (6. bölümde, yıldızlı geçmiş, günlük ödül 4. gün)
          if (process.env.EXPO_PUBLIC_MAGAZA === '1') {
            yuklenen.acik = 58;
            yuklenen.yildiz = {};
            for (let i = 1; i < 58; i++) yuklenen.yildiz[i] = i % 7 === 3 ? 2 : 3;
            yuklenen.guc = { cekic: 3, karistir: 2, hamle3: 4, basCizgili: 2, basBomba: 1 };
            yuklenen.can = { n: 5, zaman: null, sinirsiz: 0 };
            yuklenen.gunluk = { son: dun(), seri: 3 };
            yuklenen.basHediye = true;
            setGorev(MAGAZA_GOREV());
          }
        }
        // Seviye öncesi güçlendirici hediyesi (20 Aralık 2026): 25. seviyeye ulaşmış oyuncuya bir kez 2'şer
        if (yuklenen.acik >= BAS_SEVIYE && !yuklenen.basHediye) Object.assign(yuklenen, basHediyeVer(yuklenen));
        // Yarım kalan seviye (21 Aralık 2026): geçerliyse ana ekranda "Devam et" sorulur, seri o zamana dek bekler
        let y = null;
        try {
          y = yv ? JSON.parse(yv) : null;
        } catch (e) {}
        const sv = y && !DENEME && seviyeVarMi(y.no) ? seviyeAl(y.no) : null;
        if (y && (!sv || JSON.stringify(sv.hedef) !== y.hedef || !y.t || y.hamle <= 0)) y = null;
        if (y) setYarim(y);
        else AsyncStorage.removeItem(YARIM_KAYIT).catch(() => {});
        // Seviye ortasında kapatılan (ve devam edilemeyen) oyun: kazanma serisi kaybetmiş gibi sıfırlanır
        if (yuklenen.seriAcik && !(y && y.no === yuklenen.seriAcik)) Object.assign(yuklenen, { seri: 0, takildi: yuklenen.seriAcik, seriAcik: null });
        yuklenen.yildizSandik = sandikSayisi(yuklenen);
        setIlerleme(yuklenen);
      })
      .catch(() => setIlerleme(BOS));
    AsyncStorage.getItem(AYAR_KAYIT)
      .then((v) => {
        if (!v) return;
        const o = JSON.parse(v);
        const a = { ...AYAR_BOS, ...o };
        // Eski kayıt: kapalı anahtar → sürgü 0
        if (o.sesDuzey == null && o.ses === false) a.sesDuzey = 0;
        if (o.muzikDuzey == null && o.muzik === false) a.muzikDuzey = 0;
        a.ses = true;
        a.muzik = true;
        ayarUygula(a);
        setAyar(a);
      })
      .catch(() => {});
  }, []);

  // z: son değişiklik zamanı (bulut kaydı birleştirirken güçlendirici/can/günlük ödül daha yeni olandan alınır)
  const kaydet = (degistir) =>
    setIlerleme((onceki) => {
      const yeni = { ...degistir(onceki), z: Date.now() };
      AsyncStorage.setItem(KAYIT, JSON.stringify(yeni)).catch(() => {});
      bulutaGonder();
      return yeni;
    });

  // ---------- Bulut kaydı (17 Aralık 2026): hesap bağlıyken ilerleme sunucuya gönderilir ----------
  const ilerlemeRef = useRef(null);
  ilerlemeRef.current = ilerleme;
  // Başarımlar: ilerleme değişince (seviye/yıldız başarımları) platforma bildirilir; deneme paketinde (bütün seviyeler açık) bildirilmez
  useEffect(() => {
    if (ilerleme && !DENEME) basarimlariGuncelle(ilerleme);
  }, [ilerleme]);
  const [hesap, setHesap] = useState(null);
  const [hesapAcik, setHesapAcik] = useState(false);
  const bulutZaman = useRef(null);
  useEffect(() => hesapDinle(setHesap), []);
  // Bot düğmesi yalnız Murat'ta (hesap ya da davet kodu); deneme paketi ve tarayıcı denemesinde de var, mağaza görüntülerinde yok
  const [davetBen, setDavetBen] = useState(null);
  useEffect(() => davetDinle(setDavetBen), []);
  const botVar = process.env.EXPO_PUBLIC_MAGAZA !== '1' && (globalThis.__denemeBotsuz ? false : DENEME || typeof document !== 'undefined' || sahipMi(hesap, davetBen));
  // Sunucudan gelen (birleşik) kaydı telefondakiyle birleştirip yazar; bir şey değişmediyse dokunmaz
  const bulutUygula = (gelen) => {
    if (!gelen) return;
    basarimSay({ 'max:bulut': 1 });
    setIlerleme((onceki) => {
      if (!onceki) return onceki;
      const birlesik = kayitBirlestir(onceki, gelen);
      if (JSON.stringify(kayitTemizle(onceki)) === JSON.stringify(birlesik)) return onceki;
      const yeni = { ...onceki, ...birlesik };
      AsyncStorage.setItem(KAYIT, JSON.stringify(yeni)).catch(() => {});
      return yeni;
    });
  };
  const simdiEsitle = () => {
    clearTimeout(bulutZaman.current);
    bulutZaman.current = null;
    if (ilerlemeRef.current) esitle(ilerlemeRef.current).then(bulutUygula);
  };
  // Değişiklikten 15 sn sonra (art arda değişikliklerde bir kez) gönderilir
  const bulutaGonder = () => {
    clearTimeout(bulutZaman.current);
    bulutZaman.current = setTimeout(simdiEsitle, 15000);
  };
  useEffect(() => {
    const d = AppState.addEventListener('change', (h) => {
      if (h !== 'active' && bulutZaman.current) simdiEsitle();
      else if (h === 'active') simdiEsitle();
    });
    return () => d.remove();
  }, []);
  // Açılışta: hesap bağlıysa buluttakiyle eşitlenir (başka telefonda oynanan ilerleme gelir)
  const acilisEsitlendi = useRef(false);
  useEffect(() => {
    if (!ilerleme || acilisEsitlendi.current) return;
    acilisEsitlendi.current = true;
    hesapYukle().then((d) => d && simdiEsitle());
  }, [ilerleme]);

  // ---------- Arkadaş daveti (20 Aralık 2026): kod tanıma, ödülleri alma ----------
  const [davetAcik, setDavetAcik] = useState(false);
  const [destekAcik, setDestekAcik] = useState(false);
  const [destekYanit, setDestekYanit] = useState(0); // okunmamış destek yanıtı
  useEffect(() => destekDinle(setDestekYanit), []);
  // Duyuru kuyruğu: { tur: 'bagli'|'davet'|'davetli'|'hata', n?, metin? } (oyun ekranında beklenir)
  const [davetBilgileri, setDavetBilgileri] = useState([]);
  const davetBilgiEkle = (b) => setDavetBilgileri((l) => [...l, b]);
  // Sunucudan gelen ödüller: her biri dk dakika sınırsız can
  const davetOdulUygula = (oduller) => {
    if (!oduller || !oduller.length) return;
    const dk = oduller.reduce((a, o) => a + (Number(o.dk) || 0), 0);
    if (dk > 0) kaydet((o) => odulVer(o, { sinirsiz: dk }));
    const davet = oduller.filter((o) => o.neden === 'davet').length;
    const hediye = oduller.filter((o) => o.neden === 'hediye').reduce((a, o) => a + (o.dk || 0), 0);
    if (hediye) davetBilgiEkle({ tur: 'hediye', dk: hediye });
    if (oduller.some((o) => o.neden === 'davetli')) davetBilgiEkle({ tur: 'davetli' });
    if (davet) davetBilgiEkle({ tur: 'davet', n: davet });
  };
  const davetZaman = useRef(0);
  const davetKontrol = (zorla) => {
    if (DENEME) return;
    const simdi = Date.now();
    if (!zorla && simdi - davetZaman.current < 60000) return;
    davetZaman.current = simdi;
    davetYenile().then(davetOdulUygula);
  };
  // Davet kodunu bağla (ilk açılışta mağaza/pano ya da prismorchard://davet/KOD, https://prismorchard.com/d/KOD bağlantısı)
  const davetKoduGeldi = async (kod, sessiz) => {
    const il = ilerlemeRef.current;
    if (!kod || !il) return;
    if ((il.acik || 1) > DAVET_SEVIYE) {
      if (!sessiz) davetBilgiEkle({ tur: 'hata', metin: davetHataMetni('eski') });
      return;
    }
    const r = await davetBagla(kod, il.acik);
    if (r.tamam) davetBilgiEkle({ tur: 'bagli' });
    else if (!sessiz && r.hata !== 'zaten') davetBilgiEkle({ tur: 'hata', metin: davetHataMetni(r.hata) });
    davetKontrol(true);
  };
  const davetBasladi = useRef(false);
  useEffect(() => {
    if (!ilerleme || DENEME || davetBasladi.current) return;
    davetBasladi.current = true;
    davetYukle();
    const z = setTimeout(async () => {
      const kod = await ilkAcilisKodu((ilerleme.acik || 1) <= 2);
      if (kod) await davetKoduGeldi(kod, true);
      else davetKontrol(true);
    }, 3500);
    return () => clearTimeout(z);
  }, [ilerleme]);
  useEffect(() => {
    if (DENEME) return undefined;
    const d = AppState.addEventListener('change', (h) => h === 'active' && davetKontrol(false));
    const bag = (url) => {
      if (!url || !/davet\/|prismorchard\.com\/d\//i.test(url)) return;
      const kod = kodAyikla(url);
      if (kod) setTimeout(() => davetKoduGeldi(kod, false), ilerlemeRef.current ? 0 : 4000);
    };
    Linking.getInitialURL().then(bag).catch(() => {});
    const l = Linking.addEventListener('url', ({ url }) => bag(url));
    return () => {
      d.remove();
      l.remove();
    };
  }, []);

  // Yerel bildirimler (20 Aralık 2026): arka plana geçince hepsi silinip yeniden kurulur
  const bildirimRef = useRef(null);
  bildirimRef.current = () => {
    if (!ilerleme) return;
    bildirimleriKur(ilerleme, gunlukDurum().alinabilir, ayar.bildirim !== false, ilerleme.acik >= GUC_SEVIYE);
  };
  useEffect(() => {
    const d = AppState.addEventListener('change', (h) => h === 'background' && bildirimRef.current && bildirimRef.current());
    return () => d.remove();
  }, []);
  // Sunucudan duyuru: izin varsa telefonun bildirim adresi kaydedilir, anahtar kapanınca silinir (açılış, öne geliş, ayar değişimi)
  const bildirimAcik = useRef(true);
  bildirimAcik.current = ayar.bildirim !== false;
  useEffect(() => {
    if (!ilerleme || DENEME) return undefined;
    const z = setTimeout(() => bildirimKaydi(bildirimAcik.current), 6000);
    return () => clearTimeout(z);
  }, [!!ilerleme, ayar.bildirim, ayar.dil]);
  useEffect(() => {
    if (DENEME) return undefined;
    const d = AppState.addEventListener('change', (h) => h === 'active' && setTimeout(() => bildirimKaydi(bildirimAcik.current), 4000));
    return () => d.remove();
  }, []);

  // Günlük ödül durumu: bugünün günü (1-7) ve bugün alınabilir mi (güçlendiriciler seviye 5'te açılır)
  const gunlukDurum = () => {
    const g = (ilerleme && ilerleme.gunluk) || BOS.gunluk;
    if (g.son === bugun()) return { gun: g.seri || 1, alinabilir: false };
    return { gun: g.son === dun() ? (g.seri % 7) + 1 : 1, alinabilir: !!ilerleme && ilerleme.acik >= GUC_SEVIYE };
  };

  const gunlukAl = () => {
    const d = gunlukDurum();
    if (!d.alinabilir) return;
    const odul = GUNLUK_ODUL[d.gun - 1];
    kaydet((o) => ({ ...odulVer(o, odul), gunluk: { son: bugun(), seri: d.gun } }));
    basarimSay({ gun: 1, 'max:seri': d.gun });
    if (ayar.bildirim !== false) setTimeout(() => izinIste(), 2500);
    cal('kazandin', 0.8);
    titret('basari');
  };

  const ayarDegistir = (d) => {
    const a = { ...ayar, ...d };
    ayarUygula(a);
    setAyar(a);
    AsyncStorage.setItem(AYAR_KAYIT, JSON.stringify(a)).catch(() => {});
    if (d.sesDuzey > 0) cal('pling', 0.8);
    if (d.titresim) titret('orta');
  };

  // Mağaza puanı: 3 yıldızlı galibiyetin sonuç kartından çıkarken (reklam gösterilecekse sorulmaz)
  const puanAdayi = useRef(null);
  const puanSor = () => {
    const p = puanAdayi.current;
    puanAdayi.current = null;
    const il = ilerlemeRef.current;
    if (p && !(il && il.reklam)) puanIste(p);
  };
  const seviyeBitti = ({ no, basarili, yildiz, puan, kalan, ek, neden, ist }) => {
    yarimSil();
    const s = surenSeviye.current;
    surenSeviye.current = null;
    // Başarım sayaçları (bot oyunları sayılmaz)
    if (!botRef.current && !(s && s.bot)) seviyeIstatistigi(ist, { basarili, kalan, ek, puan });
    if (!botRef.current && !(s && s.bot) && ilerleme && ilerleme.acik >= GOREV_SEVIYE) {
      const { durum: gd, yeniBiten } = gorevIlerlet(gorevDurumu(gorev, ilerleme.acik), seviyeSayaclari(ist, { basarili, yildiz }));
      gorevYaz(gd);
      if (yeniBiten.length) {
        const ad = yeniBiten.map((i) => t(gorevMetni(gd.liste[i]), { n: gd.liste[i].n })).join(', ');
        setTimeout(() => siraliDuyur(t('Günlük görev tamamlandı: {ad}', { ad })), 2500);
      }
    }
    if (s && s.no === no && !s.bot && !botRef.current) {
      if (basarili) olay({ t: 'k', n: no, k: kalan || 0, y: yildiz || 0, e: ek ? 1 : 0, g: s.guc }, true);
      else olay({ t: 'y', n: no, r: neden || 'hamle', e: ek ? 1 : 0, g: s.guc }, true);
    }
    // Kazanma serisi (yalnız sıradaki seviyede; bot oyunları sayılmaz)
    if (s && s.no === no && s.seri && (s.bot || botRef.current)) kaydet((o) => ({ ...o, seriAcik: null }));
    else if (s && s.no === no && s.seri) {
      kaydet((o) => (basarili ? { ...o, seri: Math.min(99, (o.seri || 0) + 1), takildi: o.takildi === no ? null : o.takildi, seriAcik: null } : { ...o, seri: 0, takildi: no, seriAcik: null }));
    }
    // Takılana yardım (23 Aralık 2026): hiç geçilmemiş seviyede üst üste kayıplar sayılır, 3 ve 5 kayıptan sonra ek hamle
    if (!basarili) {
      if (!botRef.current && !(s && s.bot)) kaydet((o) => (o.yildiz[no] ? o : { ...o, kayip: { no, n: o.kayip && o.kayip.no === no ? o.kayip.n + 1 : 1 } }));
      return;
    }
    // Davet: davet edilen 10. seviyeyi geçtiyse ödül sunucuda oluşur; olay gönderildikten biraz sonra sorulur
    if (no >= DAVET_SEVIYE && !(s && s.bot) && !botRef.current) setTimeout(() => davetKontrol(true), 5000);
    puanAdayi.current = !(s && s.bot) && !botRef.current ? { no, yildiz } : null;
    // Kazanınca seviye başında düşülen can geri verilir
    const iade = harcanan.current === no;
    harcanan.current = null;
    // Geçiş reklamı borcu (20 Aralık 2026, Murat): 20, 30, 40… ilk kez kazanılınca; sonuç kartından çıkarken ödenir (bot ve deneme paketi hariç)
    const reklamBorcu = !DENEME && !(s && s.bot) && !botRef.current && reklamSeviyesi(no);
    kaydet((onceki) => {
      const yeni = {
        ...onceki,
        ...(reklamBorcu && !onceki.yildiz[no] ? { reklam: no } : {}),
        ...(onceki.kayip && onceki.kayip.no === no ? { kayip: null } : {}),
        acik: Math.max(onceki.acik, Math.min(seviyeSayisi(), no + 1)),
        yildiz: { ...onceki.yildiz, [no]: Math.max(onceki.yildiz[no] || 0, yildiz) },
        enIyi: { ...onceki.enIyi, [no]: Math.max(onceki.enIyi[no] || 0, puan) },
      };
      // Bölüm sonu (10, 20, 30. seviye) ilk kez geçilince her güçlendiriciden 1 tane
      if (no % 10 === 0 && !onceki.bolumOdul[no]) {
        Object.assign(yeni, odulVer(yeni, { cekic: 1, karistir: 1, hamle3: 1, can: 1, ...(no >= BAS_SEVIYE ? { [(no / 10) % 2 ? 'basCizgili' : 'basBomba']: 1 } : {}) }));
        yeni.bolumOdul = { ...onceki.bolumOdul, [no]: true };
      }
      if (iade) yeni.can = canIade(yeni.can, harcananOnce.current);
      if (yeni.acik >= BAS_SEVIYE && !yeni.basHediye) Object.assign(yeni, basHediyeVer(yeni));
      return yeni;
    });
  };

  const gucHarca = (ad) => {
    if (surenSeviye.current) surenSeviye.current.guc++;
    if (!botRef.current) basarimSay({ guc: 1 });
    return kaydetGuc(ad);
  };
  const kaydetGuc = (ad) => kaydet((o) => ({ ...o, guc: { ...o.guc, [ad]: Math.max(0, (o.guc[ad] || 0) - 1) } }));

  // nereden: oyundan geri dönülecek ekran (ana ya da harita)
  // Can yoksa (21. seviyeden sonra) oyun yerine can kartı açılır
  // ---------- Geçiş reklamı kapısı: borç varken seviyeye ya da menüye geçmeden önce reklam ----------
  const [reklamKapi, setReklamKapi] = useState(null); // null | { asama: 'yukle' | 'internet', devam }
  const reklamliGec = (devam) => {
    const il = ilerlemeRef.current;
    if (!il || !il.reklam) return devam();
    setReklamKapi({ asama: 'yukle', devam });
    reklamGoster().then((r) => {
      if (r === 'internet') {
        setReklamKapi({ asama: 'internet', devam });
        cal('gecersiz', 0.7);
        return;
      }
      kaydet((o) => {
        const { reklam, ...geri } = o;
        return geri;
      });
      setReklamKapi(null);
      devam();
    });
  };
  // hemen: { secim } → giriş kartı atlanır, seviye doğrudan başlar (Tekrar dene; 27 Aralık 2026, Murat)
  const oyna = (no, nereden, hemen = null) => reklamliGec(() => oynaAsil(no, nereden, hemen));
  const oynaAsil = (no, nereden, hemen = null) => {
    if (canGerekli(no) && ilerleme && !oynanabilir(ilerleme.can)) {
      setCanYok({ no, nereden: nereden || ekran.nereden || (ekran.ad === 'harita' ? 'harita' : 'ana'), hemen });
      cal('gecersiz', 0.7);
      // Bildirim izni ilk kez burada sorulur ("canların dolunca haber verelim")
      if (ayar.bildirim !== false) setTimeout(() => izinIste(), 1200);
      return;
    }
    setCanYok(null);
    setEkran((e) => ({ ad: 'oyun', no, deneme: Date.now(), nereden: nereden || e.nereden || 'ana', hemen }));
  };
  // Emülatör denemesi: prismorchard://seviye/245, prismorchard://ekran/harita|gunluk|ana|ayarlar|hesap
  const denemeRef = useRef(null);
  const [denemeIstek, setDenemeIstek] = useState(null);
  const [denemePaylas, setDenemePaylas] = useState(false); // prismorchard://ekran/paylas: sonuç kartı resmi + paylaşma penceresi
  denemeRef.current = (url) => {
    const d = /prismorchard:\/\/dil\/([a-z]+)/i.exec(url || '');
    if (d) { ayarDegistir({ dil: d[1] }); return; }
    // Mağaza videosu: hazır tahta + elle hamle (yalnız deneme paketi)
    const v = /prismorchard:\/\/vitrin\/([a-z]+)(?:\/(\d+))?/i.exec(url || '');
    if (v && DENEME) { globalThis.__denemeTahta = vitrinTahtasi(v[1]); setAcilis(false); setGorevAcik(false); oyna(Number(v[2] || 9), 'ana'); return; }
    const hm = /prismorchard:\/\/hamle\/(\d)(\d)(\d)(\d)/i.exec(url || '');
    if (hm && DENEME) { const o = globalThis.__denemeOyun; if (o) o.hamleYap([+hm[1], +hm[2]], [+hm[3], +hm[4]]); return; }
    const m = /prismorchard:\/\/(seviye|ekran)\/([a-z0-9]+)/i.exec(url || '');
    if (!m || !ilerleme) return;
    setAcilis(false);
    setCanYok(null);
    setAyarAcik(false);
    setHesapAcik(false);
    setGorevAcik(false);
    if (['basla', 'durakla', 'devam', 'kazan'].includes(m[2])) { setDenemeIstek((d) => ({ ad: m[2], n: ((d && d.n) || 0) + 1 })); return; }
    if (m[2] === 'bot') { setBot(true); return; }
    if (m[2] === 'botsuz') { setBot(false); return; }
    if (m[2] === 'paylas' && DENEME) { setDenemePaylas(true); return; }
    if (m[2] === 'gorev' && DENEME) { setEkran({ ad: 'ana' }); setGorevAcik(true); return; }
    if (m[1] === 'seviye') { globalThis.__denemeTahta = null; oyna(Number(m[2]), 'ana'); return; }
    if (m[2] === 'ayarlar') { setEkran({ ad: 'ana' }); setAyarAcik(true); return; }
    if (m[2] === 'hesap') { setEkran({ ad: 'ana' }); setAyarAcik(true); setHesapAcik(true); return; }
    setEkran({ ad: m[2] });
  };
  // iPhone simülatöründe bağlantı açmak onay penceresi çıkarıyor: deneme paketi kendi turunu oynar,
  // her adımda 'deneme-adim' kaydını yazar; dışarıdaki betik kaydı izleyip ekran görüntüsü alır.
  const turBasladi = useRef(false);
  useEffect(() => {
    if (!DENEME || process.env.EXPO_PUBLIC_DENEME_TUR !== '1' || !ilerleme || turBasladi.current) return;
    turBasladi.current = true;
    const liste = (process.env.EXPO_PUBLIC_DENEME_SEVIYELER || '1 5 11 91 241 491 871 1101 6101 12800').split(/\s+/).filter(Boolean);
    const adimlar = [['ana', 'ekran/ana'], ['ayarlar', 'ekran/ayarlar'], ['bulut', 'ekran/hesap'], ['gunluk', 'ekran/gunluk'], ['harita', 'ekran/harita']];
    liste.forEach((n) => {
      const ad = 's' + String(n).padStart(5, '0');
      adimlar.push([ad + '_a_giris', 'seviye/' + n], [ad + '_b_tahta', 'ekran/basla']);
    });
    adimlar.push(['x1', 'seviye/1'], ['x2', 'ekran/basla'], ['900_duraklat', 'ekran/durakla'], ['x3', 'ekran/devam'], ['x4', 'ekran/bot']);
    for (let i = 1; i <= 6; i++) adimlar.push(['901_bot_' + i, '']);
    adimlar.push(['x5', 'ekran/botsuz'], ['x6', 'ekran/ana'], ['902_paylas', 'ekran/paylas']);
    const iptal = false;
    const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await bekle(14000);
      for (let i = 0; i < adimlar.length && !iptal; i++) {
        const [ad, yol] = adimlar[i];
        if (yol) denemeRef.current('prismorchard://' + yol);
        await bekle(4500);
        await AsyncStorage.setItem('deneme-adim', i + ':' + ad).catch(() => {});
        await bekle(ad.startsWith('x') ? 1500 : 12000);
      }
      await AsyncStorage.setItem('deneme-adim', 'bitti').catch(() => {});
    })();
    return undefined;
  }, [ilerleme]);
  // Mağaza ekran görüntüsü turu (22 Aralık 2026): altı dilde aynı sahneler. Her adım 'deneme-adim' kaydına (iPhone) ve
  // günlüğe (Android) yazılır; dışarıdaki betik (araclar/emulator/magaza-tur.sh) sürekli görüntü alır.
  useEffect(() => {
    if (!DENEME || process.env.EXPO_PUBLIC_MAGAZA_TUR !== '1' || !ilerleme || turBasladi.current) return;
    turBasladi.current = true;
    const yavas = Math.max(1, Number(process.env.EXPO_PUBLIC_YAVAS || 1)); // yavas.js bütün zamanlayıcıları uzatır: burada geri böl
    const kat = Number(process.env.EXPO_PUBLIC_TUR_KAT || 1);
    const bekle = (sn) => new Promise((c) => setTimeout(c, (sn * 1000 * kat) / yavas));
    const yaz = (ad) => { console.log('TURADIM ' + ad); return AsyncStorage.setItem('deneme-adim', ad).catch(() => {}); };
    const git = (yol) => denemeRef.current('prismorchard://' + yol);
    // Yalnız seçilen sahneler (boşluklu liste; boşsa hepsi)
    const secili = (process.env.EXPO_PUBLIC_TUR_SAHNE || '').split(/\s+/).filter(Boolean);
    const cek = (ad) => !secili.length || secili.includes(ad);
    // Hazır hamle meyveler düşerken yapılırsa sayılmaz: tahta durulana dek bekle
    const durul = async () => {
      for (let i = 0; i < 60; i++) {
        const o = globalThis.__denemeOyun;
        if (o && !o.durum().mesgul) break;
        await bekle(1);
      }
      await bekle(1.5);
    };
    (async () => {
      await bekle(20);
      for (const dil of ['en', 'tr', 'es', 'pt', 'de', 'fr']) {
        await yaz('x');
        // Her dil aynı görünsün: önceki dilin harcadığı canlar ve görev ilerlemesi geri alınır
        kaydet((o) => ({ ...o, acik: 58, can: { n: 5, zaman: null, sinirsiz: 0 } }));
        setGorev(MAGAZA_GOREV());
        git('ekran/ana'); git('dil/' + dil);
        await bekle(6);
        for (const [ad, yol] of [['ana', 'ekran/ana'], ['harita', 'ekran/harita'], ['gunluk', 'ekran/gunluk'], ['gorev', 'ekran/gorev'], ['tanitim', 'seviye/241']]) {
          if (!cek(ad)) continue;
          git(yol);
          await bekle(9);
          await yaz(dil + '_' + ad);
          await bekle(7);
          await yaz('x');
        }
        for (const [ad, yol, hamle] of [['patla', 'vitrin/gc/9', '4344'], ['kombo', 'vitrin/gg/24', '3334'], ['bomba', 'vitrin/bb/34', '5354']]) {
          if (!cek(ad)) continue;
          globalThis.__denemeOyun = null;
          git(yol);
          await bekle(7);
          git('ekran/basla');
          await bekle(9);
          await durul();
          await yaz(dil + '_' + ad);
          git('hamle/' + hamle);
          await bekle(30);
          await yaz('x');
        }
        if (cek('gece')) { git('seviye/234'); await bekle(7); git('ekran/basla'); await bekle(9);
        await yaz(dil + '_gece'); await bekle(6); git('ekran/bot'); await bekle(14); git('ekran/botsuz'); await yaz('x'); }
        if (cek('senlik')) { git('seviye/57'); await bekle(7); git('ekran/basla'); await bekle(9);
        await yaz(dil + '_senlik'); git('ekran/kazan'); await bekle(50); await yaz('x'); }
      }
      await yaz('bitti');
    })();
  }, [ilerleme]);
  useEffect(() => {
    if (!DENEME) return undefined;
    const abone = Linking.addEventListener('url', ({ url }) => denemeRef.current(url));
    return () => abone.remove();
  }, []);
  // Seviye başladı (Başla düğmesi): can düşülür; ortada çıkılırsa ya da kaybedilirse geri gelmez
  const seviyeBasladi = (no) => {
    surenSeviye.current = { no, guc: 0, bot: botRef.current, seri: !botRef.current && no >= SERI_ILK && no === ilerleme.acik };
    if (!DENEME && !botRef.current && reklamSeviyesi(no) && !(ilerleme.yildiz || {})[no]) reklamOnYukle();
    if (!botRef.current) olay({ t: 'b', n: no });
    // Kazanma serisi: seviye sürerken işaret; oyun bu işaretle açılırsa (seviye ortasında kapatıldı) seri sıfırlanır (21 Aralık 2026)
    if (surenSeviye.current.seri) kaydet((o) => ({ ...o, seriAcik: no }));
    harcanan.current = null;
    if (!canGerekli(no)) return;
    harcananOnce.current = canDurumu(ilerleme.can).n;
    harcanan.current = canHarca(ilerleme.can).harcandi ? no : null;
    kaydet((o) => ({ ...o, can: canHarca(o.can).can }));
  };

  // Yarım seviyeye devam: can yeniden harcanmaz, seri ve can iadesi kayıttan sürer
  const yarimDevam = () => {
    const y = yarim;
    if (!y) return;
    setYarim(null);
    surenSeviye.current = { no: y.no, guc: 0, bot: false, seri: !!y.seri };
    harcanan.current = y.harcanan ? y.no : null;
    harcananOnce.current = y.canOnce || 0;
    setEkran({ ad: 'oyun', no: y.no, deneme: Date.now(), nereden: 'ana', devam: y });
  };
  // Vazgeç: seviye kaybedilmiş sayılır (can zaten başta harcanmıştı)
  const yarimVazgec = () => {
    const y = yarim;
    yarimSil();
    if (y && y.seri) kaydet((o) => ({ ...o, seri: 0, takildi: y.no, seriAcik: null }));
  };
  const gorevAl = (i) => {
    const d = gorevGuncel();
    if (!d || d.alindi[i] || d.ilerleme[i] < d.liste[i].n) return;
    kaydet((o) => odulVer(o, gorevOdulu(i, o.acik)));
    const alindi = d.alindi.slice();
    alindi[i] = true;
    gorevYaz({ ...d, alindi });
    cal('yildiz_2', 0.8);
    titret('basari');
  };
  const gorevSandikAl = () => {
    const d = gorevGuncel();
    if (!d || d.sandik || !d.alindi.every(Boolean)) return;
    kaydet((o) => odulVer(o, sandikOdulu(o.acik)));
    gorevYaz({ ...d, sandik: true });
    cal('kazandin', 0.8);
    titret('basari');
  };
  const [sandikAcik, setSandikAcik] = useState(false);
  const sandikD = ilerleme ? sandikDurumu(toplamYildiz(ilerleme), ilerleme.yildizSandik) : null;
  const yildizSandikAl = () => {
    if (!sandikD || !sandikD.hazir) return null;
    const odul = yildizSandikOdulu(sandikD.sira, ilerleme.acik);
    // Aynı sandık iki kez açılmasın: sıra değiştiyse dokunma
    kaydet((o) => ((o.yildizSandik || 0) !== sandikD.sira ? o : { ...odulVer(o, odul), yildizSandik: sandikD.sira + 1 }));
    cal('kazandin', 0.8);
    titret('basari');
    setTimeout(() => AccessibilityInfo.announceForAccessibility(t('Kazandın: {odul}', { odul: odulMetni(odul) })), 600);
    return odul;
  };
  const sandikKarti = sandikAcik && ilerleme && ekran.ad === 'ana' && (
    <SandikPaneli durum={sandikD} acik={ilerleme.acik} ac={yildizSandikAl} kapat={tikla(() => setSandikAcik(false), 'dugme_geri')} />
  );
  const gorevKarti = gorevAcik && ilerleme && ekran.ad === 'ana' && (
    <GorevPaneli durum={gorevGuncel()} acik={ilerleme.acik} al={gorevAl} sandikAl={gorevSandikAl} kapat={tikla(() => setGorevAcik(false), 'dugme_geri')} />
  );
  const devamKarti = yarim && ilerleme && ekran.ad === 'ana' && !acilis && (
    <DevamPaneli no={yarim.no} hamle={yarim.hamle} seri={!!yarim.seri && (ilerleme.seri || 0) > 0} devam={tikla(yarimDevam)} vazgec={tikla(yarimVazgec, 'dugme_geri')} />
  );

  // Android geri tuşu (22 Aralık 2026): açık kartı kapatır, bir önceki ekrana döner; seviyede duraklatır. Ana ekranda uygulamadan çıkar.
  const oyunGeri = useRef(null);
  const albumGeri = useRef(null);
  // Albüm açılınca bulunanlar görülmüş sayılır; "yeni" işaretleri o açılış boyunca eski değere (son) göre durur
  // Tamamlanan albüm sayfasının ödülü (sayfa başına bir kez)
  const albumOdulAl = (k) => {
    const s = ALBUM.find((x) => x.k === k);
    if (!s || !odulHazir(s, ilerleme.acik, ilerleme.albumOdul)) return;
    const odul = sayfaOdulu(ilerleme.acik);
    kaydet((o) => (o.albumOdul && o.albumOdul[k] ? o : { ...odulVer(o, odul), albumOdul: { ...o.albumOdul, [k]: true } }));
    cal('kazandin', 0.8);
    titret('basari');
    // Duyuru yok: ekran okuyucu imleci ödül şeridine geçer, şerit kazanılanı da okur (ayrı duyuru yarıda kesiliyordu)
  };
  const albumAc = () => {
    setEkran({ ad: 'album', son: ilerleme.album });
    if (ilerleme.album !== ilerleme.acik) kaydet((o) => ({ ...o, album: o.acik }));
  };
  const geriRef = useRef(null);
  geriRef.current = () => {
    if (reklamKapi || acilis || !ilerleme) return !!reklamKapi;
    const kapat = [[hesapAcik, setHesapAcik], [destekAcik, setDestekAcik], [ayarAcik, setAyarAcik], [davetAcik, setDavetAcik], [gorevAcik, setGorevAcik], [sandikAcik, setSandikAcik]].find(([a]) => a);
    if (canYok) setCanYok(null);
    else if (kapat && ekran.ad === 'ana') kapat[1](false);
    else if (yarim && ekran.ad === 'ana') return true;
    else if (ekran.ad === 'oyun') return oyunGeri.current ? oyunGeri.current() : true;
    else if (ekran.ad === 'album' && albumGeri.current && albumGeri.current()) {}
    else if (ekran.ad !== 'ana') setEkran({ ad: 'ana' });
    else return false;
    cal('dugme_geri');
    return true;
  };
  useEffect(() => {
    const d = BackHandler.addEventListener('hardwareBackPress', () => geriRef.current());
    return () => d.remove();
  }, []);

  const surenSv = useRef({});
  let icerik = <View style={st.kok} />;
  const canKarti = canYok && ilerleme && (
    <CanYokPaneli can={ilerleme.can} oyna={tikla(() => oyna(canYok.no, canYok.nereden, canYok.hemen))} kapat={tikla(() => setCanYok(null), 'dugme_geri')} canKazan={() => kaydet((o) => ({ ...o, can: canEkle(o.can, 1) }))} />
  );
  const ayarlar = ayarAcik && (hesapAcik ? (
    <HesapPaneli ilerleme={ilerleme} birlesikGeldi={bulutUygula} kapat={tikla(() => setHesapAcik(false), 'dugme_geri')} />
  ) : destekAcik ? (
    <DestekPaneli acik={ilerleme.acik} kapat={tikla(() => setDestekAcik(false), 'dugme_geri')} />
  ) : (
    <AyarlarPaneli ayar={ayar} degistir={ayarDegistir} hesap={hesap} hesapAc={tikla(() => setHesapAcik(true))} destekAc={tikla(() => setDestekAcik(true))} destekVar={destekYanit > 0} yonetim={sahipMi(hesap, davetBen) || !!globalThis.__denemeYonetim} kapat={tikla(() => setAyarAcik(false), 'dugme_geri')} />
  ));
  if (ilerleme && yaziHazir && ekran.ad === 'ana')
    icerik = (
      <>
        <AnaEkran
          ilerleme={ilerleme}
          oyna={tikla((no) => oyna(no, 'ana'))}
          haritaAc={tikla(() => setEkran({ ad: 'harita' }))}
          gunlukAc={tikla(() => setEkran({ ad: 'gunluk' }))}
          ayarlarAc={tikla(() => setAyarAcik(true))}
          ayarVar={destekYanit > 0}
          davetAc={DENEME && process.env.EXPO_PUBLIC_MAGAZA !== '1' ? null : tikla(() => setDavetAcik(true))}
          gunlukVar={gunlukDurum().alinabilir}
          gorevAc={tikla(() => setGorevAcik(true))}
          sandikAc={tikla(() => setSandikAcik(true))}
          albumAc={tikla(albumAc)}
          albumVar={yeniVar(ilerleme.acik, ilerleme.album)}
          albumOdul={odulVar(ilerleme.acik, ilerleme.albumOdul)}
          gorevVar={ilerleme.acik >= GOREV_SEVIYE && alinacakVar(gorevGuncel())}
        />
        {ayarlar}
        {davetAcik && <DavetPaneli ilerleme={ilerleme} odulGeldi={davetOdulUygula} kapat={tikla(() => setDavetAcik(false), 'dugme_geri')} />}
      </>
    );
  if (ilerleme && yaziHazir && ekran.ad === 'harita')
    icerik = <HaritaEkrani ilerleme={ilerleme} sec={tikla((no) => oyna(no, 'harita'))} geri={tikla(() => setEkran({ ad: 'ana' }), 'dugme_geri')} />;
  if (ilerleme && yaziHazir && ekran.ad === 'gunluk')
    icerik = <GunlukEkrani durum={gunlukDurum()} guc={ilerleme.guc} siradaki={Math.min(ilerleme.acik, seviyeSayisi())} al={gunlukAl} geri={tikla(() => setEkran({ ad: 'ana' }), 'dugme_geri')} />;
  if (ilerleme && yaziHazir && ekran.ad === 'album')
    icerik = <AlbumEkrani acik={ilerleme.acik} alinan={ilerleme.albumOdul} odulAl={albumOdulAl} son={ekran.son} siradaki={Math.min(ilerleme.acik, seviyeSayisi())} geriTusu={albumGeri} geri={tikla(() => setEkran({ ad: 'ana' }), 'dugme_geri')} />;
  if (ilerleme && yaziHazir && ekran.ad === 'oyun') {
    // Ek hamle seviye açılırken bir kez hesaplanır (bitince sayaç değişse de aynı oyun aynı kalır)
    if (surenSv.current.d !== ekran.deneme) {
      const sv = seviyeAl(ekran.no);
      const k = !bot && !ilerleme.yildiz[sv.no] && ilerleme.kayip && ilerleme.kayip.no === sv.no ? kayipHamlesi(ilerleme.kayip.n) : 0;
      surenSv.current = { d: ekran.deneme, sv: k ? { ...sv, hamle: sv.hamle + k } : sv };
    }
    const seviye = surenSv.current.sv;
    icerik = (
      <Oyun
        key={ekran.deneme}
        seviye={seviye}
        enIyi={ilerleme.enIyi[seviye.no] || 0}
        sandik={ilerleme.acik >= SANDIK_SEVIYE ? { toplam: toplamYildiz(ilerleme), alinan: ilerleme.yildizSandik || 0, eski: ilerleme.yildiz[seviye.no] || 0 } : null}
        sonrakiVar={seviye.no < seviyeSayisi()}
        bitince={seviyeBitti}
        geri={tikla((bedava) => {
          puanSor();
          seviyedenCik(bedava === true);
          reklamliGec(() => setEkran({ ad: ekran.nereden || 'ana' }));
        }, 'dugme_geri')}
        sonraki={tikla(() => {
          puanSor();
          seviyedenCik();
          oyna(Math.min(seviyeSayisi(), seviye.no + 1));
        })}
        tekrar={tikla((secim) => {
          puanAdayi.current = null;
          seviyedenCik();
          oyna(seviye.no, undefined, { secim: secim || {} });
        })}
        bot={bot}
        botDegistir={!botVar ? null : tikla((v) => {
          // Bot bir kez açıldıysa seviye bot oyunu sayılır (bitmeden kapatılsa da)
          if (v && surenSeviye.current) surenSeviye.current.bot = true;
          setBot(v);
        })}
        guc={ilerleme.guc}
        gucHarca={gucHarca}
        basladi={() => seviyeBasladi(seviye.no)}
        cikisKaybi={() => ({ can: harcanan.current === seviye.no, seri: !!(surenSeviye.current && surenSeviye.current.seri && (ilerleme.seri || 0) > 0) })}
        geriTusu={oyunGeri}
        bolumOdulVar={seviye.no % 10 === 0 && !ilerleme.bolumOdul[seviye.no]}
        geriAd={ekran.nereden === 'harita' ? t('Harita') : t('Ana ekran')}
        geriSimge={ekran.nereden === 'harita' ? 'harita' : 'ev'}
        denemeIstek={denemeIstek}
        seri={!bot && seviye.no >= SERI_ILK && seviye.no === ilerleme.acik ? ilerleme.seri || 0 : null}
        basAcik={seviye.no >= BAS_SEVIYE && ilerleme.acik >= BAS_SEVIYE}
        takildi={ilerleme.takildi === seviye.no}
        devam={ekran.devam || null}
        hemen={ekran.hemen || null}
        yarimKaydet={yarimKaydet}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }} onStartShouldSetResponderCapture={dokunusHaber}>
      <React.Fragment key={dilK}>
        {/* Bütün ekranların altında hep duran sahne: ekran değişirken açık mavi parlama olmasın (22 Aralık 2026, Murat'ın videosu) */}
        {ilerleme && yaziHazir && <SahneAlti kaynak={sahneResmi(sahneSirasi(seviyeAl(ekran.ad === 'oyun' ? ekran.no : Math.min(ilerleme.acik, seviyeSayisi())), bolumNo))} />}
        {ilerleme && yaziHazir ? <Beliren key={ekran.ad + (ekran.deneme || '')} bekle={ekran.ad === 'harita' ? 220 : 130}>{icerik}</Beliren> : icerik}
        {canKarti}
        {devamKarti}
        {gorevKarti}
        {sandikKarti}
        {reklamKapi && reklamKapi.asama === 'yukle' && <ReklamBekleme />}
        {reklamKapi && reklamKapi.asama === 'internet' && (
          <InternetYokPaneli
            dene={tikla(() => reklamliGec(reklamKapi.devam))}
            kapat={tikla(() => {
              setReklamKapi(null);
              setEkran({ ad: 'ana' });
            }, 'dugme_geri')}
          />
        )}
        {davetBilgileri.length > 0 && ekran.ad !== 'oyun' && !acilis && (
          <DavetBilgiKarti key={davetBilgileri.length} bilgi={davetBilgileri[0]} kapat={tikla(() => setDavetBilgileri((l) => l.slice(1)))} />
        )}
      </React.Fragment>
      {denemePaylas && ilerleme && (
        <SonucResmi
          x={{ no: 57, yildiz: 3, puan: '12.840', rekor: true, kod: 'ABC234', sahne: sahneResmi(sahneSirasi(seviyeAl(57), bolumNo)) }}
          bitti={(uri) => {
            console.log('PAYLASIM RESMI ' + RESIM_VAR + ' ' + uri);
            if (uri) resimPaylas(uri, 'Prism Orchard deneme').then(() => setDenemePaylas(false), (e) => console.error('PAYLASIM HATASI ' + e));
          }}
        />
      )}
      {acilis && <Acilis hazir={yaziHazir} bitti={() => setAcilis(false)} />}
      </View>
    </SafeAreaProvider>
  );
}
