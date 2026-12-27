// Yönetim paneli (27 Aralık 2026, Murat): yalnız Murat'ın telefonunda görünen Ayarlar düğmesi (oyun/sahip.js). Sunucudan tek kullanımlık bilet
// alınır, panel uygulama içi tarayıcıda açılır; paneldeki Kapat oyuna döndürür. Yetkiyi sunucu denetler (prism-sunucu src/panelVeri.js).
import { Linking } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { hesapDurumu } from './hesap';
import { kurulumKimligi, SUNUCU_ADRES } from './sunucu';

const DONUS = 'prismorchard://panel';

// Döner: '' ya da hata metni (yalnız Murat görür: Türkçe)
export async function yonetimPaneliAc() {
  const kontrol = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const zaman = kontrol ? setTimeout(() => kontrol.abort(), 12000) : null;
  let v = null;
  try {
    const h = hesapDurumu();
    const r = await fetch(SUNUCU_ADRES + '/panel/bilet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ i: kurulumKimligi(), o: h ? h.o : undefined }),
      signal: kontrol ? kontrol.signal : undefined,
    });
    v = await r.json();
  } catch {
    return 'Panel açılamadı. İnternetini denetle.';
  } finally {
    if (zaman) clearTimeout(zaman);
  }
  if (!v || !v.bilet) return v && v.hata === 'izin yok' ? 'Panel açılamadı. Bulut kaydına kendi hesabını bağla.' : 'Panel açılamadı. Biraz sonra tekrar dene.';
  const adres = `${SUNUCU_ADRES}/panel#${v.bilet}`;
  try {
    if (requireOptionalNativeModule('ExpoWebBrowser')) await require('expo-web-browser').openAuthSessionAsync(adres, DONUS, { preferEphemeralSession: true });
    else await Linking.openURL(adres);
    return '';
  } catch {
    return 'Panel açılamadı. Biraz sonra tekrar dene.';
  }
}
