// Arkadaş daveti Chromium'da (20 Aralık 2026): ana ekrandaki hediye düğmesi, davet paneli, kod girme, ödül kartı.
// globalThis.__denemeDavet sunucu taklididir (gerçek sunucuya gidilmez).
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/davet-dene.cjs /tmp/meyve-web /tmp/meyve-ekran
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/meyve-ekran';
fs.mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, acik, odul, en] of [['yeni', 3, false, 390], ['odul', 12, true, 390], ['se', 3, false, 320]]) {
    const c = await b.newContext({ viewport: { width: en, height: en === 320 ? 568 : 844 }, deviceScaleFactor: 2 });
    const s = await c.newPage();
    const hatalar = [];
    s.on('pageerror', (e) => hatalar.push('PE ' + e.message));
    s.on('console', (m) => m.type() === 'error' && hatalar.push('CE ' + m.text().slice(0, 200)));
    await s.addInitScript(({ acik, odul }) => {
      let verildi = false;
      globalThis.__denemeDavet = async (yol, g) => {
        window.__davetIstek = (window.__davetIstek || []).concat([yol + ' ' + JSON.stringify(g)]);
        if (yol === '/davet/bagla') return g.kod === 'ABC234' ? { tamam: true } : { hata: 'kod' };
        const oduller = odul && !verildi ? [{ no: 1, dk: 120, neden: 'davet' }] : [];
        verildi = true;
        return { tamam: true, kod: 'K7PQ2M', adres: 'https://prism-orchard.tiryakimurat5555.workers.dev/d/K7PQ2M', davetEdilen: odul ? 2 : 0, kazanilan: odul ? 1 : 0, bagli: null, oduller };
      };
      localStorage.setItem('meyve-ayar-v1', JSON.stringify({ dil: 'tr' }));
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik, yildiz: { 1: 3 }, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 } }));
    }, { acik, odul });
    await s.goto('file://' + W + '/index.html');
    await s.waitForTimeout(6000);
    await s.screenshot({ path: `${O}/davet-ana-${ad}.png` });
    const ilk = await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')).filter((x) => /Davet|davet/.test(x)));
    if (odul) {
      // ödül kartı ana ekranda kendiliğinden açılmalı
      await s.screenshot({ path: `${O}/davet-odul-karti.png` });
      await s.locator('[aria-label="Tamam"]').first().click({ force: true });
      await s.waitForTimeout(400);
    }
    const can = await s.evaluate(() => JSON.parse(localStorage.getItem('meyve-ilerleme-v1')).can);
    await s.locator('[aria-label="Arkadaşını davet et"]').first().click({ force: true });
    await s.waitForTimeout(800);
    await s.screenshot({ path: `${O}/davet-panel-${ad}.png` });
    const panel = await s.$$eval('[aria-label]', (e) => e.map((x) => x.getAttribute('aria-label')));
    await s.locator('[aria-label="Davet et"]').first().click({ force: true });
    await s.waitForTimeout(300);
    const pay = await s.evaluate(() => window.__paylasim && window.__paylasim.message);
    let kodSonuc = '';
    if (acik <= 10) {
      await s.locator('[aria-label^="Davet kodun var mı"]').first().click({ force: true });
      await s.waitForTimeout(300);
      const g = s.locator('[aria-label="Arkadaşının davet kodu"]').first();
      await g.fill('XXXXXX');
      await s.locator('[aria-label="Kodu gönder"]').first().click({ force: true });
      await s.waitForTimeout(400);
      await s.screenshot({ path: `${O}/davet-kod-hata-${ad}.png` });
      await g.fill('prism-abc234');
      await s.locator('[aria-label="Kodu gönder"]').first().click({ force: true });
      await s.waitForTimeout(400);
      await s.screenshot({ path: `${O}/davet-kod-tamam-${ad}.png` });
      kodSonuc = (await s.$$eval('div', (e) => e.map((x) => x.textContent).filter((x) => /kabul edildi|bulunamadı/.test(x)).slice(-1))).join('');
    }
    console.log(ad.toUpperCase(), '| ana:', ilk.join(' / '), '| can:', JSON.stringify(can), '| panel:', panel.filter((x) => /Davet|davet|Kapat|kod/i.test(x)).join(' / '),
      '| paylaşım:', (pay || '').slice(0, 90), '| kod:', kodSonuc.slice(0, 80), '| istekler:', (await s.evaluate(() => (window.__davetIstek || []).length)), '| hatalar:', hatalar.length ? hatalar.join(' ; ') : 'yok');
    await c.close();
  }
  await b.close();
})();
