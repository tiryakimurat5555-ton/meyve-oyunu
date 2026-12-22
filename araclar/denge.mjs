// DENGE AYARI (22 Aralık 2026, Murat "İkisini de yap"): eski ölçüm botu düşecek meyveleri önceden görüyordu, oranlar iyimserdi.
// Adil botla (bot.mjs egriOlc) her seviyenin "hamle → geçme oranı" eğrisi tek ölçümde çıkar; hamle hedefe göre seçilir.
// 51+: hedef oyun/zorluk.js hedefOran. Hedefe ±PAY yakınsa hamle değişmez (yıldızlar yine yenilenir). Hamle tavanında bile çok zorsa
//      ek engel (kıvam) yarıya, sonra sıfıra iner.
// 1-50: yalnız KOLAYLAŞIR: 1-10 %95, 11-20 %90, 21-50 %87; puan hedeflilerde önce en çok +4 hamle, sonra puan hedefi iner.
// Kullanım: PARCA=0/72 ILK=51 SON=12800 bun araclar/denge.mjs > z0.json   ({no: {h, y:[2★,3★], k:[harf,çift]|0, g?:puan hedefi, e:[eskiHamle, eski%, yeni%, hedef%]}})
//           bun araclar/denge.mjs uygula araclar/denge/*.json
import fs from 'node:fs';
import path from 'node:path';
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { hedefOran, zorMu } from '../oyun/zorluk.js';
import { kivamUygula } from '../oyun/kivam.js';
import { egriOlc, egriOran, egriPuanlar, tohumAyarla, yildizEsikleri } from './bot.mjs';

const KOK = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const CIFT = path.join(KOK, 'oyun', 'ciftBolumleri.js');
const ELLE = path.join(KOK, 'oyun', 'seviyeler.js');
const OYUN = Number(process.env.OYUN || 40);
const ADIL_K = Number(process.env.ADIL || 3);
const TOHUM = Number(process.env.TOHUM || 11);
const PAY = 0.07;
const y100 = (x) => Math.round(x * 100);

function olcum(sv, tavan, no) {
  tohumAyarla(TOHUM * 7919 + no);
  M.turSayisiAyarla(sv.tur);
  return egriOlc(sv, OYUN, tavan, ADIL_K);
}
const ilkHamle = (e, lo, hi, hedef) => {
  for (let h = lo; h <= hi; h++) if (egriOran(e, h) >= hedef) return h;
  return null;
};
function yildizlar(e, h, enAz = 0) {
  let [a, b] = yildizEsikleri(egriPuanlar(e, h));
  a = Math.max(a, enAz);
  b = Math.min(Math.max(b, a + 500), Math.max(a * 2, a + 500)); // dev zincirli seviyelerde 3★ ulaşılmaz olmasın
  return [a, Math.round(b / 250) * 250];
}

function ilkElli(no, sv) {
  const hedef = no <= 10 ? 0.95 : no <= 20 ? 0.9 : 0.87;
  const h0 = sv.hamle;
  if (sv.hedef.puan) {
    // Bütün oyunlar puan hedefi olmadan sonuna dek oynanır; hamle başına puanlardan yeni hedef çıkar
    const e = olcum({ ...sv, hedef: { puan: 1e9 } }, h0 + 4, no);
    const oran = (h, g) => e.filter((x) => (x.puanlar[Math.min(h, x.puanlar.length - 1)] || 0) >= g).length / e.length;
    const eski = oran(h0, sv.hedef.puan);
    let h = h0;
    let g = sv.hedef.puan;
    while (h < h0 + 4 && oran(h, g) < hedef) h++;
    while (g > 1000 && oran(h, g) < hedef) g -= 250;
    // Yıldızlar: hedefe varınca kalan hamleler şenlikte puana döner
    const son = olcum({ ...sv, hamle: h, hedef: { puan: g } }, h, no);
    return { h, y: yildizlar(son, h, g + 500), k: 0, g, e: [h0, y100(eski), y100(oran(h, g)), y100(hedef)] };
  }
  const e = olcum(sv, h0 + 16, no);
  const p0 = egriOran(e, h0);
  const h = p0 >= hedef - 0.01 ? h0 : ilkHamle(e, h0, h0 + 16, hedef - 0.01) || h0 + 16;
  return { h, y: yildizlar(e, h), k: 0, e: [h0, y100(p0), y100(egriOran(e, h)), y100(hedef)] };
}

function ayarla(no) {
  const sv = K.seviyeAl(no);
  if (!sv) return null;
  if (no <= 50) return ilkElli(no, sv);
  const hedef = hedefOran(no);
  const h0 = sv.hamle;
  const alt = Math.max(8, Math.ceil(h0 * 0.7));
  const ust = Math.min(55, h0 + Math.max(8, Math.round(h0 * 0.45)));
  const tavan = Math.max(h0, ust);
  const kv = sv.kivam && sv.kivam[1] ? sv.kivam : null;
  let e = olcum(sv, tavan, no);
  const p0 = egriOran(e, h0);
  let n = kv ? kv[1] : 0;
  let h = Math.abs(p0 - hedef) <= PAY ? h0 : ilkHamle(e, alt, tavan, hedef);
  if (h == null) {
    h = tavan;
    // Tavan hamlede bile hedefin çok altında: ek engeli azalt
    if (kv && egriOran(e, tavan) < hedef - PAY) {
      const ham = K.seviyeHam(no);
      for (const m of [Math.floor(kv[1] / 2), 0]) {
        const e2 = olcum(m ? kivamUygula(ham, [kv[0], m]) : ham, tavan, no);
        if (egriOran(e2, tavan) < egriOran(e, h)) continue;
        e = e2;
        n = m;
        h = ilkHamle(e, alt, tavan, hedef) || tavan;
        if (egriOran(e, h) >= hedef - PAY) break;
      }
    }
  }
  if (!egriPuanlar(e, h).length) return null;
  return { h, y: yildizlar(e, h, sv.hedef.puan ? sv.hedef.puan + 500 : 0), k: n ? [kv[0], n] : 0, e: [h0, y100(p0), y100(egriOran(e, h)), y100(hedef)] };
}

async function olc() {
  const [parca, toplam] = (process.env.PARCA || '0/1').split('/').map(Number);
  const sadece = process.env.NOLAR ? new Set(process.env.NOLAR.split(',').map(Number)) : null;
  const ILK = Number(process.env.ILK || 1);
  const SON = Number(process.env.SON || 12800);
  const SURE = Number(process.env.SURE_DK || 0) * 60000;
  const bas = Date.now();
  const sonuc = {};
  let n = 0;
  for (let no = ILK; no <= SON; no++) {
    if (sadece ? !sadece.has(no) : no % toplam !== parca) continue;
    if (!K.seviyeVarMi(no)) continue;
    if (SURE && Date.now() - bas > SURE) {
      process.stderr.write(`süre doldu: ${no}\n`);
      break;
    }
    try {
      const s = ayarla(no);
      if (s) {
        sonuc[no] = s;
        process.stderr.write(`${no}${zorMu(no) ? ' (zor)' : ''}: hamle ${s.e[0]}→${s.h}${s.g ? ` puan ${s.g}` : ''} kıvam ${s.k ? s.k.join('') : 0} %${s.e[1]}→%${s.e[2]} (hedef %${s.e[3]}) yıldız ${s.y}\n`);
      } else process.stderr.write(`${no}: hiç geçilemedi\n`);
    } catch (x) {
      process.stderr.write(`${no}: HATA ${x.message}\n`);
    }
    n++;
  }
  process.stderr.write(`bitti ${n} seviye, ${Math.round((Date.now() - bas) / 1000)} sn\n`);
  M.seviyeKur(null);
  console.log(JSON.stringify(sonuc));
}

function uygula(dosyalar) {
  const ek = Object.assign({}, ...dosyalar.map((f) => JSON.parse(fs.readFileSync(f, 'utf8') || '{}')));
  let cift = 0;
  let satirlar = fs.readFileSync(CIFT, 'utf8').split('\n').map((satir) => {
    const m = satir.match(/^  (\{.*\}), (\/\/.*)$/);
    if (!m) return satir;
    const b = JSON.parse(m[1]);
    b.s.forEach((x, i) => {
      const e = ek[(b.bolum - 1) * 10 + 1 + i];
      if (!e) return;
      [x[2], x[3], x[4]] = [e.h, ...e.y];
      x.length = 6;
      if (e.k) x.push(e.k);
      cift++;
    });
    return `  ${JSON.stringify(b)}, ${m[2]}`;
  });
  fs.writeFileSync(CIFT, satirlar.join('\n'));
  let elle = 0;
  satirlar = fs.readFileSync(ELLE, 'utf8').split('\n').map((satir) => {
    const m = satir.match(/^  \{ no: (\d+), hamle: \d+,/);
    const e = m && ek[m[1]];
    if (!e) return satir;
    elle++;
    let s = satir.replace(/ kivam: \['.', \d+\],/, '');
    s = s.replace(/hamle: \d+,/, `hamle: ${e.h},${e.k ? ` kivam: ['${e.k[0]}', ${e.k[1]}],` : ''}`).replace(/yildiz: \[\d+, \d+\]/, `yildiz: [${e.y[0]}, ${e.y[1]}]`);
    if (e.g) s = s.replace(/hedef: \{ puan: \d+ \}/, `hedef: { puan: ${e.g} }`);
    return s;
  });
  fs.writeFileSync(ELLE, satirlar.join('\n'));
  console.log(`${cift} çift + ${elle} elle seviye güncellendi (${Object.keys(ek).length} kayıt).`);
}

const [komut, ...geri] = process.argv.slice(2);
if (komut === 'uygula') uygula(geri);
else await olc();
