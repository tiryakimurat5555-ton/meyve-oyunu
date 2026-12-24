// Ses ve titreşim. Her ses için küçük bir çalar havuzu tutulur; böylece aynı ses üst üste çalabilir.
// iPhone'a özel düzeltmeler (Demir 1919 ve Kayıp Okyanus'taki gibi); Android'de eski davranış aynen sürer:
//  - seekTo iOS'ta eşzamansızdır: sarma bitmeden play() çağrılırsa art arda gelen ses çalmayabilir (basaSarVeCal).
//  - keepAudioSessionActive: kısa bir ses bitince iPhone ses kanalını kapatıp sonraki sesi geciktirmesin / VoiceOver'ı kısmasın.
//  - Sürekli çalan sessiz döngü: ses kanalı hep açık kalır, art arda gelen sesler gecikmeden çalar.
import { AppState, Platform } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { SES_DOSYALARI } from './sesListesi';
import { hareketVar } from './sakin';

const IOS = Platform.OS === 'ios';
const HAVUZ = IOS ? 3 : 2;
// Hızlı art arda çalabilen sesler tam havuz alır; nadir çalanlara (menü, kazanma, seslendirme...) tek çalar yeter.
// Böylece açılışta hazırlanan çalar sayısı yarıya iner (iPhone'da 160 çalar açılışı ağırlaştırıyordu).
const SIK = /^(meyve_|zincir_|takas|secim|gecersiz|cizgi|bomba|buz|kasa_vur|kasa_kir|sarmasik_kes|pling)/;
const havuzBoyu = (ad) => (SIK.test(ad) ? HAVUZ : 1);
const havuzlar = {};
// updateInterval: çalan her ses yarım saniyede bir JS'ye konum bildiriyordu (hiç kullanılmıyor); 60 sn (pil, 23 Aralık 2026)
const ayar = IOS ? { keepAudioSessionActive: true, updateInterval: 60000 } : { updateInterval: 60000 };
function havuzKur(ad) {
  if (havuzlar[ad] || !SES_DOSYALARI[ad]) return;
  havuzlar[ad] = [];
  sira[ad] = 0;
  for (let i = 0; i < havuzBoyu(ad); i++) {
    try {
      havuzlar[ad].push(ayar ? createAudioPlayer(SES_DOSYALARI[ad], ayar) : createAudioPlayer(SES_DOSYALARI[ad]));
    } catch (e) {}
  }
}
const sira = {};
let hazir = false;
let sesAcik = true;
let titresimAcik = true;
let sessiz = null;

export async function sesleriHazirla() {
  if (hazir) return;
  hazir = true;
  try {
    await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers', shouldPlayInBackground: false });
  } catch (e) {}
  if (IOS) {
    try {
      await setIsAudioActiveAsync(true);
    } catch (e) {}
  }
  // Çalarlar parça parça kurulur: hepsini birden kurmak (150'ye yakın) iPhone'da açılışta arayüzü kilitliyordu (27 Kasım 2026).
  // Önce sık çalan sesler, sonra kalanlar; her 60 ms'de 3 çalar. Henüz kurulmamış bir ses istenirse o an kurulur.
  const adlar = Object.keys(SES_DOSYALARI).filter((ad) => ad !== 'sessiz');
  const sirali = [...adlar.filter((ad) => SIK.test(ad)), ...adlar.filter((ad) => !SIK.test(ad))];
  let i = 0;
  const parca = () => {
    for (let k = 0; k < 3 && i < sirali.length; k++, i++) havuzKur(sirali[i]);
    if (i < sirali.length) setTimeout(parca, 60);
  };
  setTimeout(parca, 300);
  setTimeout(muzikUygula, 50);
  if (IOS && SES_DOSYALARI.sessiz) {
    try {
      sessiz = createAudioPlayer(SES_DOSYALARI.sessiz, ayar);
      sessiz.loop = true;
    } catch (e) {}
    oturumuAcikTut();
    // Uygulama arka plandan dönünce sessiz döngüyü yeniden başlat
    AppState.addEventListener('change', (d) => {
      if (d === 'active') oturumuAcikTut();
    });
  }
}

// iPhone: sessiz döngü çalarken ses kanalı açık kalır. Müzik çalıyorsa kanalı zaten o açık tutar: sessiz döngü durur (pil)
function oturumuAcikTut() {
  if (!sessiz) return;
  try {
    if (muzikSimdiki) {
      if (sessiz.playing) sessiz.pause();
      return;
    }
    sessiz.volume = 1;
    if (!sessiz.playing) sessiz.play();
  } catch (e) {}
}

// iPhone: önce başa sar, sarma bitince çal (en geç 120 ms sonra yine de çalar)
function basaSarVeCal(p) {
  let oldu = false;
  const oynat = () => {
    if (oldu) return;
    oldu = true;
    try {
      p.play();
    } catch (e) {}
  };
  try {
    if (p.playing) p.pause();
    const s = p.seekTo(0);
    if (s && typeof s.then === 'function') {
      s.then(oynat, oynat);
      setTimeout(oynat, 120);
    } else oynat();
  } catch (e) {
    oynat();
  }
}

// Her çalışta küçük değişim (17 Aralık 2026, Murat: "modern oyun havası"): büyük oyunlardaki gibi aynı ses hiç birebir tekrar etmez.
// Ezgili sesler (zincir, yıldız, kazanma, açılış, seslendirme, düğme) perdesini korur, yalnız düzeyi azıcık oynar.
const EZGILI = /^(zincir_|yildiz_|pling|kazandin|kaybettin|acilis|ovgu_|dugme|sessiz)/;
function degisim(ad) {
  if (EZGILI.test(ad)) return { perde: 1, duzey: 0.92 + Math.random() * 0.08 };
  // meyveler tonlu: perde çok az (±0,35 yarım ton); öteki sesler ±1 yarım ton
  const yarim = ad.startsWith('meyve_') ? (Math.random() * 2 - 1) * 0.35 : (Math.random() * 2 - 1) * 1.0;
  return { perde: Math.pow(2, yarim / 12), duzey: 0.85 + Math.random() * 0.15 };
}

// ---------- Arka plan müziği (17 Aralık 2026, Murat) ----------
// İki döngü: 'menu' (ana ekran, harita, günlük ödül) ve 'oyun' (seviye). Yumuşak geçişle değişir, Ayarlar'daki Müzik anahtarıyla kapanır.
const MUZIK_DOSYALARI = { menu: require('../assets/muzik/menu.m4a'), oyun: require('../assets/muzik/oyun.m4a') };
// Müzik düzeyi Ayarlar'daki sürgüden (0-1); çalardaki düzey = MUZIK_TAVAN × sürgü (varsayılan sürgü 0,6 ≈ eski sabit 0,5)
const MUZIK_TAVAN = 0.85;
let muzikSurgu = 0.6;
let muzikAcik = true;
const muzikDuzey = () => MUZIK_TAVAN * muzikSurgu;
let muzikIstenen = null;
let muzikSimdiki = null; // { ad, p }
let kisik = 0; // kazanma/kaybetme ezgisi çalarken müzik kısılır (zaman damgası)
function sesYumusat(p, hedef, ms, bitince) {
  const adim = 12;
  let i = 0;
  let bas = 0;
  try { bas = p.volume; } catch (e) {}
  const t = setInterval(() => {
    i++;
    try { p.volume = bas + ((hedef - bas) * i) / adim; } catch (e) {}
    if (i >= adim) {
      clearInterval(t);
      if (bitince) bitince();
    }
  }, ms / adim);
}
function muzikHedef() {
  return Date.now() < kisik ? muzikDuzey() * 0.25 : muzikDuzey();
}
// Tam ekran reklam açıkken müzik susar (reklam.js)
let muzikDurak = false;
export function muzikDuraklat(d) {
  muzikDurak = !!d;
  muzikUygula();
}
function muzikUygula() {
  if (!hazir) return;
  const ad = muzikAcik && muzikSurgu > 0.001 && !muzikDurak ? muzikIstenen : null;
  if (muzikSimdiki && muzikSimdiki.ad === ad) {
    try { if (!muzikSimdiki.p.playing) muzikSimdiki.p.play(); } catch (e) {}
    return;
  }
  if (muzikSimdiki) {
    const eski = muzikSimdiki.p;
    muzikSimdiki = null;
    if (!ad) oturumuAcikTut();
    sesYumusat(eski, 0, 600, () => {
      try { eski.pause(); eski.remove(); } catch (e) {}
    });
  }
  if (!ad || !MUZIK_DOSYALARI[ad]) return;
  try {
    const p = ayar ? createAudioPlayer(MUZIK_DOSYALARI[ad], ayar) : createAudioPlayer(MUZIK_DOSYALARI[ad]);
    p.loop = true;
    p.volume = 0;
    p.play();
    muzikSimdiki = { ad, p };
    oturumuAcikTut();
    sesYumusat(p, muzikHedef(), 900);
  } catch (e) {}
}
export function muzik(ad) {
  muzikIstenen = ad;
  muzikUygula();
}
export function muzikAyari(acik) {
  muzikAcik = acik;
  muzikUygula();
}
// Sürgü sürüklenirken anında uygulanır (0 → müzik durur)
export function muzikDuzeyi(x) {
  muzikSurgu = Math.max(0, Math.min(1, Number(x) || 0));
  if (muzikSimdiki && muzikSurgu > 0.001) {
    try { muzikSimdiki.p.volume = muzikHedef(); } catch (e) {}
  } else muzikUygula();
  if (muzikSurgu > 0.001 && !muzikSimdiki) muzikUygula();
}
function muzikKis(ms) {
  kisik = Date.now() + ms;
  if (muzikSimdiki) sesYumusat(muzikSimdiki.p, muzikDuzey() * 0.25, 200);
  setTimeout(() => {
    if (muzikSimdiki && Date.now() >= kisik) sesYumusat(muzikSimdiki.p, muzikDuzey(), 800);
  }, ms + 20);
}
AppState.addEventListener('change', (d) => {
  if (!muzikSimdiki) return;
  try {
    if (d === 'active') muzikSimdiki.p.play();
    else muzikSimdiki.p.pause();
  } catch (e) {}
});

// Şenlik geçilirken ses ve titreşim yağmuru olmasın (24 Aralık 2026)
let sus = false;
export const efektSus = (v) => { sus = !!v; };
export function cal(ad, ses = 1) {
  hareketVar();
  if (sus) return;
  if (ad === 'kazandin' || ad === 'kaybettin' || ad === 'acilis') muzikKis(ad === 'kazandin' ? 3200 : 2600);
  if (!sesAcik || efektSurgu <= 0.001) return;
  if (hazir && !havuzlar[ad]) havuzKur(ad);
  const h = havuzlar[ad];
  if (!h || !h.length) return;
  const p = h[sira[ad] % h.length];
  sira[ad]++;
  const d = degisim(ad);
  try {
    if (d.perde !== 1 || p.__perde) {
      p.shouldCorrectPitch = false;
      p.setPlaybackRate(d.perde);
      p.__perde = d.perde !== 1;
    }
  } catch (e) {}
  try {
    p.volume = Math.min(1, ses * d.duzey * efektSurgu);
    if (IOS) {
      basaSarVeCal(p);
    } else {
      p.seekTo(0);
      p.play();
    }
  } catch (e) {}
}

// Meyve sesi, tahtadaki sütuna göre soldan, ortadan ya da sağdan
export function meyveSesi(turAdi, sutun, sutunSayisi) {
  const oran = sutun / Math.max(1, sutunSayisi - 1);
  const yon = oran < 0.34 ? 'sol' : oran > 0.66 ? 'sag' : 'orta';
  cal(`meyve_${turAdi}_${yon}`);
}

export function titret(guc) {
  if (sus || !titresimAcik) return;
  try {
    if (guc === 'hafif') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    else if (guc === 'orta') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    else if (guc === 'guclu') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    else if (guc === 'basari') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    else if (guc === 'hata') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch (e) {}
}

export function sesAyari(acik) {
  sesAcik = acik;
}
// Ses efektleri düzeyi (Ayarlar sürgüsü, 0-1; 0 = sessiz)
let efektSurgu = 1;
export function sesDuzeyi(x) {
  efektSurgu = Math.max(0, Math.min(1, Number(x) || 0));
}
export function titresimAyari(acik) {
  titresimAcik = acik;
}
