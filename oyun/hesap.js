// Bulut kaydı (17 Aralık 2026, Murat): üyelik şart değil; oyuncu isterse Ayarlar > Bulut kaydı'ndan Apple ya da Google hesabını bağlar.
// Bağlıyken ilerleme sunucuya gönderilir; telefon değişince aynı hesapla bağlanınca ilerleme geri gelir.
// Sunucu (prism-sunucu) kimlik jetonunu doğrular, oturum kimliği verir; ad ve e-posta saklanmaz (yalnız e-postanın özeti, silme isteği için).
// Yerel modüller (expo-apple-authentication, expo-auth-session, expo-crypto, expo-web-browser) yalnızca yeni mağaza
// derlemesinde var: eski derlemede ya da tarayıcı denemesinde düğmeler hiç görünmez, uygulama çökmez.
import { useEffect } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { kurulumKimligi, SUNUCU_ADRES } from './sunucu';
import { kayitTemizle } from './kayitBirlestir';
import { GOOGLE_ANDROID_ISTEMCI, GOOGLE_IOS_ISTEMCI } from './girisAyarlari';
import { sahipJetonu } from './sahip';
import { t, K } from './dil';

const HESAP_KAYIT = 'meyve-hesap-v1';
const yerelVar = (ad) => {
  try {
    return !!requireOptionalNativeModule(ad);
  } catch {
    return false;
  }
};

let Apple = null;
let Google = null;
let WebBrowser = null;
if (Platform.OS === 'ios' && yerelVar('ExpoAppleAuthentication')) {
  try {
    Apple = require('expo-apple-authentication');
  } catch {
    Apple = null;
  }
}
// globalThis.__denemeHesap: yalnızca tarayıcı denemesi (araclar/web-deneme) düğmeleri görmek için
const googleKimligi = (Platform.OS === 'ios' ? GOOGLE_IOS_ISTEMCI : Platform.OS === 'android' ? GOOGLE_ANDROID_ISTEMCI : '') || (globalThis.__denemeHesap ? 'deneme' : '');
if (googleKimligi && yerelVar('ExpoCrypto') && yerelVar('ExpoWebBrowser')) {
  try {
    WebBrowser = require('expo-web-browser');
    Google = require('expo-auth-session/providers/google');
    WebBrowser.maybeCompleteAuthSession();
  } catch {
    Google = null;
  }
}

export const APPLE_VAR = !!Apple;
export const GOOGLE_VAR = !!Google;
// Ayarlar'daki "Bulut kaydı" düğmesi yalnızca en az bir yol varken görünür
export const HESAP_VAR = APPLE_VAR || GOOGLE_VAR;
export const AppleModulu = Apple;
export const SAGLAYICI_AD = { apple: 'Apple', google: 'Google' };

// ---------- Kayıtlı durum: { o (oturum), saglayici, son (son başarılı eşitleme ms) } ----------
let durum = null;
const dinleyiciler = new Set();
const bildir = () => dinleyiciler.forEach((f) => f(durum));
export function hesapDinle(f) {
  dinleyiciler.add(f);
  return () => dinleyiciler.delete(f);
}
export const hesapDurumu = () => durum;

async function durumYaz(d) {
  durum = d;
  try {
    if (d) await AsyncStorage.setItem(HESAP_KAYIT, JSON.stringify(d));
    else await AsyncStorage.removeItem(HESAP_KAYIT);
  } catch {}
  bildir();
}

export async function hesapYukle() {
  try {
    const v = await AsyncStorage.getItem(HESAP_KAYIT);
    const d = v ? JSON.parse(v) : null;
    durum = d && typeof d.o === 'string' && d.saglayici ? d : null;
  } catch {
    durum = null;
  }
  bildir();
  return durum;
}

class HesapHatasi extends Error {
  constructor(mesaj, durumKodu) {
    super(mesaj);
    this.durumKodu = durumKodu;
  }
}

// Tarayıcı denemesinde (araclar/web-deneme) sunucuya hiçbir şey gönderilmez
const KAPALI = Platform.OS === 'web' || typeof document !== 'undefined';

// Sunucunun Türkçe hata iletileri (prism-sunucu index.js / kimlik.js) seçili dile; parantezli teknik ek atılır
K('Giriş sağlayıcısına ulaşılamadı'); K('Giriş doğrulanamadı'); K('Geçersiz giriş yöntemi'); K('Girişin süresi dolmuş, tekrar dene');
K('Bu Apple hesabı bağlı hesap değil'); K('geçersiz'); K('oturum yok'); K('yok'); K('sunucu'); K('izin yok');
function sunucuHatasi(m) {
  return t(m.replace(/\s*\([^)]*\)\s*$/, ''));
}

async function istek(yol, govde) {
  if (KAPALI) throw new HesapHatasi(t('Tarayıcı denemesi: sunucuya gönderilmez.'), 0);
  const kontrol = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const zaman = kontrol ? setTimeout(() => kontrol.abort(), 20000) : null;
  let r;
  try {
    r = await fetch(SUNUCU_ADRES + yol, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(govde),
      signal: kontrol ? kontrol.signal : undefined,
    });
  } catch {
    throw new HesapHatasi(t('İnternet bağlantısı yok gibi görünüyor. Biraz sonra tekrar dene.'), 0);
  } finally {
    if (zaman) clearTimeout(zaman);
  }
  let v = {};
  try {
    v = await r.json();
  } catch {}
  if (!r.ok) throw new HesapHatasi(v.hata ? sunucuHatasi(String(v.hata)) : t('Sunucuya ulaşılamadı. Biraz sonra tekrar dene.'), r.status);
  return v;
}

// Apple penceresini açar. Vazgeçilirse null döner.
export async function appleJetonu() {
  if (!Apple) return null;
  try {
    // E-posta yalnızca özeti (SHA-256) saklansın diye istenir: e-postayla gelen silme isteğinde hesabı bulmak için
    const s = await Apple.signInAsync({ requestedScopes: [Apple.AppleAuthenticationScope.EMAIL] });
    if (!s.identityToken) throw new HesapHatasi(t('Apple ile bağlanılamadı.'));
    return { jeton: s.identityToken, kod: s.authorizationCode };
  } catch (e) {
    if (e && (e.code === 'ERR_REQUEST_CANCELED' || e.code === 'ERR_CANCELED')) return null;
    if (e instanceof HesapHatasi) throw e;
    throw new HesapHatasi(t('Apple ile bağlanılamadı.'));
  }
}

// Google girişi kancası (yalnızca GOOGLE_VAR iken çağrılan bileşende kullanılır)
export function useGoogleJetonu(jetonGeldi, hataOldu) {
  const [istekNesnesi, yanit, baslat] = Google.useIdTokenAuthRequest({
    iosClientId: GOOGLE_IOS_ISTEMCI || undefined,
    androidClientId: GOOGLE_ANDROID_ISTEMCI || undefined,
    selectAccount: true,
  });
  useEffect(() => {
    if (!yanit) return;
    if (yanit.type === 'success') {
      const jeton = (yanit.params && yanit.params.id_token) || (yanit.authentication && yanit.authentication.idToken);
      if (jeton) jetonGeldi(jeton);
      else hataOldu(t('Google ile bağlanılamadı.'));
    } else if (yanit.type === 'error') hataOldu(t('Google ile bağlanılamadı.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [yanit]);
  return { hazir: !!istekNesnesi, baslat: () => baslat() };
}

// Hesabı bağlar: sunucu buluttaki kayıtla bu telefondakini birleştirip döndürür
// Dönüş: { kayit (birleşik), yeni (hesapta önceden kayıt yoktu), bulut ({acik, yildiz} | null) }
export async function hesapBagla(saglayici, jeton, ilerleme) {
  const v = await istek('/hesap/bagla', { i: kurulumKimligi(), s: saglayici, j: jeton, kayit: kayitTemizle(ilerleme) });
  await durumYaz({ o: v.o, saglayici, son: Date.now(), ...(sahipJetonu(jeton) ? { sahip: true } : {}) });
  return { kayit: v.kayit, yeni: !!v.yeni, bulut: v.bulut };
}

// Bu telefondaki kaydı gönderir, birleşik kaydı alır. Bağlı değilse null.
let esitleniyor = null;
export async function esitle(ilerleme) {
  if (!durum) return null;
  if (esitleniyor) return esitleniyor;
  esitleniyor = (async () => {
    try {
      const v = await istek('/hesap/esitle', { o: durum.o, kayit: kayitTemizle(ilerleme) });
      await durumYaz({ ...durum, son: Date.now() });
      return v.kayit;
    } catch (e) {
      // Oturum sunucuda yoksa (hesap başka telefondan silindiyse) bağlantı kalkar
      if (e && e.durumKodu === 401) await durumYaz(null);
      return null;
    } finally {
      esitleniyor = null;
    }
  })();
  return esitleniyor;
}

// Bu telefonda bağlantıyı keser (buluttaki kayıt kalır)
export async function hesapCik() {
  const o = durum && durum.o;
  await durumYaz(null);
  if (o) istek('/hesap/cik', { o }).catch(() => {});
}

// Hesabı ve buluttaki kaydı siler. Apple hesabında Apple ile yeniden onay ister (Apple izni de iptal edilir).
// Dönüş: true silindi, false vazgeçildi
export async function hesapSil() {
  if (!durum) return true;
  const govde = { o: durum.o };
  if (durum.saglayici === 'apple' && Apple) {
    const a = await appleJetonu();
    if (!a) return false;
    govde.s = 'apple';
    govde.j = a.jeton;
    govde.k = a.kod;
  }
  try {
    await istek('/hesap/sil', govde);
  } catch (e) {
    if (!(e && e.durumKodu === 401)) throw e;
  }
  await durumYaz(null);
  return true;
}
