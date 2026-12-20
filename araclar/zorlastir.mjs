// ZORLAŞTIRMA (20 Aralık 2026): 51. seviyeden sonra her seviyenin hamlesini oyun/zorluk.js hedefOran'a göre botla yeniden ayarlar.
// Yalnız ZORLAŞTIRIR: botun geçme oranı hedefin üstündeyse, oranı hedefin altına düşürmeyen EN AZ hamle ikili aramayla bulunur.
// Hamle özgünün %55'inin ve 10'un altına inmez. Zaten hedefin altındaysa dokunulmaz (oran TABAN'ın altındaysa 2'şer hamle eklenir, en çok +10). Yıldız eşikleri yeni hamleye göre yeniden hesaplanır.
// Kullanım: PARCA=0/120 bun araclar/zorlastir.mjs > /tmp/z0.json   (çıktı {no: [hamle, 2★, 3★, eskiHamle, eskiOran, yeniOran]})
//           ILK=51 SON=12800 ile aralık; OYUN (tohum başına oyun, varsayılan 10, 3 tohum)
//           bun araclar/zorlastir.mjs uygula /tmp/z*.json   (oyun/seviyeler.js ve oyun/ciftBolumleri.js'e yazar)
import fs from 'node:fs';
import path from 'node:path';
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { hedefOran, zorMu } from '../oyun/zorluk.js';
import { botOyna, tohumAyarla, yildizEsikleri } from './bot.mjs';

const KOK = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const CIFT = path.join(KOK, 'oyun', 'ciftBolumleri.js');
const ELLE = path.join(KOK, 'oyun', 'seviyeler.js');
const OYUN = Number(process.env.OYUN || 10);
const TOHUMLAR = [11, 23, 37];
const ILK = Number(process.env.ILK || 51);
const SON = Number(process.env.SON || 12800);
const SURE = Number(process.env.SURE_DK || 0) * 60000;

function dene(sv, hamle) {
  const s = { ...sv, hamle };
  M.turSayisiAyarla(s.tur);
  let gecen = 0;
  const puanlar = [];
  for (const t of TOHUMLAR) {
    tohumAyarla(t);
    const r = botOyna(s, OYUN);
    gecen += r.gecen;
    puanlar.push(...r.puanlar);
  }
  puanlar.sort((a, b) => a - b);
  return { oran: gecen / (OYUN * TOHUMLAR.length), puanlar };
}

function ayarla(no) {
  const sv = K.seviyeAl(no);
  if (!sv) return null;
  const hedef = hedefOran(no);
  const taban = zorMu(no) ? 0.35 : 0.55;
  const h0 = sv.hamle;
  const r0 = dene(sv, h0);
  let hamle = h0;
  let r = r0;
  if (r0.oran >= hedef) {
    // İkili arama: hi her zaman hedefi tutar
    let hi = h0;
    let hiR = r0;
    // Taban: özgün hamlenin %55'i ve en az 10 hamle (çok kısa seviyeler oyuncuya cimri gelir)
    let lo = Math.min(h0, Math.max(10, Math.ceil(h0 * 0.55))) - 1;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      const m = dene(sv, mid);
      if (m.oran >= hedef) {
        hi = mid;
        hiR = m;
      } else lo = mid;
    }
    hamle = hi;
    r = hiR;
  } else if (r0.oran < taban) {
    while (r.oran < taban && hamle < h0 + 10) {
      hamle += 2;
      r = dene(sv, hamle);
    }
  }
  if (hamle === h0) return null;
  const [y2, y3] = yildizEsikleri(r.puanlar);
  return [hamle, y2, y3, h0, Math.round(r0.oran * 100), Math.round(r.oran * 100)];
}

async function olc() {
  const [parca, toplam] = (process.env.PARCA || '0/1').split('/').map(Number);
  const nolar = [];
  for (let no = ILK; no <= SON; no++) if (K.seviyeVarMi(no) && no % toplam === parca) nolar.push(no);
  const sonuc = {};
  const bas = Date.now();
  let n = 0;
  for (const no of nolar) {
    if (SURE && Date.now() - bas > SURE) {
      process.stderr.write(`süre doldu: ${n}/${nolar.length}\n`);
      break;
    }
    const s = ayarla(no);
    if (s) {
      sonuc[no] = s;
      process.stderr.write(`${no}${zorMu(no) ? ' (zor)' : ''}: hamle ${s[3]}→${s[0]}, %${s[4]}→%${s[5]}\n`);
    }
    if (++n % 25 === 0) process.stderr.write(`${n}/${nolar.length} (${Math.round((Date.now() - bas) / 1000)} sn)\n`);
  }
  M.seviyeKur(null);
  console.log(JSON.stringify(sonuc));
}

function uygula(dosyalar) {
  const ek = Object.assign({}, ...dosyalar.map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))));
  // Çift bölümleri
  let satirlar = fs.readFileSync(CIFT, 'utf8').split('\n');
  let cift = 0;
  for (let k = 0; k < satirlar.length; k++) {
    const m = satirlar[k].match(/^  (\{.*\}), (\/\/.*)$/);
    if (!m) continue;
    const b = JSON.parse(m[1]);
    let d = false;
    b.s.forEach((x, i) => {
      const e = ek[(b.bolum - 1) * 10 + 1 + i];
      if (e) {
        x[2] = e[0];
        x[3] = e[1];
        x[4] = e[2];
        d = true;
        cift++;
      }
    });
    if (d) satirlar[k] = `  ${JSON.stringify(b)}, ${m[2]}`;
  }
  fs.writeFileSync(CIFT, satirlar.join('\n'));
  // Elle seviyeler (tek satırlık { no: N, hamle: X, ..., yildiz: [a, b], ... })
  satirlar = fs.readFileSync(ELLE, 'utf8').split('\n');
  let elle = 0;
  for (let k = 0; k < satirlar.length; k++) {
    const m = satirlar[k].match(/^  \{ no: (\d+), hamle: \d+,/);
    if (!m || !ek[m[1]]) continue;
    const e = ek[m[1]];
    satirlar[k] = satirlar[k].replace(/hamle: \d+,/, `hamle: ${e[0]},`).replace(/yildiz: \[\d+, \d+\]/, `yildiz: [${e[1]}, ${e[2]}]`);
    elle++;
  }
  fs.writeFileSync(ELLE, satirlar.join('\n'));
  console.log(`${cift} çift + ${elle} elle seviye güncellendi (${Object.keys(ek).length} kayıt).`);
}

const [komut, ...geri] = process.argv.slice(2);
if (komut === 'uygula') uygula(geri);
else await olc();
