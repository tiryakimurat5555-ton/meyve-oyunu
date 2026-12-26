// Albüm: kaydırınca üst/alt kenar solar, bakılan kartın "!" işareti kalkar; günlük ödül notu "+3 Hamle" yazar. node album-dene.cjs <çıktı> [cihaz] [dil]
const o = require('./ortak.cjs'), fs = require('fs'); const [, , O, C = 'iphone', DIL = 'tr-TR'] = process.argv; fs.mkdirSync(O, { recursive: true });
(async () => {
  const s = await o.ac(C, o.il(163, { album: 100 }), { dil: DIL, olcek: 2 });
  const c = (ad) => s.screenshot({ path: `${O}/${ad}.jpg`, type: 'jpeg', quality: 85 });
  await s.bas('Meyve albümü', 2000); await s.bas('Saatli meyve', 1500); await s.bas('Kapat', 900); await c('bakildi');
  const kay = (y) => s.evaluate((y) => { for (const e of document.querySelectorAll('*')) if (e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(e).overflowY)) e.scrollTop = y; }, y);
  await kay(250); await s.waitForTimeout(500); await c('orta'); await kay(9999); await s.waitForTimeout(500); await c('son');
  await s.context().close();
  const d = new Date(Date.now() - 864e5), g = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const s2 = await o.ac(C, o.il(48, { gunluk: { son: g, seri: +process.env.SERI || 1 } }), { dil: DIL, olcek: 2 });
  await s2.bas('Günlük ödül', 2000); await s2.bas('Aç,', 2600); await s2.screenshot({ path: `${O}/gunluk.jpg`, type: 'jpeg', quality: 85 });
  console.log('hata', s.hata, s2.hata); await o.kapat();
})();
