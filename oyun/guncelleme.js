// Expo güncellemesi: açılışta ve uygulama öne her geldiğinde yeni sürüm var mı bakar, varsa indirir.
// İnen sürüm, uygulama arka plana geçince sessizce yüklenir (oyuncu oyunun ortasında kesilmez);
// böylece bir sonraki açılışta hep en yeni sürüm gelir (eskiden iki kez kapatıp açmak gerekiyordu).
import { AppState } from 'react-native';
import * as Updates from 'expo-updates';

let hazir = false;
let bakiliyor = false;

async function bak() {
  if (bakiliyor || hazir) return;
  bakiliyor = true;
  try {
    const d = await Updates.checkForUpdateAsync();
    if (d.isAvailable) {
      const s = await Updates.fetchUpdateAsync();
      if (s.isNew) hazir = true;
    }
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
    else if (durum === 'background' && hazir) Updates.reloadAsync().catch(() => {});
  });
  return () => abone.remove();
}
