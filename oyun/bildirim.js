// YEREL BİLDİRİMLER (20 Aralık 2026, Murat "Başla"): sunucu ve anahtar yok; oyun hatırlatmaları telefonun kendisine kurar.
// - Canların doldu: can 5'in altındaysa dolacağı ana (yalnız 20. seviyeden sonra, can sistemi açıkken)
// - Günlük ödül hazır: günlük ödül açıkken, alınmamışsa bugün, alındıysa yarın akşam 19:00
// - Geri gel: 3 ve 7 gün oynanmazsa
// Uygulama her arka plana geçişte hepsini silip yeniden kurar (oyun açıkken eski hatırlatma kalmaz).
// İzin ilk açılışta SORULMAZ: ilk kez canı bitince ya da ilk günlük ödül alınınca (izinIste). Ayarlar'da aç/kapat.
// Yerel modül (expo-notifications) YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir; eski derlemede ve webde BILDIRIM_VAR false, hiçbir şey yapmaz.
import { Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dilKodu, t } from './dil';
import { kurulumKimligi, SUNUCU_ADRES } from './sunucu';
import UYGULAMA from '../app.json';
import { canDurumu, CAN_EN_COK, CAN_SURE, CANSIZ_SEVIYE } from './can';

const DENEME = process.env.EXPO_PUBLIC_DENEME === '1';
export const BILDIRIM_VAR = (Platform.OS !== 'web' && !DENEME && !!requireOptionalNativeModule('ExpoNotificationScheduler')) || !!globalThis.__denemeBildirim; // web denemesi: yalnız Ayarlar satırı görünür
const KAYIT = 'meyve-bildirim-v1';
const KANAL = 'hatirlatma';
const DUYURU_KANAL = 'duyuru'; // sunucudan gelen duyurular (etkinlik vb.)
const SES = 'prism_bildirim.wav'; // oyunun kendi bildirim sesi (araclar/bildirim-sesi.py; app.json expo-notifications sounds)
const AKSAM = 19; // günlük ödül hatırlatma saati

let N = null;
function modul() {
  if (!BILDIRIM_VAR || Platform.OS === 'web') return null;
  if (!N) {
    try {
      N = require('expo-notifications');
      // Oyun açıkken gelen bildirim gösterilmez (oyuncu zaten oyunda)
      N.setNotificationHandler({
        handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false }),
      });
      if (Platform.OS === 'android') {
        N.setNotificationChannelAsync(KANAL, { name: t('Hatırlatmalar'), importance: N.AndroidImportance.DEFAULT, sound: SES }).catch(() => {});
        N.setNotificationChannelAsync(DUYURU_KANAL, { name: t('Duyurular'), importance: N.AndroidImportance.DEFAULT, sound: SES }).catch(() => {});
      }
    } catch (e) {
      N = null;
    }
  }
  return N;
}

async function kayitOku() {
  try {
    return JSON.parse((await AsyncStorage.getItem(KAYIT)) || '{}');
  } catch {
    return {};
  }
}

// İzin durumu: 'verildi' | 'reddedildi' | 'sorulmadi' | 'yok'
export async function izinDurumu() {
  const m = modul();
  if (!m) return 'yok';
  try {
    const p = await m.getPermissionsAsync();
    if (p.granted || (p.ios && p.ios.status === m.IosAuthorizationStatus?.PROVISIONAL)) return 'verildi';
    return p.canAskAgain === false || p.status === 'denied' ? 'reddedildi' : 'sorulmadi';
  } catch {
    return 'yok';
  }
}

// Uygun anda bir kez sorar (zorla=true: Ayarlar'dan açınca yeniden dener). true = izin var
export async function izinIste(zorla = false) {
  const m = modul();
  if (!m) return false;
  const d = await izinDurumu();
  if (d === 'verildi') return true;
  const k = await kayitOku();
  if (!zorla && k.soruldu) return false;
  try {
    await AsyncStorage.setItem(KAYIT, JSON.stringify({ ...k, soruldu: Date.now() }));
    const p = await m.requestPermissionsAsync({ ios: { allowAlert: true, allowSound: true, allowBadge: false } });
    return !!p.granted;
  } catch {
    return false;
  }
}

function saatte(gunEk, saat, simdi) {
  const d = new Date(simdi);
  d.setDate(d.getDate() + gunEk);
  d.setHours(saat, 0, 0, 0);
  return d.getTime();
}

// Kurulacak hatırlatmalar (saf; deneme için ayrı): [{ kimlik, zaman, baslik, govde }]
export function hatirlatmalar(ilerleme, gunlukAlinabilir, simdi = Date.now(), gunlukAcik = true) {
  const l = [];
  if (!ilerleme) return l;
  const can = canDurumu(ilerleme.can, simdi);
  if (ilerleme.acik > CANSIZ_SEVIYE && can.n < CAN_EN_COK && can.zaman != null) {
    const dolu = can.zaman + (CAN_EN_COK - can.n) * CAN_SURE;
    if (dolu > simdi + 60000) l.push({ kimlik: 'can', zaman: dolu, baslik: t('Canların doldu!'), govde: t('5 canın hazır. Bahçe seni bekliyor, hadi bir seviye daha!') });
  }
  if (gunlukAcik) {
    let z = gunlukAlinabilir ? saatte(0, AKSAM, simdi) : saatte(1, AKSAM, simdi);
    if (z <= simdi + 60000) z = saatte(1, AKSAM, simdi);
    l.push({ kimlik: 'gunluk', zaman: z, baslik: t('Günlük ödülün hazır'), govde: t('Bugünün sepeti seni bekliyor. Seriyi bozma!') });
  }
  l.push({ kimlik: 'gel3', zaman: saatte(3, 18, simdi), baslik: t('Meyveler seni özledi'), govde: t('Seviye {n} seni bekliyor.', { n: ilerleme.acik }) });
  l.push({ kimlik: 'gel7', zaman: saatte(7, 18, simdi), baslik: t('Bahçende yeni bir gün'), govde: t('Kristal meyveler parlıyor. Kaldığın yerden devam et!') });
  return l;
}

// Hepsini sil, yeniden kur (ayar.bildirim kapalıysa yalnız siler)
export async function bildirimleriKur(ilerleme, gunlukAlinabilir, acik = true, gunlukAcik = true) {
  const m = modul();
  if (!m) return;
  try {
    await m.cancelAllScheduledNotificationsAsync();
    if (!acik || (await izinDurumu()) !== 'verildi') return;
    for (const h of hatirlatmalar(ilerleme, gunlukAlinabilir, Date.now(), gunlukAcik)) {
      await m.scheduleNotificationAsync({
        identifier: h.kimlik,
        content: { title: h.baslik, body: h.govde, sound: SES },
        trigger: { type: m.SchedulableTriggerInputTypes.DATE, date: new Date(h.zaman), ...(Platform.OS === 'android' ? { channelId: KANAL } : {}) },
      });
    }
  } catch (e) {}
}

export async function bildirimleriSil() {
  const m = modul();
  if (!m) return;
  try {
    await m.cancelAllScheduledNotificationsAsync();
  } catch {}
}

// ---------- Sunucudan duyuru (24 Aralık 2026, Murat): telefonun bildirim adresi (Expo push token) sunucuya kaydedilir ----------
// Yalnız bildirim izni VERİLMİŞ ve Ayarlar'daki anahtar açıkken; kapatılınca sunucudan silinir. İzin burada istenmez.
// Android'de google-services.json pakete girene dek adres alınamaz: sessizce geçilir.
const ADRES_KAYIT = 'meyve-bildirim-adres-v1'; // { a adres, d dil, z }
let surenKayit = null;
export function bildirimKaydi(acik = true) {
  if (!surenKayit) surenKayit = kaydiYap(acik).catch(() => {}).finally(() => (surenKayit = null));
  return surenKayit;
}
async function kaydiYap(acik) {
  const m = modul();
  const i = kurulumKimligi();
  if (!m || !m.getExpoPushTokenAsync || !i) return;
  let k = null;
  try {
    k = JSON.parse((await AsyncStorage.getItem(ADRES_KAYIT)) || 'null');
  } catch {}
  const izin = acik && (await izinDurumu()) === 'verildi';
  if (!izin) {
    if (k && (await yolla({ i, p: Platform.OS, a: null }))) await AsyncStorage.removeItem(ADRES_KAYIT);
    return;
  }
  const a = (await m.getExpoPushTokenAsync({ projectId: UYGULAMA.expo.extra.eas.projectId })).data;
  const d = dilKodu();
  // Değişmediyse haftada bir yenilenir
  if (k && k.a === a && k.d === d && Date.now() - k.z < 7 * 24 * 3600e3) return;
  if (await yolla({ i, p: Platform.OS, a, d })) await AsyncStorage.setItem(ADRES_KAYIT, JSON.stringify({ a, d, z: Date.now() }));
}
async function yolla(govde) {
  try {
    const r = await fetch(SUNUCU_ADRES + '/bildirim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) });
    return r.ok;
  } catch {
    return false;
  }
}
