// "3D bahçe" düğmesi yalnız deneyen kodlu telefonda mı: node bahce-dugme-dene.cjs <web> <çıkış>
const { chromium } = require('playwright'); const [, , W, O] = process.argv; require('fs').mkdirSync(O, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const [ad, kod, w, h] of [['murat', '7G23BH', 390, 844], ['murat_se', '7G23BH', 375, 667], ['baska', 'ABCDEF', 390, 844]]) {
    const s = await (await b.newContext({ viewport: { width: w, height: h }, locale: 'tr-TR' })).newPage();
    s.on('pageerror', (e) => console.log('HATA', e.message));
    await s.addInitScript((kod) => {
      globalThis.__denemeDavet = async () => ({ kod, adres: 'x', davetEdilen: 0, kazanilan: 0, oduller: [] });
      window.open = (a) => { globalThis.__acilan = a; };
      localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: 41, yildiz: { 1: 3, 2: 2 }, enIyi: {}, guc: { cekic: 5, karistir: 1, hamle: 2 }, gunluk: {}, bolumOdul: {} }));
      localStorage.setItem('meyve-davet-v1', JSON.stringify({ kod, adres: 'x' }));
    }, kod);
    await s.goto('file://' + W + '/index.html'); await s.waitForTimeout(8000);
    const d = s.getByLabel('3D bahçe, deneme'); console.log(ad, 'düğme', await d.count());
    await s.screenshot({ path: `${O}/${ad}.png` });
    await s.context().close();
  }
  await b.close();
})();
