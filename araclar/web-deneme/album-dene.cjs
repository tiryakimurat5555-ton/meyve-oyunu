// Meyve albümü (23 Aralık 2026). node album-dene.cjs /tmp/meyve-web /tmp/album
const { chromium } = require('playwright'); const fs = require('fs');
const [, , W, O] = process.argv; fs.mkdirSync(O, { recursive: true });
const C = { tel: [390, 844], se: [375, 667], tablet: [820, 1180] };
(async () => {
  const b = await chromium.launch();
  const ac = async (c, il, dil = 'tr-TR') => {
    const s = await (await b.newContext({ viewport: { width: C[c][0], height: C[c][1] }, deviceScaleFactor: 2, locale: dil })).newPage();
    s.on('pageerror', (e) => console.log('HATA', c, e.message));
    await s.addInitScript((i) => { globalThis.__denemeTahta = { yalnizKanca: true }; if (sessionStorage.k) return; sessionStorage.k = 1; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i)); localStorage.setItem('meyve-basarim-v1', JSON.stringify({ s: { tur0: 312 }, b: {} })); },
      { basHediye: true, yildizSandik: 0, yildiz: { 1: 3 }, enIyi: {}, guc: { cekic: 1, karistir: 1, hamle3: 1 }, can: { n: 5, zaman: null }, gunluk: {}, bolumOdul: { 10: true, 20: true, 30: true }, ...il });
    await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(6000); return s;
  };
  const et = (s, re) => s.$$eval('[aria-label]', (e, r) => e.map((x) => x.getAttribute('aria-label')).filter((x) => new RegExp(r).test(x)), re);
  const bas = async (s, x) => { await s.locator(`[aria-label^="${x}"]`).first().click({ force: true }); await s.waitForTimeout(1500); };
  const kayit = (s) => s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).album);
  for (const c of Object.keys(C)) {
    const s = await ac(c, { acik: 30, album: c === 'se' ? undefined : 20 });
    await s.screenshot({ path: `${O}/${c}_ana.png` }); console.log(c, await et(s, 'albümü'));
    await bas(s, 'Meyve albümü'); console.log(c, 'album', await kayit(s), await et(s, 'karttan|Albümde'));
    await s.screenshot({ path: `${O}/${c}_1.png` });
    await bas(s, 'Meyveler,'); await s.screenshot({ path: `${O}/${c}_2.png` });
    await bas(s, 'Çilek'); await s.screenshot({ path: `${O}/${c}_3.png` }); await bas(s, 'Kapat');
    await bas(s, 'Hayvanlar'); await s.locator('[aria-label^="Kilitli kart"]').first().click({ force: true }); await s.waitForTimeout(400); await s.screenshot({ path: `${O}/${c}_4.png` });
    await bas(s, 'Geri'); console.log(c, 'dönüş', await et(s, 'albümü')); await s.context().close();
  }
  for (const [c, d] of [['tel', 'tr-TR'], ['se', 'de-DE']]) {
    const s = await ac(c, { acik: 1200, album: 1100 }, d);
    const ad = { 'tr-TR': ['Meyve albümü', ['Engeller', 'Hayvanlar', 'Yardımcılar', 'Sürprizler'], 'Akıntı kapıları'], 'de-DE': ['Früchtealbum', ['Hindernisse', 'Tiere', 'Helfer', 'Überraschungen'], 'Strömungstore'] }[d];
    await bas(s, ad[0]); let i = 0; for (const x of ad[1]) { await bas(s, x); await s.screenshot({ path: `${O}/dolu_${c}_${++i}.png` }); }
    { const l = await et(s, '.'); await bas(s, l[l.length - 3]); } await s.screenshot({ path: `${O}/dolu_${c}_kart.png` });
    await s.context().close();
  }
  // Ekran okuyucu imleci: kart kapanınca karta, ödül alınınca şeride
  {
    const s = await ac('tel', { acik: 30, album: 30 }); await s.evaluate(() => { window.__voiceover = true; });
    await bas(s, 'Meyve albümü'); await bas(s, 'Limon'); await bas(s, 'Kapat'); await bas(s, 'Ödülü al'); await s.waitForTimeout(800);
    console.log('imleç', await s.evaluate(() => JSON.stringify([window.__odaklar, window.__duyurular]))); await s.context().close();
    if (process.env.IMLEC) return b.close();
  }
  // Sayfa ödülü: Al bir kez verir, yeniden açılışta alınmış kalır; 21'den önce karıştır
  for (const [c, acik, album] of [['tel', 30, 30], ['se', 30, 30], ['tel', 12, 12], ['se', 1200, 1200]]) {
    const s = await ac(c, { acik, album }, acik > 1000 ? 'de-DE' : 'tr-TR'); const de = acik > 1000;
    const oku = () => s.evaluate(() => { const i = JSON.parse(localStorage.getItem('meyve-ilerleme-v1')); return JSON.stringify([i.guc, i.can, i.albumOdul]); });
    console.log('ödül', c, acik, await et(s, de ? 'album' : 'albümü'), await oku()); await bas(s, de ? 'Früchtealbum' : 'Meyve albümü'); await s.screenshot({ path: `${O}/odul_${c}_${acik}_1.png` });
    console.log(await et(s, de ? 'Belohnung' : 'ödül|Ödül'));
    await s.locator(`[aria-label^="${de ? 'Belohnung abholen' : 'Ödülü al'}"]`).first().dblclick({ force: true }); await s.waitForTimeout(1500);
    await s.screenshot({ path: `${O}/odul_${c}_${acik}_2.png` }); console.log(await oku(), await et(s, de ? 'elohnung' : 'ödül|Ödül'));
    if (acik === 30) { await bas(s, 'Engeller'); await s.screenshot({ path: `${O}/odul_${c}_${acik}_3.png` }); console.log(await et(s, 'ödül')); const il = await s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1'))); /* reload bazen tarayıcının kaydını siliyor: yeni sayfaya elle taşı */ const y = await ac(c, il); console.log('yeniden', await et(y, 'albümü')); await bas(y, 'Meyve albümü'); console.log(await et(y, 'Ödülü al|ödülü')); await y.context().close(); }
    await s.context().close();
  }
  if (process.env.ODUL) return b.close();
  // İlk kez geçilen tanıtım seviyesi: kazanma kartının üstünde "Albüme eklendi!"
  const s = await ac('tel', { acik: 4, yildiz: {} });
  console.log('seviye 4 düğme', await et(s, 'albümü'));
  await bas(s, 'Oyna'); await bas(s, 'Başla'); await s.waitForTimeout(1500); await s.locator('text=/Bot:/').first().click({ force: true });
  for (let i = 0; i < 400; i++) { await s.waitForTimeout(150); if (await s.locator('text=Albüme eklendi!').count()) break; }
  await s.waitForTimeout(1500); await s.screenshot({ path: `${O}/haber.png` });
  console.log('haber', await s.locator('text=Albüme eklendi!').count(), 'acik', await s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).acik), await s.evaluate(() => localStorage.getItem('meyve-basarim-v1').slice(0, 160)));
  await b.close();
})();
