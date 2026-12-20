// Geçiş reklamı kapısı Chromium'da (20 Aralık 2026): 20. seviye ilk kazanılınca borç doğar; internet yokken "İnternet gerekli" kartı,
// internet gelince taklit reklam gösterilir, borç silinir. globalThis.__denemeReklam / __denemeInternet taklittir.
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/reklam-dene.cjs /tmp/meyve-web /tmp/meyve-ekran
const { chromium } = require('playwright');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/meyve-ekran';
(async () => {
  const b = await chromium.launch();
  const s = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const hatalar = [];
  s.on('pageerror', (e) => hatalar.push(e.message));
  await s.addInitScript(() => {
    globalThis.__denemeInternet = false;
    window.__reklamSayisi = 0;
    globalThis.__denemeReklam = async () => {
      if (!globalThis.__denemeInternet) return 'internet';
      window.__reklamSayisi++;
      return 'gosterildi';
    };
    if (!localStorage.getItem('meyve-ilerleme-v1'))
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 21, yildiz: { 1: 3 }, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 }, reklam: 20 }));
    localStorage.setItem('meyve-ayar-v1', JSON.stringify({ dil: 'tr' }));
  });
  await s.goto('file://' + W + '/index.html');
  await s.waitForTimeout(6000);
  await s.locator('[aria-label^="Oyna"]').first().click({ force: true });
  await s.waitForTimeout(3500);
  await s.screenshot({ path: `${O}/reklam-internet.png` });
  const kart = await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')).filter((x) => /İnternet|Yeniden|Ana ekran/.test(x)));
  await s.evaluate(() => { globalThis.__denemeInternet = true; });
  await s.locator('[aria-label="Yeniden dene"]').first().click({ force: true });
  await s.waitForTimeout(1500);
  const sonra = await s.evaluate(() => ({ reklam: window.__reklamSayisi, borc: JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).reklam, basla: !!document.querySelector('[aria-label="Başla"]') }));
  await s.screenshot({ path: `${O}/reklam-sonra.png` });
  console.log('kart:', kart.join(' / '), '| sonra:', JSON.stringify(sonra), '| hatalar:', hatalar.length ? hatalar.join(' ; ') : 'yok');
  await b.close();
})();
