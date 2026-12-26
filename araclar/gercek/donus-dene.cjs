// Oyuna dönünce süs hareketleri kaldığı yerden sürüyor mu + biten güçlendirici. node donus-dene.cjs <çıktı.jpg>
const o = require('./ortak.cjs');
(async () => {
  const k = o.il(47); k.guc = { ...(k.guc || {}), cekic: 3, karistir: 0, hamle: 8 };
  const s = await o.ac('iphone', k, { olcek: 3 }); await s.bas('Oyna', 2600); await s.bas('Başla', 3000);
  const yer = () => s.evaluate(() => [...document.querySelectorAll('img')].filter((i) => /kelebek/.test(i.src) || i.width === 32).map((i) => Math.round(i.getBoundingClientRect().left)).slice(0, 4).join(','));
  for (let i = 0; i < 4; i++) { console.log('önce', await yer()); await s.waitForTimeout(400); }
  await s.evaluate(() => { __appDurum('background'); __appDurum('active'); });
  for (let i = 0; i < 4; i++) { console.log('dönüş', await yer()); await s.waitForTimeout(400); }
  await s.screenshot({ path: process.argv[2], type: 'jpeg', quality: 90 }); console.log('hata', s.hata); await o.kapat();
})();
