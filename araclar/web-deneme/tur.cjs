// Genel tur (22 Aralık 2026): durum × ekran görüntüleri. node tur.cjs <web> <çıktı>
const { chromium } = require('playwright');
const fs = require('fs');
const W = process.argv[2] || '/tmp/meyve-web', O = process.argv[3] || '/tmp/tur';
fs.mkdirSync(O, { recursive: true });
const gun = (g = 0) => { const d = new Date(Date.now() - g * 864e5); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const il = (acik, ek = {}) => { const yildiz = {}, enIyi = {}, bolumOdul = {}; for (let i = 1; i < acik; i++) { yildiz[i] = 1 + (i % 3); enIyi[i] = 5000; if (i % 10 === 0) bolumOdul[i] = true; } return { acik, yildiz, enIyi, bolumOdul, basHediye: acik >= 25, guc: { cekic: 3, karistir: 0, hamle3: 2, basCizgili: 2, basBomba: 1 }, can: { n: 5, zaman: null, sinirsiz: 0 }, gunluk: { son: gun(1), seri: 3 }, ...ek }; };
(async () => {
  const b = await chromium.launch();
  const ac = async (ad, kayit, { w = 390, h = 844, once } = {}) => {
    const s = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1.5, locale: 'tr-TR' })).newPage();
    s.hata = [];
    s.on('pageerror', (e) => s.hata.push(e.message));
    await s.addInitScript(([k, o]) => { globalThis.__denemeTahta = { yalnizKanca: true }; globalThis.__denemeDavet = true; if (k && !sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(k)); if (o) for (const a in o) localStorage.setItem(a, o[a]); } }, [kayit, once]);
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(3600);
    s.cek = async (n) => { await s.screenshot({ path: `${O}/${ad}_${n}.png` }); if (s.hata.length) { console.log(ad, n, 'HATA', s.hata.splice(0).join(' | ').slice(0, 300)); } };
    s.bas = async (e, ms = 1200) => { const l = s.locator(`[aria-label^="${e}"]`).last(); if (await l.count()) { await l.click({ force: true }); await s.waitForTimeout(ms); return true; } console.log(ad, 'bulunamadı:', e); return false; };
    return s;
  };
  for (const [ek, boy] of [['', {}], ['se_', { w: 375, h: 667 }]]) {
    let s = await ac(ek + 'yeni', null, boy); await s.cek('ana'); await s.bas('Günlük ödül', 500); await s.cek('kilit'); await s.bas('Ayarlar'); await s.cek('ayarlar'); await s.context().close();
    s = await ac(ek + 'orta', il(58), boy); await s.cek('ana');
    await s.bas('Günlük ödül'); await s.cek('gunluk'); await s.bas('Aç,'); await s.cek('gunluk_alindi'); await s.bas('Geri');
    await s.bas('Günlük görevler'); await s.cek('gorev'); await s.bas('Kapat');
    await s.bas('Arkadaşını'); await s.cek('davet'); await s.bas('Kapat');
    await s.bas('Harita', 2000); await s.cek('harita'); await s.bas('Diyar seç'); await s.cek('diyar'); await s.context().close();
    s = await ac(ek + 'oyun', il(58), boy); await s.bas('Oyna', 1800); await s.cek('giris'); await s.bas('Başla', 2800); await s.cek('tahta'); await s.bas('Duraklat'); await s.cek('durakla'); await s.bas('Devam et'); await s.bas('Karıştır', 400); await s.cek('bos_guc');
    await s.evaluate(() => __denemeOyun.hamleAyarla(1)); await s.evaluate(() => { const d = __denemeOyun.durum(), t = d.t; const uc = (g, r, c) => { const v = g[r][c]; if (v < 0 || v > 5) return 0; let a = 1, e = 1; for (let k = c - 1; k >= 0 && g[r][k] === v; k--) a++; for (let k = c + 1; k < 8 && g[r][k] === v; k++) a++; for (let k = r - 1; k >= 0 && g[k][c] === v; k--) e++; for (let k = r + 1; k < 8 && g[k][c] === v; k++) e++; return a >= 3 || e >= 3; }; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) for (const [y, x] of [[0, 1], [1, 0]]) { const p = r + y, q = c + x; if (p > 7 || q > 7 || d.engel[r][c] || d.engel[p][q]) continue; const g = t.map((z) => z.slice()); [g[r][c], g[p][q]] = [g[p][q], g[r][c]]; if (uc(g, r, c) || uc(g, p, q)) { __denemeOyun.hamleYap([r, c], [p, q]); return; } } });
    await s.waitForTimeout(3500); await s.cek('teklif'); await s.bas('Vazgeç', 2500); await s.cek('kayip'); await s.context().close();
    s = await ac(ek + 'cansiz', il(58, { can: { n: 0, zaman: Date.now() - 6e5, sinirsiz: 0 } }), boy); await s.cek('ana'); await s.bas('Oyna', 1500); await s.cek('kart'); await s.context().close();
    for (const n of [1111, 7831]) { s = await ac(ek + 'cift' + n, il(n), boy); await s.bas('Oyna', 1800); await s.cek('giris'); await s.context().close(); }
    s = await ac(ek + 'son', il(12801, { }), boy); await s.cek('ana'); await s.bas('Oyna', 1800); await s.cek('giris'); await s.context().close();
    s = await ac(ek + 'on', il(30), boy); await s.bas('Oyna', 1800); await s.cek('giris'); await s.bas('Başla', 2500);
    await s.evaluate(() => { const b = [...document.querySelectorAll('[aria-label="Otomatik oyun"]')][0]; b && b.click(); });
    for (let i = 0; i < 100; i++) { await s.waitForTimeout(1500); if (await s.locator('[aria-label="Sonraki seviye"],[aria-label="Vazgeç"]').count()) break; }
    await s.waitForTimeout(900); await s.cek('sonuc'); await s.context().close();
  }
  await b.close();
})();
