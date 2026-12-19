// Çift bölümleri (tohum sistemi) Chromium'da: araclar/cift/tarifler'deki çiftleri 111. bölümden itibaren deneme bölümü olarak yükler,
// her bölümün seçilen seviyelerini ana ekrandaki "Oyna" ile açar, Başla'ya basar, oyunun kendi botunu ("Otomatik oyun") açıp
// oynatır; sayfa hatalarını, hedef etiketlerini ve sonucu yazar, ekran görüntüsü alır.
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/cift-dene.cjs /tmp/meyve-web /tmp/meyve-ekran
//           SEVIYELER=1,10 SURE=40 (her bölümde denenecek sıralar, seviye başına en çok saniye)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/meyve-ekran';
fs.mkdirSync(O, { recursive: true });
const SIRALAR = (process.env.SEVIYELER || '1,10').split(',').map(Number);
const SURE = Number(process.env.SURE || 40);

(async () => {
  // OYUN=1: oyundaki gerçek çift/şenlik bölümleri (ciftBolumleri.js); BOLUMLER=111,120 ile seçilir. Yoksa tarifler deneme bölümü olur.
  const OYUN = !!process.env.OYUN;
  const td = path.resolve(__dirname, '../cift/tarifler');
  const ek = OYUN
    ? (process.env.BOLUMLER || '111,120').split(',').map((n) => ({ bolum: Number(n), s: Array(10).fill(0), ad: 'oyun' }))
    : fs
    .readdirSync(td)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f, i) => {
      const t = JSON.parse(fs.readFileSync(path.join(td, f), 'utf8'));
      return { bolum: 111 + i, cift: t.cift, s: t.seviyeler.map((x) => [x.a, x.b, x.hamle, x.yildiz[0], x.yildiz[1], x.tur]), ad: t.ad };
    });
  const b = await chromium.launch();
  let toplamHata = 0;
  for (const bl of ek)
    for (const sira of SIRALAR) {
      const no = (bl.bolum - 1) * 10 + sira;
      const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
      const s = await c.newPage();
      const hatalar = [];
      s.on('pageerror', (e) => hatalar.push('PE ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
      s.on('console', (m) => m.type() === 'error' && hatalar.push('CE ' + m.text().slice(0, 200)));
      await s.addInitScript(
        (a) => {
          if (!a.oyun) globalThis.__denemeCift = a.ek;
          globalThis.__denemeTahta = { yalnizKanca: true };
          const d = new Date();
          localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: a.no, yildiz: {}, enIyi: {}, guc: { cekic: 2, karistir: 2, hamle3: 2 }, gunluk: { son: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), seri: 1 } }));
          localStorage.setItem('meyve-ayar-v1', JSON.stringify({ dil: 'tr' }));
        },
        { ek, no, oyun: OYUN }
      );
      await s.goto('file://' + W + '/index.html');
      await s.waitForTimeout(3500); // açılış animasyonu (2,8 sn) bitsin
      const etiketler = async (re) => s.$$eval('[aria-label]', (e, r) => e.map((x) => x.getAttribute('aria-label')).filter((x) => new RegExp(r).test(x)), re.source);
      const ana = await etiketler(/^Oyna|Seviye \d+/);
      await s.locator('[aria-label^="Oyna"]').first().click({ force: true });
      await s.waitForTimeout(500);
      const giris = await etiketler(/^Seviye|Hedef|hamle|İki bahçe|Şenlik|bir arada/);
      await s.screenshot({ path: `${O}/c${no}-giris.png` });
      await s.locator('[aria-label="Başla"]').first().click({ force: true });
      await s.waitForTimeout(600);
      const bas = await etiketler(/Hedef|hamle kaldı/);
      await s.screenshot({ path: `${O}/c${no}-tahta.png` });
      await s.locator('[aria-label="Otomatik oyun"]').first().click({ force: true });
      let sonuc = null;
      for (let i = 0; i < SURE * 2; i++) {
        await s.waitForTimeout(500);
        if (await s.locator('[aria-label="Sonraki seviye"], [aria-label="Tekrar dene"]').count()) {
          sonuc = await etiketler(/tamam|Hamleler bitti|doldu|bastı|yıldız/);
          break;
        }
      }
      const son = await etiketler(/Hedef|hamle kaldı/);
      await s.screenshot({ path: `${O}/c${no}-son.png` });
      toplamHata += hatalar.length;
      console.log(`\n== Seviye ${no} (${bl.ad}, ${sira}. seviye)`);
      console.log('  ana ekran:', ana.slice(0, 2).join(' | '));
      console.log('  giriş:', giris.slice(0, 4).join(' | ').slice(0, 330));
      console.log('  başta:', bas.join(' | '));
      console.log('  sonda:', son.join(' | '));
      console.log('  sonuç:', sonuc ? sonuc.slice(0, 2).join(' | ') : `${SURE} sn içinde bitmedi`);
      if (hatalar.length) console.log('  HATALAR:\n   ' + [...new Set(hatalar)].slice(0, 5).join('\n   '));
      await c.close();
    }
  await b.close();
  console.log(toplamHata ? `\n${toplamHata} SAYFA HATASI` : '\nSayfa hatası yok');
})();
