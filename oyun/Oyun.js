// Oyun ekranı: bir seviyeyi oynatır. Görenler kaydırarak, VoiceOver kullananlar dokunarak oynar.
import { SandikDolus } from './SandikPaneli';
import { tanitimResmi } from './tanitimResmi';
import { albumKarti } from './album';
import { AlbumHaberi } from './AlbumEkrani';
import { SANDIK_YILDIZ } from './yildizSandigi';
import { canGerekli } from './can';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Animated, AppState, Easing, Image, PanResponder, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { sakinMi, useSusDongu, useDonusSayisi } from './sakin';
import { Text } from './Yazi';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as M from './mantik';
import { NESNE_RESIM, ZEMIN_RESIM } from './gorsel2';
import { SutunBasi, KenarNesne, BoyaIkon, BulutSerit, CanIkon, DevIkon, DevMeyve, FindikIkon, HayaletIkon, IsikHatti, KazanIkon, KristalIkon, KurdeleIkon, KuruZemin, LavIkon, Ray, SagIkon, SalyangozIkon, SolIkon, TeraziCizgi, ToprakIkon, TozIkon, TozZemin, VagonIkon, PompaIkon, KelebekIkon, KapiIkon, MozaikIkon, MiknatisIkon, KayaIkon, KarincaIkon, KomurIkon, KavanozIkon, KayaZemin, MozaikZemin, KarincaYolu, SelaleSerit, AgIkon, OrumcekIkon, NotaIkon, HazineIkon, KostebekIkon, BoruIkon, AgacIkon, FirildakIkon, GunesIkon, AyIkon, NotaZemin, YuvaZemin, GunAyZemin, ZeminRozet, KartIkon, HayvanIkon, RecelIkon, FisekIkon, BalikIkon, LabutIkon, RecelZemin, YankiZemin, PistZemin, OltaSerit, KaranlikKatman, KaranlikKenar, YilanIkon, KaraDelikIkon, MatruskaIkon, DevreIkon, SihirIkon, CitIkon, PrizmaIkon, KumSaatZemin, CitCizgi, PortalIsareti, DevreKablo, BilardoIkon, KopukIkon, RenkKapiIkon, BataklikIkon, TavukIkon, ZincirIkon, SaksaganIkon, MisirIkon, KelimeIkon, BatakZemin, DondurmaIkon, OkIkon, YumakIkon, SaatBombaIkon, YapbozIkon, GoktasiIkon, MumIkon, YapbozHedef } from './gorsel2';

// Bot düğmesi deneme süresince her yerde (TestFlight / Play kapalı test dahil) görünür (17 Aralık, Murat: sesleri dinlemek için).
// MAĞAZADA HERKESE AÇILMADAN ÖNCE false yapılmalı.
const BOT_GORUNUR = process.env.EXPO_PUBLIC_MAGAZA !== '1';
import Sahne, { bolumNo, geceMi, sahneResmi } from './sahne';
import { Raf } from './arayuz';
import { sahneSirasi, tanitimAl } from './seviyeKaynagi';
import { KALAN_HEDEF, TANITIM, acikHedef, hedefTamam, yildizHesapla } from './seviyeler';
import { t, K, ilkBuyuk, ilkKucuk, liste, kelimeCevir } from './dil';
const kelime = () => kelimeCevir(M.etkinKelime());

function yildizSoz(seviye, puan, tamam) {
  const n = !tamam ? 0 : puan >= seviye.yildiz[1] ? 3 : puan >= seviye.yildiz[0] ? 2 : 1;
  return n ? t('{n} yıldız', { n }) : t('henüz yıldız yok');
}
import { cal, efektSus, meyveSesi, titret } from './ses';
import { davetDurumu, sayiYaz, sonucPaylas } from './davet';
import SonucResmi, { RESIM_VAR } from './SonucResmi';
import { odulluGoster, odulluHataMetni, odulluOnYukle, odulluVarMi } from './reklam';
import { BAS_SEVIYE, BAS_GUC, SERI_EN_COK, seriOdulu } from './seri';
import { zorMu } from './zorluk';
import {
  GucDaire,
  SayiRozet,
  BuzIkon,
  CicekAcma,
  KarIkon,
  SarmasikIkon,
  SisIkon,
  KarUst,
  okuyucuOdak,
  siraliDuyur,
  CicekZemin,
  CicekUst,
  CicekIkon,
  AriEfekt,
  DominoIkon,
  FenerIkon,
  FenerYanma,
  KurbagaIkon,
  KartopuIkon,
  IstiridyeIkon,
  BalZemin,
  BalUst,
  BalIkon,
  BalonIkon,
  BalonUcus,
  BukalemunIkon,
  KafesIkon,
  KapiIsareti,
  CivcivIkon,
  MantarIkon,
  BantSerit,
  BantOk,
  CarkCerceve,
  KumZemin,
  KumUst,
  GomuluSandik,
  SandikIkon,
  UnIkon,
  SaatIkon,
  KarZemin,
  TohumIkon,
  Dalga,
  Donusum,
  KasaIkon,
  FiciIkon,
  Kirilma,
  GirisKart,
  GokkusagiIsinlari,
  Isin,
  Kutu,
  MEYVELER,
  Ovgu,
  Parca,
  parcaImza,
  Patlama,
  PuanYazisi,
  EfektOnYukle,
  yetimsiz,
  SeciliHalka,
  AltinCerceve,
  TAM,
  Yildiz,
  st,
  RESIMLI_ARAYUZ,
  ARAYUZ_RESIM,
  oy,
  PuanCubugu,
  PanoArka,
  kartGenislik,
  DugmeArka,
  SekerDugme,
  Hap3,
  OZEL_RESIM,
  TAS_RESIM,
  BombaHale,
  TahtaDaire,
} from './gorsel';
const liste2 = (a) => liste(a.filter(Boolean));

// Zincir yazıları İngilizce (Murat: global oyun). VoiceOver'a okunmaz; duyurular Türkçe kalır.
const OVGU = ['', '', 'Nice!', 'Great!', 'Amazing!', 'Fantastic!'];
// Övgü seslendirmeleri (aynı sıra); hamlenin bütün zinciri bitince en yüksek aşamanınki bir kez söylenir
const OVGU_SES = ['', '', 'ovgu_nice', 'ovgu_great', 'ovgu_amazing', 'ovgu_fantastic'];
// Övgü seslendirmesi seyrek (18 Aralık 2026, Murat: hızlı oynayan gören oyuncuda "Nice" çok sık tekrarlanıyordu).
// Yazı (Nice! vb.) her zincirde çıkar; ses: Nice en az 12 sn arayla ve yaklaşık her 3 fırsatta bir, Great en az 6 sn arayla,
// Amazing/Fantastic her zaman (aynısı 3 sn içinde tekrarlanmaz). Son söylenen her türlü övgü sesi sayılır.
let sonOvgu = { zaman: 0, asama: 0 };
function ovguSoyle(asama) {
  const simdi = Date.now();
  const gecen = simdi - sonOvgu.zaman;
  if (asama <= 2 && (gecen < 12000 || Math.random() > 0.35)) return;
  if (asama === 3 && gecen < 6000) return;
  if (asama >= 4 && asama <= sonOvgu.asama && gecen < 3000) return;
  sonOvgu = { zaman: simdi, asama };
  cal(OVGU_SES[asama]);
}
const IPUCU_SURE = 5000;
const GUC_SEVIYE = 5; // güçlendiriciler bu seviyeden itibaren açılır
const EK_HAMLE = 5; // kaybedince bir kez verilen ek hamle
const SENLIK_EN_FAZLA = 15;
const SENLIK_PUAN = 100; // kalan hamle başına; ölçüm araclar/senlik-olc.mjs, yıldız eşikleri kalan hamleyi 220 sayar (patlama + 100)
const SENLIK_FAZLA_PUAN = 200; // 15'ten sonraki her artan hamle (23 Aralık 2026, Murat onayladı: hızlı kazanan az yıldız alıyordu; araclar/yildiz-hizli-olc.mjs)
const BOT_ARA = 150; // bot denetim aralığı (ms)
// Gören oyuncu temposu: tahta durulduktan sonra 1,6-3,2 sn düşünüp oynar
const BOT_DUSUN_EN_AZ = 1600, BOT_DUSUN_EN_COK = 3200;

let sonKimlik = 0;
// Şenliği geçme (24 Aralık 2026, Murat): dokununca bekleyen bütün süreler ve animasyonlar bitmiş sayılır, sonrakiler beklemeden akar.
// Kurallar aynen işler: puan ve yıldız, izlenen şenlikteki gibi hesaplanır. Yalnız şenlikte açılır, sonuç kartında kapanır.
let hizli = false;
const bekleyenler = new Set();
const sureli = (kur, ms) =>
  new Promise((r) => {
    const bitti = () => {
      if (bekleyenler.delete(bitti)) r();
    };
    bekleyenler.add(bitti);
    kur(bitti);
    if (hizli) setTimeout(bitti, ms || 0);
  });
const hizlan = (v) => {
  hizli = v;
  efektSus(v);
  if (v) [...bekleyenler].forEach((f) => f());
};
const bekle = (ms) => sureli((bitti) => setTimeout(bitti, hizli ? 0 : ms));
const oynat = (anim) => sureli((bitti) => anim.start(() => bitti()), 16);
// Parçanın süren düşüşü: yenisi başlarken eskisi durur (geçerken geciken eski düşüş parçayı yanlış yere götürmesin)
const dususler = new WeakMap();
const anahtar = (r, c) => r * M.SUTUN + c;

// ---------- Ekran okuyucu adları ve duyurular (seçili dilde; anahtar Türkçe metin, oyun/dil.js) ----------
const sifat = (n) => (M.RENK_SIFAT[n] ? t(M.RENK_SIFAT[n]) : '');
const meyveAd = (tur) => (MEYVELER[tur] ? t(MEYVELER[tur].isim) : '');
const kucukAd = (tur) => ilkKucuk(meyveAd(tur));
const hucreSoz = (r, c) => t('{r}. satır {c}. sütun', { r: r + 1, c: c + 1 });
const yonSoz = (i) => t(M.FR_AD[i] || M.FR_AD[0]);
// Sayılı meyve: "3 çilek" (tekil/çoğul sözlükte)
const SAYILI_MEYVE = [K('{n} çilek'), K('{n} limon'), K('{n} üzüm'), K('{n} portakal'), K('{n} elma'), K('{n} erik')];
const sayiliMeyve = (n, tur) => (SAYILI_MEYVE[tur] ? t(SAYILI_MEYVE[tur], { n }) : String(n));
function yeniAd(p) {
  const e = p.ek || '';
  if (p.tur === M.DEV) {
    const b = M.dvBilgi(e);
    return t('Dev {meyve}, {n} vuruş kaldı', { meyve: kucukAd(b.tur), n: b.kat });
  }
  if (p.tur === M.CAN) return t('Çan');
  if (p.tur === M.SALYANGOZ) return t('Salyangoz');
  if (p.tur === M.KAZAN) return t('Kazan, {n} / {d} dolu', { n: M.kzDeger(e), d: M.KAZAN_DOLU });
  if (p.tur === M.VAGON) return t('Vagon');
  if (p.tur === M.BOYA) return t('{renk} boya kovası', { renk: sifat(M.byTur(e)) });
  if (p.tur === M.AYNA_T) return e === 'ayA' ? t('Ayna, sağa yatık') : t('Ayna, sola yatık');
  if (p.tur === M.SINCAP) return t('Sincap');
  if (p.tur === M.FINDIK) return t('Fındık');
  if (p.tur === M.HAYALET) return t('Görünmez hayalet');
  if (p.tur === M.KAVANOZ) return t('Bal kavanozu');
  if (p.tur === M.KAPALI) return t('Kapalı bölüm');
  if (p.tur === M.BASINC) return t('Basınç taşı');
  if (p.tur === M.POMPA) return t('Su pompası');
  if (p.tur === M.TIRTIL) return e === 'tr1' ? t('Koza') : t('Tırtıl');
  if (p.tur === M.MIKNATIS) {
    const b = M.mkBilgi(e);
    return t('{renk} mıknatıs, {n} / {d} dolu', { renk: sifat(b.tur), n: b.n, d: M.MIKNATIS_DOLU });
  }
  if (p.tur === M.KARINCA) return t('Karınca');
  if (p.tur === M.KOMUR) return p.kat >= 2 ? t('Kömür, 2 kat') : t('Çatlak kömür');
  if (p.tur === M.PARATONER) return M.ptDeger(e) ? t('Paratoner, {n} dolu', { n: M.ptDeger(e) }) : t('Paratoner, boş');
  if (p.tur === M.AYI) return t('Uykucu ayı');
  if (p.tur === M.ORUMCEK) return t('Örümcek');
  if (p.tur === M.KART) {
    const k = M.kartBilgi(e);
    return k.acik ? t('Açık kart, {resim}', { resim: t(M.KART_RESIM[k.resim]) }) : t('Kapalı kart');
  }
  if (p.tur === M.HAYVAN) {
    const b = M.cfBilgi(e);
    return t('{hayvan}, {meyve} seviyor, doymasına {n} kaldı', { hayvan: ilkBuyuk(t(M.HAYVAN_AD[b.tur])), meyve: kucukAd(b.tur), n: M.HAYVAN_DOY - b.n });
  }
  if (p.tur === M.FISEK) return t('Havai fişek');
  if (p.tur === M.LABUT) return t('Labut');
  if (p.tur === M.TOP) return t('Bowling topu');
  if (p.tur === M.EJDERHA) return t('Ejderha yavrusu');
  if (p.tur === M.BORU) return e === 'bry' ? t('Yatay boru') : t('Dikey boru');
  if (p.tur === M.FIDAN) {
    const n = Number(e.slice(2)) || 0;
    return n >= 3 ? t('Ağaç') : t('{ad}, ağaç olmasına {n} eşleşme kaldı', { ad: t(['Filiz', 'Fidan', 'Büyük fidan'][n]), n: 3 - n });
  }
  if (p.tur === M.FIRILDAK) return t('Fırıldak, {yon} bakıyor', { yon: yonSoz(Number(e.slice(2)) || 0) });
  if (p.tur === M.YILAN) return M.ylBilgi(e).k === 0 ? t('Yılanın başı') : t('Yılanın gövdesi');
  if (p.tur === M.KARADELIK) return t('Kara delik, büyüklüğü {n}', { n: M.kbDeger(e) });
  if (p.tur === M.MATRUSKA) return t(['', 'Küçük matruşka', 'Ortanca matruşka', 'Büyük matruşka'][Number(e.slice(2)) || 1]);
  if (p.tur === M.AMPUL) {
    const b = M.elBilgi(e);
    return t(b.k ? '{n}. devrenin ampulü, yandı' : '{n}. devrenin ampulü, sönük', { n: b.id + 1 });
  }
  if (p.tur === M.SAPKA) return t('Sihirli şapka');
  if (p.tur === M.BILARDO) return t('Bilardo topu');
  if (p.tur === M.RKAPI) {
    const b = M.rkBilgi(e);
    return t('{renk} kapı, {meyve} daha patlat', { renk: sifat(b.tur), meyve: sayiliMeyve(b.n, b.tur) });
  }
  if (p.tur === M.CAMUR) return t('Çamur');
  if (p.tur === M.TAVUK) return t('Tavuk');
  if (p.tur === M.KILIT) return t('Zincir kilidi');
  if (p.tur === M.SAKSAGAN) {
    const n = Number(e.slice(3)) || 0;
    return n ? t('Saksağan, {n} özel meyve çaldı', { n }) : t('Saksağan');
  }
  if (p.tur === M.DONDURMA) {
    const d = e.slice(2);
    return d ? t('Dondurma külahı, en üstte {renk} top, {n} top kaldı', { renk: sifat(Number(d[0])), n: d.length }) : t('Dondurma külahı');
  }
  if (p.tur === M.ROBOT) return t('Robot, {yon} bakıyor', { yon: yonSoz(Number(e.slice(2)) || 0) });
  if (p.tur === M.YUMAK) return t('Yün yumağı');
  if (p.tur === M.SAATBOMBA) return t('Saatli bomba, {n} hamle kaldı', { n: Number(e.slice(2)) || 0 });
  if (p.tur === M.YAPBOZ) return t('Yapboz parçası, {n}. sütuna ait', { n: Number(e.slice(2)) + 1 });
  if (p.tur === M.MUM) return e === 'mm1' ? t('Yanan mum') : t('Sönük mum');
  if (p.tur === M.MISIR) return t(['Mısır, soğuk', 'Mısır, ılık', 'Mısır, sıcak'][Number(e.slice(2)) || 0]);
  if (p.tur === M.PRIZMA) {
    const b = M.pzBit(e);
    const eksik = M.RENK_SIFAT.slice(0, M.prizmaRenkSayisi()).map((r) => t(r)).filter((_, i) => !(b & (1 << i)));
    return eksik.length ? t('Prizma, eksik renkler: {liste}', { liste: eksik.join(', ') }) : t('Prizma, bütün renkler tamam');
  }
  return null;
}
function ekOn(p, ad) {
  const e = p.ek || '';
  const k = ilkKucuk(ad);
  if (M.krMi(e)) return t('{renk} kristalli {ad}', { renk: sifat(Number(e.slice(2))), ad: k });
  if (M.kdMi(e)) return t('Kurdeleli {ad}', { ad: k });
  if (e === 'lav') return t('Lavlı {ad}', { ad: k });
  if (e === 'tas') return t('Taşlaşmış {ad}', { ad: k });
  if (e === 'hy1') return t('Hayalet {ad}', { ad: k });
  if (e === 'su') return t('Su altında {ad}', { ad: k });
  if (e === 'ag') return t('Ağlı {ad}', { ad: k });
  if (e === 'blk') return t('Balık, {ad}', { ad: k });
  if (e === 'ab') return t('Ateşböcekli {ad}', { ad: k });
  if (e === 'kos') return t('Köstebek çıktı, {ad}', { ad: k });
  if (e === 'kpk') return t('Köpüklü {ad}', { ad: k });
  if (e === 'ip') return t('İpli {ad}', { ad: k });
  if (e.startsWith('zn')) return t('Zincirli {ad}', { ad: k });
  return ad;
}
export function parcaAdi(p) {
  if (p && M.yeniTurMi(p.tur)) return yeniAd(p);
  if (p && p.ek && MEYVELER[p.tur]) return ilkBuyuk(ekOn(p, eskiParcaAdi(p)));
  return ilkBuyuk(eskiParcaAdi(p));
}
const OZEL_AD = { satir: K('{meyve} satır temizler'), sutun: K('{meyve} sütun temizler'), bomba: K('{meyve} bomba') };
function eskiParcaAdi(p) {
  if (!p || p.tur === M.DELIK) return t('Boş');
  if (p.tur === M.KASA) return p.kat >= 2 ? t('İki katlı kasa') : t('Kasa');
  if (M.ficiMi(p.tur)) return t(p.tur === M.FICI_ODUL ? 'Ödüllü fıçı, {n} kat' : 'Fıçı, {n} kat', { n: p.kat });
  if (p.tur === M.TOHUM) return t('Tohum');
  if (p.tur === M.CIVCIV) return t('Civciv');
  if (p.tur === M.ANAHTAR) return t('Anahtar');
  if (p.tur === M.BALON) return t('Balon');
  if (p.tur === M.FENER) return t('Sönük fener');
  if (p.tur === M.KOVAN) return t('Arı kovanı');
  if (p.tur === M.DOMINO) return p.dom === 'domd' ? t('Dikey domino') : t('Yatay domino');
  if (p.tur === M.KARTOPU) return t(['Küçük kartopu', 'Orta kartopu', 'Büyük kartopu'][Math.min(3, p.kt || 1) - 1]);
  if (p.tur === M.ISTIRIDYE) return p.ist ? t('Açık istiridye') : t('Kapalı istiridye');
  if (p.tur === M.KURBAGA) return t('Kurbağa, {n} meyve yedi, doymasına {k} kaldı', { n: p.kurb || 0, k: M.KURBAGA_DOY - (p.kurb || 0) });
  if (p.kafes) return t('Kafesli {meyve}', { meyve: kucukAd(p.tur) });
  if (p.tur === M.YUMURTA) return p.kat >= 2 ? t('Yumurta, 2 kat') : t('Çatlak yumurta');
  if (p.sis) return t('Sisli');
  if (p.buz) return t('Buzlu {meyve}', { meyve: kucukAd(p.tur) });
  if (p.sarmasik) return t('Sarmaşıklı {meyve}', { meyve: kucukAd(p.tur) });
  if (p.mantar) return t('Mantarlı {meyve}', { meyve: kucukAd(p.tur) });
  if (p.ozel === 'gokkusagi' || !MEYVELER[p.tur]) return t('Gökkuşağı');
  let ad = p.buk ? t('Bukalemun {meyve}', { meyve: kucukAd(p.tur) }) : meyveAd(p.tur);
  if (p.ozel && OZEL_AD[p.ozel]) ad = t(OZEL_AD[p.ozel], { meyve: ad });
  if (p.saat) ad = t('{ad}, saatli, {n} hamle', { ad, n: p.saat });
  return ad;
}

// Yeni kuralların duyuruları
function ekOlayMetni(o) {
  const h = o.hucre ? hucreSoz(o.hucre[0], o.hucre[1]) : '';
  if (o.tip === 'hayalet') return t('Hayaletler yer değiştirdi');
  if (o.tip === 'lavYay') return t('Lav yayıldı, {h}', { h });
  if (o.tip === 'sincap') return t('Sincap bir meyveyi fındığa çevirdi, {h}', { h });
  if (o.tip === 'vagon') return t('Tren ilerledi');
  if (o.tip === 'vagonVardi') return t('Vagon istasyona vardı!');
  if (o.tip === 'panayir') return o.sonuc === 'ozel' ? t('Panayır çarkı döndü: iki meyve özel meyve oldu!') : o.sonuc === 'buz' ? t('Panayır çarkı döndü: iki meyve buzlandı') : t('Panayır çarkı döndü: 300 puan!');
  if (o.tip === 'yildiz') return t('Kuyruklu yıldız {n}. sütuna düştü', { n: o.c + 1 });
  if (o.tip === 'isik') return t('Işık {n} buzu eritti', { n: o.n });
  if (o.tip === 'suYukseldi') return t('Su bir kare yükseldi');
  if (o.tip === 'suBekle') return t('Su {s}. satırda, {n} hamle sonra yükselecek', { s: o.satir + 1, n: o.kalan });
  if (o.tip === 'suBasti') return t('Su tahtayı bastı!');
  if (o.tip === 'tirtil') return t('Tırtıl bir kare indi');
  if (o.tip === 'yaprakYendi') return t('Tırtıl yaprağı yedi, bir hamle gitti');
  if (o.tip === 'miknatis') return t('Mıknatıs bir meyve yuttu, {n} / {d} dolu', { n: o.n, d: M.MIKNATIS_DOLU });
  if (o.tip === 'miknatisPatladi') return t('Mıknatıs doldu ve patladı!');
  if (o.tip === 'cekim') return t('Mıknatıs bir meyveyi çekti');
  if (o.tip === 'karinca') return t('Karıncalar ilerledi');
  if (o.tip === 'karincaVardi') return t('Karınca yuvaya vardı!');
  if (o.tip === 'simsek') return t('Şimşek çaktı, {h} kömür oldu', { h });
  if (o.tip === 'simsekParatoner') return t('Şimşek paratonere düştü, {n}. sütun temizlendi', { n: o.c + 1 });
  if (o.tip === 'ag') return t('Örümcek ağ ördü, {h}', { h });
  if (o.tip === 'kostebek') return t('Köstebek çıktı: {h}', { h });
  if (o.tip === 'agac') return t('Ağaç bir özel meyve döktü');
  if (o.tip === 'firildak') return t('Fırıldak döndü, artık {yon} bakıyor', { yon: yonSoz(o.yon) });
  if (o.tip === 'gunduz') return o.gunduz ? t('Gündüz oldu, güneş çiçekleri açtı') : t('Gece oldu, ay çiçekleri açtı');
  if (o.tip === 'hazineIpucu') return t('Hazine: {soz}', { soz: t(o.soz) });
  if (o.tip === 'kartCift') return t('İki {resim} kartı eşleşti!', { resim: t(M.KART_RESIM[o.resim]) });
  if (o.tip === 'kartKapandi') return t('{resim} kartı kapandı', { resim: ilkBuyuk(t(M.KART_RESIM[o.resim])) });
  if (o.tip === 'yanki') return o.n > 1 ? t('{n} yankı patladı', { n: o.n }) : t('Yankı patladı');
  if (o.tip === 'yilan') return t('Yılan ilerledi');
  if (o.tip === 'yilanUzadi') return t('Yılan bir meyve yedi, {n} parça oldu', { n: o.n });
  if (o.tip === 'tavuk') return t('Tavuklar kaçtı');
  if (o.tip === 'yumak') return t('Yumak yuvarlandı, ip sardı');
  if (o.tip === 'yapboz') return t('Yapboz parçası kendi sütununa doğru kaydı');
  if (o.tip === 'bombaUyari') return t('Dikkat, {h} bomba {n} hamle sonra patlayacak', { h, n: o.n });
  if (o.tip === 'bombaPatladi') return t('Bomba patladı, çevresi taşa döndü');
  if (o.tip === 'goktasiIsaret') return t('Göktaşı geliyor: {h}, iki hamle içinde orada eşleşme yap', { h });
  if (o.tip === 'goktasiDustu') return t('Göktaşı düştü, kare taşa döndü');
  if (o.tip === 'mumSondu') return t('Rüzgâr bir mumu söndürdü, {h}', { h });
  if (o.tip === 'yasak') return t('Yasak renk artık {meyve}', { meyve: kucukAd(o.tur) });
  if (o.tip === 'saksagan') return t('Saksağan {h} özel {meyve} meyvesini çaldı', { h, meyve: kucukAd(o.tur) });
  if (o.tip === 'batti') return t('{n} meyve bataklığa battı, çamur oldu', { n: o.n });
  if (o.tip === 'karadelik') return o.n > 1 ? t('{n} kara delik büyüdü', { n: o.n }) : t('Kara delik büyüdü');
  return '';
}

// Taşıyıcı bant satırı (rüzgâr) ve öteki kare özellikleri: hücre etiketine ek
function bantYaziKur(seviye) {
  return (r, c) => {
    const b = (seviye.bant || []).find((x) => x.satir === r);
    let y = b ? ', ' + t(b.yon > 0 ? 'rüzgâr sağa' : 'rüzgâr sola') : '';
    if ((seviye.carklar || []).some(([a, d]) => r >= a && r <= a + 1 && c >= d && c <= d + 1)) y += ', ' + t('değirmen çarkı');
    if ((seviye.bulutlar || []).includes(c) && r === 0) y += ', ' + t('üstünde yağmur bulutu');
    if (seviye.ray != null && r === seviye.ray) y += ', ' + t('tren rayı');
    if (seviye.terazi) y += ', ' + t(c < 4 ? 'sol kefe' : 'sağ kefe');
    if (M.pistMi(r, c)) y += ', ' + t('buz pisti');
    (seviye.portallar || []).forEach((pp, i) => pp.forEach(([a, b]) => { if (a === r && b === c) y += ', ' + t('{n}. ışınlanma kapısı', { n: i + 1 }); }));
    if ((seviye.oltalar || []).includes(c) && r === 0) y += ', ' + t('olta sütunu');
    if (seviye.yol) {
      const i = seviye.yol.findIndex(([a, b]) => a === r && b === c);
      if (i === seviye.yol.length - 1) y += ', ' + t('karınca yuvası');
      else if (i >= 0) y += ', ' + t('karınca yolu');
    }
    if (r === 0 && (seviye.selale || []).some(([a]) => a === c)) y += ', ' + t('şelale: {meyve} düşer', { meyve: kucukAd(seviye.selale.find(([a]) => a === c)[1]) });
    (seviye.kapilar || []).forEach((k, i) => {
      if (k.giris[0] === r && k.giris[1] === c) y += ', ' + t('{n}. akıntı kapısı girişi, meyveler {s}. sütuna akar', { n: i + 1, s: k.cikis[1] + 1 });
      if (k.cikis[0] === r && k.cikis[1] === c) y += ', ' + t('{n}. akıntı kapısı çıkışı', { n: i + 1 });
    });
    return y;
  };
}

// Çitli kenarlar: hücre etiketinin sonuna
function citYazi(z, r, c) {
  if (!z) return '';
  const y = [];
  if (r > 0 && M.citArasi(z, [r - 1, c], [r, c])) y.push(t('üstünde'));
  if (r < M.SATIR - 1 && M.citArasi(z, [r, c], [r + 1, c])) y.push(t('altında'));
  if (c > 0 && M.citArasi(z, [r, c - 1], [r, c])) y.push(t('solunda'));
  if (c < M.SUTUN - 1 && M.citArasi(z, [r, c], [r, c + 1])) y.push(t('sağında'));
  return y.length ? ', ' + t('{yerler} çit', { yerler: y.join(', ') }) : '';
}

// Kar varsa durum başa gelir: "Karlı çilek", "İki kat karlı tohum"
const OK_AD = [K('Yukarı oklu {ad}'), K('Sağa oklu {ad}'), K('Aşağı oklu {ad}'), K('Sola oklu {ad}')];
function karliAd(kat, adB) {
  if (!kat) return adB;
  const ad = ilkKucuk(adB);
  let s;
  if (kat === M.BAL) s = t('Ballı {ad}', { ad });
  else if (kat === M.KUM) s = t('Kumlu {ad}', { ad });
  else if (kat === M.KURU) s = t('Kuru toprakta {ad}', { ad });
  else if (kat === M.TOZ) s = t('Yıldız tozlu {ad}', { ad });
  else if (M.notaMi(kat)) s = t('{n}. nota karosunda {ad}', { n: kat - M.NOTA + 1, ad });
  else if (kat === M.HAZINE) return adB;
  else if (M.okMu(kat)) s = t(OK_AD[kat - M.OKZ], { ad });
  else if (kat === M.GOKTAS) s = t('Göktaşı düşecek: {ad}', { ad });
  else if (kat === M.BATAK) s = t('Bataklıkta {ad}', { ad });
  else if (M.harfMi(kat)) s = t('{harf} harfli {ad}', { harf: kelime()[kat - M.HARF] || '', ad });
  else if (kat === M.KUMSAAT) s = t('Kum saatli {ad}', { ad });
  else if (M.citMi(kat)) return adB;
  else if (kat === M.RECEL) s = t('Reçelli {ad}', { ad });
  else if (kat === M.YANKI1 || kat === M.YANKI2) return t('{ad}, yankı {n} hamle sonra patlayacak', { ad: adB, n: kat === M.YANKI1 ? 1 : 2 });
  else if (kat === M.YUVA) s = t('Köstebek yuvasında {ad}', { ad });
  else if (kat === M.GUNES) s = t(M.gunduzMu() ? 'Güneş çiçeğinde {ad}' : 'Güneş çiçeğinde, kapalı, {ad}', { ad });
  else if (kat === M.AY) s = t(M.gunduzMu() ? 'Ay çiçeğinde, kapalı, {ad}' : 'Ay çiçeğinde {ad}', { ad });
  else if (M.kayaMi(kat)) s = t(kat === M.KAYA2 ? 'İki kat taşta {ad}' : 'Taşta {ad}', { ad });
  else if (M.mozaikMi(kat)) s = t('{renk} karoda {ad}', { renk: sifat(kat - M.MOZAIK), ad });
  else if (M.cicekMi(kat)) s = t('{meyve} çiçeğinde {ad}', { meyve: kucukAd(kat - M.CICEK), ad });
  else s = t(kat >= 2 ? 'İki kat karlı {ad}' : 'Karlı {ad}', { ad });
  return ilkBuyuk(s);
}

function ilkCumle(m) {
  const i = m.search(/[.!?](\s|$)/);
  return i > 0 ? m.slice(0, i + 1) : m;
}

// Sipariş (Hasat Pazarı) yardımcıları
const OZEL_SIPARIS = { cizgili: { ad: K('{n} çizgili meyve'), simge: '〰️' }, bomba: { ad: K('{n} bomba'), simge: '💣' }, gokkusagi: { ad: K('{n} gökkuşağı'), simge: '🌈' } };
function siparisAdi(s, n) {
  if (s.ozel) return t(OZEL_SIPARIS[s.ozel].ad, { n });
  return sayiliMeyve(n, s.tur);
}
function SiparisSimge({ s, boy }) {
  if (s.ozel && RESIMLI_ARAYUZ) {
    const r = { cizgili: MEYVELER[0].satir, bomba: OZEL_RESIM.halka, gokkusagi: OZEL_RESIM.gokkusagi }[s.ozel];
    return (
      <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center' }}>
        {s.ozel === 'bomba' && <Image source={MEYVELER[3].resim} style={{ position: 'absolute', width: boy * 0.72, height: boy * 0.72 }} resizeMode="contain" fadeDuration={0} />}
        <Image source={r} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />
      </View>
    );
  }
  if (s.ozel) return <Text style={{ fontSize: boy * 0.8, lineHeight: boy, width: boy, textAlign: 'center' }}>{OZEL_SIPARIS[s.ozel].simge}</Text>;
  return <Image source={MEYVELER[s.tur].resim} style={{ width: boy, height: boy }} resizeMode="contain" />;
}

// Yeni bölümlerin hedefleri tek tabloda: hedef anlatımı, kalan, olay duyurusu ve simge
// kalanAnahtar: yayılabilen engeller için tahtada kalan sayısı (toplanan[k + 'Kalan'])
const EK_HEDEF = [
  { k: 'dev', hedef: (n) => t('{n} dev meyveyi kır (yanında eşleşme yap, {k} vuruşta kırılır)', { n, k: M.DEV_KAT }), ad: K('dev meyve'), olay: (n) => (n > 1 ? t('{n} dev meyve kırıldı!', { n }) : t('Dev meyve kırıldı!')), Ikon: DevIkon },
  { k: 'kurdele', hedef: (n) => t('{n} kurdeleli meyveyi patlat (biri patlayınca eşi de patlar)', { n }), ad: K('kurdeleli meyve'), olay: (n) => t('{n} kurdeleli meyve patladı', { n }), Ikon: KurdeleIkon },
  { k: 'kristal', hedef: (n) => t('{n} kristali kır (yalnız kendi rengindeki eşleşme kırar)', { n }), ad: K('kristal'), olay: (n) => t('{n} kristal kırıldı', { n }), Ikon: KristalIkon },
  { k: 'can', hedef: (n) => t('{n} çanı çaldır (yanında eşleşme yap)', { n }), ad: K('çan'), olay: (n) => (n > 1 ? t('{n} çan çaldı', { n }) : t('Çan çaldı')), Ikon: CanIkon },
  { k: 'toprak', kalanAnahtar: true, hedef: () => t('bütün kuru toprağı sula (bulutlu sütunlarda eşleşme yap)'), ad: K('kuru toprak'), olay: (n) => t('Yağmur yağdı, {n} toprak sulandı', { n }), Ikon: ToprakIkon },
  { k: 'salyangoz', hedef: (n) => t('{n} salyangozu sağ kenara ulaştır (yanında eşleşme yap)', { n }), ad: K('salyangoz'), olay: (n) => (n > 1 ? t('{n} salyangoz bitişe vardı', { n }) : t('Salyangoz bitişe vardı!')), Ikon: SalyangozIkon },
  { k: 'kazan', hedef: (n) => t('kazanı {n} kez doldur (yanında eşleşme yap)', { n }), ad: K('kazan dolumu'), olay: (n) => t('Kazan doldu, özel meyveler saçtı!'), Ikon: KazanIkon },
  { k: 'vagon', hedef: (n) => t('{n} vagonu istasyona ulaştır (önündeki engelleri temizle)', { n }), ad: K('vagon'), olay: (n) => t('Vagon istasyona vardı!'), Ikon: VagonIkon },
  { k: 'lav', kalanAnahtar: true, hedef: () => t('bütün lavı ve taşı temizle'), ad: K('lav'), olay: (n) => t('{n} lav soğudu ya da kırıldı', { n }), Ikon: LavIkon },
  { k: 'hayalet', hedef: (n) => t('{n} hayalet meyveyi patlat (yalnız görünürken eşleşir)', { n }), ad: K('hayalet'), olay: (n) => t('{n} hayalet patladı', { n }), Ikon: HayaletIkon },
  { k: 'boya', hedef: (n) => t('{n} boya kovasını patlat (yanında eşleşme yap)', { n }), ad: K('boya kovası'), olay: (n) => t('Boya kovası patladı, çevre boyandı!'), Ikon: BoyaIkon },
  { k: 'findik', hedef: (n) => t('{n} fındığı en alta indir', { n }), ad: K('fındık'), olay: (n) => (n > 1 ? t('{n} fındık toplandı', { n }) : t('Fındık toplandı')), Ikon: FindikIkon },
  { k: 'toz', hedef: (n) => t('{n} yıldız tozunu topla', { n }), ad: K('yıldız tozu'), olay: (n) => t('{n} yıldız tozu toplandı', { n }), Ikon: TozIkon },
  { k: 'sol', hedef: (n) => t('sol kefede {n} meyve patlat', { n }), ad: K('sol kefe'), olay: () => '', Ikon: SolIkon },
  { k: 'sag', hedef: (n) => t('sağ kefede {n} meyve patlat', { n }), ad: K('sağ kefe'), olay: () => '', Ikon: SagIkon },
  { k: 'sandik', kalanAnahtar: true, hedef: (n) => t('kumun altındaki {n} sandığı bul (kumlu karelerde eşleşme yap)', { n }), ad: K('sandık'), olay: (n) => (n > 1 ? t('{n} sandık bulundu!', { n }) : t('Sandık bulundu!')), Ikon: SandikIkon },
  { k: 'un', hedef: (n) => t('{n} çuval un topla (değirmen çarkının üstündeki meyveleri patlat)', { n }), ad: K('çuval un'), olay: (n) => t('{n} çuval un', { n }), Ikon: UnIkon },
  { k: 'istiridye', hedef: (n) => t('{n} istiridyeden inci al (açıkken yanında eşleşme yap)', { n }), ad: K('istiridye'), olay: (n) => (n > 1 ? t('{n} inci alındı', { n }) : t('İnci alındı')), Ikon: IstiridyeIkon },
  { k: 'kartopu', hedef: (n) => t('{n} kartopunu en alta yuvarla', { n }), ad: K('kartopu'), olay: (n) => (n > 1 ? t('{n} kartopu patladı', { n }) : t('Kartopu patladı')), Ikon: KartopuIkon },
  { k: 'domino', hedef: (n) => t('{n} dominoyu devir', { n }), ad: K('domino'), olay: (n) => t('{n} domino devrildi', { n }), Ikon: DominoIkon },
  { k: 'fener', hedef: (n) => t('{n} feneri özel meyveyle yak', { n }), ad: K('fener'), olay: (n) => (n > 1 ? t('{n} fener yandı', { n }) : t('Fener yandı')), Ikon: FenerIkon },
  { k: 'kurbaga', hedef: (n) => t('{n} kurbağayı doyur (her biri {k} meyve yiyince doyar)', { n, k: M.KURBAGA_DOY }), ad: K('kurbağa'), olay: (n) => (n > 1 ? t('{n} kurbağa doydu', { n }) : t('Kurbağa doydu')), Ikon: KurbagaIkon },
  { k: 'bal', kalanAnahtar: true, hedef: () => t('bütün bal lekelerini temizle'), ad: K('bal'), olay: (n) => t('{n} bal temizlendi', { n }), Ikon: BalIkon },
  { k: 'balon', hedef: (n) => t('{n} balonu en üste çıkarıp uçur', { n }), ad: K('balon'), olay: (n) => (n > 1 ? t('{n} balon uçtu', { n }) : t('Balon uçtu')), Ikon: BalonIkon },
  { k: 'bukalemun', hedef: (n) => t('{n} bukalemun meyveyi patlat', { n }), ad: K('bukalemun'), olay: (n) => t('{n} bukalemun patladı', { n }), Ikon: BukalemunIkon },
  { k: 'kafes', hedef: (n) => t('anahtarı en alta indirip {n} kafesi aç', { n }), ad: K('kafes'), olay: (n) => t('Anahtar geldi, {n} kafes açıldı', { n }), Ikon: KafesIkon },
  { k: 'civciv', hedef: (n) => t('{n} yumurtayı kır, civcivleri en alta indir', { n }), ad: K('civciv'), olay: (n) => (n > 1 ? t('{n} civciv yuvaya uçtu', { n }) : t('Civciv yuvaya uçtu')), Ikon: CivcivIkon },
  { k: 'mantar', kalanAnahtar: true, hedef: () => t('bütün mantarları temizle'), ad: K('mantar'), olay: (n) => t('{n} mantar temizlendi', { n }), Ikon: MantarIkon },
  { k: 'saat', hedef: (n) => t('{n} saatli meyveyi süresi dolmadan patlat', { n }), ad: K('saatli meyve'), olay: (n) => t('{n} saatli meyve patladı', { n }), Ikon: SaatIkon },
  { k: 'cicek', hedef: (n) => t('{n} çiçeği tozlat', { n }), ad: K('çiçek'), olay: (n) => t('{n} çiçek tozlandı', { n }), Ikon: CicekIkon },
  { k: 'pompa', hedef: (n) => t('pompayı {n} kez çalıştır (yanında eşleşme yap); su üstten ikinci satıra ulaşmasın', { n }), ad: K('pompa'), olay: (n) => t('Pompa çalıştı, su boşaldı'), Ikon: PompaIkon },
  { k: 'kelebek', hedef: (n) => t('{n} tırtılı kelebeğe çevir (yanında iki kez eşleşme yap)', { n }), ad: K('kelebek'), olay: (n) => (n > 1 ? t('{n} kelebek uçtu', { n }) : t('Kelebek uçtu!')), Ikon: KelebekIkon },
  { k: 'kapi', hedef: (n) => t('{n} basınç taşını çökert, kapalı bölümleri aç', { n }), ad: K('basınç taşı'), olay: (n) => t('Gizli kapı açıldı!'), Ikon: KapiIkon },
  { k: 'mozaik', hedef: (n) => t('{n} mozaik karoyu boya (karonun rengindeki meyveyi üstünde ya da yanında eşleştir)', { n }), ad: K('karo'), olay: (n) => t('{n} karo boyandı', { n }), Ikon: MozaikIkon },
  { k: 'miknatis', hedef: (n) => t('{n} mıknatısı doldur ({k} dolumda patlar)', { n, k: M.MIKNATIS_DOLU }), ad: K('mıknatıs'), olay: (n) => t('Mıknatıs patladı!'), Ikon: MiknatisIkon },
  { k: 'kaya', hedef: (n) => t('{n} kat taşı aşındır (taşın üstündeki meyveleri patlat)', { n }), ad: K('taş'), olay: (n) => t('{n} kat taş aşındı', { n }), Ikon: KayaIkon },
  { k: 'karinca', hedef: (n) => t('{n} karıncayı yuvaya ulaştır (yollarındaki engelleri temizle)', { n }), ad: K('karınca'), olay: (n) => t('Karınca yuvaya vardı!'), Ikon: KarincaIkon },
  { k: 'komur', hedef: (n) => t('{n} kömürü kır (yanında iki kez eşleşme yap)', { n }), ad: K('kömür'), olay: (n) => t('{n} kömür kırıldı', { n }), Ikon: KomurIkon },
  { k: 'ag', kalanAnahtar: true, hedef: () => t('bütün örümcek ağlarını yırt (yanında eşleşme yap)'), ad: K('ağ'), olay: (n) => t('{n} ağ yırtıldı', { n }), Ikon: AgIkon },
  { k: 'orumcek', hedef: (n) => t('{n} örümceği kaçır (yanında eşleşme yap)', { n }), ad: K('örümcek'), olay: (n) => t('Örümcek kaçtı!'), Ikon: OrumcekIkon },
  { k: 'nota', hedef: (n) => t('{n} notayı sırayla çal (nota karolarında önce 1, sonra 2, 3, 4 numarada meyve patlat)', { n }), ad: K('nota'), olay: (n) => (n > 1 ? t('{n} nota çaldı', { n }) : t('Nota çaldı')), Ikon: NotaIkon },
  { k: 'hazine', hedef: (n) => t('{n} gizli hazineyi bul (sıcak dendikçe yaklaşıyorsun)', { n }), ad: K('hazine'), olay: (n) => t('Hazine bulundu!'), Ikon: HazineIkon },
  { k: 'kostebek', hedef: (n) => t('{n} köstebek yakala (çıktığı yerde yanında eşleşme yap)', { n }), ad: K('köstebek'), olay: (n) => t('Köstebek yakalandı!'), Ikon: KostebekIkon },
  { k: 'boru', hedef: (n) => t('{n} boru hattını bağla (bir sıradaki bütün borular yatay olsun)', { n }), ad: K('boru hattı'), olay: (n) => t('Su aktı, sıra temizlendi!'), Ikon: BoruIkon },
  { k: 'agac', hedef: (n) => t('{n} filizi ağaca dönüştür (yanında üç kez eşleşme yap)', { n }), ad: K('ağaç'), olay: (n) => t('Filiz ağaç oldu!'), Ikon: AgacIkon },
  { k: 'firildak', hedef: (n) => t('fırıldağı {n} kez çalıştır (yanında eşleşme yap)', { n }), ad: K('fırıldak'), olay: (n) => t('Fırıldak sırayı temizledi'), Ikon: FirildakIkon },
  { k: 'gunes', hedef: (n) => t('gündüz {n} güneş çiçeği topla', { n }), ad: K('güneş çiçeği'), olay: (n) => t('{n} güneş çiçeği toplandı', { n }), Ikon: GunesIkon },
  { k: 'ay', hedef: (n) => t('gece {n} ay çiçeği topla', { n }), ad: K('ay çiçeği'), olay: (n) => t('{n} ay çiçeği toplandı', { n }), Ikon: AyIkon },
  { k: 'kart', hedef: (n) => t('{n} çift kartı eşleştir (kartın yanında eşleşme yap, açılsın; aynı resimli iki kart açık kalınca toplanır)', { n }), ad: K('kart çifti'), olay: (n) => t('Kart çifti toplandı!'), Ikon: KartIkon },
  { k: 'hayvan', hedef: (n) => t('{n} hayvanı doyur (yanında sevdiği meyveyi iki kez eşleştir)', { n }), ad: K('hayvan'), olay: (n) => t('Hayvan doydu!'), Ikon: HayvanIkon },
  { k: 'recel', kalanAnahtar: true, hedef: () => t('bütün tahtayı reçelle (reçelli kareye değen eşleşme reçeli yayar)'), ad: K('reçelsiz kare'), olay: (n) => t('{n} kare reçellendi', { n }), Ikon: RecelIkon },
  { k: 'fisek', hedef: (n) => t('{n} havai fişeği ateşle (yanında eşleşme yap)', { n }), ad: K('havai fişek'), olay: (n) => t('Havai fişek patladı!'), Ikon: FisekIkon },
  { k: 'balik', hedef: (n) => t('{n} balık tut (balık olta sütunundayken yanında eşleşme yap)', { n }), ad: K('balık'), olay: (n) => t('Balık tutuldu!'), Ikon: BalikIkon },
  { k: 'labut', hedef: (n) => t('{n} labutu devir (topun ya da labutun yanında eşleşme yap)', { n }), ad: K('labut'), olay: (n) => t('{n} labut devrildi', { n }), Ikon: LabutIkon },
  { k: 'yilan', hedef: (n) => t('{n} yılanı kaçır (yanında eşleşme yap, kuyruğu kısalsın)', { n }), ad: K('yılan'), olay: (n) => t('Yılan kaçtı!'), Ikon: YilanIkon },
  { k: 'karadelik', hedef: (n) => t('{n} kara deliği kapat (yanında eşleşme yap, özel meyve iki kat küçültür)', { n }), ad: K('kara delik'), olay: (n) => t('Kara delik kapandı!'), Ikon: KaraDelikIkon },
  { k: 'matruska', hedef: (n) => t('{n} matruşkanın hepsini aç (yanında üç kez eşleşme yap)', { n }), ad: K('matruşka'), olay: (n) => t('En küçük matruşka açıldı, özel meyve çıktı!'), Ikon: MatruskaIkon },
  { k: 'devre', hedef: (n) => t('{n} devreyi yak (devredeki her ampulün yanında eşleşme yap)', { n }), ad: K('devre'), olay: (n) => t('Devre yandı!'), Ikon: DevreIkon },
  { k: 'sihir', hedef: (n) => t('sihirli şapkayı {n} kez çalıştır (yanında eşleşme yap)', { n }), ad: K('şapka numarası'), olay: (n) => '', Ikon: SihirIkon },
  { k: 'cit', hedef: (n) => t('{n} çiti kır (çitin yanında eşleşme yap)', { n }), ad: K('çit'), olay: (n) => t('{n} çit kırıldı', { n }), Ikon: CitIkon },
  { k: 'prizma', hedef: (n) => t('{n} prizmayı yak (yanında her renkten eşleşme yap)', { n }), ad: K('prizma'), olay: (n) => t('Prizma ışığı gökkuşağına böldü!'), Ikon: PrizmaIkon },
  { k: 'bilardo', hedef: (n) => t('{n} bilardo topunu yuvarla (yanında eşleşme yap)', { n }), ad: K('bilardo topu'), olay: (n) => t('Bilardo topu yuvarlandı!'), Ikon: BilardoIkon },
  { k: 'kopuk', hedef: (n) => t('{n} köpüklü meyveyi patlat (köpük yanındaki köpüklülere sıçrar)', { n }), ad: K('köpük'), olay: (n) => t('{n} köpük patladı', { n }), Ikon: KopukIkon },
  { k: 'renkkapi', hedef: (n) => t('{n} renkli kapıyı aç (kapının renginden meyve patlat)', { n }), ad: K('renkli kapı'), olay: (n) => t('Renkli kapı açıldı!'), Ikon: RenkKapiIkon },
  { k: 'bataklik', hedef: (n) => t('{n} bataklık karesini kurut (üstünde ya da yanında eşleşme yap)', { n }), ad: K('bataklık'), olay: (n) => t('{n} bataklık kurudu', { n }), Ikon: BataklikIkon },
  { k: 'tavuk', hedef: (n) => t('{n} tavuğu yakala (yanında eşleşme yap)', { n }), ad: K('tavuk'), olay: (n) => t('Tavuk yakalandı!'), Ikon: TavukIkon },
  { k: 'zincir', hedef: (n) => t('{n} zinciri çöz (kilidin yanında eşleşme yap)', { n }), ad: K('zincir'), olay: (n) => t('Zincir çözüldü!'), Ikon: ZincirIkon },
  { k: 'saksagan', hedef: (n) => t('{n} saksağanı kaçır (yanında eşleşme yap)', { n }), ad: K('saksağan'), olay: (n) => t('Saksağan kaçtı!'), Ikon: SaksaganIkon },
  { k: 'misir', hedef: (n) => t('{n} mısırı patlat (yanında üç kez eşleşme yap)', { n }), ad: K('mısır'), olay: (n) => (n > 1 ? t('{n} mısır patladı', { n }) : t('Mısır patladı!')), Ikon: MisirIkon },
  { k: 'kelime', hedef: (n) => t('{k} kelimesinin harflerini sırayla patlat', { k: kelime() }), ad: K('harf'), olay: (n) => '', Ikon: KelimeIkon },
  { k: 'dondurma', hedef: (n) => t('{n} dondurma külahını bitir (yanında en üstteki topun renginde eşleşme yap)', { n }), ad: K('dondurma'), olay: (n) => t('Dondurma külahı bitti!'), Ikon: DondurmaIkon },
  { k: 'ok', hedef: (n) => t('{n} oku kır (okun karesinde ya da yanında eşleşme yap)', { n }), ad: K('ok'), olay: (n) => t('{n} ok kırıldı', { n }), Ikon: OkIkon },
  { k: 'yumak', hedef: (n) => t('{n} yün yumağını yakala (yanında eşleşme yap)', { n }), ad: K('yumak'), olay: (n) => t('Yumak yakalandı!'), Ikon: YumakIkon },
  { k: 'saatbomba', hedef: (n) => t('{n} saatli bombanın fitilini söndür (patlamadan yanında eşleşme yap)', { n }), ad: K('bomba'), olay: (n) => t('Bombanın fitili söndü!'), Ikon: SaatBombaIkon },
  { k: 'yapboz', hedef: (n) => t('{n} yapboz parçasını kendi sütununun dibine indir', { n }), ad: K('yapboz parçası'), olay: (n) => t('Yapboz parçası yerine oturdu!'), Ikon: YapbozIkon },
  { k: 'goktasi', hedef: (n) => t('{n} göktaşını kristale çevir (işaretli karede zamanında eşleşme yap)', { n }), ad: K('göktaşı'), olay: (n) => t('Göktaşı kristale döndü!'), Ikon: GoktasiIkon },
  { k: 'mum', hedef: () => t('bütün mumları aynı anda yak (yanında eşleşme yap)'), ad: K('mum'), olay: () => t('Bütün mumlar yandı!'), Ikon: MumIkon },
  { k: 'kavanoz', hedef: (n) => t('{n} bal kavanozunu en alta, ayıya indir', { n }), ad: K('bal kavanozu'), olay: (n) => (n > 1 ? t('{n} kavanoz ayıya ulaştı', { n }) : t('Kavanoz ayıya ulaştı')), Ikon: KavanozIkon },
];

// Hedefin kısa anlatımı ("10 çilek topla", "1500 puana ulaş")
export function hedefMetni(seviye) {
  const h = seviye.hedef;
  if (h.puan) return t('{n} puana ulaş', { n: h.puan });
  const parca = [];
  if (h.buz) parca.push(t('{n} buzu kır', { n: h.buz }));
  if (h.kasa) parca.push(t('{n} kasayı kır', { n: h.kasa }));
  if (h.fici) parca.push(t('{n} fıçıyı kır', { n: h.fici }));
  if (h.kar) parca.push(t('{n} kat karı erit', { n: h.kar }));
  if (h.tohum) parca.push(t('{n} tohumu en alta indir', { n: h.tohum }));
  if (h.sarmasik) parca.push(t('bütün sarmaşıkları kes'));
  if (h.sis) parca.push(t('{n} sisi dağıt', { n: h.sis }));
  for (const e of EK_HEDEF) if (h[e.k]) parca.push(e.hedef(h[e.k]));
  if (h.siparis) parca.push(t('{n} müşterinin siparişini sırayla hazırla. İlk sipariş: {ilk}', { n: h.siparis, ilk: siparisAdi(seviye.siparisler[0], seviye.siparisler[0].n) }));
  const p = Object.entries(h.topla || {}).map(([tur, n]) => sayiliMeyve(n, Number(tur)));
  if (p.length) parca.push(t('{liste} topla', { liste: liste(p) }));
  return ilkBuyuk(liste(parca));
}

// Kalan hedef ("7 çilek kaldı, elma tamam"); kalıp dilden bağımsız: "{ad}: {n} kaldı" (Türkçede "{n} {ad} kaldı")
const kalanSoz = (ad, k) => (k ? t('{ad}: {n} kaldı', { ad, n: k }) : t('{ad} tamam', { ad }));
function kalanMetni(seviye, toplanan, puan) {
  const h = seviye.hedef;
  if (h.puan) return puan >= h.puan ? t('Puan hedefi tamam') : t('{n} puan kaldı', { n: h.puan - puan });
  const l = [];
  if (h.buz) l.push(kalanSoz(t('buz'), Math.max(0, h.buz - (toplanan.buz || 0))));
  if (h.kasa) l.push(kalanSoz(t('kasa'), Math.max(0, h.kasa - (toplanan.kasa || 0))));
  if (h.fici) l.push(kalanSoz(t('fıçı'), Math.max(0, h.fici - (toplanan.fici || 0))));
  if (h.kar) l.push(kalanSoz(t('kar'), Math.max(0, h.kar - (toplanan.kar || 0))));
  if (h.sarmasik) l.push(kalanSoz(t('sarmaşık'), toplanan.sarmasikKalan == null ? h.sarmasik : toplanan.sarmasikKalan));
  if (h.sis) l.push(kalanSoz(t('sis'), Math.max(0, h.sis - (toplanan.sis || 0))));
  if (h.tohum) l.push(kalanSoz(t('tohum'), Math.max(0, h.tohum - (toplanan.tohum || 0))));
  if (h.siparis) {
    const yapilan = toplanan.siparis || 0;
    const s = seviye.siparisler[yapilan];
    l.push(s ? t('{n}. sipariş: {kalan} kaldı', { n: yapilan + 1, kalan: siparisAdi(s, Math.max(0, s.n - (toplanan.siparisAdim || 0))) }) : t('siparişler tamam'));
  }
  for (const e of EK_HEDEF)
    if (h[e.k]) {
      const k = e.kalanAnahtar ? (toplanan[e.k + 'Kalan'] == null ? h[e.k] : toplanan[e.k + 'Kalan']) : Math.max(0, h[e.k] - (toplanan[e.k] || 0));
      l.push(kalanSoz(t(e.ad), k));
    }
  for (const [tur, n] of Object.entries(h.topla || {})) l.push(kalanSoz(kucukAd(Number(tur)), Math.max(0, n - (toplanan[tur] || 0))));
  return l.join(', ');
}

export default function Oyun({ seviye, enIyi, sonrakiVar, bitince, geri, sonraki, tekrar, bot = false, botDegistir, guc = {}, gucHarca: gucHarcaDis, bolumOdulVar = false, geriAd = t('Ana ekran'), geriSimge = 'ev', basladi, denemeIstek, seri = null, basAcik = false, takildi = false, devam = null, yarimKaydet, cikisKaybi = null, geriTusu = null, sandik = null, hemen = null }) {
  let karanlikEngel = null;
  // Giriş kartındaki tanıtım: yeni mekanik (TANITIM) ya da seviyenin kendi tanıtımı (çift / şenlik bölümünün ilk seviyesi)
  const tanitim = tanitimAl(seviye);
  const gucKullanildi = useRef(false);
  const kazanKalan = useRef(null);
  const gucHarca = (ad) => {
    gucKullanildi.current = true;
    gucHarcaDis && gucHarcaDis(ad);
  };
  const ek = useSafeAreaInsets();
  const { width: EG, height: EY } = useWindowDimensions();
  // Üst kutular + bot düğmesi + güçlendirici rafı sığsın: kısa ekranda (iPhone SE, 640'lık Android) raf ve sayıları ekranın altında kalıyordu (24 Aralık 2026)
  const kalanBoy = EY - ek.top - ek.bottom - (EY < 720 ? 198 : 220) - (BOT_GORUNUR ? 32 : 0) - (seviye.no >= GUC_SEVIYE ? 78 : 0);
  const TAHTA = Math.floor(Math.max(240, Math.min(EG - 20, EY * 0.58, 560, kalanBoy)));
  const H = TAHTA / M.SUTUN;

  const [, setSurum] = useState(0);
  const yenile = useCallback(() => setSurum((s) => s + 1), []);
  const [asama, setAsama] = useState(devam ? 'oyun' : 'giris'); // giris | oyun | senlik | sonuc (yarım kayıttan devamda doğrudan oyun)
  const [durakli, setDurakli] = useState(false);
  // Boş güçlendiriciye basınca rafın üstünde kısa yazı
  const [gucNotu, setGucNotu] = useState(null);
  const gucNotuZaman = useRef(null);
  useEffect(() => () => clearTimeout(gucNotuZaman.current), []);
  // Bölüm sonu ödülünün başlangıç güçlendiricisi (App seviyeBitti ile aynı kural)
  const basOdul = seviye.no >= BAS_SEVIYE ? ((seviye.no / 10) % 2 ? 'basCizgili' : 'basBomba') : null;
  const [puan, setPuan] = useState(devam ? devam.puan : 0);
  const [hamle, setHamle] = useState(devam ? devam.hamle : seviye.hamle);
  const [toplanan, setToplanan] = useState(devam ? devam.toplanan : {});
  const [secili, setSecili] = useState(null);
  const [efektler, setEfektler] = useState([]);
  const [ovgu, setOvgu] = useState(null);
  const [vo, setVo] = useState(false);
  const [sonuc, setSonuc] = useState(null);
  const [resimli, setResimli] = useState(false); // sonucu resimli paylaşma kartı açık
  const [gucModu, setGucModu] = useState(null); // 'cekic' seçiliyken dokunulan parça kırılır
  const gucModuRef = useRef(null);
  const ekHamleRef = useRef(false);
  const [odulDurum, setOdulDurum] = useState(null); // +5 hamle reklamı: null | 'yukle' | hata metni
  const gucRef = useRef(guc);
  gucRef.current = guc;

  const izgara = useRef(null);
  // Kar: parçalarla birlikte düşmeyen zemin katmanı (kat sayısı)
  const zemin = useRef(null);
  const parcalar = useRef(new Map());
  const mesgul = useRef(true);
  const puanRef = useRef(devam ? devam.puan : 0);
  const hamleRef = useRef(devam ? devam.hamle : seviye.hamle);
  const toplananRef = useRef({});
  // Başarım istatistiği (seviye boyunca): patlayan meyve, oluşan özel meyveler, birleşimler, Fantastic!, şenlik
  const istRef = useRef({ meyve: 0, tur: {}, cizgili: 0, bomba: 0, gokkusagi: 0, birlesim: {}, fantastic: false, senlik: false });
  const seciliRef = useRef(null);
  const voRef = useRef(false);
  const bittiRef = useRef(false);
  const ipucuZaman = useRef(null);
  const kayipNeden = useRef(null);
  const yonSayac = useRef(0);
  const sonHamle = useRef(null); // Ayna Gölü: oyuncunun son takası
  const sonTakas = useRef(null); // Hazine Haritası: son takasın hücreleri
  const ekDuyuru = useRef([]); // hamle içinde biriken ek duyurular (açılan kartlar)
  const [yon, setYon] = useState('asagi');
  const ekSayac = useRef(0); // çekiçsiz hamle sayısı (yeni kurallar: lav, sincap, panayır, kuyruklu yıldız)
  const carkSayac = useRef(0); // çekiçsiz hamle sayısı (çark her 2 hamlede döner)
  const mantarSayac = useRef(0); // çekiçsiz hamle sayısı (mantar her 3 hamlede yayılır)
  const bantYazi = bantYaziKur(seviye); // 'Saat doldu' gibi; boşsa 'Hamleler bitti'
  const ipucuParcalar = useRef([]);
  // El ile gösterme (21 Aralık 2026): yeni mekaniğin ilk seviyesinde (ve ilk 3 seviyede), ilk kez oynanıyorsa ilk hamleyi bir el gösterir
  const [elHamle, setElHamle] = useState(null);
  const elGosterilecek = useRef(!enIyi && !devam && !hemen && (seviye.no <= 3 || !!tanitimAl(seviye)));
  const HRef = useRef(H);
  HRef.current = H;
  // Bot (otomatik oyun): ekran görüntüsü ve deneme için. Açıkken her hamleden sonra kısa bekleyip en iyi hamleyi yapar.
  const botRef = useRef(bot);
  botRef.current = bot;

  const duyur = (metin) => {
    if (voRef.current && metin) AccessibilityInfo.announceForAccessibility(metin);
  };

  // ---------- parçalar ----------
  const yeniParca = (tur, r, c, baslangicSatir = r, ozel = null, engel = null) => {
    const p = {
      id: ++sonKimlik,
      tur,
      ozel,
      buz: engel === 'buz',
      sarmasik: engel === 'sarmasik',
      mantar: engel === 'mantar',
      kafes: engel === 'kafes',
      buk: engel === 'buk',
      dom: engel === 'domy' || engel === 'domd' ? engel : null,
      kt: M.ktMi(engel) ? M.ktDeger(engel) : tur === M.KARTOPU ? 1 : 0,
      ist: engel === 'ist1' ? 1 : 0,
      kurb: M.kurbMi(engel) ? M.kurbDeger(engel) : tur === M.KURBAGA ? 0 : null,
      saat: M.saatMi(engel) ? M.saatDeger(engel) : 0,
      sis: engel === 'sis',
      ek: M.yeniEngelMi(engel) ? engel : null,
      kat: M.kasaMi(tur) ? engel || (M.ficiMi(tur) ? 3 : 1) : 0,
      poz: new Animated.ValueXY({ x: c, y: baslangicSatir }),
      olcek: new Animated.Value(1),
      ez: new Animated.Value(0),
      don: new Animated.Value(0),
      zip: new Animated.Value(0),
    };
    parcalar.current.set(p.id, p);
    return p;
  };
  const parcaAt = (r, c) => parcalar.current.get(izgara.current[r][c]);
  // Yeni mekanikler: bir hücreyi hedef duruma getirir (tür/özel/engel); tür -1 ise parça kalkar, parça yoksa yenisi kurulur
  const hucreEsitle = (r, c, tur, ozel, engel) => {
    const p = parcalar.current.get(izgara.current[r][c]);
    if (tur === -1) {
      if (p) {
        parcalar.current.delete(p.id);
        izgara.current[r][c] = null;
      }
      return;
    }
    if (!p) {
      izgara.current[r][c] = yeniParca(tur, r, c, r, ozel, engel).id;
      return;
    }
    const q = yeniParca(tur, r, c, r, ozel, engel);
    parcalar.current.delete(q.id);
    for (const k of ['tur', 'ozel', 'buz', 'sarmasik', 'mantar', 'kafes', 'buk', 'dom', 'kt', 'ist', 'kurb', 'saat', 'sis', 'kat', 'ek']) p[k] = q[k];
  };
  const izgaraYeri = (p) => {
    for (let r = 0; r < M.SATIR; r++) for (let c = 0; c < M.SUTUN; c++) if (izgara.current[r][c] === p.id) return [r, c];
    return null;
  };
  const turIzgarasi = () => izgara.current.map((s) => s.map((id) => (id == null ? -1 : parcalar.current.get(id).tur)));
  const ozIzgarasi = () => izgara.current.map((s) => s.map((id) => (id == null ? null : parcalar.current.get(id).ozel || null)));
  const engelIzgarasi = () =>
    izgara.current.map((s) =>
      s.map((id) => {
        const p = id == null ? null : parcalar.current.get(id);
        if (!p) return null;
        if (p.ek) return p.ek;
        if (p.buz) return 'buz';
        if (p.sarmasik) return 'sarmasik';
        if (p.mantar) return 'mantar';
        if (p.kafes) return 'kafes';
        if (p.buk) return 'buk';
        if (p.dom) return p.dom;
        if (p.tur === M.KURBAGA) return 'kurb' + (p.kurb || 0);
        if (p.tur === M.KARTOPU) return 'kt' + (p.kt || 1);
        if (p.tur === M.ISTIRIDYE) return 'ist' + (p.ist ? 1 : 0);
        if (p.saat) return 'saat' + p.saat;
        if (p.sis) return 'sis';
        if (M.kasaMi(p.tur)) return p.kat;
        return null;
      })
    );
  const kilitIzgarasi = () => engelIzgarasi().map((s) => s.map((e) => !M.serbestMi(e)));
  const hamleVar = () => (seviye.citler || seviye.oklar ? M.tumHamleler(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), zemin.current).length > 0 : !!M.hamleBul(turIzgarasi(), ozIzgarasi(), kilitIzgarasi()));
  const kilitli = (p) => !p || (M.yeniTurMi(p.tur) && p.tur !== M.FINDIK && p.tur !== M.KAVANOZ && p.tur !== M.YAPBOZ) || (p.ek && !M.serbestMi(p.ek)) || p.tur === M.BALON || p.tur === M.ISTIRIDYE || p.tur === M.FENER || p.tur === M.DOMINO || p.buz || p.sarmasik || p.sis || p.mantar || p.kafes || M.kasaMi(p.tur) || p.tur === M.DELIK;
  // Karıştırmada ve şenlikte yerinde kalanlar (tohum takas edilebilir ama meyveye dönüşmez)
  const sabit = (p) => kilitli(p) || M.inenMi(p.tur) || p.tur === M.KURBAGA;

  const tasi = (p, r, c, sure, yumusak = Easing.out(Easing.quad)) =>
    Animated.timing(p.poz, { toValue: { x: c, y: r }, duration: sure, easing: yumusak, useNativeDriver: true });
  const inis = (p, guc = 1) =>
    Animated.sequence([
      Animated.timing(p.ez, { toValue: 0.9 * guc, duration: 70, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.spring(p.ez, { toValue: 0, speed: 22, bounciness: 14, useNativeDriver: true }),
    ]);
  const dusur = (p, r, c, mesafe, gecikme = 0) =>
    sureli((coz) => {
      const eski = dususler.get(p);
      if (eski) eski.stop();
      p.zip.stopAnimation();
      p.zip.setValue(0);
      if (hizli) {
        p.poz.setValue({ x: c, y: r });
        p.ez.setValue(0);
        return coz();
      }
      const sure = 160 + 55 * mesafe;
      const dus = Animated.sequence([
        Animated.delay(gecikme),
        Animated.parallel([
          tasi(p, r, c, sure, Easing.in(Easing.quad)),
          Animated.timing(p.ez, { toValue: -Math.min(0.6, 0.15 * mesafe), duration: sure * 0.6, useNativeDriver: true }),
        ]),
      ]);
      dususler.set(p, dus);
      dus.start(({ finished } = {}) => {
        if (dususler.get(p) === dus) dususler.delete(p);
        if (finished !== false) inis(p, Math.min(1, 0.45 + 0.12 * mesafe)).start();
        coz();
      });
    });
  const zipla = (p, yukseklik = 0.18) =>
    Animated.sequence([
      Animated.parallel([
        Animated.timing(p.zip, { toValue: -yukseklik, duration: 130, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(p.ez, { toValue: -0.4, duration: 130, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(p.zip, { toValue: 0, duration: 140, easing: Easing.in(Easing.quad), useNativeDriver: true }),
        Animated.timing(p.ez, { toValue: 0, duration: 140, useNativeDriver: true }),
      ]),
      inis(p, 0.6),
    ]);
  const salla = (p) =>
    Animated.sequence([-1, 1, -0.7, 0.7, -0.3, 0].map((v) => Animated.timing(p.don, { toValue: v, duration: 45, useNativeDriver: true })));
  // Özel parçaya dönüşme: küçülüp büyüyerek parlar
  const parlayarakDonustur = (p) =>
    Animated.sequence([
      Animated.timing(p.olcek, { toValue: 0.6, duration: 90, useNativeDriver: true }),
      Animated.spring(p.olcek, { toValue: 1, speed: 16, bounciness: 16, useNativeDriver: true }),
    ]);

  const sarsinti = useRef(new Animated.Value(0)).current;
  const flas = useRef(new Animated.Value(0)).current;
  const sars = (guc) => {
    Animated.sequence([guc, -guc, guc * 0.7, -guc * 0.7, guc * 0.35, 0].map((v) => Animated.timing(sarsinti, { toValue: v, duration: 40, useNativeDriver: true }))).start();
  };
  const parlat = (guc = 0.45) => {
    flas.setValue(guc);
    Animated.timing(flas, { toValue: 0, duration: 380, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  };

  // Seviye öncesi güçlendirici seçimi: { basCizgili: true, reklam: { basCizgili: true } }
  const [basSecim, setBasSecim] = useState((hemen && hemen.secim) || {});
  const [basReklam, setBasReklam] = useState(null); // null | 'yukle' | hata metni
  const basDokun = async (ad) => {
    if (basSecim[ad]) {
      cal('dugme_geri');
      return setBasSecim((s) => ({ ...s, [ad]: false }));
    }
    if ((guc[ad] || 0) > 0 || (basSecim.reklam && basSecim.reklam[ad])) {
      cal('secim');
      return setBasSecim((s) => ({ ...s, [ad]: true }));
    }
    // Hakkı yok: yalnız takıldığı seviyede, reklam yapılabiliyorsa, denemede bir kez
    if (!takildi || !odulluVarMi() || basReklam === 'yukle' || Object.keys(basSecim.reklam || {}).length) return cal('gecersiz', 0.6);
    cal('dugme');
    setBasReklam('yukle');
    const s = await odulluGoster('hamle');
    if (s === 'kazanildi') {
      setBasReklam(null);
      setBasSecim((x) => ({ ...x, [ad]: true, reklam: { [ad]: true } }));
      duyur(t('Bu deneme için hazır'));
    } else setBasReklam(s === 'kapandi' ? null : odulluHataMetni(s));
  };

  const seciliAyarla = (h) => {
    seciliRef.current = h;
    setSecili(h);
  };
  const efektEkle = (e) => !hizli && setEfektler((l) => [...l, { ...e, id: ++sonKimlik }]);
  const efektKaldir = useCallback((id) => setEfektler((l) => l.filter((e) => e.id !== id)), []);

  // ---------- kurulum ----------
  useEffect(() => {
    M.turSayisiAyarla(seviye.tur);
    M.seviyeKur(seviye);
    kayipNeden.current = null;
    // Yalnız bilgisayardaki denemelerde: hazır tahta ve özel parçalar verilebilir (telefonda bu değişkenler yoktur)
    const deneme = typeof globalThis !== 'undefined' ? globalThis.__denemeTahta : null;
    const kur = devam ? devam : deneme && deneme.tur ? { t: deneme.tur, oz: deneme.oz, engel: deneme.engel, zemin: deneme.zemin } : M.duzenliTahta(seviye.duzen);
    zemin.current = kur.zemin || kur.t.map((s) => s.map(() => 0));
    toplananRef.current = devam ? devam.toplanan : M.baslangicToplanan(seviye, kur.engel || kur.t.map((s) => s.map(() => null)));
    mantarSayac.current = devam ? devam.sayac.mantar : 0;
    carkSayac.current = devam ? devam.sayac.cark : 0;
    ekSayac.current = devam ? devam.sayac.ek : 0;
    yonSayac.current = devam ? devam.sayac.yon : 0;
    if (devam) {
      M.oyunDurumuKur(devam.mantik);
      istRef.current = devam.ist || istRef.current;
      ekHamleRef.current = !!devam.ekHamle;
    }
    setYon(M.yercekimiYonu());
    // Devamda parçalar yerinde durur (düşüş animasyonu yok)
    izgara.current = kur.t.map((satir, r) =>
      satir.map((tur, c) => (tur === -1 ? null : yeniParca(tur, r, c, devam ? r : r - M.SATIR - 1, kur.oz ? kur.oz[r][c] : null, kur.engel ? kur.engel[r][c] : null).id))
    );
    yenile();
    if (devam) {
      setTimeout(() => {
        mesgul.current = false;
        ipucuKur();
        duyur(t('Seviye {n}, kaldığın yerden devam ediyorsun.', { n: seviye.no }) + ' ' + t('{n} hamle', { n: hamleRef.current }) + '.');
      }, 400);
    }
    AccessibilityInfo.isScreenReaderEnabled().then((a) => {
      voRef.current = a;
      setVo(a);
    });
    const dinle = AccessibilityInfo.addEventListener('screenReaderChanged', (a) => {
      voRef.current = a;
      setVo(a);
    });
    const canli = setInterval(() => {
      if (mesgul.current || !izgara.current || voRef.current || sakinMi()) return;
      const p = parcaAt(Math.floor(Math.random() * M.SATIR), Math.floor(Math.random() * M.SUTUN));
      if (p && !ipucuParcalar.current.includes(p)) zipla(p, 0.12).start();
    }, 1600);
    return () => {
      dinle && dinle.remove && dinle.remove();
      clearTimeout(ipucuZaman.current);
      clearInterval(canli);
    };
  }, []);

  useEffect(() => {
    if (!bot) return undefined; // bot kapalıyken zamanlayıcı da çalışmaz (pil)
    let hedefZaman = 0;
    const id = setInterval(() => {
      if (!botRef.current || mesgul.current || bittiRef.current || !izgara.current || asamaRef.current !== 'oyun' || durakliRef.current) { hedefZaman = 0; return; }
      const simdi = Date.now();
      if (!hedefZaman) { hedefZaman = simdi + BOT_DUSUN_EN_AZ + Math.random() * (BOT_DUSUN_EN_COK - BOT_DUSUN_EN_AZ); return; }
      if (simdi < hedefZaman) return;
      hedefZaman = 0;
      const h = M.enIyiHamle(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), acikHedef(seviye.hedef, toplananRef.current), seviye.ozel, 30, zemin.current);
      if (h) fonk.current.hamleYap(h[0], h[1]);
    }, BOT_ARA);
    return () => clearInterval(id);
  }, [bot]);
  const durakliRef = useRef(false);
  durakliRef.current = durakli;
  const asamaRef = useRef('giris');
  asamaRef.current = asama;

  // ---------- yarım seviye kaydı (21 Aralık 2026): hamle durulunca ve arka plana geçince tahta kaydedilir ----------
  // Telefon oyunu kapatırsa açılışta "Devam et" ile kalınan yerden sürer. Bot oyunları ve bitmiş seviye kaydedilmez.
  const sonKayit = useRef('');
  const yarimYaz = () => {
    if (!yarimKaydet || botRef.current || !izgara.current) return;
    if (asamaRef.current !== 'oyun' || mesgul.current || bittiRef.current || gucModuRef.current) return;
    if (hamleRef.current <= 0) return;
    const t_ = turIzgarasi();
    const oz = ozIzgarasi();
    const engel = engelIzgarasi();
    const imza = JSON.stringify([t_, oz, engel, hamleRef.current, puanRef.current]);
    if (imza === sonKayit.current) return;
    sonKayit.current = imza;
    yarimKaydet({
      no: seviye.no,
      hedef: JSON.stringify(seviye.hedef),
      t: t_,
      oz,
      engel,
      zemin: zemin.current,
      hamle: hamleRef.current,
      puan: puanRef.current,
      toplanan: toplananRef.current,
      ist: istRef.current,
      ekHamle: ekHamleRef.current,
      sayac: { mantar: mantarSayac.current, cark: carkSayac.current, ek: ekSayac.current, yon: yonSayac.current },
      mantik: M.oyunDurumuAl(),
      zaman: Date.now(),
    });
  };
  useEffect(() => {
    if (!yarimKaydet) return;
    const id = setInterval(yarimYaz, 1500);
    const d = AppState.addEventListener('change', (h) => h !== 'active' && yarimYaz());
    return () => {
      clearInterval(id);
      d.remove();
    };
  }, []);
  // Emülatör denemesi (yalnız deneme paketi): bağlantıyla Başla / Duraklat / Devam
  const ilkIstek = useRef(denemeIstek && denemeIstek.n);
  useEffect(() => {
    if (!denemeIstek || denemeIstek.n === ilkIstek.current) return;
    if (denemeIstek.ad === 'basla' && asamaRef.current === 'giris') basla();
    if (denemeIstek.ad === 'durakla') setDurakli(true);
    if (denemeIstek.ad === 'devam') setDurakli(false);
    // Mağaza çekimi: hedef tamamlanmış gibi şenlik + sonuç kartı (yalnız deneme paketi)
    if (denemeIstek.ad === 'kazan' && asamaRef.current === 'oyun') { mesgul.current = true; if (seviye.yildiz) puanEkle(seviye.yildiz[1]); senlik(); }
  }, [denemeIstek && denemeIstek.n]);
  // Bot açıkken tam otomatik: "Başla"ya basar; seviye bitince sonucu gösterip sonrakine geçer ya da tekrar dener
  useEffect(() => {
    if (!bot) return;
    let z = null;
    if (asama === 'giris') z = setTimeout(() => botRef.current && asamaRef.current === 'giris' && basla(), 2500);
    if (asama === 'teklif') z = setTimeout(() => botRef.current && ekHamleAl(), 1800);
    if (asama === 'sonuc' && sonuc)
      z = setTimeout(() => {
        if (!botRef.current) return;
        if (sonuc.basarili && sonrakiVar) sonraki();
        else tekrar();
      }, 5000);
    return () => clearTimeout(z);
  }, [asama, bot, sonuc]);

  const hedefRef = useRef(null);
  const senlikRef = useRef(null);
  const [baslangicOkuma, setBaslangicOkuma] = useState(null);
  const basla = () => {
    if (basladi) basladi();
    // Başlangıç özel meyveleri: kazanma serisi ödülü + seçilen seviye öncesi güçlendiriciler
    const liste = seri != null ? seriOdulu(seri, zorMu(seviye.no)) : [];
    for (const [ad, ozel] of BAS_GUC)
      if (basSecim[ad]) {
        if (!basSecim.reklam || !basSecim.reklam[ad]) gucHarca && gucHarca(ad);
        liste.push(ozel);
      }
    // Seçim harcandı; kaybetme kartında bir sonraki deneme için yeniden seçilir
    setBasSecim({});
    setBasReklam(null);
    setAsama('oyun');
    cal('karistir', 0.6);
    const sozler = [];
    for (let r = 0; r < M.SATIR; r++) for (let c = 0; c < M.SUTUN; c++) sozler.push(dusur(parcaAt(r, c), r, c, 4, (M.SATIR - 1 - r) * 55 + c * 22));
    Promise.all(sozler).then(async () => {
      if (liste.length) await baslangicUygula(liste);
      mesgul.current = false;
      if (elGosterilecek.current && !botRef.current) elGoster();
      else ipucuKur();
    });
    // Başla düğmesi kaybolunca ekran okuyucu imleci sol üstteki Duraklat'a atlayıp duyuruyu kesiyordu: imleç hedef kutusuna gider, bilgi onun etiketinde
    if (voRef.current) {
      setBaslangicOkuma(t('Seviye {n} başladı.', { n: seviye.no }) + ` ${hedefMetni(seviye)}. ` + t('{n} hamle', { n: seviye.hamle }) + '.');
      okuyucuOdak(() => hedefRef.current, 500);
      setTimeout(() => setBaslangicOkuma(null), 6000);
    }
  };
  // Tekrar dene: giriş kartı yok, sahne belirince meyveler düşer
  const baslaRef = useRef(basla);
  baslaRef.current = basla;
  useEffect(() => {
    if (!hemen) return;
    const z = setTimeout(() => asamaRef.current === 'giris' && baslaRef.current(), 380);
    return () => clearTimeout(z);
  }, []);
  // Başlangıç özel meyveleri tahtaya parlayarak konur (şenlikteki dönüşüm gibi)
  const baslangicUygula = async (liste) => {
    await bekle(250);
    const oz = ozIzgarasi().map((s) => s.slice());
    const secilen = M.baslangicOzelleri(turIzgarasi(), oz, engelIzgarasi(), liste);
    let ciz = 0;
    let bom = 0;
    for (const [r, c, ozel] of secilen) {
      const p = parcaAt(r, c);
      if (!p) continue;
      p.ozel = ozel;
      if (ozel === 'bomba') bom++;
      else ciz++;
      efektEkle({ tip: 'donusum', r, c });
      parlayarakDonustur(p).start();
      cal('ozel_olustu', 0.7);
      yenile();
      await bekle(260);
    }
    if ((ciz || bom) && voRef.current) siraliDuyur(t('Başlangıç özel meyveleri: {liste}', { liste: liste2([ciz ? t('{n} çizgili meyve', { n: ciz }) : null, bom ? t('{n} bomba', { n: bom }) : null]) }));
  };

  // ---------- ipucu ----------
  const ipucuDurdur = () => {
    clearTimeout(ipucuZaman.current);
    for (const p of ipucuParcalar.current) {
      p.olcek.stopAnimation();
      p.olcek.setValue(1);
    }
    ipucuParcalar.current = [];
  };
  // Uygun bir hamlenin iki parçası nabız gibi büyüyüp küçülür; soyle: VoiceOver'a hamleyi söyler (İpucu düğmesi)
  const ipucuGoster = (soyle = false) => {
    if (mesgul.current || !izgara.current || bittiRef.current) return;
    const h = seviye.citler || seviye.oklar ? M.tumHamleler(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), zemin.current)[0] : M.hamleBul(turIzgarasi(), ozIzgarasi(), kilitIzgarasi());
    if (!h) return;
    ipucuDurdur();
    const ps = [parcaAt(h[0][0], h[0][1]), parcaAt(h[1][0], h[1][1])];
    ipucuParcalar.current = ps;
    if (soyle) {
      cal('pling', 0.6);
      duyur(t('İpucu: {h1} {a} ile {h2} {b} yer değiştir', { h1: hucreSoz(h[0][0], h[0][1]), a: parcaAdi(ps[0]), h2: hucreSoz(h[1][0], h[1][1]), b: parcaAdi(ps[1]) }));
    }
    const nabiz = (p) => Animated.sequence([1.16, 1, 1.16, 1].map((v) => Animated.timing(p.olcek, { toValue: v, duration: 220, useNativeDriver: true })));
    Animated.parallel(ps.map(nabiz)).start(() => {
      if (ipucuParcalar.current === ps) ipucuKur();
    });
  };
  // El: hedefe en çok yarayan hamle (botun seçimi); yoksa ipucu hamlesi
  const elGoster = () => {
    if (!izgara.current || bittiRef.current) return;
    let h = null;
    try {
      h = M.enIyiHamle(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), acikHedef(seviye.hedef, toplananRef.current), seviye.ozel, 30, zemin.current);
    } catch (e) {}
    if (!h) h = seviye.citler || seviye.oklar ? M.tumHamleler(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), zemin.current)[0] : M.hamleBul(turIzgarasi(), ozIzgarasi(), kilitIzgarasi());
    if (!h) return ipucuKur();
    setElHamle([h[0], h[1]]);
  };
  const elKaldir = () => {
    if (!elGosterilecek.current) return;
    elGosterilecek.current = false;
    setElHamle(null);
  };
  const ipucuKur = () => {
    ipucuDurdur();
    ipucuZaman.current = setTimeout(() => ipucuGoster(false), IPUCU_SURE);
  };

  // ---------- toplama ----------
  const topla = (sayac) => {
    const yeni = { ...toplananRef.current };
    for (const [tur, n] of Object.entries(sayac)) yeni[tur] = (yeni[tur] || 0) + n;
    toplananRef.current = yeni;
    setToplanan(yeni);
  };
  // Sarmaşık yayılabildiği için hedefte tahtada kalan sayısı tutulur
  const sarmasikGuncelle = () => {
    if (!(seviye.hedef.sarmasik || seviye.hedef.mantar || seviye.hedef.bal || seviye.hedef.sandik || seviye.hedef.lav || seviye.hedef.toprak || seviye.hedef.ag || seviye.hedef.recel) || !izgara.current) return;
    toplananRef.current = M.kalanlariYaz({ ...toplananRef.current }, engelIzgarasi(), zemin.current);
    setToplanan(toplananRef.current);
  };
  const puanEkle = (n) => {
    puanRef.current += n;
    setPuan(puanRef.current);
  };

  // Özel parça tetiklenince görsel efekt ve ses
  const ozelEfekti = (ozel, r, c, tur, alan) => {
    const renk = tur >= 0 && tur < 6 ? MEYVELER[tur].renk : '#ffcc33';
    if (ozel === 'satir' || ozel === 'sutun') {
      efektEkle({ tip: 'isin', yon: ozel, r, c, renk });
      cal('cizgi');
      sars(3);
    } else if (ozel === 'arti') {
      efektEkle({ tip: 'isin', yon: 'satir', r, c, renk });
      efektEkle({ tip: 'isin', yon: 'sutun', r, c, renk });
      cal('cizgi');
      sars(5);
    } else if (ozel === 'arti3') {
      for (let d = -1; d <= 1; d++) {
        if (r + d >= 0 && r + d < M.SATIR) efektEkle({ tip: 'isin', yon: 'satir', r: r + d, c, renk });
        if (c + d >= 0 && c + d < M.SUTUN) efektEkle({ tip: 'isin', yon: 'sutun', r, c: c + d, renk });
      }
      cal('cizgi');
      cal('bomba');
      sars(8);
      parlat();
    } else if (ozel === 'bomba' || ozel === 'bomba5') {
      efektEkle({ tip: 'dalga', r, c, yaricap: ozel === 'bomba5' ? 2 : 1, renk });
      cal('bomba');
      titret('guclu');
      sars(ozel === 'bomba5' ? 10 : 6);
      if (ozel === 'bomba5') parlat();
    } else if (ozel === 'gokkusagi' || ozel === 'hepsi') {
      efektEkle({ tip: 'gokkusagi', r, c, hedefler: (alan || []).slice(0, 40) });
      cal('gokkusagi');
      titret('guclu');
      sars(ozel === 'hepsi' ? 10 : 5);
      parlat(ozel === 'hepsi' ? 0.7 : 0.35);
    }
  };

  // Boşlukları yerçekimiyle doldurur (düşen ve yeni gelen parçalar)
  const dusurDoldur = async () => {
    const s = M.yercekimi(turIzgarasi());
    const yeniIzgara = izgara.current.map((satir) => satir.slice());
    for (const k of s.kaymalar) {
      const id = izgara.current[k.eski[0]][k.eski[1]];
      yeniIzgara[k.eski[0]][k.eski[1]] = null;
      yeniIzgara[k.yeni[0]][k.yeni[1]] = id;
    }
    const dusenler = [];
    let kapidan = 0;
    for (const k of s.kaymalar) {
      const p = parcalar.current.get(yeniIzgara[k.yeni[0]][k.yeni[1]]);
      if (k.eski[1] !== k.yeni[1]) {
        // Akıntı kapısından geçen parça: çıkış sütununun üstünden süzülerek iner
        kapidan++;
        const bas = -1 - kapidan * 0.6;
        p.poz.setValue({ x: k.yeni[1], y: bas });
        dusenler.push([p, k.yeni[0], k.yeni[1], k.yeni[0] - bas, 60 * kapidan]);
      } else dusenler.push([p, k.yeni[0], k.yeni[1], Math.abs(k.yeni[0] - k.eski[0]) + Math.abs(k.yeni[1] - k.eski[1]), 0]);
    }
    if (kapidan) cal('kapi', 0.7);
    const yon = M.yercekimiYonu();
    for (const n of s.yeniler) {
      const p = yeniParca(n.tur, n.yeni[0], n.yeni[1], -n.kacinci);
      yeniIzgara[n.yeni[0]][n.yeni[1]] = p.id;
      // Yeni meyve yerçekiminin tersindeki kenardan girer
      let bas = { x: n.yeni[1], y: -n.kacinci };
      if (yon === 'yukari') bas = { x: n.yeni[1], y: M.SATIR - 1 + n.kacinci };
      else if (yon === 'sol') bas = { x: M.SUTUN - 1 + n.kacinci, y: n.yeni[0] };
      else if (yon === 'sag') bas = { x: -n.kacinci, y: n.yeni[0] };
      p.poz.setValue(bas);
      dusenler.push([p, n.yeni[0], n.yeni[1], Math.abs(n.yeni[0] - bas.y) + Math.abs(n.yeni[1] - bas.x), 40]);
    }
    izgara.current = yeniIzgara;
    yenile();
    await Promise.all(dusenler.map(([p, r, c, m, g]) => dusur(p, r, c, m, g + c * 12)));
  };

  // ---------- eşleşmeleri ve özel parçaları çöz (zincirler dahil) ----------
  // ek: eşleşme dışında temizlenecek hücreler (birleşim ve şenlik)
  const cozumle = async ({ hamleHucre = null, ek: ekHucre = [] } = {}) => {
    let zincir = 0;
    let toplam = 0;
    const patlayan = {};
    const olusanlar = [];
    const sayacToplam = { buz: 0, kasa: 0, kar: 0, tohum: 0, sarmasik: 0, fici: 0, sis: 0 };
    let ekler = ekHucre;
    for (;;) {
      const tz = turIzgarasi();
      const oz = ozIzgarasi();
      const adim = M.cozumAdimi(tz, oz, { hamle: zincir === 0 ? hamleHucre : null, ek: ekler, izinli: seviye.ozel, engel: engelIzgarasi() });
      ekler = [];
      if (M.adimBos(adim)) break;
      zincir++;
      const ekA = M.ekAdim(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), zemin.current, adim);
      // Kar erimesi: kasaların katı azalmadan önce hesaplanır
      const eriyen = M.karEriyen(adim, engelIzgarasi(), zemin.current, turIzgarasi());

      // Puan: eşleşme grupları + özel parçaların temizlediği her meyve
      let kazanc = 0;
      let sesSay = 0;
      const puanYazilari = [];
      for (const g of adim.gruplar) {
        const k = M.grupPuani(g.hucreler.length, zincir);
        kazanc += k;
        const orta = g.hucreler[Math.floor(g.hucreler.length / 2)];
        if (sesSay++ < 3) meyveSesi(MEYVELER[g.tur].ad, orta[1], M.SUTUN);
        puanYazilari.push({ tip: 'puan', x: orta[1], y: orta[0], metin: '+' + k, renk: MEYVELER[g.tur].renk });
      }
      const eslesen = new Set(M.silinecekler(adim.gruplar).map(([r, c]) => anahtar(r, c)));
      const ozelTemiz = adim.hucreler.filter(([r, c]) => !eslesen.has(anahtar(r, c))).length;
      if (ozelTemiz) {
        const k = ozelTemiz * M.OZEL_HUCRE_PUANI * Math.max(1, zincir);
        kazanc += k;
        // Özel meyve yoksa (birleşim) alanın ortası: köşede kalıyordu
        const ilk = adim.tetiklenen[0] ? adim.tetiklenen[0].hucre : [0, 1].map((i) => adim.hucreler.reduce((a, h) => a + h[i], 0) / adim.hucreler.length);
        puanYazilari.push({ tip: 'puan', x: ilk[1], y: ilk[0], metin: '+' + k, renk: '#ff7a3d', buyuk: true });
      }
      toplam += kazanc;

      if (zincir >= 2) {
        cal('zincir_' + Math.min(6, zincir - 1));
        setOvgu({ id: ++sonKimlik, metin: OVGU[Math.min(OVGU.length - 1, zincir)] });
      }
      titret(zincir >= 3 ? 'guclu' : 'orta');
      const enBuyuk = adim.gruplar.length ? Math.max(...adim.gruplar.map((g) => g.hucreler.length)) : 0;
      if (zincir >= 3 || enBuyuk >= 5) {
        sars(Math.min(9, 3 + zincir * 1.5));
        parlat();
      } else if (zincir === 2 || enBuyuk === 4) sars(3);

      // Yeni özel parçaya katılan meyveler oraya akar; diğerleri patlar
      // Buzlu meyveler silinmez: buzları kırılır, meyve yerinde kalır
      const buzKirilan = [];
      const silinen = [];
      for (const [r, c] of adim.hucreler) {
        const p = parcaAt(r, c);
        if (!p) continue;
        if (ekA.kalan.has(anahtar(r, c))) continue;
        if (p.buz || p.sarmasik || p.sis || p.mantar) buzKirilan.push({ r, c, p });
        else silinen.push({ r, c, p });
      }
      // Kasalar: vurulan kasanın katı azalır, sıfırlanınca kırılıp silinir
      let kasaKirilan = 0;
      let komurKirilan = 0;
      let ficiKirilan = 0;
      let ficiOdul = 0;
      let ficiVurulan = 0;
      let yumurtaVurulan = 0;
      let ariSay = 0;
      const odulOlusan = [];
      for (const [r, c] of adim.kasaVurus) {
        const p = parcaAt(r, c);
        if (!p || !M.kasaMi(p.tur)) continue;
        if (p.tur === M.KOVAN) {
          // Kovan kırılmaz: içinden yardımcı arı çıkar
          ariSay++;
          Animated.sequence([-0.4, 0.4, 0].map((v) => Animated.timing(p.don, { toValue: v, duration: 50, useNativeDriver: true }))).start();
          continue;
        }
        const fici = M.ficiMi(p.tur);
        if (fici) ficiVurulan++;
        p.kat -= 1;
        if (p.tur === M.YUMURTA) {
          // Yumurta: ilk vuruşta çatlar, ikincide civciv çıkar
          yumurtaVurulan++;
          efektEkle({ tip: 'kirilma', tur: 'yumurta', r, c, az: p.kat > 0 });
          if (p.kat <= 0) {
            p.tur = M.CIVCIV;
            p.kat = 0;
            efektEkle({ tip: 'donusum', r, c });
            parlayarakDonustur(p).start();
          } else Animated.sequence([-0.5, 0.5, 0].map((v) => Animated.timing(p.don, { toValue: v, duration: 50, useNativeDriver: true }))).start();
          continue;
        }
        if (p.kat <= 0) {
          efektEkle({ tip: 'kirilma', tur: 'kasa', r, c });
          if (fici) ficiKirilan++;
          else if (p.tur === M.KOMUR) komurKirilan++;
          else if (p.tur !== M.CAMUR) kasaKirilan++;
          if (p.tur === M.FICI_ODUL) {
            ficiOdul++;
            // Ödüllü fıçıdan özel meyve çıkar (yerinde kalır)
            const tur = Math.floor(Math.random() * seviye.tur);
            const ozel = ['satir', 'sutun', 'bomba'][Math.floor(Math.random() * 3)];
            p.kat = 0;
            p.tur = tur;
            p.ozel = ozel;
            odulOlusan.push({ hucre: [r, c], tur, ozel });
            efektEkle({ tip: 'donusum', r, c });
            parlayarakDonustur(p).start();
          } else silinen.push({ r, c, p, kasa: true });
        } else {
          efektEkle({ tip: 'kirilma', tur: 'kasa', r, c, az: true });
          Animated.sequence([-0.5, 0.5, 0].map((v) => Animated.timing(p.don, { toValue: v, duration: 50, useNativeDriver: true }))).start();
        }
      }
      // Eriyen kar: zemin bir kat azalır
      let karSay = 0;
      let cicekSay = 0;
      let balSay = 0;
      let kumSay = 0;
      let tozSay = 0;
      const sandikOnce = M.sandikKalan(zemin.current);
      for (const [r, c] of eriyen) {
        if (zemin.current[r][c] === M.TOZ) {
          zemin.current[r][c] = 0;
          tozSay++;
          efektEkle({ tip: 'kirilma', tur: 'kar', r, c, az: true });
          continue;
        }
        if (zemin.current[r][c] === M.KUM) {
          zemin.current[r][c] = 0;
          kumSay++;
          efektEkle({ tip: 'kirilma', tur: 'bal', r, c, az: true });
          continue;
        }
        if (zemin.current[r][c] === M.BAL) {
          zemin.current[r][c] = 0;
          balSay++;
          efektEkle({ tip: 'kirilma', tur: 'bal', r, c });
          continue;
        }
        if (M.cicekMi(zemin.current[r][c])) {
          // Çiçek tozlandı: arı gelir
          zemin.current[r][c] = 0;
          cicekSay++;
          efektEkle({ tip: 'ari', r, c });
          continue;
        }
        zemin.current[r][c] -= 1;
        karSay++;
        efektEkle({ tip: 'kirilma', tur: 'kar', r, c, az: zemin.current[r][c] > 0 });
      }
      if (karSay) cal('kar_eri');
      if (cicekSay) cal('cicek');
      if (balSay) cal('bal_temizle');
      const sandikBulunan = sandikOnce - M.sandikKalan(zemin.current);
      if (sandikBulunan) {
        cal('sandik');
        titret('basari');
      } else if (kumSay) cal('kum');
      // Alt sıraya inen tohumlar toplanır: çiçek açar (civcivler yuvaya uçar)
      let civcivSay = 0;
      let anahtarSay = 0;
      let findikSay = 0;
      let kavanozSay = 0;
      let yapbozSay = 0;
      let kartopuSay = 0;
      const kartopuAlan = [];
      for (const [r, c] of adim.tohumlar || []) {
        const p = parcaAt(r, c);
        if (!p || !M.inenMi(p.tur)) continue;
        silinen.push({ r, c, p, tohum: true });
        if (p.tur === M.KARTOPU) {
          kartopuSay++;
          kartopuAlan.push(...M.kartopuAlani(r, c, p.kt || 1));
          efektEkle({ tip: 'dalga', r, c, yaricap: 1, renk: '#ffffff' });
          efektEkle({ tip: 'kirilma', tur: 'kar', r, c });
        } else if (p.tur === M.CIVCIV) {
          civcivSay++;
          efektEkle({ tip: 'kirilma', tur: 'civciv', r, c });
        } else if (p.tur === M.ANAHTAR) {
          anahtarSay++;
          efektEkle({ tip: 'donusum', r, c });
        } else if (p.tur === M.FINDIK) {
          findikSay++;
          efektEkle({ tip: 'donusum', r, c });
        } else if (p.tur === M.YAPBOZ) {
          yapbozSay++;
          efektEkle({ tip: 'donusum', r, c });
        } else if (p.tur === M.KAVANOZ) {
          kavanozSay++;
          efektEkle({ tip: 'donusum', r, c });
        } else efektEkle({ tip: 'cicek', r, c });
      }
      // Dominolar devrilir
      let dominoSay = 0;
      for (const [r, c] of adim.dominolar || []) {
        const p = parcaAt(r, c);
        if (!p || p.tur !== M.DOMINO) continue;
        silinen.push({ r, c, p, tohum: true });
        dominoSay++;
        efektEkle({ tip: 'kirilma', tur: 'domino', r, c });
        Animated.timing(p.don, { toValue: p.dom === 'domd' ? 1.2 : -1.2, duration: 160, useNativeDriver: true }).start();
      }
      if (dominoSay) {
        cal('domino');
        titret('orta');
      }
      // Özel parçanın değdiği fenerler yanar ve gider
      let fenerSay = 0;
      for (const [r, c] of adim.fenerler || []) {
        const p = parcaAt(r, c);
        if (!p || p.tur !== M.FENER) continue;
        silinen.push({ r, c, p, tohum: true });
        fenerSay++;
        efektEkle({ tip: 'fener', r, c });
      }
      if (fenerSay) {
        cal('fener_yan');
        titret('basari');
      }
      // Anahtar en alta indi: bütün kafesler açılır
      let kafesAcilan = 0;
      if (anahtarSay)
        for (const q of parcalar.current.values())
          if (q.kafes) {
            q.kafes = false;
            kafesAcilan++;
            const yer = izgaraYeri(q);
            if (yer) efektEkle({ tip: 'kirilma', tur: 'kafes', r: yer[0], c: yer[1] });
          }
      if (anahtarSay) {
        cal('anahtar');
        titret('basari');
      }
      if (kartopuSay) {
        cal('kartopu_patla');
        titret('guclu');
        sars(4 + kartopuSay * 2);
      }
      // Yanında eşleşme olan kartopları büyür
      let buyuyenSay = 0;
      for (const [r, c] of adim.buyuyen || []) {
        const p = parcaAt(r, c);
        if (!p || p.tur !== M.KARTOPU || (p.kt || 1) >= 3 || silinen.some((x) => x.p === p)) continue;
        p.kt = (p.kt || 1) + 1;
        buyuyenSay++;
        Animated.sequence([
          Animated.timing(p.olcek, { toValue: 1.25, duration: 120, useNativeDriver: true }),
          Animated.spring(p.olcek, { toValue: 1, speed: 16, bounciness: 12, useNativeDriver: true }),
        ]).start();
      }
      if (buyuyenSay) {
        cal('kartopu_buyu');
        yenile();
      }
      // Açık istiridyeler inci verir
      let istSay = 0;
      for (const [r, c] of adim.istiridyeler || []) {
        const p = parcaAt(r, c);
        if (!p || p.tur !== M.ISTIRIDYE) continue;
        silinen.push({ r, c, p, tohum: true });
        istSay++;
        efektEkle({ tip: 'donusum', r, c });
      }
      if (istSay) {
        cal('inci');
        titret('basari');
      }
      if ((adim.tohumlar || []).length > civcivSay + anahtarSay + kartopuSay) {
        cal('tohum_cicek');
        titret('basari');
      }
      if (civcivSay) {
        cal('civciv');
        titret('basari');
      }
      if (ficiOdul) cal('fici_odul');
      else if (kasaKirilan || ficiKirilan || komurKirilan) cal('kasa_kir');
      else if (adim.kasaVurus.length > yumurtaVurulan + ariSay) cal('kasa_vur');
      if (yumurtaVurulan) {
        cal('yumurta');
        yenile();
      }
      if (odulOlusan.length) {
        cal('ozel_olustu');
        olusanlar.push(...odulOlusan);
        yenile();
      } else if (ficiVurulan) yenile();
      let sarmasikKesilen = 0;
      let sisDagilan = 0;
      let mantarKesilen = 0;
      for (const { r, c, p } of buzKirilan) {
        if (p.sis) {
          p.sis = false;
          sisDagilan++;
          efektEkle({ tip: 'kirilma', tur: 'sis', r, c });
        } else if (p.sarmasik) {
          p.sarmasik = false;
          sarmasikKesilen++;
          efektEkle({ tip: 'kirilma', tur: 'yaprak', r, c });
        } else if (p.mantar) {
          p.mantar = false;
          mantarKesilen++;
          efektEkle({ tip: 'kirilma', tur: 'mantar', r, c });
        } else {
          p.buz = false;
          efektEkle({ tip: 'kirilma', tur: 'buz', r, c });
        }
        Animated.sequence([
          Animated.timing(p.olcek, { toValue: 1.15, duration: 90, useNativeDriver: true }),
          Animated.spring(p.olcek, { toValue: 1, speed: 18, bounciness: 12, useNativeDriver: true }),
        ]).start();
      }
      if (buzKirilan.length) {
        if (sarmasikKesilen) cal('sarmasik_kes');
        if (sisDagilan) cal('sis');
        if (mantarKesilen) cal('sarmasik_kes');
        if (buzKirilan.length > sarmasikKesilen + sisDagilan + mantarKesilen) cal('buz');
        yenile();
      }
      const akan = new Map(); // hücre -> hedef hücre
      for (const o of adim.olusan)
        for (const [r, c] of o.hucreler) {
          const p = parcaAt(r, c);
          if ((r !== o.hucre[0] || c !== o.hucre[1]) && p && !p.buz && !p.sarmasik && !p.sis && !p.mantar && !buzKirilan.some((b) => b.p === p)) akan.set(anahtar(r, c), o.hucre);
        }
      const animler = [];
      for (const { r, c, p, kasa, tohum } of silinen) {
        if (p.tur >= 0 && p.tur < 6) patlayan[p.tur] = (patlayan[p.tur] || 0) + 1;
        if (kasa || tohum) {
          animler.push(Animated.timing(p.olcek, { toValue: 0, duration: 160, easing: Easing.in(Easing.quad), useNativeDriver: true }));
          continue;
        }
        const hedef = akan.get(anahtar(r, c));
        if (hedef) {
          animler.push(
            Animated.parallel([
              tasi(p, hedef[0], hedef[1], 170, Easing.in(Easing.quad)),
              Animated.timing(p.olcek, { toValue: 0.3, duration: 200, easing: Easing.in(Easing.quad), useNativeDriver: true }),
            ])
          );
        } else {
          animler.push(
            Animated.sequence([
              Animated.parallel([
                Animated.timing(p.olcek, { toValue: 1.25, duration: 120, easing: Easing.out(Easing.back(3)), useNativeDriver: true }),
                Animated.sequence([-0.6, 0.6, 0].map((v) => Animated.timing(p.don, { toValue: v, duration: 40, useNativeDriver: true }))),
              ]),
              Animated.timing(p.olcek, { toValue: 0, duration: 90, easing: Easing.in(Easing.quad), useNativeDriver: true }),
            ])
          );
        }
      }
      const patlat = oynat(Animated.parallel(animler));
      // Tetiklenen özel parçaların efektleri hemen başlar
      for (const tt of adim.tetiklenen) {
        const p = parcaAt(tt.hucre[0], tt.hucre[1]);
        ozelEfekti(tt.ozel, tt.hucre[0], tt.hucre[1], p ? p.tur : -1, tt.alan);
      }
      await bekle(115);
      for (const { r, c, p } of silinen) if (!akan.has(anahtar(r, c)) && !M.kasaMi(p.tur) && !M.inenMi(p.tur)) efektEkle({ tip: 'patlama', x: c, y: r, renk: MEYVELER[p.tur] ? MEYVELER[p.tur].renk : '#ffcc33', koyu: MEYVELER[p.tur] ? MEYVELER[p.tur].koyu : '#c08a00' });
      for (const y of puanYazilari) efektEkle(y);
      await patlat;
      for (const { r, c } of silinen) {
        parcalar.current.delete(izgara.current[r][c]);
        izgara.current[r][c] = null;
      }
      // Yeni özel parçalar
      for (const o of adim.olusan) {
        const p = parcaAt(o.hucre[0], o.hucre[1]);
        p.tur = o.tur;
        p.ozel = o.ozel;
        olusanlar.push(o);
        efektEkle({ tip: 'donusum', r: o.hucre[0], c: o.hucre[1] });
        parlayarakDonustur(p).start();
      }
      if (adim.olusan.length) {
        cal('ozel_olustu');
        titret('basari');
        yenile();
      }
      // Balonlar yükselir (üstündeki parçayla yer değiştirir); en üsttekiler uçup gider
      let balonUcan = 0;
      const balonAnim = [];
      for (const [r, c] of adim.balonlar || []) {
        const p = parcaAt(r, c);
        if (!p || p.tur !== M.BALON) continue;
        const u = r - 1;
        if (u < 0 || (parcaAt(u, c) || {}).tur === M.DELIK) {
          balonUcan++;
          parcalar.current.delete(p.id);
          izgara.current[r][c] = null;
          efektEkle({ tip: 'balonUc', r, c });
          continue;
        }
        const q = parcaAt(u, c);
        if (q && q.tur === M.BALON) continue;
        izgara.current[u][c] = p.id;
        izgara.current[r][c] = q ? q.id : null;
        balonAnim.push(tasi(p, u, c, 200, Easing.out(Easing.quad)));
        if (q) balonAnim.push(tasi(q, r, c, 200, Easing.in(Easing.quad)));
      }
      if (balonAnim.length || balonUcan) {
        cal(balonUcan ? 'balon_uc' : 'balon_yuksel');
        if (balonUcan) titret('basari');
        yenile();
        await oynat(Animated.parallel(balonAnim));
      }
      const tohumSay = (adim.tohumlar || []).length - civcivSay - anahtarSay - kartopuSay - findikSay - kavanozSay - yapbozSay;
      if (yapbozSay) {
        topla({ yapboz: yapbozSay });
        sayacToplam.yapboz = (sayacToplam.yapboz || 0) + yapbozSay;
        cal('yildiz_2');
      }
      if (kavanozSay) {
        topla({ kavanoz: kavanozSay });
        sayacToplam.kavanoz = (sayacToplam.kavanoz || 0) + kavanozSay;
        cal('bal_temizle');
      }
      if (komurKirilan) {
        topla({ komur: komurKirilan });
        sayacToplam.komur = (sayacToplam.komur || 0) + komurKirilan;
      }
      if (findikSay) {
        topla({ findik: findikSay });
        sayacToplam.findik = (sayacToplam.findik || 0) + findikSay;
        cal('findik');
      }
      const saatSay = silinen.filter((x) => x.p.saat).length;
      const bukSay = silinen.filter((x) => x.p.buk).length;
      const unSay = seviye.carklar ? silinen.filter((x) => !x.kasa && !x.tohum && x.p.tur >= 0 && x.p.tur < 6 && M.carkHucreMi(x.r, x.c)).length : 0;
      topla({ ...adimSayaci(silinen), buz: buzKirilan.length - sarmasikKesilen - sisDagilan - mantarKesilen, sis: sisDagilan, mantar: mantarKesilen, kasa: kasaKirilan, fici: ficiKirilan, kar: karSay, cicek: cicekSay, saat: saatSay, tohum: tohumSay, civciv: civcivSay, anahtar: anahtarSay, kafes: kafesAcilan, bukalemun: bukSay, balon: balonUcan, bal: balSay, fener: fenerSay, domino: dominoSay, kartopu: kartopuSay, istiridye: istSay, un: unSay, sandik: sandikBulunan });
      sarmasikGuncelle();
      sayacToplam.sarmasik += sarmasikKesilen;
      sayacToplam.buz += buzKirilan.length - sarmasikKesilen - sisDagilan - mantarKesilen;
      sayacToplam.mantar = (sayacToplam.mantar || 0) + mantarKesilen;
      sayacToplam.sis += sisDagilan;
      sayacToplam.kasa += kasaKirilan;
      sayacToplam.fici += ficiKirilan;
      sayacToplam.kar += karSay;
      sayacToplam.cicek = (sayacToplam.cicek || 0) + cicekSay;
      sayacToplam.saat = (sayacToplam.saat || 0) + saatSay;
      sayacToplam.civciv = (sayacToplam.civciv || 0) + civcivSay;
      sayacToplam.kafes = (sayacToplam.kafes || 0) + kafesAcilan;
      sayacToplam.bukalemun = (sayacToplam.bukalemun || 0) + bukSay;
      sayacToplam.balon = (sayacToplam.balon || 0) + balonUcan;
      sayacToplam.bal = (sayacToplam.bal || 0) + balSay;
      sayacToplam.fener = (sayacToplam.fener || 0) + fenerSay;
      sayacToplam.domino = (sayacToplam.domino || 0) + dominoSay;
      sayacToplam.kartopu = (sayacToplam.kartopu || 0) + kartopuSay;
      sayacToplam.istiridye = (sayacToplam.istiridye || 0) + istSay;
      sayacToplam.un = (sayacToplam.un || 0) + unSay;
      if (unSay) cal('un');
      sayacToplam.tohum += tohumSay;
      puanEkle(kazanc);

      // Yeni mekanikler (dev meyve, çan, kazan, boya, salyangoz, sincap, kristal, lav, kurdele, bulut...)
      if (tozSay) {
        topla({ toz: tozSay });
        cal('toz');
      }
      sayacToplam.toz = (sayacToplam.toz || 0) + tozSay;
      if (ekA.degis.length || ekA.zemin.length || Object.keys(ekA.sayac).length) {
        for (const d of ekA.degis) hucreEsitle(d.r, d.c, d.tur, d.oz, d.engel);
        for (const z of ekA.zemin) zemin.current[z.r][z.c] = z.v;
        for (const e of ekA.efekt) {
          if (e.tip === 'can') {
            efektEkle({ tip: 'isin', yon: 'satir', r: e.r, c: e.c, renk: '#ffd84a' });
            efektEkle({ tip: 'isin', yon: 'sutun', r: e.r, c: e.c, renk: '#ffd84a' });
          } else if (e.tip === 'pompa') {
            efektEkle({ tip: 'isin', yon: 'satir', r: e.r, c: e.c, renk: '#5ab0ff' });
            efektEkle({ tip: 'isin', yon: 'sutun', r: e.r, c: e.c, renk: '#5ab0ff' });
          } else if (e.tip === 'ates') efektEkle({ tip: 'dalga', r: e.r, c: e.c, yaricap: 1.5, renk: '#ff6a1a' });
          else if (e.tip === 'boru') efektEkle({ tip: 'isin', yon: 'satir', r: e.r, c: e.c, renk: '#5ab0ff' });
          else if (e.tip === 'firildak') efektEkle({ tip: 'isin', yon: e.yon % 2 ? 'satir' : 'sutun', r: e.r, c: e.c, renk: '#ffb84d' });
          else if (e.tip === 'miknatis' || e.tip === 'ayi') efektEkle({ tip: 'dalga', r: e.r, c: e.c, yaricap: 1.5, renk: e.tip === 'ayi' ? '#a8692e' : '#e8323c' });
          else if (e.tip === 'dev') efektEkle({ tip: 'dalga', r: e.r + 0.5, c: e.c + 0.5, yaricap: 2, renk: '#ffd84a' });
          else if (e.tip === 'yagmur') efektEkle({ tip: 'kirilma', tur: 'buz', r: 7, c: e.c });
          else if (e.tip === 'prizma') {
            efektEkle({ tip: 'isin', yon: 'satir', r: e.r, c: e.c, renk: '#ff8ad8' });
            efektEkle({ tip: 'isin', yon: 'sutun', r: e.r, c: e.c, renk: '#8ad8ff' });
            efektEkle({ tip: 'dalga', r: e.r, c: e.c, yaricap: 2.5, renk: '#ffe14a' });
          } else if (e.tip === 'devre' || e.tip === 'karadelik' || e.tip === 'tavsan') efektEkle({ tip: 'dalga', r: e.r, c: e.c, yaricap: 1.5, renk: e.tip === 'devre' ? '#ffe14a' : e.tip === 'karadelik' ? '#6a3ab8' : '#ffffff' });
          else efektEkle({ tip: 'donusum', r: e.r, c: e.c });
        }
        const ef = new Set(ekA.efekt.map((e) => e.tip));
        if (ekA.sayac.kazanDol && !ef.has('kazan')) ef.add('kazanDol');
        if (ekA.sayac.slyAdim && !ef.has('salyangoz')) ef.add('slyAdim');
        // Her olay türünün kendi sesi; aynı adımda en çok iki ses (önemli olan önce)
        const EK_SES = [['dev', 'dev_kir'], ['can', 'can_cal'], ['kazan', 'kazan_tasma'], ['salyangoz', 'salyangoz_bitis'], ['devCatla', 'dev_catla'], ['kristal', 'kristal_kir'], ['boya', 'boya'], ['yagmur', 'yagmur'], ['lav', 'lav_sogu'], ['tas', 'tas_kir'], ['ayna', 'ayna_don'], ['findik', 'sincap'], ['kazanDol', 'kazan_dol'], ['slyAdim', 'salyangoz_adim'], ['ayi', 'ayi_uyan'], ['miknatis', 'miknatis_patla'], ['kapi', 'gizli_kapi'], ['kelebek', 'kelebek'], ['pompa', 'pompa'], ['koza', 'koza_ac'], ['mozaik', 'mozaik'], ['kaya', 'tas_kir'], ['su', 'su_bosalt'], ['paratoner', 'paratoner'], ['hazine', 'sandik'], ['boru', 'boru_akis'], ['agac', 'agac_meyve'], ['ates', 'lav_sogu'], ['orumcek', 'orumcek'], ['kostebek', 'kostebek'], ['firildak', 'firildak'], ['ag', 'ag_kes'], ['fidan', 'fidan_buyu'], ['gunes', 'gunes_dogus'], ['ay', 'ay_dogus'], ['hayvan', 'hayvan_doy'], ['hayvanYe', 'hayvan_ye'], ['fisek', 'fisek'], ['labut', 'labut'], ['top', 'top_yuvarlan'], ['balik', 'balik'], ['recel', 'recel'], ['kart', 'kart_cevir'], ['prizma', 'prizma'], ['devre', 'ampul'], ['yilan', 'yilan_kac'], ['karadelik', 'karadelik'], ['matruskaSon', 'matruska_ac'], ['tavsan', 'tavsan'], ['guvercin', 'guvercin'], ['konfeti', 'konfeti'], ['kumsaati', 'kum_saati'], ['isinlanma', 'isinlanma'], ['ampul', 'ampul'], ['yilanKisa', 'yilan_kisa'], ['kbKucul', 'karadelik_kucul'], ['matruska', 'matruska_ac'], ['pzRenk', 'kristal_kir'], ['cit', 'cit_kir'], ['bilardo', 'bilardo'], ['renkkapi', 'renk_kapi'], ['zincir', 'zincir_kir'], ['saksagan', 'saksagan'], ['tavuk', 'tavuk'], ['misir', 'misir'], ['kopuk', 'kopuk'], ['bataklik', 'bataklik'], ['msIsin', 'misir'], ['dondurma', 'dondurma'], ['mumTamam', 'mum_yak'], ['goktasi', 'goktasi'], ['saatbomba', 'saatli_bomba'], ['yumak', 'yumak'], ['robot', 'robot'], ['ddTop', 'dondurma'], ['mumYak', 'mum_yak'], ['ok', 'ok_kir'], ['ip', 'ip_kes']];
        for (const x of ekA.efekt) if (x.tip === 'kart') ekDuyuru.current.push(t('Kart açıldı: {resim}', { resim: t(M.KART_RESIM[x.resim]) }));
        for (const x of ekA.efekt) {
          if (x.tip === 'tavsan') ekDuyuru.current.push(t('Şapkadan tavşan çıktı, çevresindeki meyveleri yedi!'));
          else if (x.tip === 'guvercin') ekDuyuru.current.push(t('Şapkadan güvercin çıktı, engellere uçtu!'));
          else if (x.tip === 'konfeti') ekDuyuru.current.push(t('Şapkadan konfeti çıktı, iki meyve özel oldu!'));
          else if (x.tip === 'yilanKisa') ekDuyuru.current.push(t('Yılanın kuyruğu kısaldı, {n} parça kaldı', { n: x.n }));
          else if (x.tip === 'kbKucul') ekDuyuru.current.push(t('Kara delik küçüldü'));
          else if (x.tip === 'matruska') ekDuyuru.current.push(t(x.n === 2 ? 'Matruşka açıldı, içinden ortanca bebek çıktı' : 'Matruşka açıldı, içinden küçük bebek çıktı'));
          else if (x.tip === 'ampul') ekDuyuru.current.push(t('Ampul yandı'));
          else if (x.tip === 'ddTop') ekDuyuru.current.push(x.kalan ? t('Dondurma topu gitti, sıradaki {renk}', { renk: sifat(Number(x.kalan[0])) }) : t('Dondurma topu gitti'));
          else if (x.tip === 'mumYak') ekDuyuru.current.push(t('Mum yandı'));
          else if (x.tip === 'robot') ekDuyuru.current.push(t('Robot yürüdü'));
          else if (x.tip === 'msIsin') ekDuyuru.current.push(t(x.n === 1 ? 'Mısır ısındı' : 'Mısır çok sıcak, patlamak üzere'));
          else if (x.tip === 'saksagan') ekDuyuru.current.push(x.n ? t('Saksağan kaçtı, çaldığı {n} özel meyveyi bıraktı', { n: x.n }) : t('Saksağan kaçtı'));
          else if (x.tip === 'harf') ekDuyuru.current.push(t('{harf} harfi tamam', { harf: kelime()[x.i] || '' }) + (kelime()[x.i + 1] ? ', ' + t('sıradaki {harf}', { harf: kelime()[x.i + 1] }) : ''));
          else if (x.tip === 'isinlanma') ekDuyuru.current.push(t('Işınlandı: {h}', { h: hucreSoz(x.r, x.c) }));
        }
        if (ekA.sayac.pzRenk) ekDuyuru.current.push(t('Prizmaya {n} renk eklendi', { n: ekA.sayac.pzRenk }));
        if (ekA.sayac.kumsaati) {
          hamleRef.current += ekA.sayac.kumsaati * M.KUM_HAMLE;
          setHamle(hamleRef.current);
          ekDuyuru.current.push(t('Kum saati: {n} hamle kazandın!', { n: ekA.sayac.kumsaati * M.KUM_HAMLE }));
        }
        const harf = ekA.efekt.find((x) => x.tip === 'harf');
        if (harf) cal('zincir_' + Math.min(6, harf.i + 1));
        const nota = ekA.efekt.find((x) => x.tip === 'nota');
        if (nota) cal('zincir_' + Math.min(6, nota.k + 1));
        let sesN = 0;
        for (const [tip, ad] of EK_SES) if (ef.has(tip) && sesN < 2) {
          cal(ad);
          sesN++;
        }
        if (ef.has('dev') || ef.has('can') || ef.has('kazan') || ef.has('kelebek') || ef.has('kapi') || ef.has('miknatis')) titret('basari');
        const teraziOnce = seviye.terazi ? ['sol', 'sag'].filter((k) => (toplananRef.current[k] || 0) < (seviye.hedef[k] || 0)) : [];
        topla(ekA.sayac);
        for (const [k, v] of Object.entries(ekA.sayac)) sayacToplam[k] = (sayacToplam[k] || 0) + v;
        if (teraziOnce.some((k) => (toplananRef.current[k] || 0) >= seviye.hedef[k])) cal('terazi');
        sarmasikGuncelle();
        yenile();
      }
      // Düşür ve yenilerini getir
      await dusurDoldur();
      if (ekA.alan.length) ekler = [...ekler, ...ekA.alan];
      if (ekA.etiket.length) {
        ekler = [...ekler, ...M.ikizAlan(engelIzgarasi(), ekA.etiket)];
        cal('kurdele');
      }
      // Kartopu patlaması: alanı bir sonraki adımda temizlenir
      if (kartopuAlan.length) ekler = [...ekler, ...kartopuAlan];
      // Kovandan çıkan arılar rastgele engellere vurur (bir sonraki adımda)
      if (ariSay) {
        const h = M.ariHedefleri(turIzgarasi(), engelIzgarasi(), zemin.current, ariSay);
        if (h.length) {
          ekler = [...ekler, ...h];
          for (const [r, c] of h) efektEkle({ tip: 'ari', r, c });
          cal('ari_kovan');
          await bekle(450);
        }
      }
    }
    return { zincir, toplam, patlayan, olusanlar, ...sayacToplam };
  };
  // Bu adımda silinen meyvelerin türlere göre sayısı (toplama hedefi için)
  function adimSayaci(silinen) {
    const s = {};
    for (const { p, kasa, tohum } of silinen) if (!kasa && !tohum && p.tur >= 0 && p.tur < 6) s[p.tur] = (s[p.tur] || 0) + 1;
    return s;
  }

  // ---------- karıştır (hamle kalmazsa) ----------
  const karistir = async (mesaj = t('Hamle kalmadı, meyveler karıştırıldı')) => {
    cal('karistir');
    // Buzlu meyveler ve kasalar yerinde kalır; yalnız hareketli parçalar karışır
    const hepsi = [];
    for (let r = 0; r < M.SATIR; r++) for (let c = 0; c < M.SUTUN; c++) hepsi.push(parcaAt(r, c));
    const sabitYer = hepsi.map((p) => sabit(p));
    const hareketli = hepsi.filter((p, i) => !sabitYer[i]);
    const kilit = kilitIzgarasi();
    let yerlesim = null;
    for (let d = 0; d < 400 && !yerlesim; d++) {
      const kar = hareketli.slice();
      for (let i = kar.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [kar[i], kar[j]] = [kar[j], kar[i]];
      }
      let n = 0;
      const k = hepsi.map((p, i) => (sabitYer[i] ? p : kar[n++]));
      const t = [];
      const oz = [];
      for (let r = 0; r < M.SATIR; r++) {
        t.push(k.slice(r * M.SUTUN, r * M.SUTUN + M.SUTUN).map((p) => p.tur));
        oz.push(k.slice(r * M.SUTUN, r * M.SUTUN + M.SUTUN).map((p) => p.ozel || null));
      }
      if (!M.eslesmeleriBul(t).length && M.hamleBul(t, oz, kilit)) yerlesim = k;
    }
    if (!yerlesim) {
      // Çok nadir: normal meyvelerin türlerini yeniden dağıt
      const t = M.karistir(turIzgarasi());
      for (let r = 0; r < M.SATIR; r++) for (let c = 0; c < M.SUTUN; c++) {
        const p = parcaAt(r, c);
        if (!p.ozel && !sabit(p)) p.tur = t[r][c];
      }
      yerlesim = hepsi;
    }
    izgara.current = [];
    for (let r = 0; r < M.SATIR; r++) izgara.current.push(yerlesim.slice(r * M.SUTUN, r * M.SUTUN + M.SUTUN).map((p) => p.id));
    yenile();
    await oynat(
      Animated.parallel(
        yerlesim.map((p, i) =>
          Animated.sequence([
            Animated.timing(p.olcek, { toValue: 0.7, duration: 120, useNativeDriver: true }),
            tasi(p, Math.floor(i / M.SUTUN), i % M.SUTUN, 380, Easing.inOut(Easing.cubic)),
            Animated.spring(p.olcek, { toValue: 1, speed: 14, bounciness: 8, useNativeDriver: true }),
          ])
        )
      )
    );
    duyur(mesaj);
  };

  // Hiç hamle yapılmadan ve güçlendirici harcanmadan çıkış bedava (can ve seri geri gelir): yanlışlıkla Başla'ya basan can kaybetmesin
  const bedavaCikis = () => asamaRef.current === 'oyun' && !devam && !gucKullanildi.current && hamleRef.current === seviye.hamle;
  // ---------- seviye sonu ----------
  const sonucuGoster = async (basarili) => {
    hizlan(false);
    bittiRef.current = true;
    ipucuDurdur();
    const p = puanRef.current;
    const yildiz = yildizHesapla(seviye, p, basarili);
    const rekor = basarili && enIyi > 0 && p > enIyi;
    const bolumOdulu = basarili && bolumOdulVar;
    const kn = kayipNeden.current;
    const kayip = (cikisKaybi && cikisKaybi()) || {};
    // Yıldız sandığı: bu kazançla eklenen yıldızlar (değerler kayıttan ÖNCE alınır)
    const sd = basarili && sandik ? { onceki: sandik.toplam, yeni: sandik.toplam + Math.max(0, yildiz - sandik.eski), alinan: sandik.alinan } : null;
    const sandikHazir = sd && sd.yeni - sd.alinan * SANDIK_YILDIZ >= SANDIK_YILDIZ;
    bitince &&
      bitince({ no: seviye.no, basarili, yildiz, puan: p, kalan: basarili && kazanKalan.current != null ? kazanKalan.current : Math.max(0, hamleRef.current || 0), ek: !!ekHamleRef.current, ist: istRef.current, neden: !kn ? 'hamle' : kn === 'Saat doldu' ? 'saat' : kn === 'Su tahtayı bastı' ? 'su' : 'diger' });
    // Yıldız ve puan ayrı duyurulmaz: imleç başlığa gelince duyuru yarıda kesiliyordu, bilgi başlığın etiketinde
    const okuma = basarili
      ? t('Seviye {n} tamam!', { n: seviye.no }) + ' ' + t('{n} yıldız', { n: yildiz }) + '. ' + t('Puanın {n}.', { n: p }) + (rekor ? ' ' + t('Yeni rekor!') : '') + (bolumOdulu ? ' ' + t('Bölüm tamamlandı! Her güçlendiriciden 1 tane ve 1 can kazandın.') : '') + (sandikHazir ? ' ' + t('Yıldız sandığı hazır') + '.' : '')
      : `${t(kayipNeden.current || 'Hamleler bitti')}. ${kalanMetni(seviye, toplananRef.current, p)}. ${t('Tekrar dene.')}`;
    setSonuc({ okuma, albumKarti: basarili && !enIyi ? albumKarti(seviye.yeni) : null, basarili, yildiz, puan: p, rekor, bolumOdulu, neden: kayipNeden.current, canGitti: !basarili && !!kayip.can, sandik: sd });
    setAsama('sonuc');
    if (basarili) {
      cal('kazandin');
      setTimeout(() => cal('ovgu_level'), 250);
      titret('basari');
    } else {
      cal('kaybettin');
      titret('hata');
    }
  };

  // Hedef tamamlanınca kalan hamleler çizgili meyveye dönüşüp patlar
  const senlikBasi = useRef(0);
  const [senlikGecildi, setSenlikGecildi] = useState(false);
  useEffect(() => () => hizlan(false), []);
  const senlikGec = () => {
    // Son hamlenin dokunuşu şenliği yanlışlıkla geçmesin
    if (hizli || asamaRef.current !== 'senlik' || Date.now() - senlikBasi.current < 500) return;
    cal('dugme');
    setSenlikGecildi(true);
    setEfektler([]);
    hizlan(true);
  };
  const senlik = async () => {
    setAsama('senlik');
    senlikBasi.current = Date.now();
    kazanKalan.current = Math.max(0, hamleRef.current || 0); // şenlik hamleleri sıfırlar; istatistik ve "son hamle" başarımı gerçek kalanı ister
    setOvgu({ id: ++sonKimlik, metin: 'Garden Party!' });
    istRef.current.senlik = true;
    cal('ovgu_garden');
    okuyucuOdak(() => senlikRef.current, 150); // bilgi, imlecin gittiği 'Şenliği geç' alanının etiketinde
    await bekle(700);
    const donusecek = Math.min(SENLIK_EN_FAZLA, hamleRef.current);
    const fazla = Math.max(0, hamleRef.current - SENLIK_EN_FAZLA);
    const hucreler = [];
    for (let i = 0; i < donusecek; i++) {
      const adaylar = [];
      for (let r = 0; r < M.SATIR; r++) for (let c = 0; c < M.SUTUN; c++) {
        const p = parcaAt(r, c);
        if (p && !p.ozel && !sabit(p)) adaylar.push([r, c]);
      }
      if (!adaylar.length) break;
      const [r, c] = adaylar[Math.floor(Math.random() * adaylar.length)];
      const p = parcaAt(r, c);
      p.ozel = Math.random() < 0.5 ? 'satir' : 'sutun';
      hucreler.push([r, c]);
      efektEkle({ tip: 'donusum', r, c });
      parlayarakDonustur(p).start();
      // Kalan her hamle +100 (23 Aralık 2026): patlamalar tahtayı bir kez temizleyebildiği için çok hamle artırmanın karşılığı yoktu
      puanEkle(SENLIK_PUAN);
      efektEkle({ tip: 'puan', x: c, y: r, metin: '+' + SENLIK_PUAN, renk: MEYVELER[p.tur] ? MEYVELER[p.tur].renk : '#ff7a3d' });
      cal('pling', 0.8);
      hamleRef.current -= 1;
      setHamle(hamleRef.current);
      yenile();
      await bekle(110);
    }
    // Bahçe şenliğinde kalan hamle puanı: dönüşmeyen hamleler de sayılır
    const ekPuan = fazla * SENLIK_FAZLA_PUAN + Math.max(0, hamleRef.current - fazla) * SENLIK_PUAN;
    if (ekPuan > 0) {
      puanEkle(ekPuan);
      efektEkle({ tip: 'puan', x: 3.5, y: 3.5, metin: '+' + ekPuan, renk: '#ff7a3d' });
    }
    hamleRef.current = 0;
    setHamle(0);
    // Tahtadaki bütün özel parçalar da patlar
    for (let r = 0; r < M.SATIR; r++) for (let c = 0; c < M.SUTUN; c++) if (parcaAt(r, c).ozel) hucreler.push([r, c]);
    await bekle(250);
    if (hucreler.length) await cozumle({ ek: hucreler });
    await bekle(400);
    sonucuGoster(true);
  };

  // ---------- hamleler bitince ek hamle teklifi (her denemede bir kez; ileride ödüllü reklam) ----------
  const teklifGoster = () => {
    ipucuDurdur();
    // Hamle bitti: yarım kayıt silinir (teklif sırasında kapatılırsa kaybetmiş sayılır)
    if (yarimKaydet && !botRef.current) {
      sonKayit.current = '';
      yarimKaydet(null);
    }
    setOdulDurum(null);
    if (odulluVarMi()) odulluOnYukle('hamle');
    setAsama('teklif');
    cal('gecersiz', 0.7);
    titret('hata');
    duyur(`${t('Hamleler bitti')}. ${kalanMetni(seviye, toplananRef.current, puanRef.current)}. ${t('{n} hamle daha ister misin?', { n: EK_HAMLE })}`);
  };
  const ekHamleAl = async () => {
    if (ekHamleRef.current || asamaRef.current !== 'teklif') return;
    ekHamleRef.current = true;
    hamleRef.current += EK_HAMLE;
    setHamle(hamleRef.current);
    setAsama('oyun');
    cal('ozel_olustu');
    titret('basari');
    duyur(t('{n} hamle eklendi', { n: EK_HAMLE }));
    if (!hamleVar()) await karistir();
    mesgul.current = false;
    yenile();
    ipucuKur();
  };
  // +5 hamle reklamla (20 Aralık 2026, Murat): reklam yapılamayan derlemede eskisi gibi ücretsiz
  const ekHamleReklam = async () => {
    if (ekHamleRef.current || asamaRef.current !== 'teklif' || odulDurum === 'yukle') return;
    if (!odulluVarMi() || botRef.current) return ekHamleAl();
    setOdulDurum('yukle');
    duyur(t('Reklam yükleniyor'));
    const s = await odulluGoster('hamle');
    if (asamaRef.current !== 'teklif') return;
    if (s === 'kazanildi') {
      setOdulDurum(null);
      return ekHamleAl();
    }
    const m = t(odulluHataMetni(s));
    setOdulDurum(m);
    duyur(m);
  };
  // Teklif kartında elindeki +3 Hamle güçlendiricisi de kullanılabilir (reklam teklifi hakkı durur)
  const teklifHamle3 = async () => {
    if (asamaRef.current !== 'teklif' || odulDurum === 'yukle' || !(gucRef.current.hamle3 > 0)) return;
    asamaRef.current = 'oyun';
    gucHarca && gucHarca('hamle3');
    hamleRef.current += 3;
    setHamle(hamleRef.current);
    setAsama('oyun');
    cal('ozel_olustu');
    titret('basari');
    duyur(t('{n} hamle eklendi', { n: 3 }));
    if (!hamleVar()) await karistir();
    mesgul.current = false;
    yenile();
    ipucuKur();
  };
  const teklifiReddet = () => {
    if (asamaRef.current !== 'teklif' || odulDurum === 'yukle') return;
    ekHamleRef.current = true;
    sonucuGoster(false);
  };

  // ---------- güçlendiriciler ----------
  const GUC_AD = { cekic: K('Çekiç kalmadı'), karistir: K('Karıştır kalmadı'), hamle3: K('Artı 3 hamle kalmadı') };
  const gucModuAyarla = (m) => {
    gucModuRef.current = m;
    setGucModu(m);
  };
  const gucBas = async (ad) => {
    if (asamaRef.current !== 'oyun' || bittiRef.current) return;
    if (mesgul.current) return;
    if (gucModuRef.current === 'cekic' && ad === 'cekic') {
      gucModuAyarla(null);
      duyur(t('Çekiç bırakıldı'));
      return;
    }
    if (!(gucRef.current[ad] > 0)) {
      cal('gecersiz');
      titret('hata');
      duyur(t(GUC_AD[ad]));
      setGucNotu(t(GUC_AD[ad]));
      clearTimeout(gucNotuZaman.current);
      gucNotuZaman.current = setTimeout(() => setGucNotu(null), 1800);
      return;
    }
    if (ad === 'cekic') {
      seciliAyarla(null);
      ipucuDurdur();
      gucModuAyarla('cekic');
      cal('secim');
      titret('hafif');
      duyur(t('Çekiç hazır. Kırmak istediğin parçaya dokun.'));
      return;
    }
    gucModuAyarla(null);
    gucHarca && gucHarca(ad);
    if (ad === 'karistir') {
      mesgul.current = true;
      ipucuDurdur();
      seciliAyarla(null);
      await karistir(t('Meyveler karıştırıldı'));
      mesgul.current = false;
      yenile();
      ipucuKur();
    } else if (ad === 'hamle3') {
      hamleRef.current += 3;
      setHamle(hamleRef.current);
      cal('ozel_olustu');
      titret('basari');
      duyur(t('{n} hamle eklendi', { n: 3 }) + '. ' + t('{n} hamle', { n: hamleRef.current }));
    }
  };
  const cekicVur = async (h) => {
    const p = parcaAt(h[0], h[1]);
    if (!p || p.tur === M.DELIK) return;
    if (p.kafes) {
      cal('kafes');
      titret('hata');
      duyur(t('Kafes çekiçle kırılmaz, anahtarı en alta indir'));
      salla(p).start();
      return;
    }
    if (M.inenMi(p.tur)) {
      cal('gecersiz');
      titret('hata');
      duyur(t(p.tur === M.KARTOPU ? 'Kartopu kırılamaz, onu en alt sıraya indir' : p.tur === M.ANAHTAR ? 'Anahtar kırılamaz, onu en alt sıraya indir' : p.tur === M.CIVCIV ? 'Civciv kırılamaz, onu en alt sıraya indir' : 'Tohum kırılamaz, onu en alt sıraya indir'));
      salla(p).start();
      return;
    }
    gucModuAyarla(null);
    gucHarca && gucHarca('cekic');
    mesgul.current = true;
    ipucuDurdur();
    seciliAyarla(null);
    cal('cekic');
    titret('guclu');
    sars(5);
    await oynat(
      Animated.sequence([
        Animated.timing(p.olcek, { toValue: 0.75, duration: 90, useNativeDriver: true }),
        Animated.timing(p.olcek, { toValue: 1.1, duration: 90, useNativeDriver: true }),
      ])
    );
    p.olcek.setValue(1);
    const sonuc = await cozumle({ ek: [h] });
    await hamleSonrasi(sonuc, true);
  };

  // ---------- hamle ----------
  // İki çözüm sonucunu birleştirir (hamle + bant kayması gibi)
  const sonucBirlestir = (a, b) => {
    const y = { ...a, patlayan: { ...a.patlayan }, olusanlar: [...a.olusanlar, ...b.olusanlar], zincir: Math.max(a.zincir, b.zincir) };
    for (const [k, v] of Object.entries(b.patlayan)) y.patlayan[k] = (y.patlayan[k] || 0) + v;
    for (const k of Object.keys(b)) if (typeof b[k] === 'number' && k !== 'zincir') y[k] = (a[k] || 0) + b[k];
    return y;
  };
  // Taşıyıcı bant: bant satırları bir kare kayar (uçtan çıkan öbür uçtan girer), sonra oluşan eşleşmeler çözülür
  const bantKaydir = async () => {
    cal('ruzgar');
    const yeni = izgara.current.map((s) => s.slice());
    const animler = [];
    const sarmalar = [];
    for (const { satir: r, yon } of seviye.bant)
      for (let c = 0; c < M.SUTUN; c++) {
        const id = izgara.current[r][c];
        const y = (c + yon + M.SUTUN) % M.SUTUN;
        yeni[r][y] = id;
        const p = parcalar.current.get(id);
        if (!p) continue;
        if (Math.abs(y - c) > 1) {
          sarmalar.push([p, r, y, yon]);
          animler.push(Animated.timing(p.poz, { toValue: { x: c + yon, y: r }, duration: 220, easing: Easing.inOut(Easing.quad), useNativeDriver: true }));
        } else animler.push(tasi(p, r, y, 220, Easing.inOut(Easing.quad)));
      }
    await oynat(Animated.parallel(animler));
    await oynat(
      Animated.parallel(
        sarmalar.map(([p, r, y, yon]) => {
          p.poz.setValue({ x: y - yon, y: r });
          return tasi(p, r, y, 160);
        })
      )
    );
    izgara.current = yeni;
    yenile();
    return cozumle();
  };

  // Değirmen çarkları saat yönünde bir kare döner (üstündeki parçalar taşınır), sonra oluşan eşleşmeler çözülür
  const carkDondur = async () => {
    cal('cark');
    const yeni = izgara.current.map((s) => s.slice());
    const animler = [];
    for (const [r0, c0] of seviye.carklar) {
      const h = M.carkSirasi(r0, c0);
      if (h.some(([r, c]) => (parcaAt(r, c) || {}).tur === M.DELIK)) continue;
      h.forEach(([r, c], i) => {
        const [y0, y1] = h[(i + 1) % 4];
        const id = izgara.current[r][c];
        yeni[y0][y1] = id;
        const p = parcalar.current.get(id);
        if (p) animler.push(tasi(p, y0, y1, 260, Easing.inOut(Easing.quad)));
      });
    }
    await oynat(Animated.parallel(animler));
    izgara.current = yeni;
    yenile();
    return cozumle();
  };

  // Bukalemun meyveler bir sonraki renge geçer, sonra oluşan eşleşmeler çözülür
  const bukalemunDegistir = async () => {
    const liste = [];
    for (let r = 0; r < M.SATIR; r++)
      for (let c = 0; c < M.SUTUN; c++) {
        const p = parcaAt(r, c);
        if (p && p.buk && p.tur >= 0 && p.tur < seviye.tur) liste.push([p, r, c]);
      }
    if (!liste.length) return null;
    cal('bukalemun', 0.8);
    for (const [p, r, c] of liste) {
      p.tur = (p.tur + 1) % seviye.tur;
      efektEkle({ tip: 'donusum', r, c });
      parlayarakDonustur(p).start();
    }
    yenile();
    await bekle(260);
    return cozumle();
  };

  // Kurbağalar komşu meyveyi yer; doyan kurbağa çevresini patlatır
  const kurbagaBeslen = async () => {
    const kurbalar = [];
    for (let r = 0; r < M.SATIR; r++) for (let c = 0; c < M.SUTUN; c++) if ((parcaAt(r, c) || {}).tur === M.KURBAGA) kurbalar.push([r, c]);
    if (!kurbalar.length) return null;
    const yenen = {};
    const patlamalar = [];
    let doyan = 0;
    for (const [r, c] of kurbalar) {
      const k = parcaAt(r, c);
      const h = M.kurbagaHedefi(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), r, c);
      if (!k || !h) continue;
      const m = parcaAt(h[0], h[1]);
      yenen[m.tur] = (yenen[m.tur] || 0) + 1;
      await oynat(
        Animated.parallel([
          tasi(k, h[0], h[1], 220, Easing.out(Easing.back(1.4))),
          Animated.timing(m.olcek, { toValue: 0, duration: 200, useNativeDriver: true }),
        ])
      );
      parcalar.current.delete(m.id);
      izgara.current[h[0]][h[1]] = k.id;
      izgara.current[r][c] = null;
      k.kurb = (k.kurb || 0) + 1;
      cal('kurbaga_ye');
      if (k.kurb >= M.KURBAGA_DOY) {
        doyan++;
        patlamalar.push(h);
        parcalar.current.delete(k.id);
        izgara.current[h[0]][h[1]] = null;
        efektEkle({ tip: 'dalga', r: h[0], c: h[1], yaricap: 1, renk: '#7ad06a' });
        cal('kurbaga_patla');
        titret('guclu');
        sars(5);
      }
      yenile();
    }
    topla({ ...yenen, kurbaga: doyan });
    puanEkle(Object.values(yenen).reduce((a, b) => a + b, 0) * 20);
    await dusurDoldur();
    const z = await cozumle({ ek: M.kurbagaAlani(patlamalar) });
    z.kurbaga = (z.kurbaga || 0) + doyan;
    for (const [t, n] of Object.entries(yenen)) z.patlayan[t] = (z.patlayan[t] || 0) + n;
    return z;
  };

  const hamleSonrasi = async (sonuc, cekicle = false) => {
    if (seviye.yasaklar && !cekicle && sonuc.yasak) {
      hamleRef.current = Math.max(0, hamleRef.current - 1);
      setHamle(hamleRef.current);
      titret('hata');
      cal('gecersiz');
      ekDuyuru.current.push(t('Yasak renk! Bir hamle gitti'));
    }
    // Ayna: oyuncunun hamlesinin aynası (öbür yarıda) eşleşme oluşturuyorsa kendiliğinden yapılır
    let aynaYapildi = false;
    if (seviye.ayna && !cekicle && sonHamle.current && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      const m = M.aynaHamlesi(sonHamle.current, turIzgarasi(), ozIzgarasi(), engelIzgarasi());
      sonHamle.current = null;
      if (m) {
        await bekle(200);
        cal('ayna_hamle');
        efektEkle({ tip: 'donusum', r: m[0][0], c: m[0][1] });
        const z = await hamleYap(m[0], m[1], true);
        if (z) {
          aynaYapildi = true;
          sonuc = sonucBirlestir(sonuc, z);
        }
      }
    }
    // Uzay: yerçekimi her N çekiçsiz hamlede bir döner
    let yonDegisti = null;
    if (seviye.yercekimi && !cekicle) {
      yonSayac.current += 1;
      if (yonSayac.current % seviye.yercekimi.aralik === 0) {
        const l = seviye.yercekimi.yonler;
        M.yonAyarla(l[(l.indexOf(M.yercekimiYonu()) + 1) % l.length]);
        yonDegisti = M.yercekimiYonu();
        setYon(yonDegisti);
        cal('yercekimi');
        titret('orta');
      }
    }
    // Kurbağalar yer
    if (seviye.hedef.kurbaga && !cekicle && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      const k = await kurbagaBeslen();
      if (k) sonuc = sonucBirlestir(sonuc, k);
    }
    // Bukalemunlar renk değiştirir
    let bukDegisti = false;
    if (seviye.hedef.bukalemun && !cekicle && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      const b = await bukalemunDegistir();
      if (b) {
        bukDegisti = true;
        sonuc = sonucBirlestir(sonuc, b);
      }
    }
    // Rüzgâr: bant satırları kayar
    if (seviye.bant && seviye.bant.length && !cekicle && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      sonuc = sonucBirlestir(sonuc, await bantKaydir());
    }
    // Değirmen çarkları her 2 hamlede döner
    let carkDondu = false;
    if (seviye.carklar && seviye.carklar.length && !cekicle) {
      carkSayac.current += 1;
      if (carkSayac.current % M.CARK_ARALIK === 0 && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
        carkDondu = true;
        sonuc = sonucBirlestir(sonuc, await carkDondur());
      }
    }
    // Yeni kurallar: hayalet, lav, sincap, tren, panayır, kuyruklu yıldız, ışık kulesi
    let ekOlay = [];
    let ekKayip = null;
    if (!cekicle && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      ekSayac.current += 1;
      const y = M.ekKurallar({ t: turIzgarasi(), oz: ozIzgarasi(), engel: engelIzgarasi(), zemin: zemin.current }, seviye, { yapilan: ekSayac.current, sonHamle: sonTakas.current });
      ekOlay = y.olaylar;
      if (y.zemin) zemin.current = y.zemin;
      if (y.ceza) {
        hamleRef.current = Math.max(0, hamleRef.current - y.ceza);
        setHamle(hamleRef.current);
        titret('hata');
      }
      if (y.kaybet) ekKayip = y.kaybet;
      if (y.olaylar.length || y.ek.length) {
        if (y.tasimalar.length) {
          const yeni = izgara.current.map((s) => s.slice());
          const animler = [];
          for (const { eski, yeni: h } of y.tasimalar) {
            const id = izgara.current[eski[0]][eski[1]];
            yeni[h[0]][h[1]] = id;
            const p = parcalar.current.get(id);
            if (p) animler.push(tasi(p, h[0], h[1], 240, Easing.inOut(Easing.quad)));
          }
          cal(y.olaylar.some((o) => o.tip === 'vagon' || o.tip === 'vagonVardi') ? 'tren_ilerle' : y.olaylar.some((o) => o.tip === 'karinca' || o.tip === 'yilan' || o.tip === 'yilanUzadi' || o.tip === 'tavuk' || o.tip === 'yumak' || o.tip === 'yapboz') ? 'salyangoz_adim' : 'kapi', 0.7);
          await oynat(Animated.parallel(animler));
          izgara.current = yeni;
        }
        let kalkan = false;
        for (let r = 0; r < M.SATIR; r++)
          for (let c = 0; c < M.SUTUN; c++) {
            const p = parcaAt(r, c);
            const e = engelIzgarasi()[r][c];
            if ((p ? p.tur : -1) !== y.t[r][c] || (p ? p.ozel || null : null) !== (y.oz[r][c] || null) || e !== y.engel[r][c]) {
              if (y.t[r][c] === -1) kalkan = true;
              hucreEsitle(r, c, y.t[r][c], y.oz[r][c] || null, y.engel[r][c]);
              efektEkle({ tip: 'donusum', r, c });
            }
          }
        if (y.puan) puanEkle(y.puan);
        if (Object.keys(y.sayac).length) topla(y.sayac);
        for (const o of y.olaylar) {
          if (o.tip === 'yildiz') efektEkle({ tip: 'isin', r: 0, c: o.c, yon: 'sutun', renk: '#fff3a0' });
          if (o.tip === 'simsekParatoner') efektEkle({ tip: 'isin', r: 0, c: o.c, yon: 'sutun', renk: '#bfe0ff' });
          if (o.tip === 'simsek') { efektEkle({ tip: 'isin', r: o.hucre[0], c: o.hucre[1], yon: 'sutun', renk: '#bfe0ff' }); sars(4); }
        }
        const OLAY_SES = { yildiz: 'yildiz_dus', panayir: 'panayir', vagonVardi: 'tren_vardi', lavYay: 'lav_yay', hayalet: 'hayalet', sincap: 'sincap', isik: 'isik', suYukseldi: 'su_yuksel', suBasti: 'su_basti', yaprakYendi: 'tirtil_ye', miknatis: 'miknatis', cekim: 'miknatis', miknatisPatladi: 'miknatis_patla', karincaVardi: 'karinca', simsek: 'simsek', simsekParatoner: 'paratoner', ag: 'orumcek', kostebek: 'kostebek', agac: 'agac_meyve', gunduz: 'gunes_dogus', kartCift: 'kart_cift', yanki: 'yanki', yilanUzadi: 'yilan_uza', karadelik: 'karadelik', saksagan: 'saksagan', batti: 'bataklik', bombaPatladi: 'saatli_bomba', bombaUyari: 'saatli_bomba', goktasiIsaret: 'goktasi', goktasiDustu: 'tas_kir', mumSondu: 'mum_son', yasak: 'yasak_renk' };
        for (const t of new Set(y.olaylar.map((o) => o.tip))) if (OLAY_SES[t]) cal(OLAY_SES[t]);
        sarmasikGuncelle();
        yenile();
        if (kalkan) await dusurDoldur();
        sonuc = sonucBirlestir(sonuc, await cozumle({ ek: y.ek }));
      }
    }
    // İstiridyeler açılır / kapanır
    let istiridyeAcik = null;
    if (seviye.hedef.istiridye && !cekicle && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      let n = 0;
      let acik = 0;
      for (const q of parcalar.current.values())
        if (q.tur === M.ISTIRIDYE) {
          q.ist = q.ist ? 0 : 1;
          n++;
          if (q.ist) acik++;
          Animated.sequence([
            Animated.timing(q.olcek, { toValue: 0.85, duration: 90, useNativeDriver: true }),
            Animated.spring(q.olcek, { toValue: 1, speed: 16, bounciness: 10, useNativeDriver: true }),
          ]).start();
        }
      if (n) {
        istiridyeAcik = acik;
        cal('istiridye_don');
        yenile();
      }
    }
    // Sipariş: bu hamlede patlayan meyveler ve oluşan özel parçalar açık siparişe işlenir
    let siparisBitti = null;
    if (seviye.hedef.siparis) {
      const ic = { topla: { ...sonuc.patlayan } };
      for (const o of sonuc.olusanlar) {
        const k = 'ozel_' + M.ozelSiparisAdi(o.ozel);
        ic[k] = (ic[k] || 0) + 1;
      }
      const once = toplananRef.current.siparis || 0;
      toplananRef.current = M.siparisIlerlet({ ...toplananRef.current }, seviye, ic);
      setToplanan(toplananRef.current);
      if ((toplananRef.current.siparis || 0) > once) {
        siparisBitti = seviye.siparisler[toplananRef.current.siparis] || 'son';
        cal('siparis');
        titret('basari');
      }
    }
    // Saatler: her (çekiçsiz) hamlede bir azalır
    let saatDoldu = false;
    let enAzSaat = null;
    if (seviye.hedef.saat && !cekicle && !hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      for (const q of parcalar.current.values())
        if (q.saat) {
          q.saat -= 1;
          enAzSaat = enAzSaat == null ? q.saat : Math.min(enAzSaat, q.saat);
          if (q.saat <= 0) saatDoldu = true;
        }
      if (enAzSaat != null) {
        cal(saatDoldu ? 'saat_alarm' : 'saat_tik', saatDoldu ? 1 : 0.6);
        yenile();
      }
    }
    const p = Object.entries(sonuc.patlayan).map(([tur, n]) => sayiliMeyve(n, Number(tur)));
    const o = sonuc.olusanlar.map((x) => (x.ozel === 'gokkusagi' || !OZEL_AD[x.ozel] ? t('Gökkuşağı oluştu') : t('{ad} oluştu', { ad: t(OZEL_AD[x.ozel], { meyve: meyveAd(x.tur) }) })));
    duyur(
      [...ekDuyuru.current.splice(0), p.length ? t('{liste} patladı', { liste: p.join(', ') }) : '', sonuc.buz ? t('{n} buz kırıldı', { n: sonuc.buz }) : '', sonuc.kasa ? t('{n} kasa kırıldı', { n: sonuc.kasa }) : '', sonuc.fici ? t('{n} fıçı kırıldı', { n: sonuc.fici }) : '', sonuc.sarmasik ? t('{n} sarmaşık kesildi', { n: sonuc.sarmasik }) : '', sonuc.sis ? t('{n} sis dağıldı', { n: sonuc.sis }) : '', ...EK_HEDEF.map((e) => (sonuc[e.k] ? e.olay(sonuc[e.k]) : '')), sonuc.ayi ? t('Ayı uyandı ve üç kasa devirdi!') : '', sonuc.koza ? (sonuc.koza > 1 ? t('{n} tırtıl koza oldu', { n: sonuc.koza }) : t('Tırtıl koza oldu')) : '', sonuc.kar ? t('{n} kat kar eridi', { n: sonuc.kar }) : '', sonuc.tohum ? (sonuc.tohum > 1 ? t('{n} tohum çiçek açtı', { n: sonuc.tohum }) : t('Tohum çiçek açtı')) : '', ...o, sonuc.zincir >= 2 ? t('{n} zincir', { n: sonuc.zincir }) : '', bukDegisti ? t('Bukalemunlar renk değiştirdi') : '', ...ekOlay.map(ekOlayMetni), carkDondu ? t('Çarklar döndü') : seviye.carklar && !cekicle && carkSayac.current % M.CARK_ARALIK ? t('Çarklar bir hamle sonra dönecek') : '', aynaYapildi ? t('Ayna hamlesi yapıldı') : '', istiridyeAcik != null ? (istiridyeAcik ? t('İstiridyeler döndü, {n} tanesi açık', { n: istiridyeAcik }) : t('İstiridyelerin hepsi kapalı')) : '', yonDegisti ? t('Yerçekimi döndü, meyveler artık {yon} düşüyor', { yon: t(M.YON_AD[yonDegisti]) }) : '', siparisBitti ? (siparisBitti === 'son' ? t('Son sipariş tamam!') : t('Sipariş tamam! Sıradaki: {ad}', { ad: siparisAdi(siparisBitti, siparisBitti.n) })) : '', seviye.hedef.mantar && !cekicle && toplananRef.current.mantarKalan > 0 && (mantarSayac.current + 1) % M.MANTAR_ARALIK ? t('Mantarlar {n} hamle sonra çoğalacak', { n: M.MANTAR_ARALIK - ((mantarSayac.current + 1) % M.MANTAR_ARALIK) }) : '', saatDoldu ? t('Saat doldu!') : enAzSaat != null && enAzSaat <= 3 ? t('Dikkat, saatli meyvede {n} hamle kaldı', { n: enAzSaat }) : '', kalanMetni(seviye, toplananRef.current, puanRef.current), t('{n} hamle', { n: hamleRef.current })]
        .filter(Boolean)
        .join('. ')
    );
    if (hedefTamam(seviye, toplananRef.current, puanRef.current)) {
      await senlik();
      return;
    }
    if (saatDoldu || ekKayip) {
      // Süresi dolan saatli meyve ya da tahtayı basan su: seviye kaybedilir (+5 hamle teklifi yok)
      titret('hata');
      sars(6);
      kayipNeden.current = ekKayip === 'su' ? K('Su tahtayı bastı') : K('Saat doldu');
      await bekle(700);
      sonucuGoster(false);
      return;
    }
    // Bu hamlede hiç sarmaşık kesilmediyse sarmaşık yanındaki bir meyveye yayılır
    if (seviye.hedef.sarmasik && !sonuc.sarmasik && !cekicle) {
      const y = M.sarmasikYay(turIzgarasi(), ozIzgarasi(), engelIzgarasi());
      if (y) {
        const p = parcaAt(y.hucre[0], y.hucre[1]);
        p.sarmasik = true;
        efektEkle({ tip: 'kirilma', tur: 'yaprak', r: y.hucre[0], c: y.hucre[1], az: true });
        cal('sarmasik_yay');
        titret('hafif');
        await oynat(
          Animated.sequence([
            Animated.timing(p.olcek, { toValue: 0.85, duration: 120, useNativeDriver: true }),
            Animated.spring(p.olcek, { toValue: 1, speed: 16, bounciness: 10, useNativeDriver: true }),
          ])
        );
        sarmasikGuncelle();
        yenile();
        duyur(t('Sarmaşık yayıldı, {h}', { h: hucreSoz(y.hucre[0], y.hucre[1]) }));
      }
    }
    // Bal: hamlede hiç bal silinmediyse yanındaki bir kareye yayılır
    if (seviye.hedef.bal && !sonuc.bal && !cekicle && (toplananRef.current.balKalan || 0) > 0) {
      const y = M.balYay(turIzgarasi(), zemin.current);
      if (y) {
        zemin.current = y.zemin;
        efektEkle({ tip: 'kirilma', tur: 'bal', r: y.hucre[0], c: y.hucre[1], az: true });
        cal('bal_yay');
        sarmasikGuncelle();
        yenile();
        duyur(t('Bal yayıldı, {h}', { h: hucreSoz(y.hucre[0], y.hucre[1]) }));
      }
    }
    // Mantar: her 3 çekiçsiz hamlede bir yayılır
    if (seviye.hedef.mantar && !cekicle) {
      mantarSayac.current += 1;
      if (mantarSayac.current % M.MANTAR_ARALIK === 0) {
        const y = M.sarmasikYay(turIzgarasi(), ozIzgarasi(), engelIzgarasi(), Math.random, 'mantar');
        if (y) {
          const p = parcaAt(y.hucre[0], y.hucre[1]);
          p.mantar = true;
          efektEkle({ tip: 'kirilma', tur: 'mantar', r: y.hucre[0], c: y.hucre[1], az: true });
          cal('mantar');
          titret('hafif');
          await oynat(
            Animated.sequence([
              Animated.timing(p.olcek, { toValue: 0.85, duration: 120, useNativeDriver: true }),
              Animated.spring(p.olcek, { toValue: 1, speed: 16, bounciness: 10, useNativeDriver: true }),
            ])
          );
          sarmasikGuncelle();
          yenile();
          duyur(t('Mantar çoğaldı, {h}', { h: hucreSoz(y.hucre[0], y.hucre[1]) }));
        }
      }
    }
    if (sonuc.zincir >= 2) ovguSoyle(Math.min(OVGU_SES.length - 1, sonuc.zincir));
    {
      const ist = istRef.current;
      if (!ist.tur) ist.tur = {};
      for (const [k, n] of Object.entries(sonuc.patlayan || {})) { ist.meyve += n || 0; ist.tur[k] = (ist.tur[k] || 0) + (n || 0); }
      for (const o of sonuc.olusanlar || []) {
        if (o.ozel === 'satir' || o.ozel === 'sutun') ist.cizgili++;
        else if (o.ozel === 'bomba') ist.bomba++;
        else if (o.ozel === 'gokkusagi') ist.gokkusagi++;
      }
      if (sonuc.zincir >= 5) ist.fantastic = true;
    }
    if (hamleRef.current <= 0) {
      await bekle(300);
      if (!ekHamleRef.current) teklifGoster();
      else sonucuGoster(false);
      return;
    }
    if (!hamleVar()) await karistir();
    mesgul.current = false;
    yenile();
    ipucuKur();
  };

  // ayna: Ayna Gölü'nde kendiliğinden yapılan aynalanmış hamle (hamle harcamaz, sonucu döndürür)
  const hamleYap = async (a, b, ayna = false) => {
    if (!ayna && (mesgul.current || bittiRef.current)) return;
    if (!ayna && gucModuRef.current) return; // çekiç seçiliyken kaydırma takas yapmaz
    if (!ayna) elKaldir();
    if (a[0] < 0 || a[1] < 0 || b[0] < 0 || b[1] < 0 || a[0] >= M.SATIR || b[0] >= M.SATIR || a[1] >= M.SUTUN || b[1] >= M.SUTUN) return;
    const pa = parcaAt(a[0], a[1]);
    const pb = parcaAt(b[0], b[1]);
    if (kilitli(pa) || kilitli(pb)) {
      // Buzlu meyve ve kasa yer değiştiremez
      mesgul.current = true;
      seciliAyarla(null);
      cal('gecersiz');
      titret('hata');
      const k = kilitli(pa) ? pa : pb;
      duyur(t(k.tur === M.DELIK ? 'Orası boş, meyve gidemez' : k.tur === M.BALON ? 'Balon yer değiştiremez, yanında eşleşme yap' : k.tur === M.ISTIRIDYE ? 'İstiridye yer değiştiremez, açıkken yanında eşleşme yap' : k.tur === M.FENER ? 'Fener yer değiştiremez, özel meyveyle yak' : k.tur === M.KOVAN ? 'Kovan yer değiştiremez, yanında eşleşme yap, arı çıksın' : k.tur === M.DOMINO ? 'Domino yer değiştiremez, yanında eşleşme yap, devrilsin' : k.tur === M.KASA ? 'Kasa yer değiştiremez' : M.ficiMi(k.tur) ? 'Fıçı yer değiştiremez' : k.sarmasik ? 'Sarmaşıklı meyve yer değiştiremez' : k.sis ? 'Sisli kare yer değiştiremez' : k.mantar ? 'Mantarlı meyve yer değiştiremez' : k.kafes ? 'Kafesli meyve yer değiştiremez, anahtarı en alta indir' : k.buz ? 'Buzlu meyve yer değiştiremez' : 'Bu kare yer değiştiremez, yanında eşleşme yap'));
      await oynat(salla(k));
      mesgul.current = false;
      ipucuKur();
      return;
    }
    if (!ayna && (seviye.citler || seviye.oklar) && M.takasEngelli(zemin.current, a, b)) {
      mesgul.current = true;
      seciliAyarla(null);
      cal('gecersiz');
      titret('hata');
      duyur(t(M.citArasi(zemin.current, a, b) ? 'Aralarında çit var, yer değiştiremezler. Çitin yanında eşleşme yap, kırılsın' : 'Oklu kare yalnız okun gösterdiği yöne kaydırılır'));
      await oynat(salla(pa));
      mesgul.current = false;
      ipucuKur();
      return;
    }
    mesgul.current = true;
    ipucuDurdur();
    seciliAyarla(null);
    const bir = M.birlesim(turIzgarasi(), ozIzgarasi(), a, b);
    if (bir) {
      const tur = bir.etki === 'gokkusagi' ? (bir.donusum.length ? 'gokkusagi' : null) : bir.etki;
      if (tur) istRef.current.birlesim[tur] = (istRef.current.birlesim[tur] || 0) + 1;
    }
    for (const p of [pa, pb]) {
      p.zip.stopAnimation();
      p.zip.setValue(0);
      p.ez.stopAnimation();
      p.ez.setValue(0);
    }
    cal('takas', 0.7);
    titret('hafif');
    // Buz pisti: itilen meyve pist boyunca kayar, aradakiler birer kare geri gelir
    const pist = bir ? null : M.pistHareket(turIzgarasi(), a, b);
    if (pist) {
      const eskiIz = izgara.current.map((s2) => s2.slice());
      const parcalarH = pist.map(([e, n]) => [parcalar.current.get(eskiIz[e[0]][e[1]]), e, n]);
      await oynat(Animated.parallel(parcalarH.map(([q, , n]) => tasi(q, n[0], n[1], 260, Easing.out(Easing.quad)))));
      for (const [q, , n] of parcalarH) izgara.current[n[0]][n[1]] = q.id;
      if (!M.eslesmeleriBul(turIzgarasi()).length) {
        cal('gecersiz');
        titret('hata');
        await oynat(Animated.parallel(parcalarH.map(([q, e]) => tasi(q, e[0], e[1], 200, Easing.out(Easing.back(1.4))))));
        izgara.current = eskiIz;
        duyur(t('Eşleşme olmadı'));
        mesgul.current = false;
        yenile();
        ipucuKur();
        return;
      }
      if (!ayna) {
        hamleRef.current -= 1;
        setHamle(hamleRef.current);
        sonHamle.current = [a, b];
        sonTakas.current = [a, b];
      }
      const sonuc = await cozumle({ hamleHucre: [a, pist[0][1]] });
      if (ayna) return sonuc;
      await hamleSonrasi(sonuc);
      return;
    }
    await oynat(
      Animated.parallel([
        tasi(pa, b[0], b[1], 160, Easing.inOut(Easing.quad)),
        tasi(pb, a[0], a[1], 160, Easing.inOut(Easing.quad)),
        Animated.sequence([
          Animated.timing(pa.olcek, { toValue: 1.15, duration: 80, useNativeDriver: true }),
          Animated.timing(pa.olcek, { toValue: 1, duration: 80, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(pb.olcek, { toValue: 0.88, duration: 80, useNativeDriver: true }),
          Animated.timing(pb.olcek, { toValue: 1, duration: 80, useNativeDriver: true }),
        ]),
      ])
    );
    izgara.current[a[0]][a[1]] = pb.id;
    izgara.current[b[0]][b[1]] = pa.id;

    if (bir) {
      // Birleşim: takastan sonra merkez öbür hücrededir
      const merkez = bir.merkez[0] === a[0] && bir.merkez[1] === a[1] ? b : a;
      if (!ayna) {
        hamleRef.current -= 1;
        setHamle(hamleRef.current);
        sonHamle.current = [a, b];
        sonTakas.current = [a, b];
      }
      // Gökkuşağı + özel parça: o renkteki meyveler önce özel parçaya dönüşür
      for (const d of bir.donusum) {
        const p = parcaAt(d.hucre[0], d.hucre[1]);
        if (!p || (d.hucre[0] === merkez[0] && d.hucre[1] === merkez[1])) continue;
        p.ozel = d.ozel;
        efektEkle({ tip: 'donusum', r: d.hucre[0], c: d.hucre[1] });
        parlayarakDonustur(p).start();
      }
      if (bir.donusum.length) {
        cal('ozel_olustu');
        yenile();
        await bekle(450);
      }
      const t = turIzgarasi();
      const alan = M.etkiAlani(bir.etki, merkez[0], merkez[1], t, bir.hedefTur);
      // Takas edilen özel parçalar bu birleşimde harcanır (ayrıca tetiklenmez).
      // Yalnız gökkuşağı + özel parçada öbür özel parça da kendi rengiyle birlikte patlar.
      for (const p of [pa, pb]) if (p.ozel === 'gokkusagi' || bir.etki !== 'gokkusagi') p.ozel = null;
      const diger = parcaAt(merkez[0], merkez[1]) === pa ? pb : pa;
      ozelEfekti(bir.etki, merkez[0], merkez[1], diger.tur, alan);
      await bekle(bir.etki === 'gokkusagi' || bir.etki === 'hepsi' ? 380 : 120);
      const sonuc = await cozumle({ hamleHucre: [a, b], ek: [...alan, a, b] });
      if (ayna) return sonuc;
      await hamleSonrasi(sonuc);
      return;
    }

    if (!M.eslesmeleriBul(turIzgarasi()).length) {
      cal('gecersiz');
      titret('hata');
      await oynat(Animated.parallel([salla(pa), salla(pb)]));
      await oynat(Animated.parallel([tasi(pa, a[0], a[1], 170, Easing.out(Easing.back(1.6))), tasi(pb, b[0], b[1], 170, Easing.out(Easing.back(1.6)))]));
      izgara.current[a[0]][a[1]] = pa.id;
      izgara.current[b[0]][b[1]] = pb.id;
      duyur(t('Eşleşme olmadı'));
      mesgul.current = false;
      yenile();
      ipucuKur();
      return;
    }

    if (!ayna) {
      hamleRef.current -= 1;
      setHamle(hamleRef.current);
      sonHamle.current = [a, b];
      sonTakas.current = [a, b];
    }
    const sonuc = await cozumle({ hamleHucre: [a, b] });
    if (ayna) return sonuc;
    await hamleSonrasi(sonuc);
  };

  const hucreDokun = (h) => {
    if (mesgul.current || bittiRef.current) return;
    if (gucModuRef.current === 'cekic') {
      cekicVur(h);
      return;
    }
    const s = seciliRef.current;
    const p = parcaAt(h[0], h[1]);
    if (!p || p.tur === M.DELIK) {
      duyur(t('Boş kare'));
      return;
    }
    if (!s) {
      seciliAyarla(h);
      cal('secim');
      titret('hafif');
      zipla(p, 0.2).start();
      duyur(t('{ad} seçildi', { ad: parcaAdi(p) }));
      return;
    }
    if (s[0] === h[0] && s[1] === h[1]) {
      seciliAyarla(null);
      duyur(t('Seçim kaldırıldı'));
      return;
    }
    if (M.komsuMu(s, h)) {
      hamleYap(s, h);
      return;
    }
    seciliAyarla(h);
    cal('secim');
    zipla(p, 0.2).start();
    duyur(t('{ad} seçildi', { ad: parcaAdi(p) }));
  };

  // ---------- kaydırma ----------
  const surukle = useRef({ bas: null, oldu: false });
  const fonk = useRef({});
  fonk.current = { hamleYap, hucreDokun };
  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !voRef.current,
      onMoveShouldSetPanResponder: () => !voRef.current,
      onPanResponderGrant: (e) => {
        // Meyveler ve zemin dokunmayı geçirir (pointerEvents none); bu yüzden locationX/Y tahtaya göredir.
        const hh = HRef.current;
        const ne = e.nativeEvent || {};
        const c = Math.floor((ne.locationX || 0) / hh);
        const r = Math.floor((ne.locationY || 0) / hh);
        surukle.current = { bas: r >= 0 && r < M.SATIR && c >= 0 && c < M.SUTUN ? [r, c] : null, oldu: false };
      },
      onPanResponderMove: (e, g) => {
        const s = surukle.current;
        if (!s.bas || s.oldu) return;
        if (Math.max(Math.abs(g.dx), Math.abs(g.dy)) < HRef.current * 0.3) return;
        s.oldu = true;
        const [r, c] = s.bas;
        const hedef = Math.abs(g.dx) > Math.abs(g.dy) ? [r, c + (g.dx > 0 ? 1 : -1)] : [r + (g.dy > 0 ? 1 : -1), c];
        fonk.current.hamleYap(s.bas, hedef);
      },
      onPanResponderRelease: () => {
        const s = surukle.current;
        if (s.bas && !s.oldu) fonk.current.hucreDokun(s.bas);
        surukle.current = { bas: null, oldu: false };
      },
      onPanResponderTerminationRequest: () => false,
    })
  ).current;

  // Android geri tuşu: giriş ve sonuç kartında geri döner, oyunda duraklatır / devam eder, teklif ve şenlikte bir şey yapmaz
  if (geriTusu) geriTusu.current = () => {
    if (gucModuRef.current) gucModuAyarla(null);
    else if (asama === 'giris' || asama === 'sonuc') geri();
    else if (asama === 'oyun') setDurakli((d) => !d);
    return true;
  };

  if (typeof globalThis !== 'undefined' && globalThis.__denemeTahta) globalThis.__denemeOyun = { hamleYap, hucreDokun, gucBas, hamleAyarla: (n) => { hamleRef.current = n; setHamle(n); }, durum: () => ({ puan: puanRef.current, hamle: hamleRef.current, toplanan: toplananRef.current, t: turIzgarasi(), oz: ozIzgarasi(), engel: engelIzgarasi(), mesgul: mesgul.current, zemin: zemin.current }) };

  // ---------- çizim ----------
  if (!izgara.current) return <View style={st.kok} />;
  const liste = Array.from(parcalar.current.values()).filter((p) => p.tur !== M.DELIK);
  const N = M.SUTUN;

  return (
    <View style={[st.kok, { backgroundColor: 'transparent', paddingTop: ek.top + 4, paddingBottom: ek.bottom + 8, justifyContent: 'flex-start' }]}>
      <Sahne bolum={sahneSirasi(seviye, bolumNo)} EG={EG} EY={EY} />

      <View style={yst.ustSatir}>
        {RESIMLI_ARAYUZ ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t('Duraklat')} onPress={() => { cal('dugme'); setDurakli(true); }} hitSlop={10} style={({ pressed }) => [yst.duraklatDugme, pressed && { transform: [{ scale: 0.92 }] }]}>
            <Image source={ARAYUZ_RESIM.tahtaDaire} style={{ position: 'absolute', left: 0, top: 0, width: 52, height: 52 }} resizeMode="contain" fadeDuration={0} />
            <Image source={ARAYUZ_RESIM.duraklat} style={{ position: 'absolute', left: 15.5, top: 15.5, width: 21, height: 21 }} resizeMode="contain" fadeDuration={0} />
          </Pressable>
        ) : (
          <Pressable accessibilityRole="button" accessibilityLabel={`${t('Geri')}, ${ilkKucuk(geriAd)}`} onPress={geri} hitSlop={10} style={({ pressed }) => [yst.geri, pressed && { opacity: 0.6 }]}>
            <Text style={yst.geriYazi}>‹ {t('Geri')}</Text>
          </Pressable>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={[yst.seviyeBaslik, geceMi(sahneSirasi(seviye, bolumNo)) && yst.geceYazi]} accessibilityRole="header" accessibilityLabel={`${t('Seviye {n}', { n: seviye.no })}${seviye.yercekimi ? ', ' + t('yerçekimi {yon}', { yon: t(M.YON_AD[yon]) }) : ''}${seviye.gunduzGece ? ', ' + t(M.gunduzMu() ? 'gündüz' : 'gece') : ''}${seviye.yasaklar ? ', ' + t('yasak renk {meyve}', { meyve: kucukAd(M.yasakRenk()) }) : ''}`}>
          {t('Seviye {n}', { n: seviye.no })}
          {!RESIMLI_ARAYUZ && seviye.yasaklar ? ` 🚫${MEYVELER[M.yasakRenk()] ? MEYVELER[M.yasakRenk()].isim : ''}` : ''}
          {!RESIMLI_ARAYUZ && seviye.yercekimi ? ` ${{ asagi: '⬇️', yukari: '⬆️', sol: '⬅️', sag: '➡️' }[yon]}` : ''}
        </Text>
        {RESIMLI_ARAYUZ && seviye.yasaklar && MEYVELER[M.yasakRenk()] ? (
          <View style={{ marginLeft: 6, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Image source={MEYVELER[M.yasakRenk()].resim} style={{ width: 26, height: 26, opacity: 0.85 }} resizeMode="contain" fadeDuration={0} />
            <View style={{ position: 'absolute', width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: '#e0302a' }} />
            <View style={{ position: 'absolute', width: 30, height: 3, backgroundColor: '#e0302a', transform: [{ rotate: '-45deg' }] }} />
          </View>
        ) : null}
        {RESIMLI_ARAYUZ && seviye.yercekimi ? (
          <View style={{ marginLeft: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Image source={ARAYUZ_RESIM.geri} style={{ width: 30, height: 30, transform: [{ rotate: { sol: '0deg', yukari: '90deg', sag: '180deg', asagi: '270deg' }[yon] }] }} resizeMode="contain" fadeDuration={0} />
          </View>
        ) : null}
        {seviye.gunduzGece ? (
          <View style={{ marginLeft: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {M.gunduzMu() ? <GunesIkon boy={30} /> : <AyIkon boy={30} />}
          </View>
        ) : null}
        </View>
        <View style={{ width: RESIMLI_ARAYUZ ? 52 : 96 }} />
      </View>

      <View style={st.ust}>
        <HedefKutusu seviye={seviye} toplanan={toplanan} puan={puan} okuma={baslangicOkuma} kutuRef={hedefRef} />
        <Kutu baslik={t('Hamle')} deger={hamle} etiket={t('{n} hamle kaldı', { n: hamle })} vurgu={hamle <= 5 && asama === 'oyun'} buyuk />
        {RESIMLI_ARAYUZ ? (
          <Kutu deger={puan} etiket={`${t('Puan {n}', { n: puan })}, ${yildizSoz(seviye, puan, hedefTamam(seviye, toplanan, puan))}`}>
            <PuanCubugu puan={puan} esikler={seviye.yildiz} hedefTamam={hedefTamam(seviye, toplanan, puan)} />
          </Kutu>
        ) : (
          <Kutu baslik={t('Puan')} deger={puan} etiket={t('Puan {n}', { n: puan })} />
        )}
      </View>

      <Animated.View style={[yst.cerceve, RESIMLI_ARAYUZ && yst.cerceveResim, { width: TAHTA + 18, height: TAHTA + 18, transform: [{ translateX: sarsinti }] }]}>
        {RESIMLI_ARAYUZ && <PanoArka kose={25} />}
        <View style={[yst.cerceveIc, RESIMLI_ARAYUZ && { backgroundColor: 'rgba(226,186,112,0.32)', borderRadius: 9 }]}>
        <View style={{ width: TAHTA, height: TAHTA, overflow: 'hidden', borderRadius: 12, backgroundColor: 'rgba(255,236,200,0.28)' }} {...(vo ? {} : pan.panHandlers)}>
          <View style={TAM} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            <Kareler H={H} delik={izgara.current.map((satir) => satir.map((id) => ((parcalar.current.get(id) || {}).tur === M.DELIK ? 'x' : '.')).join('')).join('|')} />
          </View>
          <View style={TAM} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            {seviye.ayna ? <View style={{ position: 'absolute', left: H * 4 - 3, top: 2, width: 6, height: H * 8 - 4, backgroundColor: '#f2fbff', borderRadius: 3, borderWidth: 1.5, borderColor: '#7cc0e6' }} /> : null}
            {seviye.terazi ? <TeraziCizgi H={H} /> : null}
            {seviye.ray != null ? <Ray satir={seviye.ray} H={H} /> : null}
            {seviye.bulutlar ? <BulutSerit sutunlar={seviye.bulutlar} H={H} /> : null}
            {seviye.yol ? <KarincaYolu yol={seviye.yol} H={H} /> : null}
            {seviye.oltalar ? <OltaSerit sutunlar={seviye.oltalar} H={H} /> : null}
            {seviye.yapbozlar ? <YapbozHedef sutunlar={seviye.yapbozlar.map((x) => x[2])} H={H} /> : null}
            {seviye.devreler ? <DevreKablo devreler={seviye.devreler} H={H} var={(r, c) => turIzgarasi()[r][c] === M.AMPUL} /> : null}
            {(seviye.duzen || []).map((satir, r) => [...satir].map((h, c) => (h === '_' ? <PistZemin key={`ps${r}-${c}`} H={H} r={r} c={c} /> : null)))}
            {seviye.selale ? <SelaleSerit selale={seviye.selale} H={H} /> : null}
            {(seviye.carklar || []).map(([r, c]) => (
              <CarkCerceve key={`ck${r}-${c}`} r={r} c={c} H={H} />
            ))}
            {(seviye.bant || []).map(({ satir: r, yon }) => (
              <BantSerit key={`b${r}`} r={r} yon={yon} H={H} />
            ))}
            {(seviye.sandiklar || []).filter((sd) => M.sandikHucreleri(sd).some(([a, b]) => zemin.current[a][b] !== M.KUM)).map((sd, i) => (
              <GomuluSandik key={`sd${sd}`} s={sd} H={H} bulundu={M.sandikHucreleri(sd).every(([a, b]) => zemin.current[a][b] !== M.KUM)} />
            ))}
            {zemin.current.map((satir, r) => satir.map((k, c) => (k > 0 ? (k === M.HAZINE ? null : k === M.RECEL ? <RecelZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : k === M.YANKI1 || k === M.YANKI2 ? <YankiZemin key={`k${r}-${c}`} H={H} r={r} c={c} n={k === M.YANKI1 ? 1 : 2} /> : k === M.KUMSAAT ? <KumSaatZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : k === M.BATAK ? <BatakZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : M.okMu(k) || k === M.GOKTAS ? null : M.harfMi(k) ? null : M.citMi(k) ? null : M.notaMi(k) ? <NotaZemin key={`k${r}-${c}`} H={H} r={r} c={c} k={k - M.NOTA + 1} /> : k === M.YUVA ? <YuvaZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : k === M.GUNES || k === M.AY ? <GunAyZemin key={`k${r}-${c}`} H={H} r={r} c={c} gunes={k === M.GUNES} acik={(k === M.GUNES) === M.gunduzMu()} /> : M.kayaMi(k) ? <KayaZemin key={`k${r}-${c}`} H={H} r={r} c={c} kat={k === M.KAYA2 ? 2 : 1} /> : M.mozaikMi(k) ? <MozaikZemin key={`k${r}-${c}`} H={H} r={r} c={c} tur={k - M.MOZAIK} /> : k === M.KURU ? <KuruZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : k === M.TOZ ? <TozZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : k === M.KUM ? <KumZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : k === M.BAL ? <BalZemin key={`k${r}-${c}`} H={H} r={r} c={c} /> : M.cicekMi(k) ? <CicekZemin key={`k${r}-${c}`} H={H} tur={k - M.CICEK} r={r} c={c} /> : <KarZemin key={`k${r}-${c}`} H={H} kat={k} r={r} c={c} />) : null)))}
          </View>
          {secili && <SeciliHalka r={secili[0]} c={secili[1]} H={H} />}
          <View style={TAM} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            {liste.map((p) => (
              <Parca key={p.id} p={p} H={H} imza={parcaImza(p)} />
            ))}
          </View>
          <View style={TAM} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            {seviye.isik != null ? <IsikHatti yol={M.isikYolu(turIzgarasi(), engelIzgarasi(), seviye.isik)} H={H} /> : null}
            {M.devKoseleri().map(([r, c]) => {
              const p = parcaAt(r, c);
              if (!p || p.tur !== M.DEV || !p.ek) return null;
              const b = M.dvBilgi(p.ek);
              return <DevMeyve key={`dv${r}-${c}`} r={r} c={c} H={H} resim={MEYVELER[b.tur].resim} kat={b.kat} enCok={M.DEV_KAT} />;
            })}
            {(seviye.bant || []).map(({ satir: r, yon }) => <BantOk key={`bo${r}`} r={r} yon={yon} H={H} />)}
            {(seviye.kapilar || []).map((k, i) => (
              <KapiIsareti key={`kp${i}`} k={k} i={i} H={H} />
            ))}
            {seviye.karanlik ? (() => { const en = engelIzgarasi(); return en.map((s2, r) => s2.map((_, c) => (M.karanlikMi(en, r, c) ? <KaranlikKatman key={`kr${r}-${c}`} H={H} r={r} c={c} /> : (() => { const k = (y, x) => y >= 0 && y < 8 && x >= 0 && x < 8 && M.karanlikMi(en, y, x); const [u, a, l, g] = [k(r - 1, c), k(r + 1, c), k(r, c - 1), k(r, c + 1)]; const kose = [[u, l, r - 1, c - 1, 'top', 'left'], [u, g, r - 1, c + 1, 'top', 'right'], [a, l, r + 1, c - 1, 'bottom', 'left'], [a, g, r + 1, c + 1, 'bottom', 'right']].filter(([m, n, y, x]) => !m && !n && k(y, x)).map((z) => z.slice(4)); return u || a || l || g || kose.length ? <KaranlikKenar key={`kn${r}-${c}`} H={H} r={r} c={c} ust={u} alt={a} sol={l} sag={g} kose={kose} /> : null; })()))); })() : null}
            {seviye.citler ? <CitCizgi zemin={zemin.current} H={H} /> : null}
            {seviye.portallar ? <PortalIsareti portallar={seviye.portallar} H={H} /> : null}
            {zemin.current.map((satir, r) => satir.map((k, c) => (M.okMu(k) ? <ZeminRozet key={`zr${r}-${c}`} H={H} r={r} c={c} ok={k - M.OKZ} /> : k === M.GOKTAS ? <ZeminRozet key={`zr${r}-${c}`} H={H} r={r} c={c} resim="tnKuyruklu" /> : k === M.KUMSAAT ? <ZeminRozet key={`zr${r}-${c}`} H={H} r={r} c={c} resim={ARAYUZ_RESIM.hamle3} /> : M.harfMi(k) ? <ZeminRozet key={`zr${r}-${c}`} H={H} r={r} c={c} yazi={kelime()[k - M.HARF] || ''} renk={k === M.enKucukHarf(zemin.current) ? '#e0402a' : '#3a6ac8'} /> : M.notaMi(k) ? <ZeminRozet key={`zr${r}-${c}`} H={H} r={r} c={c} yazi={String(k - M.NOTA + 1)} renk="#7a5ad8" /> : k === M.GUNES || k === M.AY ? <ZeminRozet key={`zr${r}-${c}`} H={H} r={r} c={c} resim={k === M.GUNES ? 'gunes' : 'ay'} soluk={(k === M.GUNES) !== M.gunduzMu()} /> : null)))}
            {(() => {
              // Karanlık karelerde kar / kum yığını boş kareyi parlak çerçeveletiyordu: orada yalnız hafifçe seçilir
              const en = seviye.karanlik ? engelIzgarasi() : null;
              const sonuk = (r, c, o) => (en && M.karanlikMi(en, r, c) ? <View key={`u${r}-${c}`} pointerEvents="none" style={[TAM, { opacity: 0.16 }]}>{o}</View> : o);
              return zemin.current.map((satir, r) => satir.map((k, c) => (k > 0 && k !== M.KURU && k !== M.TOZ && k < M.KAYA1 ? sonuk(r, c, k === M.KUM ? <KumUst key={`u${r}-${c}`} H={H} r={r} c={c} /> : k === M.BAL ? <BalUst key={`u${r}-${c}`} H={H} r={r} c={c} /> : M.cicekMi(k) ? <CicekUst key={`u${r}-${c}`} H={H} tur={k - M.CICEK} r={r} c={c} /> : <KarUst key={`u${r}-${c}`} H={H} kat={k} r={r} c={c} />) : null)));
            })()}
          </View>
          <View style={TAM} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            <EfektOnYukle />
            {efektler.map((e) => {
              if (e.tip === 'patlama') return <Patlama key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'isin') return <Isin key={e.id} e={e} H={H} N={N} bitti={efektKaldir} />;
              if (e.tip === 'dalga') return <Dalga key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'gokkusagi') return <GokkusagiIsinlari key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'donusum') return <Donusum key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'kirilma') return <Kirilma key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'fener') return <FenerYanma key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'balonUc') return <BalonUcus key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'ari') return <AriEfekt key={e.id} e={e} H={H} bitti={efektKaldir} />;
              if (e.tip === 'cicek') return <CicekAcma key={e.id} e={e} H={H} bitti={efektKaldir} />;
              return null;
            })}
            {/* Puanlar en üstte: ışınların altında kalıyordu */}
            {efektler.map((e) => (e.tip === 'puan' ? <PuanYazisi key={e.id} e={e} H={H} bitti={efektKaldir} /> : null))}
          </View>
          {vo &&
            asama === 'oyun' &&
            (karanlikEngel = seviye.karanlik ? engelIzgarasi() : null, true) &&
            izgara.current.map((satir, r) =>
              satir.map((id, c) => {
                const p = parcalar.current.get(id);
                const sec = secili && secili[0] === r && secili[1] === c;
                return (
                  <Pressable
                    key={`h${r}-${c}`}
                    accessible
                    accessibilityRole="button"
                    accessibilityLabel={`${seviye.karanlik && p && M.karanlikMi(karanlikEngel, r, c) ? t('Karanlık') : karliAd(zemin.current[r][c], parcaAdi(p))}${sec ? ', ' + t('seçili') : ''}, ${hucreSoz(r, c)}${bantYazi(r, c)}${seviye.citler ? citYazi(zemin.current, r, c) : ''}${zemin.current[r][c] !== M.KUM && M.sandikHucreMi(r, c) ? ', ' + t('gömülü sandık') : ''}`}
                    onPress={() => hucreDokun([r, c])}
                    style={{ position: 'absolute', left: c * H, top: r * H, width: H, height: H }}
                  />
                );
              })
            )}
        </View>
        {/* Tahtanın kırpmadığı üst katman: sütun başları (bulut, damla, olta), kenar nesneleri ve gösteren el (tahtanın dibinde kesiliyordu) */}
        <View pointerEvents="none" style={{ position: 'absolute', width: TAHTA, height: TAHTA }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {seviye.bulutlar ? <SutunBasi sutunlar={seviye.bulutlar} ad="bulut" H={H} /> : null}
          {seviye.selale ? <SutunBasi sutunlar={seviye.selale.map((x) => x[0])} ad="damla" H={H} /> : null}
          {seviye.oltalar ? <SutunBasi sutunlar={seviye.oltalar} ad="olta" H={H} /> : null}
          {seviye.isik != null ? <KenarNesne ad="isikKulesi" r={seviye.isik} H={H} /> : null}
          {seviye.ray != null ? <KenarNesne ad="istasyon" r={seviye.ray} sag H={H} /> : null}
          {seviye.yol ? <KenarNesne ad="karincaYuvasi" r={seviye.yol[seviye.yol.length - 1][0]} sag={seviye.yol[seviye.yol.length - 1][1] > 3} H={H} /> : null}
          {elHamle && asama === 'oyun' ? <ElGosterge a={elHamle[0]} b={elHamle[1]} H={H} /> : null}
        </View>
        </View>
        <CerceveSusu />
        <Animated.View
          pointerEvents="none"
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
          style={[TAM, { borderRadius: 22, backgroundColor: '#ffffff', opacity: flas }]}
        />
        {ovgu && <Ovgu key={ovgu.id} metin={ovgu.metin} bitti={() => setOvgu((o) => (o && o.id === ovgu.id ? null : o))} />}
      </Animated.View>

      {/* Bot (otomatik oyun) düğmesi: tahtanın altında (sağ üst köşede Expo Go'nun dişli düğmesi duruyor) */}
      {BOT_GORUNUR && (<Pressable
        accessibilityRole="switch"
        accessibilityLabel={t('Otomatik oyun')}
        accessibilityState={{ checked: !!bot }}
        onPress={() => botDegistir && botDegistir(!bot)}
        hitSlop={10}
        style={({ pressed }) => [yst.geri, yst.bot, bot && yst.botAcik, { marginTop: 2, paddingVertical: 5 }, pressed && { opacity: 0.6 }]}
      >
        <Text style={[yst.geriYazi, bot && { color: '#ffffff' }]}>{bot ? t('Bot: Açık') : t('Bot: Kapalı')}</Text>
      </Pressable>)}

      {/* Görenlerin oyunlarındaki gibi: güçlendiriciler ekranın en altında, tahta rafın üstünde (İpucu düğmesi yok; ipucu kendiliğinden, 5 sn hamlesizlikte) */}
      <View style={{ flex: 1 }} />
      <View style={{ height: EY < 720 ? 0 : 22, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'flex-end' }} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        {gucModu || gucNotu || (asama === 'senlik' && !senlikGecildi) ? (
          // Sabit boy + mutlak yer: telefonda (Yoga) 22'lik kutunun içinde ezilip yazısı kayboluyordu; webde ezilmez, orada görünmez
          <View style={{ position: 'absolute', bottom: 8, height: 40, paddingHorizontal: 20, justifyContent: 'center' }}>
            <PanoArka tur="altin" kose={14} />
            <Text numberOfLines={1} style={oy({ fontSize: 16, color: '#5a2c0c' })}>{asama === 'senlik' ? t('Geçmek için dokun') : (!gucModu && gucNotu) || t('Kırmak istediğin parçaya dokun')}</Text>
          </View>
        ) : null}
      </View>
      {seviye.no >= GUC_SEVIYE && (
        <View style={[yst.gucRaf, { width: Math.min(EG - 24, 420) }]}>
          <View style={yst.gucRafTahta} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden pointerEvents="none">
            <Raf genislik={Math.min(EG - 24, 420)} />
          </View>
          <View style={yst.gucSatir}>
            <GucDugmesi gece={geceMi(sahneSirasi(seviye, bolumNo))} ad="cekic" simge="🔨" yazi={t('Çekiç')} sayi={guc.cekic || 0} secili={gucModu === 'cekic'} etiket={t('Çekiç, {n} tane. Tek bir meyveyi, buzu ya da kasayı kırar', { n: guc.cekic || 0 })} onPress={() => gucBas('cekic')} />
            <GucDugmesi gece={geceMi(sahneSirasi(seviye, bolumNo))} ad="karistir" simge="🔄" yazi={t('Karıştır')} sayi={guc.karistir || 0} etiket={t('Karıştır, {n} tane. Meyveleri karıştırır', { n: guc.karistir || 0 })} onPress={() => gucBas('karistir')} />
            <GucDugmesi gece={geceMi(sahneSirasi(seviye, bolumNo))} ad="hamle3" simgeYazi="+3" yazi={t('Hamle')} sayi={guc.hamle3 || 0} etiket={t('Artı 3 hamle, {n} tane', { n: guc.hamle3 || 0 })} onPress={() => gucBas('hamle3')} />
          </View>
        </View>
      )}

      {asama === 'giris' && !hemen && (
        <View style={st.perde} accessibilityViewIsModal>
          <Pressable accessibilityRole="button" accessibilityLabel={`${t('Geri')}, ${ilkKucuk(geriAd)}`} onPress={geri} hitSlop={10} style={({ pressed }) => [{ position: 'absolute', left: 12, top: ek.top + 4, zIndex: 3 }, pressed && { transform: [{ scale: 0.92 }] }]}>
            <TahtaDaire boy={52}>
              <Image source={ARAYUZ_RESIM.geri} style={{ width: 30, height: 30 }} resizeMode="contain" fadeDuration={0} />
            </TahtaDaire>
          </Pressable>
          <GirisKart baslik={t('Seviye {n}', { n: seviye.no })} zor={zorMu(seviye.no)}>
            {zorMu(seviye.no) && <ZorYazisi />}
            <HedefGorseli seviye={seviye} />
            {RESIMLI_ARAYUZ ? (
              // Görenler hedefi simgelerden okur; ekran okuyucu cümleyi yine duyar
              <View accessible accessibilityLabel={`${hedefMetni(seviye)}, ${t('{n} hamle', { n: seviye.hamle })}`} style={{ width: 1, height: 1 }} />
            ) : (
              <>
                <Text style={yst.kartHedef}>{hedefMetni(seviye)}</Text>
                <Text style={st.kartAlt}>{t('{n} hamle', { n: seviye.hamle })}</Text>
              </>
            )}
            {seri != null && <SeriCubugu seri={seri} zor={zorMu(seviye.no)} />}
            {basAcik && <BasSecici guc={guc} secim={basSecim} dokun={basDokun} takildi={takildi && odulluVarMi()} yukleniyor={basReklam === 'yukle'} />}
            {basReklam && basReklam !== 'yukle' ? <Text style={st.kartUyari}>{basReklam}</Text> : null}
            {tanitim && RESIMLI_ARAYUZ ? (
              <TanitimKutusu tanitim={tanitim} resimler={(seviye.tanitim ? seviye.tanitim.yeniler || [] : [seviye.yeni]).map(tanitimResmi).filter(Boolean)} />
            ) : tanitim ? (
              <View style={yst.tanitim} accessible accessibilityLabel={`${tanitim.baslik}. ${tanitim.metin}`}>
                <Text style={yst.tanitimBaslik}>{tanitim.baslik}</Text>
                <Text style={yst.tanitimMetin}>{tanitim.metin}</Text>
              </View>
            ) : null}
            <SekerDugme etiket={t('Başla')} yazi={t('Başla')} onPress={() => {
                cal('dugme');
                basla();
              }} />
          </GirisKart>
        </View>
      )}

      {durakli && (
        <View style={st.perde} accessibilityViewIsModal>
          <GirisKart baslik={t('Duraklatıldı')}>
            <KartHedefi seviye={seviye} toplanan={toplanan} puan={puan} />
            {asama === 'oyun' && !bedavaCikis() && cikisKaybi && (cikisKaybi().can || cikisKaybi().seri) ? (
              <Text style={[st.kartAlt, { marginTop: 10, textAlign: 'center' }]}>{[cikisKaybi().can ? t('Çıkarsan 1 can gider.') : null, cikisKaybi().seri ? t('Kazanma serin sıfırlanır.') : null].filter(Boolean).join(' ')}</Text>
            ) : null}
            <SekerDugme etiket={t('Devam et')} yazi={t('Devam et')} simge="oynat" onPress={() => { cal('dugme'); setDurakli(false); }} />
            <SekerDugme tur="tahta" etiket={geriAd} yazi={geriAd} simge={geriSimge} onPress={() => { cal('dugme_geri'); setDurakli(false); geri(bedavaCikis()); }} />
          </GirisKart>
        </View>
      )}

      {asama === 'teklif' && (
        <View style={st.perde} accessibilityViewIsModal>
          <GirisKart baslik={t('Hamleler bitti')}>
            <KartHedefi seviye={seviye} toplanan={toplanan} puan={puan} />
            <Text style={[yst.kartHedef, { marginTop: 12 }]}>{azKaldi(seviye, toplanan, puan) ? t('Biraz kaldı! {n} hamle daha?', { n: EK_HAMLE }) : t('{n} hamle daha ister misin?', { n: EK_HAMLE })}</Text>
            {odulDurum === 'yukle' ? (
              <View style={{ alignItems: 'center', marginTop: 18 }} accessible accessibilityLabel={t('Reklam yükleniyor')}>
                <ActivityIndicator size="large" color="#5a2c0c" />
                <Text style={[st.kartAlt, { marginTop: 6 }]}>{t('Reklam yükleniyor')}</Text>
              </View>
            ) : odulluVarMi() ? (
              <SekerDugme etiket={t('Reklam izle, artı {n} hamle', { n: EK_HAMLE })} yazi={t('+{n} Hamle', { n: EK_HAMLE })} alt={t('Reklam izle')} simge="hamle3" onPress={ekHamleReklam} />
            ) : (
              <SekerDugme etiket={t('Artı {n} hamle, ücretsiz', { n: EK_HAMLE })} yazi={t('+{n} Hamle', { n: EK_HAMLE })} alt={t('Ücretsiz')} simge="hamle3" onPress={ekHamleAl} />
            )}
            {odulDurum && odulDurum !== 'yukle' ? <Text style={st.kartUyari}>{odulDurum}</Text> : null}
            {odulDurum !== 'yukle' && guc.hamle3 > 0 ? (
              <SekerDugme tur="tahta" etiket={t('Elindeki artı 3 hamleyi kullan, {n} tane var', { n: guc.hamle3 })} yazi={`${t('+{n} Hamle', { n: 3 })} (${guc.hamle3})`} simge="hamle3" onPress={teklifHamle3} />
            ) : null}
            <SekerDugme tur="tahta" etiket={t('Vazgeç')} yazi={t('Vazgeç')} onPress={() => {
                cal('dugme_geri');
                teklifiReddet();
              }} />
          </GirisKart>
        </View>
      )}

      {/* Şenlik: ekranın her yerine dokununca geçilir */}
      {asama === 'senlik' && (
        <View style={[TAM, { zIndex: 50 }]} accessibilityViewIsModal>
          <Pressable
            ref={senlikRef}
            style={{ flex: 1 }}
            accessibilityRole="button"
            accessibilityLabel={`${t('Hedef tamam! Kalan hamleler şenliğe dönüşüyor.')} ${t('Şenliği geç')}`}
            onPress={senlikGec}
          />
        </View>
      )}
      {resimli && sonuc && (
        <SonucResmi
          x={{ no: seviye.no, yildiz: sonuc.yildiz, puan: sayiYaz(sonuc.puan), rekor: sonuc.rekor, kod: (davetDurumu() || {}).kod, sahne: sahneResmi(sahneSirasi(seviye, bolumNo)) }}
          bitti={(uri) => {
            sonucPaylas({ no: seviye.no, yildiz: sonuc.yildiz, puan: sonuc.puan, rekor: sonuc.rekor }, uri).finally(() => setResimli(false));
          }}
        />
      )}
      {asama === 'sonuc' && sonuc && sonuc.basarili && sonuc.albumKarti && <AlbumHaberi x={sonuc.albumKarti} />}
      {asama === 'sonuc' && sonuc && (
        <View style={st.perde} accessibilityViewIsModal>
          <GirisKart okuma={sonuc.okuma} baslik={sonuc.basarili ? t('Seviye {n} tamam!', { n: seviye.no }) : t(sonuc.neden || 'Hamleler bitti')}>
            {sonuc.basarili ? (
              <SonucYildizlari sayi={sonuc.yildiz} />
            ) : (
              <>
                {RESIMLI_ARAYUZ && sonuc.canGitti && (
                  <Image source={ARAYUZ_RESIM.kalp_kirik} style={{ width: 84, height: 84, alignSelf: 'center', marginTop: 8 }} resizeMode="contain" fadeDuration={0} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />
                )}
                {sonuc.canGitti ? <Text style={[st.kartAlt, { marginTop: 4, textAlign: 'center' }]}>{t('1 can gitti.')}</Text> : null}
                <KartHedefi seviye={seviye} toplanan={toplanan} puan={puan} />
              </>
            )}
            {sonuc.basarili && (
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ width: 62 }} />
                <Text style={st.kartPuan}>{sonuc.puan}</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t('Sonucu paylaş')}
                  hitSlop={6}
                  onPress={() => { cal('dugme'); if (RESIM_VAR) setResimli(true); else sonucPaylas({ no: seviye.no, yildiz: sonuc.yildiz, puan: sonuc.puan, rekor: sonuc.rekor }); }}
                  style={({ pressed }) => [{ width: 50, marginLeft: 12, marginTop: 8 }, pressed && { transform: [{ scale: 0.92 }] }]}
                >
                  <TahtaDaire boy={50}><Image source={ARAYUZ_RESIM.davetZarf} style={{ width: 38, height: 38 }} resizeMode="contain" fadeDuration={0} /></TahtaDaire>
                </Pressable>
              </View>
            )}
            {sonuc.rekor && <Text style={st.kartAlt}>{t('Yeni rekor!')}</Text>}
            {sonuc.sandik && <SandikDolus {...sonuc.sandik} />}
            {sonuc.bolumOdulu && (
              <View style={[yst.tanitim, RESIMLI_ARAYUZ && yst.tanitimResim]}>
                {RESIMLI_ARAYUZ && <PanoArka tur="altin" kose={18} />}
                <Text style={yst.tanitimBaslik}>{t('Bölüm tamamlandı!')}</Text>
                {RESIMLI_ARAYUZ ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }} accessible accessibilityLabel={t('Ödül: {liste}', { liste: [t('{n} çekiç', { n: 1 }), t('{n} karıştır', { n: 1 }), t('{n} artı 3 hamle', { n: 1 }), t('{n} can', { n: 1 }), basOdul === 'basCizgili' ? t('{n} başlangıç çizgilisi', { n: 1 }) : basOdul ? t('{n} başlangıç bombası', { n: 1 }) : null].filter(Boolean).join(', ') })}>
                    {['cekic', 'karistir', 'hamle3', 'kalp'].map((k) => (
                      <View key={k} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: basOdul ? 3 : 4 }}>
                        <Image source={ARAYUZ_RESIM[k]} style={{ width: basOdul ? 27 : 30, height: basOdul ? 27 : 30 }} resizeMode="contain" fadeDuration={0} />
                        <Text style={yst.odulSayi}>×1</Text>
                      </View>
                    ))}
                    {basOdul ? (
                      <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: basOdul ? 3 : 4 }}>
                        <BaslangicSimge ozel={basOdul === 'basBomba' ? 'bomba' : 'satir'} boy={27} />
                        <Text style={yst.odulSayi}>×1</Text>
                      </View>
                    ) : null}
                  </View>
                ) : (
                  <Text style={yst.tanitimMetin}>{t('Ödül: {liste}', { liste: '🔨 1   🔄 1   +3 1   ❤️ 1' })}</Text>
                )}
              </View>
            )}
            {sonuc.basarili && sonrakiVar ? (
              <SekerDugme etiket={t('Sonraki seviye')} yazi={t('Sonraki seviye')} simge="oynat" onPress={sonraki} />
            ) : null}
            {!sonuc.basarili && basAcik && RESIMLI_ARAYUZ ? <View style={{ marginTop: 12, marginBottom: -4 }}><BasSecici guc={guc} secim={basSecim} dokun={basDokun} takildi={takildi && odulluVarMi()} yukleniyor={basReklam === 'yukle'} /></View> : null}
            {!sonuc.basarili && basReklam && basReklam !== 'yukle' ? <Text style={st.kartUyari}>{basReklam}</Text> : null}
            {!sonuc.basarili && RESIMLI_ARAYUZ ? <SekerDugme etiket={t('Tekrar dene')} yazi={t('Tekrar dene')} onPress={() => tekrar(basSecim)} /> : null}
            {RESIMLI_ARAYUZ ? (
              <View style={{ flexDirection: 'row' }}>
                {sonuc.basarili && <SekerDugme tur="tahta" kucuk etiket={t('Tekrar oyna')} yazi={t('Tekrar')} simge="tekrar" onPress={() => tekrar()} stil={{ marginHorizontal: 4, minWidth: 0, paddingHorizontal: 14, width: Math.min(156, (kartGenislik(EG) - 52) / 2 - 8) }} />}
                <SekerDugme tur="tahta" kucuk etiket={geriAd} yazi={geriAd} simge={geriSimge} onPress={geri} stil={sonuc.basarili ? { marginHorizontal: 4, minWidth: 0, paddingHorizontal: 14, width: Math.min(156, (kartGenislik(EG) - 52) / 2 - 8) } : { marginHorizontal: 5 }} />
              </View>
            ) : (
              <View style={{ flexDirection: 'row', marginTop: 12 }}>
                <Pressable accessibilityRole="button" accessibilityLabel={sonuc.basarili ? t('Tekrar oyna') : t('Tekrar dene')} onPress={() => tekrar()} style={({ pressed }) => [yst.ikinciDugme, pressed && { opacity: 0.7 }]}>
                  <Text style={yst.ikinciYazi}>{sonuc.basarili ? t('Tekrar oyna') : t('Tekrar dene')}</Text>
                </Pressable>
                <Pressable accessibilityRole="button" accessibilityLabel={geriAd} onPress={geri} style={({ pressed }) => [yst.ikinciDugme, pressed && { opacity: 0.7 }]}>
                  <Text style={yst.ikinciYazi}>{geriAd}</Text>
                </Pressable>
              </View>
            )}
          </GirisKart>
        </View>
      )}
    </View>
  );
}

// Tahta çerçevesinin süsleri: üstte parlak şerit, köşelerde yaprak ve çiçek (yalnızca görsel)
// Köşe süsü: sarmaşık yaprağı + kristal çiçek (resim). Tahta ekran kenarına dayandığı için süs İÇERİDE durur, kenarda kesilmesin.
function KoseSusu({ sag }) {
  return (
    <View style={[{ position: 'absolute', top: -13, width: 38, height: 26 }, sag ? { right: 1, transform: [{ scaleX: -1 }] } : { left: 1 }]}>
      <Image source={ARAYUZ_RESIM.koseYaprak} style={{ position: 'absolute', left: 15, top: 1, width: 21, height: 21, transform: [{ rotate: '62deg' }] }} resizeMode="contain" fadeDuration={0} />
      <Image source={ARAYUZ_RESIM.koseCicek} style={{ position: 'absolute', left: 0, top: 0, width: 24, height: 24 }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
// Delik: kabartma ahşap; dört köşesi komşu deliklere göre seçilir, yan yana delikler tek parça olur (araclar/tahta-parcalari.py)
const DELIK_RESIM = {
  kose_su: require('../assets/zemin/delik_kose_su.webp'),
  kose_sg: require('../assets/zemin/delik_kose_sg.webp'),
  kose_au: require('../assets/zemin/delik_kose_au.webp'),
  kose_ag: require('../assets/zemin/delik_kose_ag.webp'),
  yatay_su: require('../assets/zemin/delik_yatay_su.webp'),
  yatay_sg: require('../assets/zemin/delik_yatay_sg.webp'),
  yatay_au: require('../assets/zemin/delik_yatay_au.webp'),
  yatay_ag: require('../assets/zemin/delik_yatay_ag.webp'),
  dikey_su: require('../assets/zemin/delik_dikey_su.webp'),
  dikey_sg: require('../assets/zemin/delik_dikey_sg.webp'),
  dikey_au: require('../assets/zemin/delik_dikey_au.webp'),
  dikey_ag: require('../assets/zemin/delik_dikey_ag.webp'),
  ic_su: require('../assets/zemin/delik_ic_su.webp'),
  ic_sg: require('../assets/zemin/delik_ic_sg.webp'),
  ic_au: require('../assets/zemin/delik_ic_au.webp'),
  ic_ag: require('../assets/zemin/delik_ic_ag.webp'),
  dolu_su: require('../assets/zemin/delik_dolu_su.webp'),
  dolu_sg: require('../assets/zemin/delik_dolu_sg.webp'),
  dolu_au: require('../assets/zemin/delik_dolu_au.webp'),
  dolu_ag: require('../assets/zemin/delik_dolu_ag.webp'),
};
const DELIK_KOSE = [['su', -1, -1], ['sg', -1, 1], ['au', 1, -1], ['ag', 1, 1]];
function DelikKare({ H, r, c, var_ }) {
  const y = H / 2 + StyleSheet.hairlineWidth;
  return (
    <View style={{ position: 'absolute', left: c * H, top: r * H, width: H, height: H }}>
      {DELIK_KOSE.map(([k, dy, dx]) => {
        const u = var_(r + dy, c);
        const s = var_(r, c + dx);
        const ad = u && s ? (var_(r + dy, c + dx) ? 'dolu' : 'ic') : u ? 'dikey' : s ? 'yatay' : 'kose';
        return <Image key={k} source={DELIK_RESIM[ad + '_' + k]} resizeMode="stretch" fadeDuration={0} style={{ position: 'absolute', left: dx < 0 ? 0 : H / 2, top: dy < 0 ? 0 : H / 2, width: y, height: y }} />;
      })}
    </View>
  );
}
// Tahtanın kareleri: yalnız ölçü ya da delikler değişince yeniden çizilir
const Kareler = React.memo(function Kareler({ H, delik }) {
  return (
    <>
    {delik.split('|').map((satir, r) =>
      [...satir].map((k, c) => k === 'x' ? (
        // Delik: tahta orada yok; çerçevenin ahşabı görünür (komşu delikler birleşip tahtaya şekil verir)
        <DelikKare key={`z${r}-${c}`} H={H} r={r} c={c} var_={(y, x) => (delik.split('|')[y] || '')[x] === 'x'} />
      ) : (
        <View
          key={`z${r}-${c}`}
          style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: H - 3, height: H - 3, borderRadius: H * 0.22, backgroundColor: (r + c) % 2 ? 'rgba(255,246,226,0.7)' : 'rgba(255,255,255,0.84)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.75)' }}
        />
      ))
    )}
    </>
  );
});
const CerceveSusu = React.memo(function CerceveSusu() {
  return (
    <View style={[TAM, { overflow: 'visible' }]} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {/* Parlak ve koyu şerit yalnız kodla çizilen eski çerçevede: resimli çerçevenin üstünde soluk, düz bir bant gibi duruyordu */}
      {!RESIMLI_ARAYUZ && <View style={{ position: 'absolute', left: 16, right: 16, top: 1.5, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.55)' }} />}
      {!RESIMLI_ARAYUZ && <View style={{ position: 'absolute', left: 16, right: 16, bottom: 1.5, height: 2, borderRadius: 2, backgroundColor: 'rgba(60,30,0,0.25)' }} />}
      <KoseSusu />
      <KoseSusu sag />
    </View>
  );
});

// Güçlendirici / ipucu düğmesi: yuvarlak, altında adı, köşesinde kaç tane kaldığı
// Başlangıç özel meyvesi simgesi: tahtadaki parçalarla aynı görünüm (çizgili çilek / bombalı portakal)
function BaslangicSimge({ ozel, boy = 40, soluk }) {
  return (
    <View style={{ width: boy, height: boy, opacity: soluk ? 0.35 : 1 }}>
      {ozel === 'bomba' && RESIMLI_ARAYUZ ? <BombaHale H={boy} renk={MEYVELER[3].renk} /> : null}
      <Image source={ozel === 'bomba' ? MEYVELER[3].resim : MEYVELER[0].satir} style={{ position: 'absolute', left: boy * 0.08, top: boy * 0.08, width: boy * 0.84, height: boy * 0.84 }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
// Kazanma serisi (giriş kartı): üç basamak; yanan basamaklar bu seviyeye hazır gelen özel meyveler
function SeriCubugu({ seri, zor }) {
  const basamak = ['cizgili', 'cizgili', 'bomba'];
  const n = Math.min(SERI_EN_COK, seri);
  const odul = seriOdulu(seri, zor);
  const ciz = odul.filter((x) => x === 'cizgili').length;
  const bom = odul.length - ciz;
  const etiket = n
    ? t('Kazanma serisi {n}. Bu seviyeye {liste} ile başlıyorsun.', { n: seri, liste: liste2([ciz ? t('{n} çizgili meyve', { n: ciz }) : null, bom ? t('{n} bomba', { n: bom }) : null]) })
    : t('Kazanma serisi. Bu seviyeyi kazanırsan sonrakine çizgili meyveyle başlarsın.');
  return (
    <View style={yst.seriKutu} accessible accessibilityLabel={etiket}>
      <PanoArka tur={n ? 'altin' : 'krem'} />
      <Text style={yst.seriYazi} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>{t('Kazanma serisi')}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {basamak.map((o, i) => (
          <View key={i} style={{ marginHorizontal: 2, marginLeft: o === 'bomba' ? 8 : 2 }}>
            <BaslangicSimge ozel={o} boy={34} soluk={i >= n || (o === 'bomba' && zor)} />
          </View>
        ))}
      </View>
    </View>
  );
}
// Seviye öncesi güçlendiriciler: dokununca seçilir (hak Başla'da harcanır); hakkı yoksa takıldığı seviyede reklamla
function BasSecici({ guc, secim, dokun, takildi, yukleniyor }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8, marginBottom: 10 }}>
      {BAS_GUC.map(([ad, ozel]) => {
        const sayi = guc[ad] || 0;
        const secili = !!secim[ad];
        const reklamli = !!(secim.reklam && secim.reklam[ad]);
        const reklamla = !sayi && !reklamli && takildi;
        const ozelAd = ozel === 'bomba' ? t('Bombayla başla') : t('Çizgiliyle başla');
        const etiket = `${ozelAd}, ${reklamli ? t('bu deneme için hazır') : reklamla ? t('reklam izleyerek') : t('{n} tane', { n: sayi })}`;
        return (
          <Pressable
            key={ad}
            accessibilityRole="button"
            accessibilityLabel={etiket}
            accessibilityState={{ selected: secili, disabled: !sayi && !reklamli && !reklamla }}
            onPress={() => dokun(ad)}
            hitSlop={6}
            style={({ pressed }) => [{ alignItems: 'center', marginHorizontal: 12 }, pressed && { transform: [{ scale: 0.92 }] }]}
          >
            <View style={[{ transform: [{ scale: secili ? 1.1 : 1 }] }, !sayi && !reklamli && !reklamla && { opacity: 0.45 }]}>
              <GucDaire boy={62}>
                <View style={{ marginTop: -6 }}><BaslangicSimge ozel={ozel} boy={40} /></View>
              </GucDaire>
              {secili && <Image source={ARAYUZ_RESIM.onay} style={{ position: 'absolute', right: -6, top: -6, width: 26, height: 26 }} resizeMode="contain" fadeDuration={0} />}
              {yukleniyor && reklamla ? (
                <View style={[TAM, { alignItems: 'center', justifyContent: 'center' }]}><ActivityIndicator color="#ffffff" /></View>
              ) : null}
              <SayiRozet tur={reklamla ? 'altin' : 'krem'} yazi={reklamli ? '1' : reklamla ? t('Reklam') : String(sayi)} />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function GucDugmesi({ ad, simge, simgeYazi, yazi, sayi, secili, etiket, onPress, gece }) {
  const resim = RESIMLI_ARAYUZ && ARAYUZ_RESIM[ad];
  const bos = sayi === 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiket}
      accessibilityState={{ selected: !!secili, disabled: bos }}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [{ alignItems: 'center', marginHorizontal: 7 }, pressed && { transform: [{ scale: 0.92 }] }]}
    >
      <View style={[yst.gucDaire, resim && yst.gucDaireResim, secili && yst.gucSecili, secili && resim && yst.gucSeciliResim, bos && !resim && { opacity: 0.5 }]}>
        {resim && <View style={{ position: 'absolute', left: -4, top: -4 }}><GucDaire boy={62} /></View>}
        {resim ? (
          <Image source={resim} style={{ position: 'absolute', left: 7, top: 7, width: 40, height: 40, opacity: bos ? 0.35 : 1 }} resizeMode="contain" fadeDuration={0} />
        ) : simgeYazi ? (
          <Text style={yst.gucSimgeYazi}>{simgeYazi}</Text>
        ) : (
          <Text style={yst.gucSimge}>{simge}</Text>
        )}
        {sayi != null && (resim ? <SayiRozet yazi={String(sayi)} /> : (
          <View style={[yst.gucRozet, bos && { backgroundColor: '#9aa9b6' }]}>
            <Text style={yst.gucRozetYazi}>{sayi}</Text>
          </View>
        ))}
      </View>
      {!resim && <Text style={[yst.gucAd, gece && yst.geceYazi]}>{yazi}</Text>}
    </Pressable>
  );
}

// Hedef kutusu: toplanacak meyveler ve kalan sayılar ya da puan hedefi çubuğu
// Resimli tanıtım: "YENİ!" kurdelesi, zıplayan büyük resim, kısa başlık ve tek cümle
// Öğretici el: iki hücre parlar, el ilk meyveye basıp öbürüne kaydırır (döngü). Yalnız görenler için; VO'dan gizli (ekran okuyucu ipucu kendiliğinden okunmaz)
function ElGosterge({ a, b, H }) {
  const ilerle = useRef(new Animated.Value(0)).current;
  const parla = useRef(new Animated.Value(0)).current;
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    // Web denemesi: animasyon döngüsü taklitte yok; sabit bir kare gösterilir
    if (typeof globalThis.__denemeElKare === 'number') {
      ilerle.setValue(globalThis.__denemeElKare);
      parla.setValue(1);
      return;
    }
    const d = Animated.loop(
      Animated.sequence([
        Animated.timing(ilerle, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.timing(ilerle, { toValue: 1, duration: 350, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.delay(250),
        Animated.timing(ilerle, { toValue: 2, duration: 650, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.delay(300),
        Animated.timing(ilerle, { toValue: 3, duration: 300, useNativeDriver: true }),
        Animated.delay(350),
      ])
    );
    const p = Animated.loop(Animated.sequence([
      Animated.timing(parla, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(parla, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]));
    d.start();
    p.start();
    return () => { d.stop(); p.stop(); };
  }, [a[0], a[1], b[0], b[1], donus]);
  const el = H * 1.5;
  // Parmak ucu hücre ortasına gelsin: resimde parmak ucu üst ortanın biraz solunda
  const x0 = a[1] * H + H / 2 - el * 0.355, y0 = a[0] * H + H / 2 - el * 0.05;
  const x1 = b[1] * H + H / 2 - el * 0.355, y1 = b[0] * H + H / 2 - el * 0.05;
  const tx = ilerle.interpolate({ inputRange: [0, 1, 2, 3], outputRange: [x0 + H * 0.35, x0, x1, x1] });
  const ty = ilerle.interpolate({ inputRange: [0, 1, 2, 3], outputRange: [y0 + H * 0.45, y0, y1, y1 + H * 0.2] });
  const op = ilerle.interpolate({ inputRange: [0, 0.6, 2.4, 3], outputRange: [0, 1, 1, 0] });
  const sc = ilerle.interpolate({ inputRange: [0, 1, 1.15, 2, 2.2, 3], outputRange: [1.1, 1, 0.9, 0.9, 1, 1] });
  const halka = (r, c, k) => <AltinCerceve key={k} r={r} c={c} H={H} opacity={parla.interpolate({ inputRange: [0, 1], outputRange: [0.75, 1] })} />;
  return (
    <View style={[TAM, { zIndex: 50, elevation: 50 }]} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {halka(a[0], a[1], 'a')}
      {halka(b[0], b[1], 'b')}
      <Animated.View style={{ position: 'absolute', left: 0, top: 0, width: el, height: el, opacity: op, transform: [{ translateX: tx }, { translateY: ty }, { scale: sc }] }}>
        {ARAYUZ_RESIM.el ? <Image source={ARAYUZ_RESIM.el} style={{ width: el, height: el }} resizeMode="contain" fadeDuration={0} /> : <Text style={{ fontSize: el * 0.7 }}>👆</Text>}
      </Animated.View>
    </View>
  );
}

// Kartlarda kalan hedef: üstteki hedef kutusunun aynısı (simge + sayı); ekran okuyucu "Hedef: ..." der
function KartHedefi(p) {
  return (
    <View style={{ alignItems: 'center', marginTop: 12 }}>
      <HedefKutusu {...p} />
    </View>
  );
}
// Hedefin en çok beşte biri kaldıysa "Biraz kaldı!" denir
function azKaldi(seviye, toplanan, puan) {
  const h = seviye.hedef;
  if (h.puan) return puan >= h.puan * 0.8;
  let top = 0, kalan = 0;
  const ekle = (n, v) => { if (typeof n === 'number') { top += n; kalan += Math.max(0, Math.min(n, v)); } };
  for (const [k, n] of Object.entries(h)) {
    if (k === 'topla') Object.entries(n).forEach(([tur, m]) => ekle(m, m - (toplanan[tur] || 0)));
    else ekle(n, KALAN_HEDEF.includes(k) ? (toplanan[k + 'Kalan'] == null ? n : toplanan[k + 'Kalan']) : n - (toplanan[k] || 0));
  }
  return kalan <= Math.max(2, top * 0.2);
}

function TanitimKutusu({ tanitim, resimler }) {
  const kisaEkran = useWindowDimensions().height < 700;
  const ciftBoy = kisaEkran ? 50 : 66;
  const resim = resimler.length > 0;
  const a = useRef(new Animated.Value(0)).current;
  useSusDongu(a, () => Animated.loop(Animated.sequence([
    Animated.timing(a, { toValue: 1, duration: 700, useNativeDriver: true }),
    Animated.timing(a, { toValue: 0, duration: 700, useNativeDriver: true }),
  ])));
  const baslik = tanitim.kisa || tanitim.baslik;
  const yeni = !!tanitim.yeni;
  return (
    <View style={[yst.tanitim, yst.tanitimResim, { alignSelf: 'center', width: '100%', alignItems: 'center', paddingTop: yeni ? 24 : 18 }]} accessible accessibilityLabel={`${tanitim.baslik}. ${tanitim.metin}`}>
      <PanoArka tur="altin" kose={18} />
      {yeni && (
        <View style={{ position: 'absolute', top: -12, backgroundColor: '#ff3b4e', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 2, borderWidth: 3, borderColor: '#ffffff' }}>
          <Text style={oy({ color: '#ffffff', fontSize: 15 })}>{t('YENİ!')}</Text>
        </View>
      )}
      {resim && (
        <Animated.View style={{ transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [0, -6] }) }, { scale: a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] }) }] }}>
          {resimler.length === 1 && <Image source={ARAYUZ_RESIM.parilti} style={{ position: 'absolute', left: -22, top: -22, width: 128, height: 128, opacity: 0.6 }} resizeMode="contain" fadeDuration={0} />}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {resimler.map((r, i) => (
              <React.Fragment key={i}>
                {i > 0 && <Text style={oy({ fontSize: 28, color: '#7a3a0c', marginHorizontal: 6 })}>+</Text>}
                {Array.isArray(r) ? (
                  <View style={{ width: resimler.length > 1 ? ciftBoy : 84, height: resimler.length > 1 ? ciftBoy : 84 }}>
                    <Image source={r[0]} style={{ position: 'absolute', left: '14%', top: '14%', width: '72%', height: '72%' }} resizeMode="contain" fadeDuration={0} />
                    <Image source={r[1]} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} resizeMode="contain" fadeDuration={0} />
                  </View>
                ) : (
                  <Image source={r} style={{ width: resimler.length > 1 ? ciftBoy : 84, height: resimler.length > 1 ? ciftBoy : 84 }} resizeMode="contain" fadeDuration={0} />
                )}
              </React.Fragment>
            ))}
          </View>
        </Animated.View>
      )}
      <Text style={oy({ fontSize: 19, color: '#7a3a0c', textAlign: 'center', marginTop: resim ? 2 : 0 })}>{baslik}</Text>
      {tanitim.yeniler && kisaEkran ? null : <Text style={yst.tanitimMetin}>{yetimsiz(tanitim.ozet || ilkCumle(tanitim.metin))}</Text>}
    </View>
  );
}

// Hedef sayısı; hedef tamamlanınca (değer '✓') görenlerin oyunlarındaki gibi yeşil onay rozeti resmi
const KUCUK_SAYI = { fontSize: 13 };
function HedefSayi({ stil, deger }) {
  // Sayı ile onay işareti aynı yükseklikte: hedef tamamlanınca kutu ve yanındaki sayı kıpırdamaz
  const d = Array.isArray(stil) ? stil : [stil];
  const b = d.includes(KUCUK_SAYI) ? 17 : d.some((x) => x && x.fontSize === 20) ? 26 : 21;
  if (deger === '✓' && RESIMLI_ARAYUZ) return <Image source={ARAYUZ_RESIM.onay} style={{ width: b, height: b }} resizeMode="contain" fadeDuration={0} />;
  return <Text style={[stil, RESIMLI_ARAYUZ && { lineHeight: b }]}>{deger}</Text>;
}

function HedefKutusu({ seviye, toplanan, puan, okuma, kutuRef }) {
  const h = seviye.hedef;
  const etiket = okuma || t('Hedef: {kalan}', { kalan: kalanMetni(seviye, toplanan, puan) });
  if (h.puan) {
    const oran = Math.min(1, puan / h.puan);
    return (
      <View ref={kutuRef} style={[st.kutu, yst.hedefKutu, RESIMLI_ARAYUZ && st.kutuResim]} accessible accessibilityLabel={etiket}>
        {RESIMLI_ARAYUZ && <PanoArka />}
        {RESIMLI_ARAYUZ ? (
          // Öteki hedeflerle aynı düzen: üstte simge, altta sayı (puan çubuğu zaten sağdaki puan kutusunda; 20 Aralık 2026 kutu boyu eşitlendi)
          <View style={{ alignItems: 'center' }}>
            <Image source={ARAYUZ_RESIM.yildizDolu} style={{ width: 40, height: 40 }} resizeMode="contain" fadeDuration={0} />
            <HedefSayi stil={[yst.hedefSayi, { fontSize: 20 }, oran >= 1 && { color: '#2f9e2a' }]} deger={oran >= 1 ? '✓' : h.puan} />
          </View>
        ) : (
          <>
            <Text style={[st.kutuDeger, { fontSize: 18 }]}>{h.puan}</Text>
            <View style={yst.cubuk}>
              <View style={[yst.cubukDolu, { width: `${oran * 100}%`, backgroundColor: oran >= 1 ? '#45c33a' : '#ffb21f' }]} />
            </View>
          </>
        )}
      </View>
    );
  }
  const kalan = (n, k) => Math.max(0, n - (toplanan[k] || 0));
  const adet = Object.keys(h).filter((k) => k !== 'topla').length + Object.keys(h.topla || {}).length;
  const SIP = h.siparis ? 6 : 0; // siparişte sayının altına "1/4" sırası girer: simge o kadar küçülür
  const IK = RESIMLI_ARAYUZ ? -SIP + (adet <= 1 ? 40 : adet === 2 ? 32 : adet === 3 ? 25 : 19) : 24;
  // 4+ hedef tek sırada ekranın yanlarından taşıyordu (22 Aralık 2026): küçük simgeyle iki sıra
  const ikiSira = RESIMLI_ARAYUZ && adet >= 4;
  const sayiStil = RESIMLI_ARAYUZ && adet <= 2 ? { fontSize: 20 } : ikiSira ? KUCUK_SAYI : null;
  return (
    <View ref={kutuRef} style={[st.kutu, yst.hedefKutu, RESIMLI_ARAYUZ && st.kutuResim, adet >= 3 && { paddingHorizontal: 11 }, ikiSira && { paddingVertical: 8 }]} accessible accessibilityLabel={etiket}>
        {RESIMLI_ARAYUZ && <PanoArka />}
            <View style={[{ flexDirection: 'row', alignItems: 'flex-end' }, SIP ? { marginBottom: 8 } : null, ikiSira && { flexWrap: 'wrap', justifyContent: 'center', marginTop: 0, width: Math.ceil(adet / 2) * 33 }]}>
        {h.buz ? (
          <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
            <BuzIkon boy={IK} />
            <HedefSayi stil={[yst.hedefSayi, sayiStil, !kalan(h.buz, 'buz') && { color: '#2f9e2a' }]} deger={kalan(h.buz, 'buz') || '✓'} />
          </View>
        ) : null}
        {h.kasa ? (
          <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
            <KasaIkon boy={IK} />
            <HedefSayi stil={[yst.hedefSayi, sayiStil, !kalan(h.kasa, 'kasa') && { color: '#2f9e2a' }]} deger={kalan(h.kasa, 'kasa') || '✓'} />
          </View>
        ) : null}
        {h.fici ? (
          <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
            <FiciIkon boy={IK} />
            <HedefSayi stil={[yst.hedefSayi, sayiStil, !kalan(h.fici, 'fici') && { color: '#2f9e2a' }]} deger={kalan(h.fici, 'fici') || '✓'} />
          </View>
        ) : null}
        {h.kar ? (
          <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
            <KarIkon boy={IK} />
            <HedefSayi stil={[yst.hedefSayi, sayiStil, !kalan(h.kar, 'kar') && { color: '#2f9e2a' }]} deger={kalan(h.kar, 'kar') || '✓'} />
          </View>
        ) : null}
        {h.sarmasik ? (
          <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
            <SarmasikIkon boy={IK} />
            {(() => {
              const k = toplanan.sarmasikKalan == null ? h.sarmasik : toplanan.sarmasikKalan;
              return <HedefSayi stil={[yst.hedefSayi, sayiStil, !k && { color: '#2f9e2a' }]} deger={k || '✓'} />;
            })()}
          </View>
        ) : null}
        {h.siparis ? (
          (() => {
            const yapilan = toplanan.siparis || 0;
            const s = seviye.siparisler[yapilan];
            return (
              <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
                {s ? <SiparisSimge s={s} boy={IK} /> : RESIMLI_ARAYUZ ? <Image source={ARAYUZ_RESIM.sepet} style={{ width: IK, height: IK }} resizeMode="contain" fadeDuration={0} /> : <Text style={{ fontSize: 20 }}>🧺</Text>}
                <HedefSayi stil={[yst.hedefSayi, sayiStil, !s && { color: '#2f9e2a' }]} deger={s ? Math.max(0, s.n - (toplanan.siparisAdim || 0)) : '✓'} />
                <Text style={oy({ position: 'absolute', left: -10, right: -10, bottom: -8, textAlign: 'center', fontSize: 11, lineHeight: 12, color: '#8f6b48' })}>{Math.min(yapilan + 1, h.siparis)}/{h.siparis}</Text>
              </View>
            );
          })()
        ) : null}
        {EK_HEDEF.filter((e) => h[e.k]).map((e) => {
          const k = e.kalanAnahtar ? (toplanan[e.k + 'Kalan'] == null ? h[e.k] : toplanan[e.k + 'Kalan']) : kalan(h[e.k], e.k);
          return (
            <View key={e.k} style={{ alignItems: 'center', marginHorizontal: 3 }}>
              <e.Ikon boy={IK} seviye={seviye} meyve={seviye.devler && MEYVELER[seviye.devler[0][2]] ? MEYVELER[seviye.devler[0][2]].resim : undefined} />
              <HedefSayi stil={[yst.hedefSayi, sayiStil, !k && { color: '#2f9e2a' }]} deger={k || '✓'} />
            </View>
          );
        })}
        {h.sis ? (
          <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
            <SisIkon boy={IK} />
            <HedefSayi stil={[yst.hedefSayi, sayiStil, !kalan(h.sis, 'sis') && { color: '#2f9e2a' }]} deger={kalan(h.sis, 'sis') || '✓'} />
          </View>
        ) : null}
        {h.tohum ? (
          <View style={{ alignItems: 'center', marginHorizontal: 3 }}>
            <TohumIkon boy={IK} />
            <HedefSayi stil={[yst.hedefSayi, sayiStil, !kalan(h.tohum, 'tohum') && { color: '#2f9e2a' }]} deger={kalan(h.tohum, 'tohum') || '✓'} />
          </View>
        ) : null}
        {Object.entries(h.topla || {}).map(([tur, n]) => {
          const k = Math.max(0, n - (toplanan[tur] || 0));
          return (
            <View key={tur} style={{ alignItems: 'center', marginHorizontal: 3 }}>
              <Image source={MEYVELER[tur].resim} style={{ width: IK + 2, height: IK + 2 }} resizeMode="contain" />
              <HedefSayi stil={[yst.hedefSayi, sayiStil, !k && { color: '#2f9e2a' }]} deger={k ? k : '✓'} />
            </View>
          );
        })}
      </View>
    </View>
  );
}

// Seviye başı kartındaki büyük hedef görseli
function HedefGorseli({ seviye }) {
  const h = seviye.hedef;
  if (h.puan)
    return RESIMLI_ARAYUZ ? (
      <View style={{ alignItems: 'center', marginTop: 12 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <Yildiz dolu boy={46} />
        <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.puan}</Text>
      </View>
    ) : null;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 12 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {h.buz ? (
        <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <BuzIkon boy={52} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.buz}</Text>
        </View>
      ) : null}
      {h.kasa ? (
        <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <KasaIkon boy={52} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.kasa}</Text>
        </View>
      ) : null}
      {h.fici ? (
        <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <FiciIkon boy={52} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.fici}</Text>
        </View>
      ) : null}
      {h.kar ? (
        <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <KarIkon boy={52} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.kar}</Text>
        </View>
      ) : null}
      {h.siparis
        ? seviye.siparisler.map((s, i) => (
            <View key={'s' + i} style={{ alignItems: 'center', marginHorizontal: 4 }}>
              <SiparisSimge s={s} boy={34} />
              <Text style={[yst.hedefSayi, { fontSize: 16 }]}>{s.n}</Text>
            </View>
          ))
        : null}
      {EK_HEDEF.filter((e) => h[e.k]).map((e) => (
        <View key={e.k} style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <e.Ikon boy={52} seviye={seviye} meyve={seviye.devler && MEYVELER[seviye.devler[0][2]] ? MEYVELER[seviye.devler[0][2]].resim : undefined} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h[e.k]}</Text>
        </View>
      ))}
      {h.sis ? (
        <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <SisIkon boy={52} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.sis}</Text>
        </View>
      ) : null}
      {h.sarmasik ? (
        <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <SarmasikIkon boy={52} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.sarmasik}</Text>
        </View>
      ) : null}
      {h.tohum ? (
        <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <TohumIkon boy={52} />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{h.tohum}</Text>
        </View>
      ) : null}
      {Object.entries(h.topla || {}).map(([tur, n]) => (
        <View key={tur} style={{ alignItems: 'center', marginHorizontal: 8 }}>
          <Image source={MEYVELER[tur].resim} style={{ width: 52, height: 52 }} resizeMode="contain" />
          <Text style={[yst.hedefSayi, { fontSize: 20 }]}>{n}</Text>
        </View>
      ))}
    </View>
  );
}

// Sonuç kartında yıldızlar tek tek parlayarak gelir
function SonucYildizlari({ sayi }) {
  const degerler = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;
  useEffect(() => {
    let iptal = false;
    (async () => {
      for (let i = 0; i < 3; i++) {
        await bekle(i === 0 ? 450 : 380);
        if (iptal) return;
        if (i < sayi) {
          cal('yildiz_' + (i + 1));
          titret('orta');
        }
        Animated.spring(degerler[i], { toValue: 1, speed: 12, bounciness: 14, useNativeDriver: true }).start();
      }
    })();
    return () => {
      iptal = true;
    };
  }, []);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 10 }} accessible accessibilityLabel={t('{n} yıldız', { n: sayi })}>
      {degerler.map((d, i) => (
        <Animated.View
          key={i}
          style={{
            marginHorizontal: 4,
            transform: [{ translateY: i === 1 ? -10 : 0 }, { scale: d.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }) }, { rotate: d.interpolate({ inputRange: [0, 1], outputRange: ['-40deg', '0deg'] }) }],
            opacity: d,
          }}
        >
          <Yildiz dolu={i < sayi} boy={i === 1 ? 64 : 52} />
        </Animated.View>
      ))}
    </View>
  );
}

const yst = {
  // Ahşap tahta çerçevesi: koyu dış kenar + açık iç kenar; kareler yarı saydam, arkadaki bahçe hafifçe görünür
  cerceve: {
    padding: 5,
    borderRadius: 22,
    backgroundColor: '#c27a3a',
    borderWidth: 1.5,
    borderColor: '#9c5a24',
    shadowColor: '#3b2a10',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 7,
  },
  // Tahta çerçevesi öteki kutularla aynı ahşap resim (25 Aralık 2026; düz renkli kutuydu, alt ve üstte kesik çizgiler vardı)
  cerceveResim: { backgroundColor: 'transparent', borderWidth: 0, padding: 6.5, borderRadius: 0, shadowOpacity: 0, elevation: 0 },
  cerceveIc: { flex: 1, padding: 2.5, borderRadius: 17, backgroundColor: '#f6d7a0', alignItems: 'center', justifyContent: 'center' },
  gucSatir: { flexDirection: 'row', justifyContent: 'center' }, // zIndex VERME: kart açıkken düğmeler karartmanın üstüne çıkıyordu
  gucRaf: { alignSelf: 'center', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 14, marginBottom: 2 },
  gucRafTahta: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 22 },
  gucDaire: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#ffffff',
    borderWidth: 3,
    borderColor: '#ffcf3a',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3a6a8a',
    shadowOpacity: 0.25,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  gucSecili: { borderColor: '#ff7a3d', backgroundColor: '#fff1c4', transform: [{ scale: 1.12 }] },
  gucSimge: { fontSize: 26 },
  gucDaireResim: { backgroundColor: 'transparent', borderWidth: 0, shadowOpacity: 0, elevation: 0 },
  gucSeciliResim: { backgroundColor: 'rgba(255,122,61,0.35)', borderRadius: 31 },
  gucSimgeYazi: { fontSize: 21, fontWeight: '900', color: '#2fae4f' },
  seriKutu: { marginTop: 8, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, minWidth: 250, justifyContent: 'space-between' },
  seriYazi: oy({ fontSize: 16, color: '#5a2c0c', marginRight: 8, flexShrink: 1 }),
  gucRozet: { position: 'absolute', right: -7, bottom: -5, minWidth: 22, height: 22, borderRadius: 11, backgroundColor: '#ff7a3d', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, borderWidth: 2, borderColor: '#ffffff' },
  gucRozetYazi: oy({ color: '#ffffff', fontSize: 13, fontWeight: '900' }),
  gucAd: { marginTop: 4, fontSize: 12, fontWeight: '800', color: '#24384a', textShadowColor: '#ffffff', textShadowRadius: 4, textShadowOffset: { width: 0, height: 0 } },
  cekicYazi: { fontSize: 14, fontWeight: '900', color: '#c2410c', textShadowColor: '#ffffff', textShadowRadius: 4, textShadowOffset: { width: 0, height: 0 } },
  ustSatir: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, marginBottom: 4 },
  geri: { backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 18, paddingVertical: 7, paddingHorizontal: 12, minWidth: 96 },
  geriYazi: { fontSize: 15, fontWeight: '800', color: '#2b5876' },
  duraklatDugme: { width: 52, height: 52 },
  geriResim: { backgroundColor: 'transparent', paddingVertical: 10, paddingHorizontal: 18, alignItems: 'center' },
  geriYaziResim: { fontSize: 17, fontWeight: '900', color: '#ffffff', textShadowColor: 'rgba(90,45,10,0.8)', textShadowRadius: 3, textShadowOffset: { width: 0, height: 1 } },
  bot: { alignItems: 'center' },
  botAcik: { backgroundColor: '#2fae4f' },
  seviyeBaslik: oy({ fontSize: 24, fontWeight: '900', color: '#ffffff', textShadowColor: '#7a3a0c', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2.5 } }),
  geceYazi: { color: '#ffffff', textShadowColor: '#1c2559', textShadowRadius: 4, textShadowOffset: { width: 0, height: 1 } },
  hedefKutu: { minWidth: 106, paddingHorizontal: 10 }, // boy: st.kutuResim minHeight (puan kutusuyla aynı)
  hedefSayi: oy({ fontSize: 16, fontWeight: '900', color: '#5a2c0c' }),
  cubuk: { width: 86, height: 8, borderRadius: 4, backgroundColor: '#e6edf3', marginTop: 4, overflow: 'hidden' },
  cubukDolu: { height: 8, borderRadius: 4 },
  kartHedef: oy({ fontSize: 19, fontWeight: '800', color: '#5a2c0c', marginTop: 10, textAlign: 'center' }),
  tanitim: { marginTop: 14, backgroundColor: '#fff6d8', borderRadius: 14, padding: 12, borderWidth: 2, borderColor: '#ffcf3a', maxWidth: 280 },
  tanitimResim: { backgroundColor: 'transparent', borderWidth: 0, borderRadius: 0, paddingVertical: 14, paddingHorizontal: 16, maxWidth: 312 },
  odulSayi: oy({ fontSize: 16, color: '#5a2c0c', marginLeft: 2 }),
  tanitimBaslik: oy({ fontSize: 19, color: '#7a3a0c', textAlign: 'center' }),
  tanitimMetin: oy({ fontSize: 16, color: '#5a2c0c', textAlign: 'center', marginTop: 4 }),
  ikinciDugme: { backgroundColor: '#fbe9c8', borderRadius: 22, paddingVertical: 11, paddingHorizontal: 18, marginHorizontal: 6 },
  ikinciYazi: oy({ fontSize: 17, fontWeight: '800', color: '#7a3a0c' }),
};

// Zor seviye: giriş kartında mor kurdelenin altında nabız atan yazı (20 Aralık 2026)
function ZorYazisi() {
  const n = useRef(new Animated.Value(0)).current;
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    const d = Animated.loop(Animated.sequence([
      Animated.timing(n, { toValue: 1, duration: 650, useNativeDriver: true }),
      Animated.timing(n, { toValue: 0, duration: 650, useNativeDriver: true }),
    ]));
    d.start();
    return () => d.stop();
  }, [donus]);
  return (
    <Animated.Text allowFontScaling={false}
      accessibilityRole="text"
      style={[oy({ fontSize: 26, color: '#7a1fc2', textAlign: 'center', marginTop: 10, marginBottom: 6 }), { transform: [{ scale: n.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] }) }] }]}
    >
      {t('Zor seviye!')}
    </Animated.Text>
  );
}
