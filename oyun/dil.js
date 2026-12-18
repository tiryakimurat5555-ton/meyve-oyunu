// Dil desteği (18 Aralık 2026, Murat: "5 dili de ekle eksiksiz").
// Anahtar Türkçe metnin kendisidir: t('Ayarlar') → seçili dilde karşılığı; sözlükte yoksa Türkçesi döner.
// Değişkenler {ad} biçiminde: t('{n}. satır', { n: 3 }).
// Sayıya göre tekil/çoğul: sözlük değeri dizi olabilir [tekil, çoğul]; seçim `n` değişkenine göre
// (Fransızca ve Portekizce'de 0 ve 1 tekil, ötekilerde yalnız 1).
// tr sözlüğü yalnız "nötr" kalıpları Türkçe sıraya çevirir ('{ad}: {n} kaldı' → '{n} {ad} kaldı').
// Sözlükleri denetleme: `bun araclar/dil-denetle.mjs` (eksik/fazla anahtar, sarılmamış Türkçe yazı).
import tr from './diller/tr';
import DILLER_S from './diller';

export const DILLER = [
  { kod: 'tr', ad: 'Türkçe' },
  { kod: 'en', ad: 'English' },
  { kod: 'es', ad: 'Español' },
  { kod: 'pt', ad: 'Português' },
  { kod: 'de', ad: 'Deutsch' },
  { kod: 'fr', ad: 'Français' },
];
const SOZLUK = { tr, ...DILLER_S };
// toLocaleUpperCase/LowerCase için yerel ayar
const YEREL = { tr: 'tr', en: 'en', es: 'es', pt: 'pt-BR', de: 'de', fr: 'fr' };

let dil = 'tr';
const dinleyiciler = new Set();

// Telefonun dili (yerel modül gerekmez: Hermes Intl, yoksa iOS/Android ayarları)
export function cihazDili() {
  let k = '';
  try {
    k = Intl.DateTimeFormat().resolvedOptions().locale || '';
  } catch (e) {}
  try {
    // react-native burada istenir: bun testleri bu dosyayı RN olmadan da yükleyebilsin
    const { NativeModules, Platform } = require('react-native');
    if (Platform.OS === 'ios') {
      const s = NativeModules.SettingsManager && NativeModules.SettingsManager.settings;
      const l = s && ((s.AppleLanguages && s.AppleLanguages[0]) || s.AppleLocale);
      if (l) k = l;
    } else if (Platform.OS === 'android') {
      const l = NativeModules.I18nManager && NativeModules.I18nManager.localeIdentifier;
      if (l) k = l;
    }
  } catch (e) {}
  if (!k && typeof navigator !== 'undefined' && navigator.language) k = navigator.language;
  const kisa = String(k).toLowerCase().replace('_', '-').split('-')[0];
  return SOZLUK[kisa] ? kisa : 'en';
}

// secim: 'oto' (telefonun dili) ya da dil kodu
export function dilAyarla(secim) {
  const yeni = !secim || secim === 'oto' || !SOZLUK[secim] ? cihazDili() : secim;
  if (yeni === dil) return;
  dil = yeni;
  dinleyiciler.forEach((f) => f(dil));
}
export const dilKodu = () => dil;
export function dilDinle(f) {
  dinleyiciler.add(f);
  return () => dinleyiciler.delete(f);
}

function cogulMu(n) {
  if (dil === 'fr' || dil === 'pt') return Math.abs(n) >= 2;
  return Math.abs(n) !== 1;
}

export function t(anahtar, p) {
  let v = SOZLUK[dil][anahtar];
  if (v == null) v = dil === 'tr' ? anahtar : SOZLUK.tr[anahtar] != null ? SOZLUK.tr[anahtar] : anahtar;
  if (Array.isArray(v)) v = p && p.n != null && cogulMu(Number(p.n)) ? v[1] : v[0];
  if (p) v = v.replace(/\{(\w+)\}/g, (m, k) => (p[k] != null ? String(p[k]) : m));
  return v;
}
// Yalnız işaret: sözlük denetleyicisi bu anahtarı görsün diye (veri tablolarında; çeviri t() ile kullanılırken yapılır)
export const K = (s) => s;

// Cümle başı / cümle içi (Almancada adlar büyük harfle kalır)
export const ilkBuyuk = (s) => (s ? s.charAt(0).toLocaleUpperCase(YEREL[dil]) + s.slice(1) : s);
export const ilkKucuk = (s) => (s && dil !== 'de' ? s.charAt(0).toLocaleLowerCase(YEREL[dil]) + s.slice(1) : s);

// Liste birleştirme: "a, b ve c"
export function liste(ogeler) {
  const a = ogeler.filter(Boolean);
  if (a.length <= 1) return a.join('');
  return a.slice(0, -1).join(', ') + t(' ve ') + a[a.length - 1];
}

// Kelime bahçesi (99. bölüm): tahtadaki harf sayısı sabit, her dilde aynı uzunlukta bir meyve/bahçe kelimesi
const KELIMELER = {
  en: { ELMA: 'PEAR', ERİK: 'PLUM', ÜZÜM: 'LIME', KİRAZ: 'BERRY', LİMON: 'LEMON', ÇİLEK: 'GRAPE', BAHÇE: 'APPLE', BOSTAN: 'CHERRY', PORTAKAL: 'MULBERRY' },
  es: { ELMA: 'PERA', ERİK: 'LIMA', ÜZÜM: 'UVAS', KİRAZ: 'FRESA', LİMON: 'LIMÓN', ÇİLEK: 'MANGO', BAHÇE: 'PERAS', BOSTAN: 'CEREZA', PORTAKAL: 'NARANJAS' },
  pt: { ELMA: 'PERA', ERİK: 'FIGO', ÜZÜM: 'UVAS', KİRAZ: 'AMORA', LİMON: 'LIMÃO', ÇİLEK: 'MANGA', BAHÇE: 'HORTA', BOSTAN: 'CEREJA', PORTAKAL: 'LARANJAS' },
  de: { ELMA: 'KIWI', ERİK: 'OBST', ÜZÜM: 'SAFT', KİRAZ: 'BIRNE', LİMON: 'MANGO', ÇİLEK: 'BEERE', BAHÇE: 'APFEL', BOSTAN: 'BANANE', PORTAKAL: 'PFLAUMEN' },
  fr: { ELMA: 'KIWI', ERİK: 'LIME', ÜZÜM: 'NOIX', KİRAZ: 'POIRE', LİMON: 'PRUNE', ÇİLEK: 'POMME', BAHÇE: 'MELON', BOSTAN: 'CERISE', PORTAKAL: 'MYRTILLE' },
};
export const kelimeCevir = (w) => (w && KELIMELER[dil] && KELIMELER[dil][w]) || w;
