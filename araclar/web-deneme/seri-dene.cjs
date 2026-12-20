// Kazanma serisi + seviye öncesi güçlendiriciler (20 Aralık 2026): giriş kartı (seri çubuğu, iki güçlendirici, reklam rozeti) ve Başla sonrası tahtada özel meyveler.
// Kullanım: node seri-dene.cjs /tmp/meyve-web /tmp/seri-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/seri-ekran';
fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, vp, acik, seri] of [['tel57', { width: 390, height: 844 }, 57, 3], ['tel58', { width: 390, height: 844 }, 58, 3], ['se57', { width: 375, height: 667 }, 57, 1], ['tel22', { width: 390, height: 844 }, 22, 0]]) {
    const s = await (await b.newContext({ viewport: vp, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    const h = [];
    s.on('pageerror', (e) => h.push(e.message));
    await s.addInitScript((a) => {
      globalThis.__denemeOdullu = async () => 'kazanildi';
      const d = new Date();
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: a.acik, seri: a.seri, takildi: a.acik, basHediye: true, yildiz: {}, enIyi: {}, guc: { cekic: 1, karistir: 1, hamle3: 1, basCizgili: 2, basBomba: 0 }, can: { n: 5, zaman: Date.now() }, gunluk: { son: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), seri: 1 } }));
    }, { acik, seri });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(3500);
    await s.locator('[aria-label^="Oyna"]').first().click({ force: true, timeout: 8000 });
    await s.waitForTimeout(1500);
    await s.screenshot({ path: `${O}/${ad}_kart.png` });
    const et = (await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')))).filter((x) => /serisi|başla,/.test(x));
    console.log(ad, '|', et.join(' | '));
    const c = s.locator('[aria-label^="Çizgiliyle başla"]').first();
    if (await c.count()) { await c.click({ force: true }); await s.waitForTimeout(400); }
    const bm = s.locator('[aria-label^="Bombayla başla"]').first();
    if (await bm.count()) { await bm.click({ force: true }); await s.waitForTimeout(800); }
    await s.screenshot({ path: `${O}/${ad}_secili.png` });
    await s.locator('[aria-label="Başla"]').first().click({ force: true });
    await s.waitForTimeout(4000);
    await s.screenshot({ path: `${O}/${ad}_tahta.png` });
    const guc = await s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).guc);
    console.log('   guc sonra:', JSON.stringify(guc), 'hatalar:', h.length ? h.slice(0, 3).join(' / ') : 'yok');
    await s.context().close();
  }
  await b.close();
})();
