// Fener seviyelerinde hazır özel meyveler + kazanınca kalan hamle (sonhamle başarımı yalnız gerçekten son hamlede)
const { chromium } = require('playwright');
const W = process.argv[2] || '/tmp/meyve-web', O = process.argv[3] || '/tmp/ek';
(async () => {
  const b = await chromium.launch();
  for (const n of [231, 234, 236, 240, 1]) {
    const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    s.on('pageerror', (e) => console.log(n, 'HATA', e.message));
    await s.addInitScript((a) => { globalThis.__denemeTahta = { yalnizKanca: true }; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: a, yildiz: {}, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 }, basHediye: true })); }, n);
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(4500);
    await s.locator('[aria-label^="Oyna"]').last().click({ force: true }); await s.waitForTimeout(1800);
    await s.locator('[aria-label="Başla"]').click({ force: true }); await s.waitForTimeout(3500);
    await s.screenshot({ path: `${O}/fener_${n}.png` });
    if (n !== 1) { console.log(n, await s.evaluate(() => JSON.stringify(__denemeOyun.durum().oz.flatMap((x, r) => x.map((o, c) => o && [r, c, o]).filter(Boolean))))); continue; }
    let bitti = false, kalan = null;
    for (let i = 0; i < 60 && !bitti; i++) {
      const d = await s.evaluate(() => {
        const d = __denemeOyun.durum(); if (d.mesgul) return { m: 1, h: d.hamle };
        const uc = (g, r, c) => { const v = g[r][c]; if (v < 0 || v > 5) return 0; let a = 1, e = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < 8 && g[r][k] === v; k++) a++; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) e++; for (let k = r + 1; k < 8 && g[k][c] === v; k++) e++; return a >= 3 || e >= 3; };
        for (let r = 7; r >= 0; r--) for (let c = 0; c < 8; c++) for (const [y, x] of [[0, 1], [1, 0]]) { const p = r + y, q = c + x; if (p > 7 || q > 7) continue; const g = d.t.map((z) => z.slice()); [g[r][c], g[p][q]] = [g[p][q], g[r][c]]; if (uc(g, r, c) || uc(g, p, q)) { __denemeOyun.hamleYap([r, c], [p, q]); return { h: d.hamle }; } }
        return {};
      }).catch(() => null);
      await s.waitForTimeout(900);
      if (d && d.h) kalan = d.h;
      bitti = await s.locator('[aria-label^="Sonraki seviye"]').count() > 0;
    }
    await s.waitForTimeout(2500);
    console.log(n, 'kazandı', bitti, 'son görülen hamle', kalan, 'sonhamle sayacı:', await s.evaluate(() => { const x = localStorage.getItem('meyve-basarim-v1'); return x ? (JSON.parse(x).sonhamle ?? JSON.stringify(x).includes('sonhamle')) : 'kayıt yok'; }));
  }
  await b.close();
})();
