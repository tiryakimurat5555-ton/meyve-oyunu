// 3B bahçe denemesi (23 Aralık 2026, Murat: "benim hesabım için bu özelliği aç"): sayfa docs/bahce (kaynak bahce/), oyunun içinde
// expo-web-browser ile açılır; yeni mağaza derlemesi gerekmez. Düğme yalnız DENEYEN davet kodlu telefonda görünür.
import { Linking } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';

const ADRES = 'https://tiryakimurat5555-ton.github.io/meyve-oyunu/bahce/';
const DENEYEN = ['7G23BH'];
export const bahceVarMi = (davet) => !!davet && DENEYEN.includes(davet.kod);

export async function bahceAc() {
  try {
    if (requireOptionalNativeModule('ExpoWebBrowser')) {
      await require('expo-web-browser').openBrowserAsync(ADRES, { controlsColor: '#7c451c', toolbarColor: '#d9f0ff', dismissButtonStyle: 'close', enableBarCollapsing: false });
      return;
    }
  } catch {}
  Linking.openURL(ADRES).catch(() => {});
}
