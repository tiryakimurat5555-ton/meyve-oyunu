// Kazanma serisi / seviye öncesi güçlendirici DENGE ölçümü (20 Aralık 2026).
// Örnek seviyelerde bot geçme oranını başlangıç özel meyvesiz ve çeşitli başlangıç listeleriyle karşılaştırır.
// Kullanım: PARCA=0/2 ADIM=97 bun araclar/seri-olc.mjs > s0.json ; bun araclar/seri-olc.mjs ozet s0.json s1.json
import fs from 'node:fs';
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { zorMu } from '../oyun/zorluk.js';
import { botOyna, tohumAyarla } from './bot.mjs';

export const CESIT = {
  yok: [],
  c1: ['cizgili'],
  c2: ['cizgili', 'cizgili'],
  c2b: ['cizgili', 'cizgili', 'bomba'],
  b1: ['bomba'],
  cb: ['cizgili', 'bomba'],
  c2b_cb: ['cizgili', 'cizgili', 'bomba', 'cizgili', 'bomba'],
};
if (process.argv[2] === 'ozet') {
  const t = {};
  for (const f of process.argv.slice(3)) Object.assign(t, JSON.parse(fs.readFileSync(f, 'utf8')));
  const gr = { 'normal 21-50': [], 'normal 51-300': [], 'normal 300+': [], zor: [] };
  for (const [no, v] of Object.entries(t)) {
    const n = +no;
    const g = v.zor ? 'zor' : n <= 50 ? 'normal 21-50' : n <= 300 ? 'normal 51-300' : 'normal 300+';
    gr[g].push(v);
  }
  for (const [g, l] of Object.entries(gr)) {
    if (!l.length) continue;
    const s = Object.keys(CESIT).map((k) => `${k} %${Math.round((100 * l.reduce((a, v) => a + v[k], 0)) / l.length)}`);
    console.log(`${g} (${l.length}): ${s.join('  ')}`);
  }
  process.exit(0);
}
const [pi, pn] = (process.env.PARCA || '0/1').split('/').map(Number);
const ADIM = Number(process.env.ADIM || 97);
const OYUN = Number(process.env.OYUN || 10);
const TOHUMLAR = [5, 17];
const nolar = [];
for (let n = 23; n <= 50; n += 9) nolar.push(n);
for (let n = 51; n <= K.seviyeSayisi(); n += ADIM) nolar.push(n);
for (let n = 58; n <= K.seviyeSayisi(); n += ADIM * 2) nolar.push(n); // bölümün 8. seviyesi: zor
const sonuc = {};
nolar.filter((_, i) => i % pn === pi).forEach((no) => {
  const sv = K.seviyeAl(no);
  if (!sv) return;
  const v = { zor: zorMu(no) };
  for (const [k, l] of Object.entries(CESIT)) {
    M.turSayisiAyarla(sv.tur);
    let g = 0;
    try {
      for (const tt of TOHUMLAR) {
        tohumAyarla(tt);
        g += botOyna(sv, OYUN, 30, l).gecen;
      }
    } catch (e) {
      g = NaN;
    }
    v[k] = g / (OYUN * TOHUMLAR.length);
  }
  sonuc[no] = v;
  process.stderr.write(`${no} ${JSON.stringify(v)}\n`);
});
console.log(JSON.stringify(sonuc));
