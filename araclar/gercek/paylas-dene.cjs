// Sonucu resimli paylaşma kartı. node paylas-dene.cjs <çıktı> <cihaz> <dil>  (NO=30, KODSUZ=1)
const o = require('./ortak.cjs'); const [, , O, C = 'iphone', DIL = 'tr-TR'] = process.argv; require('fs').mkdirSync(O, { recursive: true });
(async () => {
  const s = await o.ac(C, o.il(Number(process.env.NO || 30)), { dil: DIL, kurulum: 'globalThis.__denemeResim = "dur";' + (process.env.KODSUZ ? 'globalThis.__denemeDavet = async () => ({});' : '') });
  await s.bas('Oyna', 2600); await s.bas('Başla', 3600); await s.locator('text=/Bot:/').first().evaluate((x) => { const p = x.closest('[aria-label]') || x; for (const t of ['mousedown', 'mouseup', 'click']) p.dispatchEvent(new MouseEvent(t, { bubbles: true })); });
  for (let i = 0; i < 1500; i++) { if (await s.bas('Sonucu paylaş', 0)) break; await s.bas('Hedef tamam!', 0); await s.waitForTimeout(100); }
  await s.waitForTimeout(1500); await s.screenshot({ path: `${O}/paylas_${C}_${DIL}_${process.env.NO || 30}.jpg`, type: 'jpeg', quality: 88 });
 console.log(C, DIL, 'hata', s.hata); await o.kapat();
})();
