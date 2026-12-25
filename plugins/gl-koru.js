// Android R8 küçültmesi expo-gl'in GLView kurucusunu siliyor (GLView, ExpoView değil; expo-modules-core kuralı onu kapsamıyor):
// 3B görünüm açılınca "Didn't find a correct constructor" ile oyun donuyordu (25 Aralık 2026, emülatörde bulundu). Sınıflar korunur.
const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const ISARET = '# prism: expo-gl korumasi';
module.exports = (config) => withDangerousMod(config, ['android', (c) => {
  const dosya = path.join(c.modRequest.platformProjectRoot, 'app', 'proguard-rules.pro');
  const eski = fs.readFileSync(dosya, 'utf8');
  if (!eski.includes(ISARET)) fs.writeFileSync(dosya, eski + '\n' + ISARET + '\n-keep class expo.modules.gl.** { *; }\n');
  return c;
}]);
