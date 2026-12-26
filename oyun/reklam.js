// Geçiş reklamı (20 Aralık 2026, Murat): 20, 30, 40… seviyeler İLK KEZ kazanılınca, sonuç kartından çıkarken (Sonraki / Tekrar / geri)
// tam ekran AdMob geçiş reklamı. Oyun internetsiz oynanır; yalnız reklam borcu varken internet yoksa ilerlenmez ("İnternet gerekli" kartı).
// Reklam gösterilemiyorsa (eski mağaza derlemesinde yerel modül yok, reklam dolmadı, Rusya) oyuncu TAKILMAZ: borç silinir, devam eder.
// Yerel modül react-native-google-mobile-ads yalnız yeni mağaza derlemesinde; eski derlemeye gelen JS güncellemesinde mod = null.
import { Platform, TurboModuleRegistry, NativeModules } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { muzikDuraklat } from './ses';
import { K } from './dil';
import { hataBildir } from './sunucu';
import { REKLAM_BIRIM, REKLAM_ODULLU } from './reklamAyarlari';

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

// Reklam gelmezse Google'ın nedeni sunucudaki hata listesinde görünsün (tür başına oturumda bir kez): "reklam hamle: ...no-fill"
const bildirilen = {};
function reklamHatasi(tur, e) {
  if (bildirilen[tur]) return;
  bildirilen[tur] = true;
  hataBildir('reklam ' + tur + ': ' + String((e && (e.message || e.code)) || 'neden yok').slice(0, 200));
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
      // iPhone: Apple'ın takip izni (ATT, 21 Aralık 2026, Murat "sorulsun"); izin verilmezse reklam yine gelir, kişiye özel olmaz
      if (Platform.OS === 'ios') {
        try {
          const att = requireOptionalNativeModule('ExpoTrackingTransparency') ? require('expo-tracking-transparency') : null;
          if (att) {
            const d = await att.getTrackingPermissionsAsync();
            if (d.canAskAgain && d.status === 'undetermined') await att.requestTrackingPermissionsAsync();
          }
        } catch (e) {}
      }
      try {
        await mod.default().initialize();
      } catch (e) {}
      return izin;
    })();
  return hazirSoz;
}

// Ana ekranda, ilk reklamdan önce izin pencereleri (Avrupa izni + iPhone takip izni) oyun sırasında değil burada çıksın
export function reklamIzinleri() {
  if (!reklamVarMi()) return Promise.resolve(false);
  return hazirla();
}

// Ayarlar > Gizlilik seçenekleri: Google'ın izin formu (yalnız Avrupa gibi gereken yerlerde zorunlu)
export async function gizlilikSecenekleriGerekli() {
  if (typeof globalThis.__denemeGizlilikSecenek === 'boolean') return globalThis.__denemeGizlilikSecenek;
  if (!mod) return false;
  try {
    await hazirla();
    const d = await mod.AdsConsent.getConsentInfo();
    return d && d.privacyOptionsRequirementStatus === 'REQUIRED';
  } catch (e) {
    return false;
  }
}
export async function gizlilikSecenekleriAc() {
  if (!mod) return false;
  try {
    await mod.AdsConsent.showPrivacyOptionsForm();
    return true;
  } catch (e) {
    return false;
  }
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
    k.reklam.addAdEventListener(AdEventType.ERROR, (e) => {
      reklamHatasi('gecis', e);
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

// ---------- Ödüllü reklam (20 Aralık 2026, Murat: "canlar tamamen tükenince reklamla 1 can; +5 hamle de reklamla") ----------
// Ödülü telefon verir (can ve +5 hamle küçük ödüller; sunucu doğrulaması yok). Reklam yapılamayan yerde (eski mağaza derlemesi, web,
// deneme paketi, Rusya) odulluVarMi() false: +5 hamle eskisi gibi ücretsiz, can için reklam düğmesi görünmez.
const DENEME_ODULLU = { android: 'ca-app-pub-3940256099942544/5224354917', ios: 'ca-app-pub-3940256099942544/1712485313' };
const DENEME_PAKETI = process.env.EXPO_PUBLIC_DENEME === '1';

export function odulluVarMi() {
  if (globalThis.__denemeOdullu) return true;
  return reklamVarMi() && !DENEME_PAKETI;
}

const hazirOdullu = {}; // tür ('can' | 'hamle') → { reklam, yuklendi, hata, bekleyen, odul }
function odulluYukle(tur) {
  if (!odulluVarMi() || !mod) return null;
  if (hazirOdullu[tur] && !hazirOdullu[tur].hata) return hazirOdullu[tur];
  const { RewardedAd, RewardedAdEventType, AdEventType } = mod;
  const birim = (REKLAM_ODULLU[tur] && REKLAM_ODULLU[tur][Platform.OS]) || DENEME_ODULLU[Platform.OS];
  const k = { reklam: null, yuklendi: false, hata: false, bekleyen: [], odul: false };
  const bitir = (v) => k.bekleyen.splice(0).forEach((f) => f(v));
  try {
    k.reklam = RewardedAd.createForAdRequest(birim, { requestNonPersonalizedAdsOnly: false });
    k.reklam.addAdEventListener(RewardedAdEventType.LOADED, () => {
      k.yuklendi = true;
      bitir(true);
    });
    k.reklam.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
      k.odul = true;
    });
    k.reklam.addAdEventListener(AdEventType.ERROR, (e) => {
      reklamHatasi(tur, e);
      k.hata = true;
      bitir(false);
    });
    hazirla().then((izin) => {
      if (!izin) {
        k.hata = true;
        bitir(false);
        return;
      }
      try {
        k.reklam.load();
      } catch (e) {
        k.hata = true;
        bitir(false);
      }
    });
  } catch (e) {
    k.hata = true;
  }
  hazirOdullu[tur] = k;
  return k;
}

// Hamleler azalınca / can bitince önceden yükle (düğmeye basınca beklemesin)
export function odulluOnYukle(tur) {
  try {
    odulluYukle(tur);
  } catch (e) {}
}

// Ödüllü reklam göster. Sonuç: 'kazanildi' (sonuna kadar izlendi) | 'kapandi' (erken kapatıldı) | 'internet' | 'yok' (reklam dolmadı)
// tur: 'can' (+1 can) | 'hamle' (+5 hamle): AdMob'da ayrı birimler (raporlar ayrı görünsün)
export async function odulluGoster(tur) {
  if (globalThis.__denemeOdullu) return globalThis.__denemeOdullu(tur);
  if (!odulluVarMi()) return 'yok';
  if (!(await internetVarMi())) return 'internet';
  const k = odulluYukle(tur);
  if (!k || k.hata) {
    hazirOdullu[tur] = null;
    return 'yok';
  }
  const yuklendi = k.yuklendi
    ? true
    : await new Promise((coz) => {
        k.bekleyen.push(coz);
        setTimeout(() => coz(false), 12000);
      });
  if (!yuklendi) {
    hazirOdullu[tur] = null;
    return 'yok';
  }
  const { AdEventType } = mod;
  return new Promise((coz) => {
    let bitti = false;
    const son = (s) => {
      if (bitti) return;
      bitti = true;
      muzikDuraklat(false);
      hazirOdullu[tur] = null;
      coz(s);
    };
    try {
      k.reklam.addAdEventListener(AdEventType.CLOSED, () => son(k.odul ? 'kazanildi' : 'kapandi'));
      k.reklam.addAdEventListener(AdEventType.ERROR, () => son(k.odul ? 'kazanildi' : 'yok'));
      muzikDuraklat(true);
      k.reklam.show().catch(() => son('yok'));
    } catch (e) {
      son('yok');
    }
  });
}

// Ödüllü reklam sonucunun oyuncuya söylenecek metni (kazanıldıysa null)
export function odulluHataMetni(s) {
  if (s === 'internet') return K('Reklam için internet gerekli.');
  if (s === 'kapandi') return K('Ödül için reklamı sonuna kadar izle.');
  if (s === 'yok') return K('Şu an reklam yok, biraz sonra tekrar dene.');
  return null;
}
