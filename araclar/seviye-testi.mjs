// Seviyeleri özel parçalar ve engellerle, basit "akıllı" bir botla oynatır (hamlelerden hedefe en çok katkı yapanı seçer).
// Amaç: sonsuz döngü/çökme olmadığını, seviyelerin geçilebilirliğini ve yıldız eşiklerini görmek.
// Kullanım: bun araclar/seviye-testi.mjs                 (bütün seviyeler)
//           SEVIYE='{"no":9,"hamle":22}' bun araclar/seviye-testi.mjs   (tek seviye, değiştirilmiş)
//           ARALIK=11-30 bun araclar/seviye-testi.mjs     (aralık)
// Oyun döngüsü ve denetimler araclar/bot.mjs'te (çift üreticisi de onları kullanır).
import * as M from '../oyun/mantik.js';
import { SEVIYELER } from '../oyun/seviyeler.js';
import { botOyna, seviyeDenetle, yildizEsikleri, ortalamaYildiz } from './bot.mjs';

export { oyna } from './bot.mjs';

const degisik = process.env.SEVIYE ? JSON.parse(process.env.SEVIYE) : null;
const aralik = process.env.ARALIK ? process.env.ARALIK.split('-').map(Number) : null;
let DENENECEK = degisik ? [{ ...SEVIYELER.find((s) => s.no === degisik.no), ...degisik }] : SEVIYELER;
if (aralik) DENENECEK = DENENECEK.filter((s) => s.no >= aralik[0] && s.no <= aralik[1]);
const DENEME = Number(process.env.DENEME || (degisik ? 80 : 40));
const ADAY = Number(process.env.BOT_ADAY || 30);

if (process.env.BUZ_KOMSU) M.buzKuraliAyarla(true);
let hata = 0;
for (const sv of DENENECEK) {
  M.turSayisiAyarla(sv.tur);
  for (const h of seviyeDenetle(sv)) {
    hata++;
    console.log(`HATA: seviye ${sv.no} ${h}`);
  }
  const { gecen, puanlar, kayipNeden } = botOyna(sv, DENEME, ADAY);
  const [y2, y3] = yildizEsikleri(puanlar);
  const ort = puanlar.length ? ortalamaYildiz(sv, puanlar, DENEME).toFixed(1) : '0';
  console.log(
    `Seviye ${sv.no}: bot ${gecen}/${DENEME} geçti (%${Math.round((gecen / DENEME) * 100)}), ortalama ${ort} yıldız` +
      (sv.no > 10 ? ` | öneri eşik: 2★ ${y2}, 3★ ${y3}` : '') +
      (Object.keys(kayipNeden).length ? ` | saat kaybı ${kayipNeden.saat}` : '')
  );
}
M.seviyeKur(null);
console.log(hata ? `${hata} HATA` : 'SEVİYE SİMÜLASYONU HATASIZ');
