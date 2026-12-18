// Android: uygulamayı "oyun" kategorisine koyar (android:appCategory="game").
// Android 16+ tabletlerde (sw600dp) dikey kilidi oyunlar dışında yok sayılıyor; oyun kategorisi istisnadır,
// böylece Prism Orchard tablette de dikey kalır. Yalnız yeni mağaza derlemesiyle gelir.
const { withAndroidManifest } = require('expo/config-plugins');

module.exports = function oyunKategorisi(config) {
  return withAndroidManifest(config, (c) => {
    const uygulama = c.modResults.manifest.application && c.modResults.manifest.application[0];
    if (uygulama) uygulama.$['android:appCategory'] = 'game';
    return c;
  });
};
