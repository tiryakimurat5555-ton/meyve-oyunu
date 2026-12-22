// Android geri tuşu (22 Aralık 2026) + boş güçlendirici yazısı + +3 hamle teklifi + çıkış uyarısı
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5, locale: 'tr-TR' })).newPage(); const h = []; s.on('pageerror', (e) => h.push(e.message));
  await s.addInitScript(() => { globalThis.__denemeTahta = { yalnizKanca: true }; globalThis.__denemeDavet = true; if (!localStorage.x) { localStorage.x = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 57, basHediye: true, seri: 2, yildiz: { 1: 3 }, enIyi: { 1: 9 }, guc: { cekic: 1, karistir: 0, hamle3: 1 }, can: { n: 5, zaman: null, sinirsiz: 0 } })); } });
  await s.goto('file://' + (process.argv[2] || '/tmp/meyve-web') + '/index.html'); await s.waitForTimeout(3600);
  const geri = async () => { const r = await s.evaluate(() => globalThis.__geriTusu()); await s.waitForTimeout(900); return r; };
  const var_ = (e) => s.locator(`[aria-label^="${e}"]`).count(); const bas = async (e, ms = 1300) => { await s.locator(`[aria-label^="${e}"]`).last().click({ force: true }); await s.waitForTimeout(ms); };
  const il = () => s.evaluate(() => { const o = JSON.parse(localStorage['meyve-ilerleme-v1']); return JSON.stringify({ can: o.can.n, seri: o.seri, guc: o.guc }); });
  console.log('ana ekranda geri →', await geri(), '(false = çıkış)');
  await bas('Ayarlar'); console.log('ayarlar', await var_('Kapat'), 'geri', await geri(), 'sonra', await var_('Kapat'));
  await bas('Harita'); console.log('harita geri', await geri(), 'ana:', await var_('Oyna'));
  await bas('Oyna', 1800); console.log('giriş geri', await geri(), 'ana:', await var_('Oyna'), await il());
  await bas('Oyna', 1800); await bas('Başla', 2800); console.log('başladı', await il());
  await bas('Karıştır', 500); await s.screenshot({ path: '/tmp/geri1.png' }); await geri(); console.log('duraklat kartı', await var_('Devam et')); await s.screenshot({ path: '/tmp/geri2.png' }); await geri(); console.log('devam', await var_('Devam et'));
  await s.evaluate(() => __denemeOyun.hamleAyarla(1));
  await s.evaluate(() => { const d = __denemeOyun.durum(), t = d.t; const uc = (g, r, c) => { const v = g[r][c]; if (v < 0 || v > 5) return 0; let a = 1, e = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < 8 && g[r][k] === v; k++) a++; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) e++; for (let k = r + 1; k < 8 && g[k][c] === v; k++) e++; return a >= 3 || e >= 3; }; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) for (const [y, x] of [[0, 1], [1, 0]]) { const p = r + y, q = c + x; if (p > 7 || q > 7 || d.engel[r][c] || d.engel[p][q]) continue; const g = t.map((z) => z.slice()); [g[r][c], g[p][q]] = [g[p][q], g[r][c]]; if (uc(g, r, c) || uc(g, p, q)) { __denemeOyun.hamleYap([r, c], [p, q]); return; } } });
  await s.waitForTimeout(3500); await bas('Elindeki artı 3'); console.log('+3 sonrası hamle', await s.evaluate(() => __denemeOyun.durum().hamle), await il());
  await bas('Duraklat'); await bas('Ana ekran', 1500); console.log('çıkış', await il(), 'hata:', h.join('|') || 'yok'); await b.close(); })();
