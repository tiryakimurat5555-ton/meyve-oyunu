// Kupalar (21 Aralık 2026): Ayarlar'da Kupalar düğmesi → panel (Başarımlar / Sıralamalar), Reklam izinleri düğmesi; haftalık puan sayacı.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/kupa-ekran';
fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, vp] of [['tel', { width: 390, height: 844 }], ['se', { width: 375, height: 667 }]]) {
    const s = await (await b.newContext({ viewport: vp, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    const h = [];
    s.on('pageerror', (e) => h.push(e.message));
    await s.addInitScript(() => {
      globalThis.__cagri = [];
      globalThis.__denemeGizlilikSecenek = true;
      globalThis.__denemeYerel = { OyunBasarim: {
        giris: async () => true, bildir: async () => true, goster: async () => { __cagri.push('basarim'); return true; },
        skor: async (k, v) => { __cagri.push('skor ' + k + ' ' + v); return true; }, siralama: async () => { __cagri.push('siralama'); return true; } } };
      const d = new Date();
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 34, basHediye: true, yildiz: { 1: 3, 2: 2, 3: 3 }, enIyi: {}, guc: { cekic: 1, karistir: 1, hamle3: 1 }, can: { n: 5, zaman: Date.now() }, gunluk: { son: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), seri: 1 } }));
    });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(5000);
    await s.locator('[aria-label="Ayarlar"]').first().click({ force: true });
    await s.waitForTimeout(1200);
    await s.screenshot({ path: `${O}/${ad}_ayarlar.png` });
    await s.locator('[aria-label^="Kupalar"]').first().click({ force: true });
    await s.waitForTimeout(1000);
    await s.screenshot({ path: `${O}/${ad}_kupa.png` });
    await s.locator('[aria-label^="Sıralamalar"]').first().click({ force: true });
    await s.waitForTimeout(800);
    await s.locator('[aria-label="Başarımlar"]').first().click({ force: true });
    await s.waitForTimeout(800);
    console.log(ad, 'çağrılar:', JSON.stringify(await s.evaluate(() => globalThis.__cagri)), 'hatalar:', h.length ? h.slice(0, 3).join(' / ') : 'yok');
    await s.context().close();
  }
  await b.close();
})();
