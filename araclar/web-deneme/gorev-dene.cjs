// Günlük görevler (21 Aralık 2026): ana ekranda Görevler düğmesi, panel, seviye oynayınca ilerleme, Al ve sandık.
// Kullanım: node gorev-dene.cjs /tmp/meyve-web /tmp/gorev-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/gorev-ekran';
fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, vp, dil] of [['tel', { width: 390, height: 844 }, 'tr-TR'], ['se', { width: 375, height: 667 }, 'tr-TR'], ]) {
    const s = await (await b.newContext({ viewport: vp, deviceScaleFactor: 2, locale: dil })).newPage();
    const h = [];
    s.on('pageerror', (e) => h.push(e.message));
    await s.addInitScript(() => {
      globalThis.__denemeTahta = { yalnizKanca: true };
      if (sessionStorage.getItem('kuruldu')) return;
      sessionStorage.setItem('kuruldu', '1');
      const d = new Date();
      const gun = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 34, seri: 0, basHediye: true, yildiz: {}, enIyi: {}, guc: { cekic: 1, karistir: 1, hamle3: 1, basCizgili: 0, basBomba: 0 }, can: { n: 3, zaman: Date.now() }, gunluk: { son: gun, seri: 1 } }));
      // Birinci görev neredeyse bitmiş, ikincisi bitmiş ama alınmamış
      localStorage.setItem('__gorevGun', gun);
    });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(3500);
    await s.screenshot({ path: `${O}/${ad}_ana.png` });
    const dug = await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')).filter((x) => /görev|Aufgaben/i.test(x)));
    console.log(ad, 'düğme:', dug.join(' | '));
    await s.locator('[aria-label^="Günlük görevler"], [aria-label^="Tägliche Aufgaben"]').first().click({ force: true });
    await s.waitForTimeout(1200);
    await s.screenshot({ path: `${O}/${ad}_panel0.png` });
    // Kapat → seviye oyna, birkaç hamle, kazanmadan çık: meyve sayaçları ilerlemeli
    await s.locator('[aria-label="Kapat"], [aria-label="Schließen"]').first().click({ force: true });
    await s.waitForTimeout(600);
    await s.locator('[aria-label^="Oyna"], [aria-label^="Spielen"]').first().click({ force: true });
    await s.waitForTimeout(1500);
    await s.locator('[aria-label="Başla"], [aria-label="Start"]').first().click({ force: true });
    await s.waitForTimeout(3000);
    // botla kazan
    await s.evaluate(() => globalThis.__denemeOyun && globalThis.__denemeOyun.hamleAyarla(60));
    const botDug = s.locator('text=/Bot:/').first();
    if (await botDug.count()) await botDug.click({ force: true });
    await s.waitForTimeout(500);
    // bot oyunları sayılmaz: botu kapatıp elle hamle yap
    if (await botDug.count()) await botDug.click({ force: true });
    for (let k = 0; k < 6; k++) {
      await s.evaluate(async () => {
        const d = globalThis.__denemeOyun.durum(); if (d.mesgul) return;
        const t = d.t, N = 8;
        const uc = (g, r, c) => { const v = g[r][c]; if (v == null || v < 0 || v > 5) return false;
          let a = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < N && g[r][k] === v; k++) a++;
          let b = 1; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) b++; for (let k = r + 1; k < N && g[k][c] === v; k++) b++; return a >= 3 || b >= 3; };
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
          const r2 = r + dr, c2 = c + dc; if (r2 >= N || c2 >= N) continue;
          if (d.engel[r][c] || d.engel[r2][c2]) continue;
          const g = t.map((x) => x.slice()); [g[r][c], g[r2][c2]] = [g[r2][c2], g[r][c]];
          if (uc(g, r, c) || uc(g, r2, c2)) { globalThis.__denemeOyun.hamleYap([r, c], [r2, c2]); return; }
        }
      });
      await s.waitForTimeout(2500);
    }
    // hamleyi bitir → kaybet
    await s.evaluate(() => globalThis.__denemeOyun.hamleAyarla(1));
    await s.evaluate(async () => {
      const d = globalThis.__denemeOyun.durum(); const t = d.t, N = 8;
      for (let r = 0; r < N; r++) for (let c = 0; c < N - 1; c++) { const g = t.map((x) => x.slice()); [g[r][c], g[r][c + 1]] = [g[r][c + 1], g[r][c]];
        const v = g[r][c]; if (v < 0 || v > 5 || d.engel[r][c] || d.engel[r][c + 1]) continue;
        let a = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < N && g[r][k] === v; k++) a++;
        let bb = 1; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) bb++; for (let k = r + 1; k < N && g[k][c] === v; k++) bb++;
        if (a >= 3 || bb >= 3) { globalThis.__denemeOyun.hamleYap([r, c], [r, c + 1]); return; } }
    });
    await s.waitForTimeout(4000);
    const vz = s.locator('[aria-label="Vazgeç"], [aria-label="Aufgeben"]').first();
    if (await vz.count()) { await vz.click({ force: true }); await s.waitForTimeout(2500); }
    const g = await s.evaluate(() => localStorage.getItem('meyve-gorev-v1'));
    console.log('   görev kaydı:', g);
    // Görevlerden birini bitmiş say ve paneli aç
    await s.evaluate(() => { const g = JSON.parse(localStorage.getItem('meyve-gorev-v1')); g.ilerleme[1] = g.liste[1].n; g.ilerleme[0] = Math.floor(g.liste[0].n * 0.6); localStorage.setItem('meyve-gorev-v1', JSON.stringify(g)); });
    await s.reload();
    await s.waitForTimeout(4000);
    const geri = s.locator('[aria-label="Ana ekran"]').first();
    await s.screenshot({ path: `${O}/${ad}_ana2.png` });
    await s.locator('[aria-label^="Günlük görevler"], [aria-label^="Tägliche Aufgaben"]').first().click({ force: true });
    await s.waitForTimeout(1200);
    await s.screenshot({ path: `${O}/${ad}_panel1.png` });
    const et = (await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')))).filter((x) => /patlat|yap|kazan|topla|birleştir|geç|sandığı|Ödülü|Pop|Aufgabentruhe|Belohnung/i.test(x));
    console.log('   panel:', et.join(' | '));
    const al = s.locator('[aria-label^="Ödülü al"], [aria-label^="Belohnung abholen"]').first();
    if (await al.count()) { await al.click({ force: true }); await s.waitForTimeout(800); }
    await s.screenshot({ path: `${O}/${ad}_panel2.png` });
    const il = await s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).guc);
    console.log('   guc:', JSON.stringify(il), 'hatalar:', h.length ? h.slice(0, 3).join(' / ') : 'yok');
    await s.context().close();
  }
  await b.close();
})();
