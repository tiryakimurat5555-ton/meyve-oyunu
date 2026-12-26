// Expo güncellemesi: açılışta ve uygulama öne her geldiğinde yeni sürüm var mı bakar, varsa indirir.
// İnen sürüm YALNIZ bir sonraki soğuk açılışta gelir (expo-updates indirileni kendisi kullanır). Çalışırken Updates.reloadAsync ÇAĞRILMAZ:
// arka plana geçerken yeniden yükleme iPhone'da dönüşte çökmenin en olası nedeni (26 Aralık 2026, Murat'ın telefonu, yapı 7).
import { AppState } from 'react-native';
import * as Updates from 'expo-updates';

let bakiliyor = false;

async function bak() {
  if (bakiliyor) return;
  bakiliyor = true;
  try {
    const d = await Updates.checkForUpdateAsync();
    if (d.isAvailable) await Updates.fetchUpdateAsync();
  } catch (e) {
    // ağ yoksa ya da Expo Go'daysa sessizce geç
  }
  bakiliyor = false;
}

export function guncellemeyiIzle() {
  if ((typeof __DEV__ !== 'undefined' && __DEV__) || !Updates.isEnabled) return () => {};
  bak();
  const abone = AppState.addEventListener('change', (durum) => {
    if (durum === 'active') bak();
  });
  return () => abone.remove();
}
