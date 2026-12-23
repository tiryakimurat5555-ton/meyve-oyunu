// Oyun ekranının üst kutuları + tahta köşe süsleri (23 Aralık 2026): node ust-dene.cjs <web> <çıktı>
const { chromium } = require('playwright');
const W = process.argv[2] || '/tmp/meyve-web', O = process.argv[3] || '/tmp/ust'; require('fs').mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, w, h, no] of [['t30', 390, 844, 30], ['t24', 390, 844, 24], ['t7831', 390, 844, 7831], ['t91', 390, 844, 91], ['se30', 375, 667, 30], ['ipad30', 820, 1180, 30]]) {
    const s = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    s.on('pageerror', (e) => console.log(ad, 'HATA', e.message));
    const yildiz = {}, bolumOdul = {}; for (let i = 1; i < no; i++) { yildiz[i] = 2; if (i % 10 === 0) bolumOdul[i] = true; }
    await s.addInitScript((i) => { globalThis.__denemeTahta = { yalnizKanca: true }; if (!localStorage.k) { localStorage.k = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i)); } }, { acik: no, album: no, yildizSandik: 1, yildiz, enIyi: {}, bolumOdul, basHediye: true, guc: { cekic: 3, karistir: 1, hamle3: 2 }, can: { n: 5, zaman: null }, gunluk: {} });
    await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(4500);
    if (ad === 't30') await s.screenshot({ path: `${O}/ana.png` });
    const bas = async (e, ms) => { await s.locator(`[aria-label^="${e}"]`).last().click({ force: true }); await s.waitForTimeout(ms); };
    await bas('Oyna', 1800); if (ad === 't30') await s.screenshot({ path: `${O}/kart.png` });
    await bas('Başla', 2800); await s.screenshot({ path: `${O}/${ad}_1.png` });
    if (no < 100) { await s.locator('text=/Bot:/').first().click({ force: true }); await s.waitForTimeout(16000); await s.screenshot({ path: `${O}/${ad}_2.png` }); }
    await s.context().close();
  }
  await b.close();
})();
