// Oyun içinde mağaza puanı isteme (24 Aralık 2026, Murat): telefonun kendi yıldız penceresi (App Store / Google Play).
// Yalnız güzel bir galibiyetten (3 yıldız) sonra, sonuç kartından çıkarken; 15. seviyeden sonra, kurulumdan en az 2 gün sonra,
// iki soru arası en az 60 gün, en çok 4 kez. Reklam borcu varken sorulmaz (iki pencere üst üste gelmesin).
// Pencereyi gösterip göstermemeye telefon karar verir (TestFlight'ta hiç çıkmaz); sonucu oyun öğrenemez. Apple kuralı: düğmeye bağlanmaz.
// Yerel modül (expo-store-review) YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir; eski derlemede ve webde hiçbir şey olmaz.
import { Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KAYIT = 'meyve-puan-v1'; // { ilk, son, n }
const GUN = 24 * 3600e3;
const PUAN_SEVIYE = 15;
const VAR = (Platform.OS !== 'web' && process.env.EXPO_PUBLIC_DENEME !== '1' && !!requireOptionalNativeModule('ExpoStoreReview')) || !!globalThis.__denemePuan;

// Saf karar (deneme için ayrı)
export function puanUygun(k, { no, yildiz }, simdi = Date.now()) {
  return !!k && yildiz >= 3 && no >= PUAN_SEVIYE && simdi - (k.ilk || simdi) >= 2 * GUN && (k.n || 0) < 4 && (!k.son || simdi - k.son >= 60 * GUN);
}
async function oku() {
  try {
    return JSON.parse((await AsyncStorage.getItem(KAYIT)) || 'null');
  } catch {
    return null;
  }
}
// Uygulama açılınca: ilk gün yazılır (kurulumdan sonraki süre buradan sayılır)
export async function puanBasla() {
  if (!VAR || (await oku())) return;
  AsyncStorage.setItem(KAYIT, JSON.stringify({ ilk: Date.now(), son: 0, n: 0 })).catch(() => {});
}
export async function puanIste(oyun) {
  if (!VAR || !oyun) return false;
  const k = await oku();
  if (!puanUygun(k, oyun)) return false;
  try {
    if (globalThis.__denemePuan) globalThis.__denemePuan();
    else {
      const S = require('expo-store-review');
      if (!(await S.isAvailableAsync())) return false;
      await S.requestReview();
    }
    await AsyncStorage.setItem(KAYIT, JSON.stringify({ ...k, son: Date.now(), n: (k.n || 0) + 1 }));
    return true;
  } catch {
    return false;
  }
}
