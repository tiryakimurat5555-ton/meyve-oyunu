// Bildirim denemesi (20 Aralık 2026): Ayarlar'da "Bildirimler" satırı (globalThis.__denemeBildirim ile görünür), telefon + iPhone SE, tr/de.
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/bildirim-dene.cjs /tmp/meyve-web /tmp/bildirim-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/bildirim-ekran';
fs.mkdirSync(O, { recursive: true });
const E = { tr: ['Ayarlar', 'Bildirimler'], de: ['Einstellungen', 'Mitteilungen'], es: ['Ajustes', 'Notificaciones'] };
(async () => {
  const b = await chromium.launch();
  for (const [boyAd, vp] of [['tel', { width: 390, height: 844 }], ['se', { width: 375, height: 667 }]]) {
    for (const dil of Object.keys(E)) {
      const s = await (await b.newContext({ viewport: vp, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
      const h = [];
      s.on('pageerror', (x) => h.push(x.message));
      await s.addInitScript((d) => {
        globalThis.__denemeHesap = true;
        globalThis.__denemeBildirim = true;
        localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 241, yildiz: {}, enIyi: {}, guc: { cekic: 3, karistir: 2, hamle3: 1 }, gunluk: { son: null, seri: 0 } }));
        localStorage.setItem('meyve-ayar-v1', JSON.stringify({ dil: d }));
      }, dil);
      await s.goto('file://' + W + '/index.html');
      await s.waitForTimeout(3600);
      await s.locator(`[aria-label^="${E[dil][0]}"]`).first().click({ force: true });
      await s.waitForTimeout(800);
      await s.screenshot({ path: `${O}/${boyAd}-${dil}-1.png` });
      const an = s.locator(`[aria-label="${E[dil][1]}"]`).first();
      const var1 = await an.count();
      if (var1) { await an.click({ force: true }); await s.waitForTimeout(700); await s.screenshot({ path: `${O}/${boyAd}-${dil}-2.png` }); }
      console.log(`${boyAd} ${dil}: satır ${var1 ? 'var' : 'YOK'}${var1 ? ', durum ' + (await an.getAttribute('aria-checked')) : ''}${h.length ? ', HATA ' + h.slice(0, 2).join(' / ') : ''}`);
      await s.context().close();
    }
  }
  await b.close();
})();
