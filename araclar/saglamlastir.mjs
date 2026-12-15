// SAĞLAMLAŞTIRMA: üretimde tek tohumla sınıra yakın ayarlanmış çift seviyelerini (tarif oranı ≤ SINIR, varsayılan %74) başka tohumlarla
// yeniden ölçer. %65'in altında kalanlara %70'e çıkana dek 2'şer hamle ekler (en çok +10), yıldız eşiklerini yeni hamleye göre yeniden hesaplar.
// Kullanım: PARCA=0/2 bun araclar/saglamlastir.mjs > /tmp/s0.json   (paralel parçalar; çıktı {seviyeNo: [hamle, 2★, 3★, eskiOran, yeniOran]})
//           bun araclar/saglamlastir.mjs uygula /tmp/s0.json /tmp/s1.json   (oyun/ciftBolumleri.js'e yazar)
import fs from 'node:fs';
import path from 'node:path';
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { botOyna, tohumAyarla, yildizEsikleri } from './bot.mjs';

const KOK = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const DOSYA = path.join(KOK, 'oyun', 'ciftBolumleri.js');
const SINIR = Number(process.env.SINIR || 74);
const OYUN = Number(process.env.OYUN || 20); // tohum başına
const TOHUMLAR = [11, 23];

async function olc() {
  const { CIFT_BOLUMLERI: C } = await import(DOSYA);
  const [parca, toplam] = (process.env.PARCA || '0/1').split('/').map(Number);
  const T = {};
  const tarif = (c) => (T[c] ||= JSON.parse(fs.readFileSync(path.join(KOK, 'araclar', 'cift', 'tarifler', `${c[0]}-${c[1]}.json`), 'utf8')));
  const isler = [];
  for (const b of C) b.s.forEach((x, i) => {
    const o = tarif(b.cift || b.ciftler[i]).seviyeler[i].oran;
    if (o <= SINIR) isler.push({ no: (b.bolum - 1) * 10 + 1 + i, o });
  });
  const benim = isler.filter((_, i) => i % toplam === parca);
  const sonuc = {};
  const dene = (sv, hamle) => {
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
  };
  let n = 0;
  for (const { no, o } of benim) {
    const sv = K.seviyeAl(no);
    let r = dene(sv, sv.hamle);
    if (r.oran < 0.65) {
      let hamle = sv.hamle;
      while (r.oran < 0.7 && hamle < sv.hamle + 10) {
        hamle += 2;
        r = dene(sv, hamle);
      }
      const [y2, y3] = yildizEsikleri(r.puanlar);
      sonuc[no] = [hamle, y2, y3, o, Math.round(r.oran * 100)];
      process.stderr.write(`${no}: %${o} → hamle ${sv.hamle}→${hamle}, %${Math.round(r.oran * 100)}\n`);
    }
    if (++n % 50 === 0) process.stderr.write(`${n}/${benim.length}\n`);
  }
  M.seviyeKur(null);
  console.log(JSON.stringify(sonuc));
}

async function uygula(dosyalar) {
  const ek = Object.assign({}, ...dosyalar.map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))));
  let metin = fs.readFileSync(DOSYA, 'utf8');
  const satirlar = metin.split('\n');
  let degisen = 0;
  for (let k = 0; k < satirlar.length; k++) {
    const m = satirlar[k].match(/^  (\{.*\}), (\/\/.*)$/);
    if (!m) continue;
    const b = JSON.parse(m[1]);
    let d = false;
    b.s.forEach((x, i) => {
      const no = (b.bolum - 1) * 10 + 1 + i;
      if (ek[no]) {
        x[2] = ek[no][0];
        x[3] = ek[no][1];
        x[4] = ek[no][2];
        d = true;
        degisen++;
      }
    });
    if (d) satirlar[k] = `  ${JSON.stringify(b)}, ${m[2]}`;
  }
  fs.writeFileSync(DOSYA, satirlar.join('\n'));
  console.log(`${degisen} seviyenin hamlesi/yıldızı güncellendi (${Object.keys(ek).length} kayıt).`);
}

const [komut, ...geri] = process.argv.slice(2);
if (komut === 'uygula') await uygula(geri);
else await olc();
