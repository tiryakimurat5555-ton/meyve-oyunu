// Seviye kaynağı (tohum sistemi) testi: elle seviyeler aynen gelir; çift bölümü tarifleri seviyeye kurulur, denetlenir ve botla oynanır.
// Kullanım: bun araclar/kaynak-testi.mjs            (oyundaki çift/şenlik bölümleri: kur + denetle + bot 6 oyun)
//           BOT_ILK=4101 (bot yalnız yeni parti)  DENEME=0 (yalnız kur+denetle)  AYRINTI=1 (bölüm bölüm bot oranları)  TARIF_SAYISI=50 (tariflerden deneme bölümleri)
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
const DENEME = Number(process.env.DENEME ?? 6);

// 1) Oyundaki kaynak: elle seviyeler aynı nesne, sayılar tutarlı
const n0 = K.seviyeSayisi();
for (const s of SEVIYELER) if (!s.kivam && K.seviyeAl(s.no) !== s) sorun(`seviye ${s.no} elle seviyeyle aynı değil`);
if (K.seviyeAl(n0 + 1) !== null) sorun('son seviyeden sonrası boş olmalı');
for (let n = 1; n <= n0; n++) if (!K.seviyeVarMi(n)) sorun(`seviye ${n} yok (bölümler arasında boşluk)`);
console.log(`Oyunda ${n0} seviye, ${K.bolumListesi().length} bölüm.`);

// 2) Oyundaki çift/şenlik bölümleri: her seviye kurulur, denetlenir, botla oynanır (DENEME kez)
const elle = SEVIYELER.length;
// BOT_ILK=4101: bot yalnız bu seviyeden sonrasını oynar (kur + denetle hepsine yapılır)
const BOT_ILK = Number(process.env.BOT_ILK || 0);
const BOT_SON = Number(process.env.BOT_SON || Infinity); // paralel çalıştırmak için üst sınır
let say = 0;
for (const b of K.bolumListesi().filter((b) => b.ilk > elle)) {
  const oranlar = [];
  for (const no of K.seviyeNolari(b)) {
    let sv;
    try {
      sv = K.seviyeAl(no);
    } catch (e) {
      sorun(`seviye ${no} kurulamadı: ${e.message}`);
      continue;
    }
    say++;
    if (K.seviyeAl(no) !== sv) sorun(`seviye ${no} her seferinde aynı nesne olmalı`);
    if (sv.no !== no) sorun(`seviye ${no} numarası yanlış`);
    if (no === b.ilk && !sv.tanitim) sorun(`bölüm ${b.ad} ilk seviyesinde tanıtım yok`);
    for (const h of seviyeDenetle(sv)) sorun(`seviye ${no}: ${h}`);
    if (DENEME && no >= BOT_ILK && no <= BOT_SON) {
      M.turSayisiAyarla(sv.tur);
      tohumAyarla(7);
      const g = botOyna(sv, DENEME).gecen;
      oranlar.push(Math.round((g / DENEME) * 100));
      if (g === 0) sorun(`seviye ${no}: bot ${DENEME} denemede hiç geçemedi`);
    }
  }
  if (process.env.AYRINTI) console.log(`${b.ad} (${b.ilk}-${b.son}, sahne ${b.sahne}): bot % ${oranlar.join(' ')}`);
}
console.log(`Oyundaki çift/şenlik seviyeleri: ${say} seviye denendi.`);

// 3) İsteğe bağlı: araclar/cift/tarifler'deki ilk TARIF_SAYISI çift deneme bölümü olarak (111'den)
const TS = Number(process.env.TARIF_SAYISI || 0);
const td = path.join(path.dirname(new URL(import.meta.url).pathname), 'cift', 'tarifler');
const dosyalar = TS && fs.existsSync(td) ? fs.readdirSync(td).filter((f) => f.endsWith('.json')).sort().slice(0, TS) : [];
const ek = dosyalar.map((f, i) => {
  const t = JSON.parse(fs.readFileSync(path.join(td, f), 'utf8'));
  return { bolum: 111 + i, cift: t.cift, s: t.seviyeler.map((x) => [x.a, x.b, x.hamle, x.yildiz[0], x.yildiz[1], x.tur]) };
});
if (ek.length) {
  K.ekBolumleriAyarla(ek);
  if (K.seviyeSayisi() !== 1100 + 10 * ek.length) sorun(`seviye sayısı ${K.seviyeSayisi()}, beklenen ${1100 + 10 * ek.length}`);
  for (const b of ek) for (let i = 0; i < b.s.length; i++) for (const h of seviyeDenetle(K.seviyeAl((b.bolum - 1) * 10 + 1 + i))) sorun(`tarif ${b.cift.join('-')}: ${h}`);
  console.log(`Deneme tarifleri: ${ek.length} çift kuruldu ve denetlendi.`);
}
K.ekBolumleriAyarla(null);
if (K.seviyeSayisi() !== n0) sorun('deneme bölümleri kaldırılınca seviye sayısı geri dönmeli');
M.seviyeKur(null);
console.log(hata ? `${hata} HATA` : 'SEVİYE KAYNAĞI HATASIZ');
