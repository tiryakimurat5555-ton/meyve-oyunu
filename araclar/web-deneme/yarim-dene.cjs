// Yarım seviye kaydı (21 Aralık 2026): seviyeye başla, bir hamle yap, sayfayı yenile (uygulama kapandı), ana ekranda "Yarım kalan seviye" kartı, Devam et → tahta ve hamle aynı.
// Kullanım: node yarim-dene.cjs /tmp/meyve-web /tmp/yarim-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/yarim-ekran';
fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, vp, vazgec] of [['tel', { width: 390, height: 844 }, false], ['se_vazgec', { width: 375, height: 667 }, true]]) {
    const s = await (await b.newContext({ viewport: vp, deviceScaleFactor: 2, locale: 'tr-TR' })).newPage();
    const h = [];
    s.on('pageerror', (e) => h.push(e.message));
    await s.addInitScript(() => {
      globalThis.__denemeTahta = { yalnizKanca: true };
      if (sessionStorage.getItem('kuruldu')) return;
      sessionStorage.setItem('kuruldu', '1');
      const d = new Date();
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 27, seri: 2, basHediye: true, yildiz: {}, enIyi: {}, guc: { cekic: 1, karistir: 1, hamle3: 1, basCizgili: 0, basBomba: 0 }, can: { n: 5, zaman: Date.now() }, gunluk: { son: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), seri: 1 } }));
    });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(3500);
    await s.locator('[aria-label^="Oyna"]').first().click({ force: true, timeout: 8000 });
    await s.waitForTimeout(1500);
    await s.locator('[aria-label="Başla"]').first().click({ force: true });
    await s.waitForTimeout(3000);
    // Gerçek bir hamle: kayıtlı tahtadan geçerli bir takas bul, oyunun kancasıyla yap
    const hamle = await s.evaluate(async () => {
      const d = globalThis.__denemeOyun.durum();
      const t = d.t, N = 8;
      const uc = (g, r, c) => { const v = g[r][c]; if (v == null || v < 0 || v > 5) return false;
        let a = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < N && g[r][k] === v; k++) a++;
        let b = 1; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) b++; for (let k = r + 1; k < N && g[k][c] === v; k++) b++; return a >= 3 || b >= 3; };
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const r2 = r + dr, c2 = c + dc; if (r2 >= N || c2 >= N) continue;
        if (d.engel[r][c] || d.engel[r2][c2]) continue;
        const g = t.map((x) => x.slice()); [g[r][c], g[r2][c2]] = [g[r2][c2], g[r][c]];
        if (uc(g, r, c) || uc(g, r2, c2)) { globalThis.__denemeOyun.hamleYap([r, c], [r2, c2]); return [r, c, r2, c2]; }
      }
      return null;
    });
    console.log(ad, 'hamle', JSON.stringify(hamle));
    await s.waitForTimeout(4000);
    const once = await s.evaluate(() => JSON.stringify(globalThis.__denemeOyun.durum().t));
    const hamleOnce = await s.evaluate(() => [...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).find((x) => /hamle/i.test(x)) || '');
    await s.waitForTimeout(2500);
    const kayit = await s.evaluate(() => localStorage.getItem('meyve-yarim-v1'));
    const k = kayit ? JSON.parse(kayit) : null;
    console.log(ad, 'kayıt:', k ? `no ${k.no} hamle ${k.hamle} puan ${k.puan} seri ${k.seri}` : 'YOK', '| etiket:', hamleOnce);
    await s.screenshot({ path: `${O}/${ad}_oyun.png` });
    await s.reload();
    await s.waitForTimeout(4500);
    await s.screenshot({ path: `${O}/${ad}_kart.png` });
    const et = (await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')))).filter((x) => /yarım|Devam|Vazgeç/i.test(x));
    const metin = await s.evaluate(() => document.body.innerText.split('\n').filter((x) => /yarım|hamle|seri/i.test(x)).join(' | '));
    console.log('   kart:', et.join(' | '), '||', metin);
    if (vazgec) {
      await s.locator('[aria-label="Vazgeç"]').first().click({ force: true });
      await s.waitForTimeout(1500);
      const il = await s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')));
      console.log('   vazgeç sonra seri', il.seri, 'takildi', il.takildi, 'yarım', await s.evaluate(() => localStorage.getItem('meyve-yarim-v1')));
      await s.screenshot({ path: `${O}/${ad}_sonra.png` });
    } else {
      await s.locator('[aria-label^="Devam et"]').first().click({ force: true });
      await s.waitForTimeout(3000);
      await s.screenshot({ path: `${O}/${ad}_devam.png` });
      const sonra = await s.evaluate(() => JSON.stringify(globalThis.__denemeOyun.durum().t));
      console.log('   tahta aynı mı:', once === sonra);
      const et2 = (await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')))).filter((x) => /hamle|Puan/i.test(x)).slice(0, 4);
      console.log('   devam:', et2.join(' | '));
    }
    console.log('   hatalar:', h.length ? h.slice(0, 3).join(' / ') : 'yok');
    await s.context().close();
  }
  await b.close();
})();
