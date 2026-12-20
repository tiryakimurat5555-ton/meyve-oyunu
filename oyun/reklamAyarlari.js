// AdMob reklam birimleri (Prism Orchard; Murat'ın AdMob hesabı pub-3991418751573529, Galaktik'le aynı hesap).
// Boşsa oyun Google'ın DENEME birimini kullanır (gerçek gelir yok). Uygulama kimlikleri app.json'daki react-native-google-mobile-ads eklentisinde.
export const REKLAM_BIRIM = {
  android: 'ca-app-pub-3991418751573529/4751947306', // Geçiş: Seviye arasi (20 Aralık 2026)
  ios: 'ca-app-pub-3991418751573529/8116477245', // Geçiş: Seviye arasi (20 Aralık 2026)
};
// Ödüllü reklam: iki ayrı birim (Murat, 20 Aralık 2026: raporlarda ayrı görünsün). Ödül miktarı oyunda sabit (can 1, hamle 5);
// AdMob'daki miktar yalnız bilgi. Boş olan yerde Google deneme birimi.
export const REKLAM_ODULLU = {
  can: {
    android: 'ca-app-pub-3991418751573529/7882516836', // Can (1)
    ios: 'ca-app-pub-3991418751573529/5385180156', // Can (1)
  },
  hamle: {
    android: 'ca-app-pub-3991418751573529/2064561444', // Hamle (5)
    ios: 'ca-app-pub-3991418751573529/5620663075', // Hamle (5)
  },
};
