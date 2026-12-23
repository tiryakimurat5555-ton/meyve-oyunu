// Yıldız sandığı + takılana yardım (23 Aralık 2026). Kullanım: node sandik-dene.cjs /tmp/meyve-web /tmp/sandik-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/sandik-ekran';
fs.mkdirSync(O, { recursive: true });
const yildizlar = (n) => { const y = {}; let i = 1; while (n > 0) { y[i++] = Math.min(3, n); n -= 3; } return y; };
const CIHAZ = { tel: { width: 390, height: 844 }, se: { width: 375, height: 667 }, tablet: { width: 820, height: 1180 } };
(async () => {
  const b = await chromium.launch();
  const ac = async (c, il, dil = 'tr-TR') => {
    const s = await (await b.newContext({ viewport: CIHAZ[c], deviceScaleFactor: 2, locale: dil })).newPage();
    s.on('pageerror', (e) => console.log('HATA', c, e.message));
    await s.addInitScript((i) => {
      globalThis.__denemeTahta = { yalnizKanca: true };
      if (sessionStorage.getItem('k')) return;
      sessionStorage.setItem('k', '1');
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i));
    }, { basHediye: true, enIyi: {}, guc: { cekic: 1, karistir: 1, hamle3: 1, basCizgili: 0, basBomba: 0 }, can: { n: 3, zaman: Date.now() }, gunluk: { son: null, seri: 0 }, bolumOdul: { 10: true, 20: true, 30: true }, ...il });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(3500);
    return s;
  };
  const kayit = (s) => s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')));
  const etiketler = (s, re) => s.$$eval('[aria-label]', (e, r) => e.map((x) => x.getAttribute('aria-label')).filter((x) => new RegExp(r, 'i').test(x)), re);
  const bas = (s, sec) => s.locator(sec).first().click({ force: true });
  for (const c of ['tel', 'se', 'tablet']) {
    // Eski oyuncu, 134 yıldız: en çok 3 sandık
    let s = await ac(c, { acik: 60, yildiz: yildizlar(134) });
    await s.screenshot({ path: `${O}/${c}_hazir.png` });
    console.log(c, 'eski oyuncu sayaç', (await kayit(s)).yildizSandik, await etiketler(s, 'sandığı'));
    await bas(s, '[aria-label="Yıldız sandığı hazır, aç"]');
    await s.waitForTimeout(2000);
    await s.screenshot({ path: `${O}/${c}_kart.png` });
    for (let i = 0; i < 3; i++) {
      await bas(s, '[aria-label^="Sandığı aç:"]');
      await s.waitForTimeout(2000);
      const k = await kayit(s);
      console.log(c, 'açılan', k.yildizSandik, JSON.stringify(k.guc), 'can', k.can.n, 'sınırsız dk', k.can.sinirsiz ? Math.round((k.can.sinirsiz - Date.now()) / 60000) : 0, await etiketler(s, '^Kazandın'));
      await s.screenshot({ path: `${O}/${c}_acildi${i}.png` });
      if (i < 2) { await bas(s, '[aria-label="Sıradaki sandık"]'); await s.waitForTimeout(700); }
    }
    console.log(c, 'başka sandık düğmesi', await etiketler(s, 'Sıradaki|Sandığı aç'));
    await bas(s, '[aria-label="Kapat"]');
    await s.waitForTimeout(500);
    await s.screenshot({ path: `${O}/${c}_dolmamis.png` });
    await s.context().close();
    // Kazanınca dolma: 19 yıldız + yeni seviye
    s = await ac(c, { acik: 7, yildiz: { ...yildizlar(18), 6: 0 }, yildizSandik: 0 });
    await bas(s, '[aria-label^="Oyna"]');
    await s.waitForTimeout(1500);
    await bas(s, '[aria-label="Başla"]');
    await s.waitForTimeout(2500);
    await bas(s, 'text=/Bot:/');
    for (let i = 0; i < 200; i++) { await s.waitForTimeout(400); if ((await etiketler(s, '^(Sonraki seviye|Tekrar dene)$')).length) break; }
    await s.waitForTimeout(3200);
    await s.screenshot({ path: `${O}/${c}_sonuc.png` });
    console.log(c, 'sonuç', await etiketler(s, 'sandığı|yıldız|Sonraki|Tekrar'), 'toplam', Object.values((await kayit(s)).yildiz).reduce((a, x) => a + x, 0));
    await s.context().close();
  }
  // Takılana yardım
  for (const n of [0, 2, 3, 5]) {
    const s = await ac('tel', { acik: 23, yildiz: yildizlar(40), kayip: n ? { no: 23, n } : null });
    await bas(s, '[aria-label^="Oyna"]');
    await s.waitForTimeout(1500);
    const giris = await etiketler(s, '\\d+ hamle$');
    await bas(s, '[aria-label="Başla"]');
    await s.waitForTimeout(2500);
    const h = await s.evaluate(() => globalThis.__denemeOyun.durum().hamle);
    // kaybet: son hamle
    let sonra = null;
    if (n === 2) {
      await s.evaluate(() => globalThis.__denemeOyun.hamleAyarla(1));
      await s.evaluate(async () => { const M = globalThis.__denemeOyun; const d = M.durum(); const N = 8; dis: for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [a, b] of [[0, 1], [1, 0]]) { if (M.durum().hamle < 1) break dis; if (r + a < N && c + b < N) { M.hamleYap([r, c], [r + a, c + b]); await new Promise((q) => setTimeout(q, 500)); } } });
      await s.waitForTimeout(2500);
      const v = s.locator('[aria-label="Vazgeç"]');
      if (await v.count()) await v.first().click({ force: true });
      await s.waitForTimeout(2000);
      sonra = (await kayit(s)).kayip;
    }
    console.log('kayıp', n, 'giriş', giris, 'tahtada', h, sonra ? 'kaybedince ' + JSON.stringify(sonra) : '');
    await s.context().close();
  }
  for (const d of ['de-DE', 'fr-FR', 'es-ES', 'pt-BR', 'en-US']) {
    const s = await ac('se', { acik: 60, yildiz: yildizlar(134), yildizSandik: 4 }, d);
    await s.screenshot({ path: `${O}/dil_${d}_ana.png` });
    await s.locator('[aria-label*="opfr"], [aria-label*="truhe"], [aria-label*="offre"], [aria-label*="cofre"], [aria-label*="baú"], [aria-label*="chest"]').first().click({ force: true });
    await s.waitForTimeout(2000);
    await s.screenshot({ path: `${O}/dil_${d}_kart.png` });
    await s.context().close();
  }
  await b.close();
})();
