// Ortak yardımcılar: cihazlar, ilerleme kaydı, sayfa açma, kusur ölçümü
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
exports.CIHAZ = { // [genişlik, yükseklik, [üst, alt] boşluk, platform]
  iphone: [390, 844, [47, 34]], max: [440, 956, [62, 34]], pro: [402, 874, [62, 34]], se: [375, 667, [20, 0]], mini: [375, 812, [50, 34]],
  ipad: [834, 1194, [24, 20]], ipadk: [744, 1133, [24, 20]], android: [360, 780, [32, 24], 'android'], androidk: [360, 640, [24, 48], 'android'], tablet: [800, 1280, [24, 24], 'android'] };
const gun = (g = 0) => { const d = new Date(Date.now() - g * 864e5); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
exports.gun = gun;
exports.il = (acik, ek = {}) => { const yildiz = {}, enIyi = {}, bolumOdul = {}; for (let i = 1; i < acik; i++) { yildiz[i] = 1 + (i % 3); enIyi[i] = 5000; if (i % 10 === 0) bolumOdul[i] = true; } let y = 0; for (const k in yildiz) y += yildiz[k]; return { acik, yildiz, enIyi, bolumOdul, basHediye: acik >= 25, album: acik, albumOdul: { meyve: true }, yildizSandik: Math.floor(y / 20), guc: { cekic: 8, karistir: 1, hamle3: 6, basCizgili: 2, basBomba: 1 }, can: { n: 5, zaman: null, sinirsiz: 0 }, gunluk: { son: gun(1), seri: 3 }, ...ek }; };
let tar = null;
exports.ac = async (cihaz, kayit, { dil = 'tr-TR', web = '/tmp/gercek', once = {}, kurulum, olcek = 2, bekle = 4600 } = {}) => {
  tar = tar || (await chromium.launch({ args: ['--allow-file-access-from-files'] }));
  const [w, h, kenar, os] = exports.CIHAZ[cihaz];
  const c = await tar.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: olcek, locale: dil });
  const s = await c.newPage(); s.hata = [];
  s.on('pageerror', (e) => s.hata.push(e.message.slice(0, 300)));
  s.on('console', (m) => m.type() === 'error' && !/ERR_FILE/.test(m.text()) && s.hata.push(m.text().slice(0, 300)));
  await s.addInitScript(([k, o, ke, p]) => { window.__kenar = ke; if (p) window.__platform = p; globalThis.__denemeTahta = { yalnizKanca: true }; globalThis.__denemeDavet = async () => ({ tamam: true, kod: '7G23BH', adres: 'https://ornek/d/7G23BH', oduller: [] });
    if (!localStorage.kuruldu) { localStorage.kuruldu = 1; if (k) localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(k)); for (const a in o) localStorage.setItem(a, typeof o[a] === 'string' ? o[a] : JSON.stringify(o[a])); } }, [kayit, once, kenar, os]);
  if (kurulum) await s.addInitScript(kurulum);
  await s.goto('file://' + web + '/index.html'); await s.waitForTimeout(bekle);
  await s.evaluate(require('fs').readFileSync(__dirname + '/olc.js', 'utf8'));
  const D = ['en', 'es', 'pt', 'de', 'fr'].indexOf(dil.slice(0, 2)); const S = D < 0 ? null : JSON.parse(require('fs').readFileSync(web + '/sozluk.json'));
  const cevir = (e) => { if (!S) return e; const k = Object.keys(S).find((x) => x === e) || Object.keys(S).find((x) => x.startsWith(e)); return k ? S[k][D].split('{')[0] || S[k][D] : e; };
  s.bas = async (e0, ms = 1300) => { const e = cevir(e0); const l = s.locator(`[aria-label^="${e}"]`).last(); if (await l.count()) { await l.evaluate((x) => { for (const t of ['mousedown', 'mouseup', 'click']) x.dispatchEvent(new MouseEvent(t, { bubbles: true })); }); await s.waitForTimeout(ms); return true; } return false; };
  return s;
};
exports.kapat = async () => tar && tar.close();
