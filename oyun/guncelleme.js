// Expo güncellemesi: açılışta ve uygulama öne her geldiğinde yeni sürüm var mı bakar, varsa indirir.
// İnen sürüm, uygulama arka plana geçince sessizce yüklenir; ama YALNIZ oyuncu ana ekrandayken (uygun() true).
// Seviye ortasında / haritada arka plana geçen oyuncu döndüğünde kaldığı yerde devam eder (20 Aralık 2026);
// yüklenmeyen sürüm zaten bir sonraki soğuk açılışta gelir (expo-updates indirileni kendisi kullanır).
import { AppState } from 'react-native';
import * as Updates from 'expo-updates';

let hazir = false;
let bakiliyor = false;

async function bak() {
  if (bakiliyor) return; // hazir iken de bakar: arada daha yenisi çıktıysa o da iner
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

export function guncellemeyiIzle(uygun = () => true) {
  if ((typeof __DEV__ !== 'undefined' && __DEV__) || !Updates.isEnabled) return () => {};
  bak();
  const abone = AppState.addEventListener('change', (durum) => {
    if (durum === 'active') bak();
    else if (durum === 'background' && hazir && uygun()) Updates.reloadAsync().catch(() => {});
  });
  return () => abone.remove();
}
