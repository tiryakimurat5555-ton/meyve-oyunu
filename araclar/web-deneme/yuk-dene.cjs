// JS yükü (pil): ana ekran / seviye boş beklerken ve bot oynarken saniyede kaç ms betik çalışıyor + en pahalı işlevler. node yuk-dene.cjs <web>
const { chromium } = require('playwright');
const W = process.argv[2] || '/tmp/meyve-web';
(async () => {
  const b = await chromium.launch(); const s = await (await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'tr-TR' })).newPage();
  s.on('pageerror', (e) => console.log('HATA', e.message));
  const no = +(process.env.NO || 57), yildiz = {}; for (let i = 1; i < no; i++) yildiz[i] = 1;
  await s.addInitScript((i) => { globalThis.__denemeTahta = { yalnizKanca: true }; localStorage.setItem('meyve-ilerleme-v1', JSON.stringify(i)); }, { acik: no, album: no, yildizSandik: 2, yildiz, enIyi: { [no]: 1 }, bolumOdul: {}, basHediye: true, guc: { cekic: 3 }, can: { n: 5, zaman: null }, gunluk: {} });
  await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(5000);
  const c = await s.context().newCDPSession(s); await c.send('Performance.enable'); await c.send('Profiler.enable');
  const olc = async (ad, sn) => {
    const m = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
    await c.send('Profiler.start'); const a = await m(); await s.waitForTimeout(sn * 1000); const z = await m(); const { profile } = await c.send('Profiler.stop');
    console.log(`\n${ad}: betik ${((z.ScriptDuration - a.ScriptDuration) / sn * 1000).toFixed(1)} ms/sn, yerleşim ${((z.LayoutDuration + z.RecalcStyleDuration - a.LayoutDuration - a.RecalcStyleDuration) / sn * 1000).toFixed(1)} ms/sn`);
    const t = {}; const by = new Map(profile.nodes.map((n) => [n.id, n])); const ebe = new Map(); profile.nodes.forEach((n) => (n.children || []).forEach((k) => ebe.set(k, n.id)));
    profile.samples.forEach((id, i) => { const d = profile.timeDeltas[i] / 1000; const gor = new Set(); for (let x = id; x; x = ebe.get(x)) { const f = by.get(x).callFrame.functionName; if (f && !gor.has(f)) { gor.add(f); t[f] = (t[f] || 0) + d; } } });
    console.log("bileşenler:", Object.entries(t).filter(([k]) => /^[A-Z]/.test(k)).sort((p, q) => q[1] - p[1]).slice(0, 22).map(([k, v]) => `${k} ${(v / sn).toFixed(1)}`).join(" | "));
    if (process.env.AYRINTI) console.log(Object.entries(t).filter(([k]) => !/^\(/.test(k)).sort((p, q) => q[1] - p[1]).slice(0, 26).map(([k, v]) => `${k} ${(v / sn).toFixed(1)}`).join(' | '));
  };
  await olc('ana ekran boş', 12);
  await s.locator('[aria-label^="Oyna"]').last().click({ force: true }); await s.waitForTimeout(1800);
  await s.locator('[aria-label^="Başla"]').last().click({ force: true }); await s.waitForTimeout(3000);
  await olc('seviye boş', 15);
  await s.locator('text=/Bot:/').first().click({ force: true }); await olc('bot oynuyor', 30);
  await b.close();
})();
