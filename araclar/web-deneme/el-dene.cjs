// El ile gösterme (21 Aralık 2026): ilk kez oynanan 1. seviye ve yeni mekanikli 41. seviyede el + parlayan iki hücre; ilk hamleden sonra kaybolur; daha önce kazanılmış seviyede yok.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/el-ekran';
fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, acik, enIyi] of [['s1', 1, {}], ['s41', 41, {}], ['s41_kazanilmis', 41, { 41: 9000 }]]) {
    const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    const h = [];
    s.on('pageerror', (e) => h.push(e.message));
    await s.addInitScript((a) => {
      globalThis.__denemeTahta = { yalnizKanca: true };
      globalThis.__denemeElKare = 1.6;
      const d = new Date();
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: a.acik, basHediye: true, yildiz: a.enIyi[41] ? { 41: 3 } : {}, enIyi: a.enIyi, guc: { cekic: 1, karistir: 1, hamle3: 1 }, can: { n: 5, zaman: Date.now() }, gunluk: { son: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), seri: 1 } }));
    }, { acik, enIyi });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(3500);
    if (ad === 's41_kazanilmis') {
      await s.evaluate(() => {});
    }
    await s.locator('[aria-label^="Oyna"]').first().click({ force: true });
    await s.waitForTimeout(1500);
    await s.locator('[aria-label="Başla"]').first().click({ force: true });
    await s.waitForTimeout(3500);
    const say = () => s.evaluate(() => [...document.images].filter((i) => /(^|\/)el\.png/.test(i.src)).length);
    const once = await say();
    await s.screenshot({ path: `${O}/${ad}.png` });
    await s.evaluate(() => {
      const d = globalThis.__denemeOyun.durum(); const t = d.t, N = 8;
      const uc = (g, r, c) => { const v = g[r][c]; if (v == null || v < 0 || v > 5) return false;
        let a = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < N && g[r][k] === v; k++) a++;
        let b = 1; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) b++; for (let k = r + 1; k < N && g[k][c] === v; k++) b++; return a >= 3 || b >= 3; };
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const r2 = r + dr, c2 = c + dc; if (r2 >= N || c2 >= N || d.engel[r][c] || d.engel[r2][c2]) continue;
        const g = t.map((x) => x.slice()); [g[r][c], g[r2][c2]] = [g[r2][c2], g[r][c]];
        if (uc(g, r, c) || uc(g, r2, c2)) { globalThis.__denemeOyun.hamleYap([r, c], [r2, c2]); return; }
      }
    });
    await s.waitForTimeout(3000);
    console.log(ad, 'el önce:', once, 'hamleden sonra:', await say(), 'hatalar:', h.length ? h.slice(0, 2).join(' / ') : 'yok');
    await s.context().close();
  }
  await b.close();
})();
