// HEDEF KIVAMI ayarı (20 Aralık 2026): her seviyeye (51+) gerçek oyun kıvamında hamle (oyun/kivam.js kivamHamle) verir ve
// zorluk hedefini (oyun/zorluk.js hedefOran) hamleyi kısarak değil, tahtaya simetrik EK ENGEL koyarak tutturur.
// Seviye başına: M = kıvam hamlesi; şimdiki hamle zaten ≥ M ise dokunulmaz.
//   1) Ek engelsiz, M hamlede bot oranı hedefin altındaysa: hedefi aşmayan en çok hamle (şimdiki ile M arası).
//   2) Değilse: M hamlede hedefe inen EN AZ ek engel çifti (ikili arama, tavan: tahtanın yarısı serbest kalsın).
//   3) Tavanda bile kolaysa: tavan engelle hamle aşağı doğru aranır (en az 8).
// Son durumda bot oranı %20'nin altına düşmüşse (kurulamaz/oynanamaz) seviyeye dokunulmaz.
// Kullanım: PARCA=0/150 ILK=51 SON=12800 bun araclar/kivam.mjs > z0.json  (çıktı {no: [hamle, y2, y3, harf, çift, eskiHamle, eski%, yeni%]})
//           bun araclar/kivam.mjs uygula araclar/kivam/*.json
import fs from 'node:fs';
import path from 'node:path';
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { hedefOran, zorMu } from '../oyun/zorluk.js';
import { kivamHamle, kivamHarfi, kivamTavan, kivamUygula } from '../oyun/kivam.js';
import { botOyna, tohumAyarla, yildizEsikleri } from './bot.mjs';

const KOK = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const CIFT = path.join(KOK, 'oyun', 'ciftBolumleri.js');
const ELLE = path.join(KOK, 'oyun', 'seviyeler.js');
const OYUN = Number(process.env.OYUN || 10);
const TOHUMLAR = [11, 23, 37];
const ILK = Number(process.env.ILK || 51);
const SON = Number(process.env.SON || 12800);
const SURE = Number(process.env.SURE_DK || 0) * 60000;
const PAY = 0.03;

function dene(sv, hamle) {
  const s = { ...sv, hamle };
  M.turSayisiAyarla(s.tur);
  let gecen = 0;
  const puanlar = [];
  try {
    for (const t of TOHUMLAR) {
      tohumAyarla(t);
      const r = botOyna(s, OYUN);
      gecen += r.gecen;
      puanlar.push(...r.puanlar);
    }
  } catch (e) {
    return { oran: -1, puanlar: [] }; // tahta kurulamadı ya da oynanamadı
  }
  puanlar.sort((a, b) => a - b);
  return { oran: gecen / (OYUN * TOHUMLAR.length), puanlar };
}

// f artan; hedefi aşmayan (oran ≤ sinir) EN BÜYÜK x ∈ [lo, hi]. lo da aşıyorsa lo döner.
function enBuyuk(lo, hi, f, sinir) {
  let iyi = null;
  while (lo <= hi) {
    const m = Math.floor((lo + hi) / 2);
    const r = f(m);
    if (r.oran >= 0 && r.oran <= sinir) {
      iyi = [m, r];
      lo = m + 1;
    } else hi = m - 1;
  }
  return iyi;
}

function ayarla(no) {
  const ham = K.seviyeAl(no);
  if (!ham || ham.kivam) return null;
  const zor = zorMu(no);
  const hedef = hedefOran(no);
  const sinir = hedef + PAY;
  const Mh = kivamHamle(no, zor);
  const h0 = ham.hamle;
  if (h0 >= Mh) return null;
  const harf = kivamHarfi(ham);
  const tavan = kivamTavan(ham);
  const sev = (n) => (n ? kivamUygula(ham, [harf, n]) : ham);
  const eski = dene(ham, h0);
  let son;
  const r0 = dene(ham, Mh);
  if (r0.oran >= 0 && r0.oran <= sinir) {
    // 1) ek engel gerekmez: hamleyi M'ye doğru aç
    const b = enBuyuk(h0, Mh, (h) => dene(ham, h), sinir) || [Mh, r0];
    son = { h: b[0], n: 0, r: b[1] };
  } else {
    // 2) M hamlede hedefe inen en az ek engel
    let lo = 1;
    let hi = tavan;
    let bul = null;
    while (lo <= hi) {
      const m = Math.floor((lo + hi) / 2);
      const r = dene(sev(m), Mh);
      if (r.oran >= 0 && r.oran <= sinir) {
        bul = { h: Mh, n: m, r };
        hi = m - 1;
      } else if (r.oran < 0) hi = m - 1;
      else lo = m + 1;
    }
    if (bul) son = bul;
    else if (tavan > 0) {
      // 3) tavan engelle de kolay: hamleyi aşağı ara
      const sv = sev(tavan);
      const b = enBuyuk(8, Mh, (h) => dene(sv, h), sinir);
      son = b ? { h: b[0], n: tavan, r: b[1] } : { h: 8, n: tavan, r: dene(sv, 8) };
    } else {
      const b = enBuyuk(8, Mh, (h) => dene(ham, h), sinir);
      son = b ? { h: b[0], n: 0, r: b[1] } : null;
    }
  }
  // Engel adımı hedefin çok altına düşürdüyse (çift adımı kaba): biraz hamle ekleyerek hedefe yaklaş (en çok +4)
  if (son && son.n > 0 && son.r.oran >= 0 && son.r.oran < hedef - 0.08) {
    const sv = sev(son.n);
    const b = enBuyuk(son.h + 1, son.h + 4, (h) => dene(sv, h), sinir);
    if (b) son = { h: b[0], n: son.n, r: b[1] };
  }
  if (!son || son.r.oran < 0.2 || !son.r.puanlar.length) return null;
  if (son.h === h0 && son.n === 0) return null;
  const [y2, y3] = yildizEsikleri(son.r.puanlar);
  return [son.h, y2, y3, harf, son.n, h0, Math.round(eski.oran * 100), Math.round(son.r.oran * 100)];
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
      process.stderr.write(`${no}${zorMu(no) ? ' (zor)' : ''}: hamle ${s[5]}→${s[0]}, +${s[4] * 2} ${s[3]}, %${s[6]}→%${s[7]}\n`);
    }
    if (++n % 25 === 0) process.stderr.write(`${n}/${nolar.length} (${Math.round((Date.now() - bas) / 1000)} sn)\n`);
  }
  M.seviyeKur(null);
  console.log(JSON.stringify(sonuc));
}

function uygula(dosyalar) {
  const ek = Object.assign({}, ...dosyalar.map((f) => JSON.parse(fs.readFileSync(f, 'utf8') || '{}')));
  let satirlar = fs.readFileSync(CIFT, 'utf8').split('\n');
  let cift = 0;
  for (let k = 0; k < satirlar.length; k++) {
    const m = satirlar[k].match(/^  (\{.*\}), (\/\/.*)$/);
    if (!m) continue;
    const b = JSON.parse(m[1]);
    let d = false;
    b.s.forEach((x, i) => {
      const e = ek[(b.bolum - 1) * 10 + 1 + i];
      if (!e) return;
      x[2] = e[0];
      x[3] = e[1];
      x[4] = e[2];
      x.length = 6;
      if (e[4]) x.push([e[3], e[4]]);
      d = true;
      cift++;
    });
    if (d) satirlar[k] = `  ${JSON.stringify(b)}, ${m[2]}`;
  }
  fs.writeFileSync(CIFT, satirlar.join('\n'));
  satirlar = fs.readFileSync(ELLE, 'utf8').split('\n');
  let elle = 0;
  for (let k = 0; k < satirlar.length; k++) {
    const m = satirlar[k].match(/^  \{ no: (\d+), hamle: \d+,/);
    if (!m || !ek[m[1]]) continue;
    const e = ek[m[1]];
    let s = satirlar[k].replace(/ kivam: \['.', \d+\],/, '');
    s = s.replace(/hamle: \d+,/, `hamle: ${e[0]},${e[4] ? ` kivam: ['${e[3]}', ${e[4]}],` : ''}`).replace(/yildiz: \[\d+, \d+\]/, `yildiz: [${e[1]}, ${e[2]}]`);
    satirlar[k] = s;
    elle++;
  }
  fs.writeFileSync(ELLE, satirlar.join('\n'));
  console.log(`${cift} çift + ${elle} elle seviye güncellendi (${Object.keys(ek).length} kayıt).`);
}

const [komut, ...geri] = process.argv.slice(2);
if (komut === 'uygula') uygula(geri);
else await olc();
