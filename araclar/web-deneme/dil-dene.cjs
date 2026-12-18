// Dil denemesi (18 Aralık 2026): her dilde ana ekran, Ayarlar, Dil seçimi, günlük ödül, harita, seviye kartı (tanıtım),
// tahta ve duraklatma ekranının görüntüsünü alır; ekran okuyucu etiketlerinde Türkçeye özgü harf (ğ ı ş İ) kalmış mı bakar.
// Kullanım: bash araclar/web-deneme/yap.sh /tmp/meyve-web && NODE_PATH=/opt/npm-tools/node_modules node araclar/web-deneme/dil-dene.cjs /tmp/meyve-web /tmp/dil-ekran [diller] [seviye]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const W = path.resolve(process.argv[2] || '/tmp/meyve-web');
const O = process.argv[3] || '/tmp/dil-ekran';
const DILLER = (process.argv[4] || 'tr en es pt de fr').split(' ');
const SEVIYE = Number(process.argv[5] || 241);
fs.mkdirSync(O, { recursive: true });
// Tıklanacak düğmelerin etiketleri (sözlükteki karşılıkları)
const E = {
  tr: { ayar: 'Ayarlar', dil: 'Dil,', kapat: 'Kapat', geri: 'Geri', gunluk: 'Günlük ödül', harita: 'Harita', oyna: 'Oyna, seviye', basla: 'Başla', duraklat: 'Duraklat' },
  en: { ayar: 'Settings', dil: 'Language,', kapat: 'Close', geri: 'Back', gunluk: 'Daily reward', harita: 'Map', oyna: 'Play, level', basla: 'Start', duraklat: 'Pause' },
  es: { ayar: 'Ajustes', dil: 'Idioma,', kapat: 'Cerrar', geri: 'Atrás', gunluk: 'Premio diario', harita: 'Mapa', oyna: 'Jugar, nivel', basla: 'Empezar', duraklat: 'Pausa' },
  pt: { ayar: 'Configurações', dil: 'Idioma,', kapat: 'Fechar', geri: 'Voltar', gunluk: 'Prêmio diário', harita: 'Mapa', oyna: 'Jogar, nível', basla: 'Começar', duraklat: 'Pausar' },
  de: { ayar: 'Einstellungen', dil: 'Sprache,', kapat: 'Schließen', geri: 'Zurück', gunluk: 'Tagesbelohnung', harita: 'Karte', oyna: 'Spielen, Level', basla: "Los geht's", duraklat: 'Pause' },
  fr: { ayar: 'Réglages', dil: 'Langue,', kapat: 'Fermer', geri: 'Retour', gunluk: 'Récompense du jour', harita: 'Carte', oyna: 'Jouer, niveau', basla: 'Commencer', duraklat: 'Pause' },
};

(async () => {
  const b = await chromium.launch();
  let sorun = 0;
  for (const [boyAd, vp] of [['tel', { width: 390, height: 844 }], ['se', { width: 375, height: 667 }]]) {
    for (const dil of DILLER) {
      const e = E[dil];
      const s = await (await b.newContext({ viewport: vp, deviceScaleFactor: 2 })).newPage();
      const h = [];
      s.on('pageerror', (x) => h.push(x.message));
      await s.addInitScript((a) => {
        globalThis.__denemeHesap = true; // Bulut kaydı düğmesi de görünsün (telefondaki kart boyu)
        const d = new Date();
        localStorage.setItem('meyve-ilerleme-v1', JSON.stringify({ acik: a.seviye, yildiz: { 1: 3, 2: 2 }, enIyi: {}, guc: { cekic: 3, karistir: 2, hamle3: 1 }, gunluk: { son: null, seri: 0 } }));
        localStorage.setItem('meyve-ayar-v1', JSON.stringify({ dil: a.dil }));
      }, { dil, seviye: SEVIYE });
      await s.goto('file://' + W + '/index.html');
      await s.waitForTimeout(3600);
      const et = async () => s.$$eval('[aria-label]', (x) => x.map((y) => y.getAttribute('aria-label')));
      const tik = async (bas) => {
        const l = s.locator(`[aria-label^="${bas}"]`).first();
        if (!(await l.count())) { console.log(`  [${dil}] bulunamadı: ${bas}`); sorun++; return false; }
        await l.click({ force: true });
        await s.waitForTimeout(700);
        return true;
      };
      const foto = async (ad) => s.screenshot({ path: `${O}/${boyAd}-${dil}-${ad}.png` });
      const tumEtiket = new Set();
      const topla = async () => (await et()).forEach((x) => tumEtiket.add(x));
      await foto('1ana'); await topla();
      if (await tik(e.ayar)) {
        await foto('2ayar'); await topla();
        if (await tik(e.dil)) { await foto('3dil'); await topla(); await tik(e.geri); }
        await tik(e.kapat);
      }
      if (boyAd === 'tel') {
        if (await tik(e.gunluk)) { await foto('4gunluk'); await topla(); await tik(e.geri); }
        if (await tik(e.harita + ',')) { await s.waitForTimeout(800); await foto('5harita'); await topla(); await tik(e.geri); }
      }
      if (await tik(e.oyna)) {
        await s.waitForTimeout(600);
        await foto('6kart'); await topla();
        if (await tik(e.basla)) {
          await s.waitForTimeout(1500);
          await foto('7tahta'); await topla();
          if (await tik(e.duraklat)) { await foto('8durak'); await topla(); }
        }
      }
      const tr = [...tumEtiket].filter((x) => dil !== 'tr' && /[ğışİĞŞ]/.test(x) && !/Türkçe/.test(x));
      console.log(`${boyAd} ${dil}: ${tumEtiket.size} etiket, Türkçe kalan ${tr.length}${h.length ? ', SAYFA HATASI: ' + [...new Set(h)].slice(0, 3).join(' / ') : ''}`);
      tr.slice(0, 12).forEach((x) => console.log('   ', x.slice(0, 140)));
      if (boyAd === 'tel') fs.writeFileSync(`${O}/etiket-${dil}.txt`, [...tumEtiket].join('\n'));
      sorun += tr.length + h.length;
      await s.context().close();
    }
  }
  await b.close();
  console.log(sorun ? `SORUN: ${sorun}` : 'TAMAM');
})();
