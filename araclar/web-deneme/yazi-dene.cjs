// Büyük yazı ayarı (1,35) açıkken seviye 30: üst kutular, sonuç kartı, bölüm ödülü satırı. node yazi-dene.cjs <web> <çıktı>
const { chromium } = require('playwright');
const W = process.argv[2] || '/tmp/meyve-web', O = process.argv[3] || '/tmp/yazi'; require('fs').mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  await Promise.all([['tel', 390, 844], ['se', 375, 667]].map(async ([ad, w, h]) => {
    const s = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    s.on('pageerror', (e) => console.log(ad, 'HATA', e.message));
    const yildiz = {}; for (let i = 1; i < 30; i++) yildiz[i] = 2;
    await s.addInitScript((i) => { globalThis.__yaziOlcek = 1.35; globalThis.__denemeTahta = { yalnizKanca: true }; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i)); }, { acik: 30, album: 30, yildizSandik: 2, yildiz, enIyi: {}, bolumOdul: { 10: true, 20: true }, basHediye: true, guc: { cekic: 8, karistir: 1, hamle3: 6 }, can: { n: 5, zaman: null }, gunluk: {} });
    await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(4500); await s.screenshot({ path: `${O}/${ad}_ana.png` });
    const bas = async (e, ms) => { await s.locator(`[aria-label^="${e}"]`).last().click({ force: true }); await s.waitForTimeout(ms); };
    await bas('Oyna', 1800); await s.screenshot({ path: `${O}/${ad}_kart.png` });
    await bas('Başla', 2500); await s.locator('text=/Bot:/').first().click({ force: true });
    let bir = 0;
    for (let k = 0; k < 500; k++) {
      await s.waitForTimeout(300);
      const e = await s.locator('[aria-label^="Hedef"]').first().getAttribute('aria-label').catch(() => '');
      if (!bir && /tamam/i.test(e)) { bir = 1; await s.waitForTimeout(700); await s.screenshot({ path: `${O}/${ad}_onay.png` }); console.log(ad, e); }
      if (await s.locator('[aria-label="Sonraki seviye"]').count()) { await s.waitForTimeout(2200); await s.screenshot({ path: `${O}/${ad}_sonuc.png` }); break; }
      if (await s.locator('[aria-label="Vazgeç"]').count()) { console.log(ad, 'kaybetti'); break; }
    }
    console.log(ad, 'büyüyen yazılar:', await s.evaluate(() => Object.keys(window.__buyuyen || {})));
  }));
  await b.close();
})();
