// Geçiş reklamı (20 Aralık 2026, Murat): 20, 30, 40… seviyeler İLK KEZ kazanılınca, sonuç kartından çıkarken (Sonraki / Tekrar / geri)
// tam ekran AdMob geçiş reklamı. Oyun internetsiz oynanır; yalnız reklam borcu varken internet yoksa ilerlenmez ("İnternet gerekli" kartı).
// Reklam gösterilemiyorsa (eski mağaza derlemesinde yerel modül yok, reklam dolmadı, Rusya) oyuncu TAKILMAZ: borç silinir, devam eder.
// Yerel modül react-native-google-mobile-ads yalnız yeni mağaza derlemesinde; eski derlemeye gelen JS güncellemesinde mod = null.
import { Platform, TurboModuleRegistry, NativeModules } from 'react-native';
import { muzikDuraklat } from './ses';
import { REKLAM_BIRIM } from './reklamAyarlari';

export const REKLAM_ARALIK = 10;
export const REKLAM_ILK = 20;
// Bu seviye ilk kez kazanılınca reklam borcu doğar mı
export const reklamSeviyesi = (no) => no >= REKLAM_ILK && no % REKLAM_ARALIK === 0;

// Google'ın deneme birimleri (gerçek birim kimlikleri reklamAyarlari.js'te; boşsa bunlar)
const DENEME_BIRIM = { android: 'ca-app-pub-3940256099942544/1033173712', ios: 'ca-app-pub-3940256099942544/4411468910' };

let mod = null;
try {
  const yerel = (TurboModuleRegistry && TurboModuleRegistry.get && TurboModuleRegistry.get('RNGoogleMobileAdsModule')) || (NativeModules && NativeModules.RNGoogleMobileAdsModule);
  if (yerel) mod = require('react-native-google-mobile-ads');
} catch (e) {
  mod = null;
}

// Google 2022'den beri Rusya'da reklam göstermiyor (Galaktik'te görüldü): Rusya saat diliminde reklam hiç istenmez
const RUSYA = /^(Europe\/(Kaliningrad|Moscow|Simferopol|Kirov|Volgograd|Astrakhan|Saratov|Ulyanovsk|Samara)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr)|W-SU)$/;
let rusya = false;
try {
  rusya = RUSYA.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
} catch (e) {}

export function reklamVarMi() {
  return !!mod && !rusya;
}

let hazirSoz = null;
function hazirla() {
  if (!mod) return Promise.resolve(false);
  if (!hazirSoz)
    hazirSoz = (async () => {
      let izin = true;
      try {
        const r = await mod.AdsConsent.gatherConsent(); // Avrupa'da Google'ın zorunlu izin penceresi; başka yerde bir şey göstermez
        izin = r ? r.canRequestAds !== false : true;
      } catch (e) {}
      try {
        await mod.default().initialize();
      } catch (e) {}
      return izin;
    })();
  return hazirSoz;
}

// İnternet var mı: kendi sunucumuz (workers.dev bazı operatörlerde engelli) DEĞİL, Google'ın bağlantı denetimi adresi
export async function internetVarMi() {
  if (typeof globalThis.__denemeInternet === 'boolean') return globalThis.__denemeInternet;
  const kontrol = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const zaman = kontrol ? setTimeout(() => kontrol.abort(), 6000) : null;
  try {
    const r = await fetch('https://connectivitycheck.gstatic.com/generate_204', { method: 'GET', cache: 'no-store', signal: kontrol ? kontrol.signal : undefined });
    return r.status === 204 || r.ok;
  } catch (e) {
    return false;
  } finally {
    if (zaman) clearTimeout(zaman);
  }
}

// Önceden yüklenmiş reklam (20, 30… seviye başlarken yüklenir, sonuç kartından çıkarken hemen açılır)
let hazirReklam = null; // { reklam, yuklendi, hata, bekleyen: [] }
function yukle() {
  if (!reklamVarMi()) return null;
  if (hazirReklam && !hazirReklam.hata) return hazirReklam;
  const { InterstitialAd, AdEventType } = mod;
  const birim = REKLAM_BIRIM[Platform.OS] || DENEME_BIRIM[Platform.OS];
  const k = { reklam: null, yuklendi: false, hata: false, bekleyen: [] };
  try {
    k.reklam = InterstitialAd.createForAdRequest(birim, { requestNonPersonalizedAdsOnly: false });
    k.reklam.addAdEventListener(AdEventType.LOADED, () => {
      k.yuklendi = true;
      k.bekleyen.splice(0).forEach((f) => f(true));
    });
    k.reklam.addAdEventListener(AdEventType.ERROR, () => {
      k.hata = true;
      k.bekleyen.splice(0).forEach((f) => f(false));
    });
    hazirla().then((izin) => {
      if (!izin) {
        k.hata = true;
        k.bekleyen.splice(0).forEach((f) => f(false));
        return;
      }
      try {
        k.reklam.load();
      } catch (e) {
        k.hata = true;
        k.bekleyen.splice(0).forEach((f) => f(false));
      }
    });
  } catch (e) {
    k.hata = true;
  }
  hazirReklam = k;
  return k;
}

export function reklamOnYukle() {
  try {
    yukle();
  } catch (e) {}
}

// Reklam borcunu öde. Sonuç: 'gosterildi' | 'internet' (internet yok: ilerleme) | 'yok' (gösterilemedi ama oyuncu takılmasın)
export async function reklamGoster() {
  if (globalThis.__denemeReklam) return globalThis.__denemeReklam();
  if (!reklamVarMi()) return 'yok';
  if (!(await internetVarMi())) return 'internet';
  const k = yukle();
  if (!k || k.hata) {
    hazirReklam = null;
    return 'yok';
  }
  const yuklendi = k.yuklendi
    ? true
    : await new Promise((coz) => {
        k.bekleyen.push(coz);
        setTimeout(() => coz(false), 12000);
      });
  if (!yuklendi) {
    hazirReklam = null;
    return 'yok';
  }
  const { AdEventType } = mod;
  return new Promise((coz) => {
    let bitti = false;
    const son = (s) => {
      if (bitti) return;
      bitti = true;
      muzikDuraklat(false);
      hazirReklam = null;
      coz(s);
    };
    try {
      k.reklam.addAdEventListener(AdEventType.CLOSED, () => son('gosterildi'));
      k.reklam.addAdEventListener(AdEventType.ERROR, () => son('yok'));
      muzikDuraklat(true);
      k.reklam.show().catch(() => son('yok'));
    } catch (e) {
      son('yok');
    }
  });
}
