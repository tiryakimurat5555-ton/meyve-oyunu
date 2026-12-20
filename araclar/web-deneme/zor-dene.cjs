// Zor seviye işareti: harita taşı (mor) + giriş kartı (mor kurdele, "Zor seviye!"). Kullanım: node zor-dene.cjs /tmp/meyve-web /tmp/meyve-ekran
const { chromium } = require('playwright');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/meyve-ekran';
(async () => {
  const b = await chromium.launch();
  const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
  const h = [];
  s.on('pageerror', (e) => h.push(e.message));
  await s.addInitScript(() => {
    const d = new Date();
    localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 59, yildiz: {}, enIyi: {}, can: { n: 5, zaman: Date.now() }, gunluk: { son: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), seri: 1 } }));
  });
  await s.goto('file://' + W + '/index.html');
  await s.waitForTimeout(3500);
  await s.screenshot({ path: O + '/zor_ana.png' }); console.log('erken hatalar:', h.slice(0,3).join(' / '));
  await s.locator('[aria-label^="Harita"]').first().click({ force: true, timeout: 8000 });
  await s.waitForTimeout(1500);
  const et = await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')).filter((x) => /^Seviye 5\d|^Seviye 60/.test(x)));
  console.log(et.join('\n'));
  const tas = s.locator('[aria-label^="Seviye 58,"]').first();
  await tas.scrollIntoViewIfNeeded().catch(() => {});
  await s.waitForTimeout(500);
  await s.screenshot({ path: O + '/zor_harita.png' });
  await tas.click({ force: true });
  await s.waitForTimeout(1500);
  await s.screenshot({ path: O + '/zor_kart.png' });
  console.log('kart:', (await s.$$eval('[aria-label], [role=heading]', (e) => e.map((x) => x.getAttribute('aria-label') || x.textContent))).filter((x) => /Seviye 58|Zor/.test(x || '')).join(' | '));
  console.log('hatalar:', h.length ? h.slice(0, 3).join(' / ') : 'yok');
  await b.close();
})();
