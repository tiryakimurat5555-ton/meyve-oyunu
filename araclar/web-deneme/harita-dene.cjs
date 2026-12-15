// Harita (diyarlar) Chromium'da: yeni oyuncu, çift bölümlü ilerlemiş oyuncu ve ~20.000 seviyelik yük denemesi.
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/harita-dene.cjs /tmp/meyve-web /tmp/meyve-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/meyve-ekran';
fs.mkdirSync(O, { recursive: true });
const td = path.resolve(__dirname, '../cift/tarifler');
const tarif = fs.readdirSync(td).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(td, f), 'utf8')));
const bolumler = (n) => Array.from({ length: n }, (_, i) => { const t = tarif[i % tarif.length]; return { bolum: 111 + i, cift: t.cift, s: t.seviyeler.map((x) => [x.a, x.b, x.hamle, x.yildiz[0], x.yildiz[1], x.tur]) }; });

(async () => {
  const b = await chromium.launch();
  let hataSay = 0;
  const dene = async (ad, ek, acik, yildiz, isler) => {
    const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
    const h = [];
    s.on('pageerror', (e) => h.push(e.message));
    await s.addInitScript((a) => {
      globalThis.__denemeCift = a.ek;
      const d = new Date();
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: a.acik, yildiz: a.yildiz, enIyi: {}, gunluk: { son: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), seri: 1 } }));
    }, { ek, acik, yildiz });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(700);
    const t0 = Date.now();
    await s.locator('[aria-label^="Harita"]').first().click({ force: true });
    await s.locator('[aria-label="Diyar seç"], [aria-label^="Seviye 1,"], [aria-label="Seviye 1"]').first().waitFor({ timeout: 20000 }).catch(() => {});
    const sure = Date.now() - t0;
    await s.waitForTimeout(800);
    const et = async () => s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')));
    console.log(`\n== ${ad} (haritayı açma ${sure} ms)`);
    await isler(s, et);
    if (h.length) { hataSay += h.length; console.log('  HATALAR: ' + [...new Set(h)].slice(0, 4).join(' / ')); }
    await s.context().close();
  };
  const ozetle = (l) => ({ diyar: l.filter((x) => /\. Diyar, seviye/.test(x) && /diyardan/.test(x)), bolum: l.filter((x) => /arası(, kilitli)?$/.test(x) && !/Diyar/.test(x)), tas: l.filter((x) => /^Seviye \d+/.test(x)).length, dugme: l.filter((x) => /diyar,|Diyar seç/.test(x)) });

  await dene('Yeni oyuncu', [], 1, {}, async (s, et) => {
    const o = ozetle(await et());
    console.log('  diyar:', o.diyar.join(' | '));
    console.log('  bölümler:', o.bolum.slice(0, 4).join(' | '), `… (${o.bolum.length})`);
    console.log('  taş:', o.tas, '| düğmeler:', o.dugme.join(' | '));
    await s.screenshot({ path: `${O}/h1-yeni.png` });
  });

  const yildiz = {}; for (let n = 1; n < 1123; n++) yildiz[n] = 1 + (n % 3);
  await dene('Çift bölümlü, seviye 1123', bolumler(5), 1123, yildiz, async (s, et) => {
    let o = ozetle(await et());
    console.log('  diyar:', o.diyar.join(' | '));
    console.log('  bölümler:', o.bolum.join(' | '));
    console.log('  taş:', o.tas, '| sıradaki:', (await et()).filter((x) => /sıradaki$/.test(x)).join(' '), '| düğmeler:', o.dugme.join(' | '));
    await s.screenshot({ path: `${O}/h2-cift.png` });
    await s.locator('[aria-label="Diyar seç"]').click({ force: true });
    await s.waitForTimeout(400);
    const l = (await et()).filter((x) => /\. Diyar, seviye .* (tamamlandı|burada|kilitli)/.test(x));
    console.log('  Diyar seç listesi:', l.length, 'satır; ilk:', l[0], '| son:', l[l.length - 1]);
    await s.screenshot({ path: `${O}/h3-secici.png` });
    await s.locator('[aria-label^="3. Diyar"]').first().click({ force: true });
    await s.waitForTimeout(600);
    o = ozetle(await et());
    console.log('  3. diyara geçince:', o.diyar.join(' | '), '| ilk bölüm:', o.bolum[0], '| taş:', o.tas, '| düğmeler:', o.dugme.join(' | '));
    await s.locator('[aria-label^="Sonraki diyar"]').first().click({ force: true });
    await s.waitForTimeout(600);
    o = ozetle(await et());
    console.log('  Sonraki diyar:', o.diyar.join(' | '));
    await s.locator('[aria-label^="Seviye 305"]').first().click({ force: true });
    await s.waitForTimeout(600);
    console.log('  Seviye 305 taşına basınca:', (await et()).filter((x) => /^Seviye 305|Başla/.test(x)).slice(0, 2).join(' | '));
  });

  await dene('Yük: ~20.000 seviye, seviye 15000', bolumler(1890), 15000, {}, async (s, et) => {
    const o = ozetle(await et());
    console.log('  diyar:', o.diyar.join(' | '), '| taş:', o.tas, '| bölüm öğesi:', o.bolum.length);
    const t0 = Date.now();
    await s.locator('[aria-label="Diyar seç"]').click({ force: true });
    await s.waitForTimeout(300);
    const l = (await et()).filter((x) => /\. Diyar, seviye .* (tamamlandı|burada|kilitli)/.test(x));
    console.log(`  Diyar seç: ${l.length} satır (${Date.now() - t0} ms); gösterilen:`, l.filter((x) => /gösterilen/.test(x)).join(''));
    await s.screenshot({ path: `${O}/h4-yuk.png` });
  });
  await b.close();
  console.log(hataSay ? `\n${hataSay} SAYFA HATASI` : '\nSayfa hatası yok');
})();
