// Şenliği geçme + sonucu paylaşma (24 Aralık 2026). node gec-dene.cjs <web> <çıktı>  (SE=1, GEC=0 izle, VO=1, DIL=de)
const { chromium } = require('playwright'); const W = process.argv[2], O = process.argv[3]; require('fs').mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch(); const se = process.env.SE;
  const s = await (await b.newContext({ viewport: se ? { width: 375, height: 667 } : { width: 390, height: 844 }, deviceScaleFactor: 2, locale: process.env.DIL || 'tr-TR' })).newPage();
  s.on('pageerror', (e) => console.log('HATA', e.message)); s.on('console', (m) => m.type() === 'error' && console.log('KONSOL', m.text().slice(0, 200)));
  await s.addInitScript((vo) => { if (vo) window.__voiceover = true; globalThis.__denemeTahta = { yalnizKanca: true }; globalThis.__denemeDavet = async () => ({ tamam: true, kod: '7G23BH', adres: 'https://prism-orchard.tiryakimurat5555.workers.dev/d/7G23BH', oduller: [] }); const y = {}; for (let i = 1; i < 30; i++) y[i] = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 30, album: 30, yildizSandik: 1, basHediye: true, yildiz: y, enIyi: {}, guc: { cekic: 9 }, can: { n: 5, zaman: null }, gunluk: {}, bolumOdul: { 10: true, 20: true } })); }, !!process.env.VO);
  await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(8000);
  await s.locator('[aria-label*="Oyna"], [aria-label*="Play"], [aria-label*="Spielen"]').last().click({ force: true }); await s.waitForTimeout(1800);
  await s.locator('[aria-label="Başla"], [aria-label="Start"], [aria-label="Los"], [aria-label="Los geht's"]').last().click({ force: true }); await s.waitForTimeout(2500);
  await s.locator('text=/Bot:/').first().click({ force: true });
  const gec = s.locator('[aria-label*="Şenliği geç"], [aria-label*="Fest überspringen"]');
  for (let k = 0; k < 2500 && !(await gec.count()); k++) await s.waitForTimeout(60);
  const t0 = Date.now(); console.log('şenlik', await gec.first().getAttribute('aria-label'), 'odak', await s.evaluate(() => (window.__odaklar || []).slice(-1)));
  await s.waitForTimeout(700); await s.screenshot({ path: O + '/senlik.png' });
  const once = await s.evaluate(() => globalThis.__denemeOyun.durum()); console.log('geçmeden', once.puan, once.hamle, 'odak', await s.evaluate(() => (window.__odaklar || []).slice(-1)));
  if (process.env.GEC !== '0') await gec.first().click({ force: true });
  const pay = s.locator('[aria-label="Sonucu paylaş"], [aria-label="Ergebnis teilen"]');
  await pay.first().waitFor({ timeout: 60000 }); console.log('sonuç kartı', Date.now() - t0, 'ms');
  await s.waitForTimeout(2500); await s.screenshot({ path: O + '/sonuc.png' });
  const d = await s.evaluate(() => { const o = globalThis.__denemeOyun.durum(); return { puan: o.puan, hamle: o.hamle }; }); console.log(JSON.stringify(d));
  await pay.first().click({ force: true }); await s.waitForTimeout(300); console.log(await s.evaluate(() => window.__paylasim && window.__paylasim.message));
  await b.close();
})();
