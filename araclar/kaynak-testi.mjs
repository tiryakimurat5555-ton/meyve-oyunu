// Seviye kaynağı (tohum sistemi) testi: elle seviyeler aynen gelir; çift bölümü tarifleri seviyeye kurulur, denetlenir ve botla oynanır.
// Kullanım: bun araclar/kaynak-testi.mjs            (oyundaki ciftBolumleri.js + araclar/cift/tarifler'deki bütün çiftler deneme olarak)
//           DENEME=20 bun araclar/kaynak-testi.mjs
import fs from 'node:fs';
import path from 'node:path';
import * as M from '../oyun/mantik.js';
import { SEVIYELER } from '../oyun/seviyeler.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { botOyna, seviyeDenetle, tohumAyarla } from './bot.mjs';

let hata = 0;
const sorun = (m) => {
  hata++;
  console.log('HATA: ' + m);
};
const DENEME = Number(process.env.DENEME || 10);

// 1) Oyundaki kaynak: elle seviyeler aynı nesne, sayılar tutarlı
const n0 = K.seviyeSayisi();
for (const s of SEVIYELER) if (K.seviyeAl(s.no) !== s) sorun(`seviye ${s.no} elle seviyeyle aynı değil`);
if (K.seviyeAl(n0 + 1) !== null) sorun('son seviyeden sonrası boş olmalı');
for (let n = 1; n <= n0; n++) if (!K.seviyeVarMi(n)) sorun(`seviye ${n} yok (bölümler arasında boşluk)`);
console.log(`Oyunda ${n0} seviye, ${K.bolumListesi().length} bölüm.`);

// 2) Bütün üretilmiş tarifler deneme bölümleri olarak (111'den itibaren)
const td = path.join(path.dirname(new URL(import.meta.url).pathname), 'cift', 'tarifler');
const dosyalar = fs.existsSync(td) ? fs.readdirSync(td).filter((f) => f.endsWith('.json')).sort() : [];
const ek = dosyalar.map((f, i) => {
  const t = JSON.parse(fs.readFileSync(path.join(td, f), 'utf8'));
  return { bolum: 111 + i, cift: t.cift, s: t.seviyeler.map((x) => [x.a, x.b, x.hamle, x.yildiz[0], x.yildiz[1], x.tur]), _t: t };
});
K.ekBolumleriAyarla(ek);
if (K.seviyeSayisi() !== 1100 + 10 * ek.length) sorun(`seviye sayısı ${K.seviyeSayisi()}, beklenen ${1100 + 10 * ek.length}`);
for (const b of ek) {
  const bl = K.bolumBul((b.bolum - 1) * 10 + 1);
  let ozet = [];
  b.s.forEach((x, i) => {
    const no = (b.bolum - 1) * 10 + 1 + i;
    let sv;
    try {
      sv = K.seviyeAl(no);
    } catch (e) {
      return sorun(`seviye ${no} kurulamadı: ${e.message}`);
    }
    if (K.seviyeAl(no) !== sv) sorun(`seviye ${no} her seferinde aynı nesne olmalı`);
    if (sv.no !== no || sv.hamle !== x[2] || sv.yildiz[1] !== x[4]) sorun(`seviye ${no} tarifle uyuşmuyor`);
    for (const h of seviyeDenetle(sv)) sorun(`seviye ${no}: ${h}`);
    M.turSayisiAyarla(sv.tur);
    tohumAyarla(7);
    const g = botOyna(sv, DENEME).gecen;
    ozet.push(Math.round((g / DENEME) * 100));
  });
  console.log(`Bölüm ${b.bolum} ${bl.ad} (sahne ${bl.sahne}): bot % ${ozet.join(' ')}`);
}
K.ekBolumleriAyarla(null);
if (K.seviyeSayisi() !== n0) sorun('deneme bölümleri kaldırılınca seviye sayısı geri dönmeli');
M.seviyeKur(null);
console.log(hata ? `${hata} HATA` : 'SEVİYE KAYNAĞI HATASIZ');
