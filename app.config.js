// app.json'un üstüne yalnız Android bildirim (Firebase) dosyasını ekler. Dosya bu açık depoda DURMAZ: Expo'daki gizli değişkenden
// (GOOGLE_SERVICES_B64) gelir, derlemeden önce araclar/firebase-al.sh okur. Değişken yoksa ayarlar app.json'daki gibi kalır.
const fs = require('fs');
const os = require('os');
const path = require('path');

module.exports = ({ config }) => {
  const b64 = process.env.GOOGLE_SERVICES_B64;
  if (!b64) return config;
  const yol = path.join(os.tmpdir(), 'prism-google-services.json');
  fs.writeFileSync(yol, Buffer.from(b64, 'base64'));
  return { ...config, android: { ...config.android, googleServicesFile: yol } };
};
