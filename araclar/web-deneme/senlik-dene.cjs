// Şenlik puanı (23 Aralık 2026): seviye 29 kazanılırken artan hamleler +100'er puan verir. node senlik-dene.cjs /tmp/meyve-web /tmp/senlik
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const W = path.resolve(process.argv[2]); const O = process.argv[3]; fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch(); const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
  s.on('pageerror', (e) => console.log('HATA', e.message));
  await s.addInitScript(() => { globalThis.__denemeTahta = { yalnizKanca: true }; const y = {}; for (let i = 1; i < 29; i++) y[i] = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 29, basHediye: true, yildiz: y, enIyi: {}, guc: {}, can: { n: 5, zaman: null }, gunluk: {}, bolumOdul: { 10: true, 20: true } })); });
  await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(3500);
  await s.locator('[aria-label^="Oyna"]').first().click({ force: true }); await s.waitForTimeout(1500);
  await s.locator('[aria-label="Başla"]').first().click({ force: true }); await s.waitForTimeout(2500);
  await s.locator('text=/Bot:/').first().click({ force: true });
  let son = null, i = 0;
  for (let k = 0; k < 900; k++) {
    await s.waitForTimeout(130);
    const d = await s.evaluate(() => globalThis.__denemeOyun && (({ puan, hamle }) => ({ puan, hamle }))(globalThis.__denemeOyun.durum()));
    if (d && d.puan >= 3800 && d.puan < 5000 && !global.ayarli) { global.ayarli = 1; await s.evaluate((n) => globalThis.__denemeOyun.hamleAyarla(+n), process.env.HAMLE || 20); }
    if (d && d.puan >= 5000 && (!son || son.puan !== d.puan || son.hamle !== d.hamle)) { console.log(JSON.stringify(d)); if (i < 40) await s.screenshot({ path: `${O}/s${String(i++).padStart(2, '0')}.png` }); }
    son = d;
    if (await s.locator('[aria-label="Sonraki seviye"]').count()) break;
  }
  await s.waitForTimeout(2500); await s.screenshot({ path: `${O}/sonuc.png` });
  console.log(await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')).filter((x) => /yıldız/i.test(x))));
  await b.close();
})();
