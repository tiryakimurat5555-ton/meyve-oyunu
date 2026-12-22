// Hamle yapmadan çıkış bedava, hamle yapınca can gider (22 Aralık 2026) + ekran görüntüleri
const { chromium } = require('playwright');
const O = process.argv[3] || '/tmp/ek';
(async () => {
  const b = await chromium.launch();
  for (const oyna of [false, true]) {
    const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    s.on('pageerror', (e) => console.log('HATA', e.message));
    await s.addInitScript(() => { globalThis.__denemeHesap = true; globalThis.__denemeTahta = { yalnizKanca: true }; if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 29, seri: 2, yildiz: { 1: 3 }, enIyi: {}, guc: { cekic: 5, karistir: 0, hamle3: 6 }, basHediye: true })); } });
    await s.goto('file://' + (process.argv[2] || '/tmp/meyve-web') + '/index.html');
    await s.waitForTimeout(4500);
    const bas = async (e, ms) => { await s.locator(`[aria-label^="${e}"]`).last().click({ force: true }); await s.waitForTimeout(ms); };
    if (!oyna) { await bas('Ayarlar', 1500); await s.screenshot({ path: O + '/b_ayar.png' }); await bas('Kapat', 600); await bas('Harita', 2500); await s.screenshot({ path: O + '/b_harita.png' });
      const kay = (f) => s.evaluate((f) => { const e = [...document.querySelectorAll('div')].filter((x) => x.scrollHeight > x.clientHeight + 500 && /auto|scroll/.test(getComputedStyle(x).overflowY))[0]; e.scrollTop = f * e.scrollHeight; }, f);
      await kay(1); await s.waitForTimeout(500); await s.screenshot({ path: O + '/b_harita_alt.png' }); await kay(0); await s.waitForTimeout(500); await s.screenshot({ path: O + '/b_harita_ust.png' }); await bas('Diyar seç', 1500);
      await s.evaluate(() => { const e = [...document.querySelectorAll('div')].filter((x) => x.scrollHeight > x.clientHeight + 500 && /auto|scroll/.test(getComputedStyle(x).overflowY)).pop(); e.scrollTop = 455; }); await s.waitForTimeout(400); await s.screenshot({ path: O + '/b_diyar.png' }); await bas('Kapat', 500); await bas('Geri', 1200); }
    await bas('Oyna', 2000); await s.screenshot({ path: O + '/b_giris.png' });
    await bas('Başla', 3500);
    if (oyna) { await s.evaluate(() => { const d = __denemeOyun.durum(), t = d.t; const uc = (g, r, c) => { const v = g[r][c]; if (v < 0 || v > 5) return 0; let a = 1, e = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < 8 && g[r][k] === v; k++) a++; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) e++; for (let k = r + 1; k < 8 && g[k][c] === v; k++) e++; return a >= 3 || e >= 3; }; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) for (const [y, x] of [[0, 1], [1, 0]]) { const p = r + y, q = c + x; if (p > 7 || q > 7 || d.engel[r][c] || d.engel[p][q]) continue; const g = t.map((z) => z.slice()); [g[r][c], g[p][q]] = [g[p][q], g[r][c]]; if (uc(g, r, c) || uc(g, p, q)) { __denemeOyun.hamleYap([r, c], [p, q]); return; } } }); await s.waitForTimeout(3000); }
    await bas('Duraklat', 1500); await s.screenshot({ path: `${O}/b_durak_${oyna}.png` });
    await bas('Ana ekran', 1500);
    console.log('hamle yapıldı:', oyna, await s.evaluate(() => { const o = JSON.parse(localStorage.getItem('meyve-ilerleme-v1')); return JSON.stringify({ can: o.can, seri: o.seri, seriAcik: o.seriAcik }); }));
    await s.context().close();
  }
  await b.close();
})();
