// Ödüllü reklam Chromium'da (20 Aralık 2026): (1) canlar bitince "+1 Can / Reklam izle" → erken kapatma uyarısı, sonra kazanınca "Canın doldu!";
// (2) hamleler bitince "+5 Hamle / Reklam izle" → internet yok uyarısı, sonra kazanınca 5 hamle eklenir. globalThis.__denemeOdullu taklittir.
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/odullu-dene.cjs /tmp/meyve-web /tmp/meyve-ekran
const { chromium } = require('playwright');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/meyve-ekran';
const etiket = (s, re) => s.$$eval('[aria-label]', (e, r) => e.map((x) => x.getAttribute('aria-label')).filter((x) => new RegExp(r).test(x)), re.source);
(async () => {
  const b = await chromium.launch();
  const hatalar = [];
  // 1) Can
  {
    const s = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    s.on('pageerror', (e) => hatalar.push(e.message));
    await s.addInitScript(() => {
      window.__sonuclar = ['kapandi', 'kazanildi'];
      globalThis.__denemeOdullu = async () => window.__sonuclar.shift() || 'kazanildi';
      if (!localStorage.getItem('meyve-ilerleme-v1'))
        localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 25, yildiz: { 1: 3 }, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 }, can: { n: 0, zaman: Date.now(), sinirsiz: 0 } }));
      localStorage.setItem('meyve-ayar-v1', JSON.stringify({ dil: 'tr' }));
    });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(4000);
    await s.locator('[aria-label^="Oyna"]').first().click({ force: true });
    await s.waitForTimeout(1200);
    await s.screenshot({ path: `${O}/odul-can1.png` });
    const k1 = await etiket(s, /Can|can|Reklam/);
    await s.locator('[aria-label="Reklam izle, artı 1 can"]').first().click({ force: true });
    await s.waitForTimeout(800);
    const uyari = await s.evaluate(() => document.body.innerText.includes('sonuna kadar'));
    await s.screenshot({ path: `${O}/odul-can2.png` });
    await s.locator('[aria-label="Reklam izle, artı 1 can"]').first().click({ force: true });
    await s.waitForTimeout(1200);
    await s.screenshot({ path: `${O}/odul-can3.png` });
    const k3 = await etiket(s, /Can|can|Oyna/);
    const can = await s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).can);
    console.log('CAN önce:', k1.join(' / '), '| erken kapatma uyarısı:', uyari, '| sonra:', k3.join(' / '), '| kayıt:', JSON.stringify(can));
    await s.close();
  }
  // 2) +5 hamle
  {
    const s = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    s.on('pageerror', (e) => hatalar.push(e.message));
    await s.addInitScript(() => {
      window.__sonuclar = ['internet', 'kazanildi'];
      globalThis.__denemeOdullu = async () => window.__sonuclar.shift() || 'kazanildi';
      globalThis.__denemeTahta = { yalnizKanca: true };
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 12, yildiz: { 1: 3 }, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 } }));
      localStorage.setItem('meyve-ayar-v1', JSON.stringify({ dil: 'tr' }));
    });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(4000);
    await s.locator('[aria-label^="Oyna"]').first().click({ force: true });
    await s.waitForTimeout(800);
    await s.locator('[aria-label="Başla"]').first().click({ force: true });
    await s.waitForTimeout(1500);
    await s.evaluate(async () => {
      const o = globalThis.__denemeOyun;
      o.hamleAyarla(1);
      const t = o.durum().t;
      const ayni = (a, b, c) => a != null && a === b && b === c && a < 6;
      const uc = (g, r, c) => {
        const v = g[r][c];
        for (let k = -2; k <= 0; k++) {
          if (c + k >= 0 && c + k + 2 < 8 && ayni(g[r][c + k], g[r][c + k + 1], g[r][c + k + 2])) return true;
          if (r + k >= 0 && r + k + 2 < 8 && ayni(g[r + k][c], g[r + k + 1][c], g[r + k + 2][c])) return true;
        }
        return false;
      };
      for (let r = 0; r < 8; r++)
        for (let c = 0; c < 8; c++)
          for (const [dr, dc] of [[0, 1], [1, 0]]) {
            const r2 = r + dr, c2 = c + dc;
            if (r2 > 7 || c2 > 7) continue;
            const g = t.map((x) => x.slice());
            [g[r][c], g[r2][c2]] = [g[r2][c2], g[r][c]];
            if (uc(g, r, c) || uc(g, r2, c2)) { await o.hamleYap([r, c], [r2, c2]); return; }
          }
    });
    await s.waitForTimeout(4000);
    await s.screenshot({ path: `${O}/odul-hamle1.png` });
    const k1 = await etiket(s, /Hamle|hamle|Reklam|Vazgeç/);
    await s.locator('[aria-label="Reklam izle, artı 5 hamle"]').first().click({ force: true });
    await s.waitForTimeout(800);
    const uyari = await s.evaluate(() => document.body.innerText.includes('internet gerekli'));
    await s.screenshot({ path: `${O}/odul-hamle2.png` });
    await s.locator('[aria-label="Reklam izle, artı 5 hamle"]').first().click({ force: true });
    await s.waitForTimeout(1500);
    const hamle = await s.evaluate(() => globalThis.__denemeOyun.durum().hamle);
    await s.screenshot({ path: `${O}/odul-hamle3.png` });
    console.log('HAMLE teklif:', k1.join(' / '), '| internet uyarısı:', uyari, '| sonra hamle:', hamle);
    await s.close();
  }
  console.log('hatalar:', hatalar.length ? hatalar.join(' ; ') : 'yok');
  await b.close();
})();
