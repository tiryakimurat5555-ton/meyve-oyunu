// 3B bahçe denemesi: node bahce-dene.cjs <docs/bahce> <çıkış>
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const K = path.resolve(process.argv[2]), O = process.argv[3]; fs.mkdirSync(O, { recursive: true });
(async () => {
  const sv = http.createServer((q, r) => { const f = path.join(K, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'font/ttf' }); r.end(d); }); }).listen(8123);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [ad, w, h] of [['tel', 390, 760], ['se', 375, 590]]) {
    const s = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, locale: 'tr-TR' })).newPage();
    s.on('pageerror', (e) => console.log('HATA', e.message)); s.on('console', (m) => m.type() === 'error' && console.log('KONSOL', m.text()));
    await s.goto('http://localhost:8123/'); await s.waitForTimeout(4000);
    await s.screenshot({ path: `${O}/${ad}_1ilk.png` });
    const canli = () => s.locator('#canli').textContent();
    const bas = async (x) => { await s.locator(x).first().evaluate((e) => e.click()); await s.waitForTimeout(700); console.log(ad, x, '→', await canli()); };
    // ekran okuyucu yolu
    await bas('[aria-label^="Salıncak ekle"]');
    await s.screenshot({ path: `${O}/${ad}_2sec.png` });
    await bas('#kareler [aria-label$="8. sıra 8. sütun"]'); await bas('[data-y=sag]'); await bas('[data-y=sag]'); await bas('#donSag'); await bas('#kareler [aria-label^="Çeşme"]');
    await bas('[data-y=geri]'); await bas('#tamam'); await bas('#geri'); await bas('#kareler [aria-label^="Bank"]'); await bas('#sil'); await bas('#geri');
    console.log(ad, 'odak', await s.evaluate(() => document.activeElement.id || document.activeElement.tagName), 'kare', await s.locator('#kareler button').count());
    await bas('[aria-label^="Çit ekle"]'); for (let i = 0; i < 6; i++) await bas('[data-y=ileri]'); await bas('#sil');
    // gören yolu: parmakla dokun, sürükle
    if (ad === 'tel') {
      const kon = async (x, z) => s.locator(`#kareler button[data-r="${z}"][data-c="${x}"]`).evaluate((e) => { const k = e.getBoundingClientRect(); return [k.left + k.width / 2 + 3, k.top + k.height / 2 - 4]; });
      let [x, y] = await kon(1, 1); await s.touchscreen.tap(x, y - 8); await s.waitForTimeout(600); console.log('dokun ağaç →', await canli());
      [x, y] = await kon(1, 1); const [x2, y2] = await kon(1, 6);
      await s.mouse.move(x, y - 8); await s.mouse.down(); await s.mouse.move(x, y + 30, { steps: 4 }); await s.mouse.move(x2, y2, { steps: 8 }); await s.mouse.up(); await s.waitForTimeout(500); console.log('sürükle →', await canli());
      await s.locator('#tamam').click(); await s.waitForTimeout(300);
    }
    // dolu bahçe
    await s.evaluate(() => { const l = []; const e = (k, x, z, a = 0) => l.push({ k, x, z, a });
      for (let i = 0; i < 10; i++) { e('cit', i - 4.5, -4.5); if (i !== 5) e('cit', i - 4.5, 4.5); } for (let i = 1; i < 9; i++) { e('cit', -4.5, i - 4.5, 90); e('cit', 4.5, i - 4.5, 90); }
      e('cesme', 0, 0); e('golet', -3, 2); e('kopru', -3, 2.5, 0); e('cardak', 3, -3); e('agac', -3.5, -3.5); e('cam', -1.5, -3.5); e('cilek', 0.5, -2.5); e('salincak', 2.5, 2.5, 330); e('bank', 2.5, 0.5, 300); e('fener', 1.5, 1.5); e('fener', -1.5, 1.5); e('kusevi', -3.5, -1.5, 30); e('cicek', -2.5, -0.5); e('cali', 3.5, 0.5); e('kaya', -0.5, 3.5); for (const z of [1.5, 2.5, 3.5, 4.5]) e('yol', 0.5, z);
      window.__bahce.yukle(l); });
    await s.waitForTimeout(1200); await s.screenshot({ path: `${O}/${ad}_3dolu.png` });
    await s.evaluate(() => window.__bahce.bakAyarla({ yon: 0.7, egim: 0.55, uzak: 0.55 })); await s.waitForTimeout(800); await s.screenshot({ path: `${O}/${ad}_4yakin.png` });
    await bas('#gece'); await s.waitForTimeout(800); await s.screenshot({ path: `${O}/${ad}_5gece.png` });
    await s.evaluate(() => { document.getElementById('raf').scrollLeft = 9999; }); for (const v of ['yakin','ust','tum']) { await bas('#bak'); await s.waitForTimeout(900); await s.screenshot({ path: `${O}/${ad}_6${v}.png` }); }
    await s.context().close();
  }
  await b.close(); sv.close();
})();
