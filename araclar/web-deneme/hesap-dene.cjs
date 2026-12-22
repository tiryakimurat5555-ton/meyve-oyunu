// Bulut kaydı paneli Chromium'da (17 Aralık 2026): Ayarlar > Bulut kaydı, bağlı değil / bağlı / silme onayı görünümleri.
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/hesap-dene.cjs /tmp/meyve-web /tmp/meyve-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/meyve-ekran';
fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const bagli of [false, true]) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' });
    const s = await c.newPage();
    const hatalar = [];
    s.on('pageerror', (e) => hatalar.push('PE ' + e.message));
    s.on('console', (m) => m.type() === 'error' && hatalar.push('CE ' + m.text().slice(0, 200)));
    await s.addInitScript((bagli) => {
      globalThis.__denemeHesap = true;
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 34, yildiz: { 1: 3 }, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 } }));
      if (bagli) localStorage.setItem('meyve-hesap-v1', JSON.stringify({ o: 'a'.repeat(48), saglayici: 'apple', son: Date.now() - 5 * 60000 }));
    }, bagli);
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(3500);
    await s.locator('[aria-label="Ayarlar"]').first().click({ force: true });
    await s.waitForTimeout(500);
    await s.screenshot({ path: `${O}/hesap-ayarlar-${bagli ? 'bagli' : 'yok'}.png` });
    const etiketler = await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')).filter((x) => /Bulut|bağlı/.test(x)));
    await s.locator('[aria-label^="Bulut kaydı"]').first().click({ force: true });
    await s.waitForTimeout(600);
    await s.screenshot({ path: `${O}/hesap-panel-${bagli ? 'bagli' : 'yok'}.png` });
    const panel = await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')));
    if (bagli) {
      await s.locator('[aria-label="Hesabımı sil"]').first().click({ force: true });
      await s.waitForTimeout(400);
      await s.screenshot({ path: `${O}/hesap-sil-onay.png` });
    }
    console.log(bagli ? 'BAĞLI' : 'BAĞLI DEĞİL', '| ayarlar:', etiketler.join(' / '), '| panel:', panel.slice(-8).join(' / '), '| hatalar:', hatalar.length ? hatalar.join(' ; ') : 'yok');
    await c.close();
  }
  await b.close();
})();
