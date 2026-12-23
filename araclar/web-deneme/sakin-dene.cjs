// Sakin kip: 30 sn sonra uçuşanlar solar, dokununca döner; arka plan tek resim. node sakin-dene.cjs <web> <çıktı>
const { chromium } = require('playwright'); const W = process.argv[2], O = process.argv[3]; require('fs').mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch(); const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'tr-TR' })).newPage();
  s.on('pageerror', (e) => console.log('HATA', e.message)); s.on('console', (m) => m.type() === 'error' && console.log('KONSOL', m.text().slice(0, 160)));
  const yildiz = {}; for (let i = 1; i < 57; i++) yildiz[i] = 1;
  await s.addInitScript((i) => { globalThis.__denemeTahta = { yalnizKanca: true }; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i)); }, { acik: 57, album: 57, yildizSandik: 2, yildiz, enIyi: { 57: 1 }, bolumOdul: {}, basHediye: true, guc: { cekic: 3 }, can: { n: 5, zaman: null }, gunluk: {} });
  const sol = () => s.evaluate(() => ({ kapali: [...document.querySelectorAll('div')].filter((d) => d.style.opacity === '0' && d.querySelector('img,div')).length, arka: [...document.images].filter((i) => /bolum\d+\.jpg/.test(i.src)).map((i) => i.src.split('/').pop()) }));
  await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(5000); await s.screenshot({ path: O + '/ana.png' }); console.log('ana', JSON.stringify(await sol()));
  for (const e of ['Harita', 'Günlük ödül', 'Meyve albümü']) { await s.locator(`[aria-label^="${e}"]`).first().click({ force: true }); await s.waitForTimeout(1500); await s.screenshot({ path: `${O}/${e.replace(/ /g, '_')}.png` }); await s.locator('[aria-label^="Geri"]').first().click({ force: true }); await s.waitForTimeout(1200); }
  await s.locator('[aria-label^="Oyna"]').last().click({ force: true }); await s.waitForTimeout(1800); await s.locator('[aria-label^="Başla"]').last().click({ force: true }); await s.waitForTimeout(3000);
  await s.screenshot({ path: O + '/1.png' }); console.log('seviye', JSON.stringify(await sol()));
  await s.waitForTimeout(33500); await s.screenshot({ path: O + '/2.png' }); console.log('34 sn sonra', JSON.stringify(await sol()));
  await s.locator('[aria-label="Duraklat"]').first().click({ force: true }); await s.waitForTimeout(1500); console.log('dokununca', JSON.stringify(await sol()));
  await b.close();
})();
