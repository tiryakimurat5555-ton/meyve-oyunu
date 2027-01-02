// Gerçekçi önizlemeyi paketler: node araclar/gercek/yap.cjs /tmp/gercek
const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
const B = __dirname, KOK = path.join(B, '../..'), C = process.argv[2] || '/tmp/gercek', NM = '/opt/npm-tools/node_modules';
if (!fs.existsSync(B + '/node_modules/yoga-layout')) execSync('npm i', { cwd: B, stdio: 'inherit' });
const esbuild = require(NM + '/esbuild');
fs.mkdirSync(C, { recursive: true });
const boyut = (b) => {
  if (b.toString('latin1', 8, 12) === 'WEBP') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  let i = 2; while (i < b.length) { const m = b[i + 1], n = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + n; }
  return [0, 0];
};
const resim = { name: 'resim', setup(d) { d.onLoad({ filter: /\.(png|jpg|webp)$/ }, (a) => {
  const b = fs.readFileSync(a.path), [w, h] = boyut(b); const ad = path.relative(KOK + '/assets', a.path).replace(/\//g, '-');
  fs.writeFileSync(C + '/' + ad, b); return { contents: `module.exports={uri:${JSON.stringify(ad)},width:${w},height:${h}}`, loader: 'js' }; }); } };
// Sesler çalmaz; adı window.__ses varsa kaydedilir (araclar/magaza/video-cek.cjs)
const ses = { name: 'ses', setup(d) { d.onLoad({ filter: /\.(wav|m4a|mp3)$/ }, (a) => ({ contents: `module.exports={ses:${JSON.stringify(path.basename(a.path))}}`, loader: 'js' })); } };
const E = (x) => path.join(B, x), al = { 'react-native': E('rn.js') };
for (const k of ['expo-audio', 'expo-haptics', 'expo-font', 'expo-updates', 'expo-status-bar', 'react-native-safe-area-context', '@react-native-async-storage/async-storage', 'expo-modules-core', 'expo-apple-authentication', 'expo-web-browser', 'expo-auth-session/providers/google', 'react-native-google-mobile-ads', 'expo-tracking-transparency', 'expo-store-review', 'react-native-view-shot']) al[k] = E('expo.js');
const tanim = { 'process.env.NODE_ENV': '"production"' };
for (const k of ['DENEME', 'DENEME_TUR', 'DENEME_SEVIYELER', 'MAGAZA', 'YAVAS', 'MAGAZA_TUR', 'TUR_KAT', 'TUR_SAHNE']) tanim['process.env.EXPO_PUBLIC_' + k] = '""';
esbuild.build({ entryPoints: [E('giris.js')], bundle: true, outfile: C + '/paket.js', format: 'iife', jsx: 'transform', define: tanim, alias: al, plugins: [resim, ses], nodePaths: [NM, B + '/node_modules'], loader: { '.js': 'jsx', '.ttf': 'empty' }, logLevel: 'error' }).then(() => {
  fs.copyFileSync(KOK + '/assets/font/PrismBahce.ttf', C + '/PrismBahce.ttf');
  const F = []; for (const w of [400, 600, 700, 800]) for (const s of ['latin', 'latin-ext']) { fs.copyFileSync(`${B}/node_modules/@fontsource/inter/files/inter-${s}-${w}-normal.woff2`, `${C}/inter-${s}-${w}.woff2`); F.push(`@font-face{font-family:Inter;font-weight:${w};src:url(inter-${s}-${w}.woff2);unicode-range:${s === 'latin' ? 'U+0000-00FF,U+2000-206F,U+20AC,U+2122' : 'U+0100-02BA,U+1E00-1E9F'}}`); }
  fs.writeFileSync(C + '/index.html', `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:PrismBahce;src:url(PrismBahce.ttf)}${F.join('')}html,body{margin:0;height:100%;overflow:hidden;background:#000}#kok{position:relative;width:100%;height:100%;overflow:hidden;user-select:none}*{scrollbar-width:none}</style></head><body><div id="kok"></div><script src="paket.js"></script></body></html>`);
  console.log(C + '/index.html');
}).catch(() => process.exit(1));
