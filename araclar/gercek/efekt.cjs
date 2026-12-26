// Patlama efektleri ağır çekimde: hazır tahta (vitrin) + hamle, saat 10 kat yavaş. node efekt.cjs <çıktı> [ad,…]
const o = require('./ortak.cjs'), fs = require('fs'); const [, , O, SUZ] = process.argv; fs.mkdirSync(O, { recursive: true });
const HAZIR = {
  gc: [[[4, 3, 9, 'gokkusagi'], [4, 4, 0, 'satir'], [1, 6, 0, 'sutun'], [6, 1, 0, 'satir'], [0, 1, 0], [2, 2, 0], [2, 5, 0], [3, 7, 0], [5, 5, 0], [7, 3, 0]], [4, 3, 4, 4]],
  gm: [[[4, 3, 9, 'gokkusagi'], [4, 4, 1], [1, 6, 1], [6, 1, 1], [0, 1, 1], [2, 2, 1], [7, 6, 1]], [4, 3, 4, 4]],
  gg: [[[3, 3, 9, 'gokkusagi'], [3, 4, 9, 'gokkusagi']], [3, 3, 3, 4]],
  bb: [[[5, 3, 1, 'bomba'], [5, 4, 3, 'bomba']], [5, 3, 5, 4]],
  cb: [[[3, 4, 2, 'sutun'], [3, 5, 2, 'bomba']], [3, 4, 3, 5]],
  cc: [[[3, 3, 0, 'satir'], [3, 4, 4, 'sutun']], [3, 3, 3, 4]],
  uc: [[[3, 3, 5], [3, 4, 5], [4, 5, 5]], [4, 5, 3, 5]],
};
(async () => {
  for (const ad in HAZIR) {
    if (SUZ && !SUZ.split(',').includes(ad)) continue; const [yer, h] = HAZIR[ad];
    const kur = `(() => { const D = Date.now.bind(Date), P = performance.now.bind(performance), R = requestAnimationFrame.bind(window), S = setTimeout.bind(window), I = setInterval.bind(window); let k = 1, d0 = D(), p0 = P(), dd = d0, pp = p0;
      const d = () => dd + (P() - p0) / k, p = () => pp + (P() - p0) / k; window.__yavas = (n) => { dd = d(); pp = p(); p0 = P(); k = n; }; Date.now = () => Math.round(d()); performance.now = p; window.requestAnimationFrame = (f) => R(() => f(p())); window.setTimeout = (f, m, ...a) => S(f, (m || 0) * k, ...a); window.setInterval = (f, m, ...a) => I(f, m * k, ...a); })();
      window.__yer = ${JSON.stringify(yer)};`;
    const s = await o.ac('iphone', o.il(58), { olcek: 2, kurulum: kur + `(() => { const t = []; for (let r = 0; r < 8; r++) { t.push([]); for (let c = 0; c < 8; c++) t[r].push((c + r * 2 + (r >> 1)) % 6); } const oz = t.map((x) => x.map(() => null)); for (const [r, c, v, z] of __yer) { t[r][c] = v; oz[r][c] = z || null; } globalThis.__denemeTahta = { tur: t, oz, engel: t.map((x) => x.map(() => null)), zemin: t.map((x) => x.map(() => 0)) }; })();` });
    await s.bas('Oyna', 2600); await s.bas('Başla', 3800); const kutu = { x: 0, y: 190, width: 390, height: 430 };
    await s.evaluate((h) => { __yavas(10); __denemeOyun.hamleYap([h[0], h[1]], [h[2], h[3]]); }, h);
    for (let i = 0; i < 24; i++) { await s.waitForTimeout(330); await s.screenshot({ path: `${O}/${ad}_${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 85, clip: kutu }); }
    console.log(ad, s.hata.slice(0, 2)); await s.context().close();
  }
  await o.kapat();
})();
