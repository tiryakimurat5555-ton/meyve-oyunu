// Takılana yardım (+2/+4 hamle) ve yıldız sandığının güçlendirici etkisi: adil botla geçme oranı (23 Aralık 2026)
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { zorMu } from '../oyun/zorluk.js';
import { egriOlc, egriOran, tohumAyarla } from './bot.mjs';
const top = { normal: [], zor: [] };
const [p, n] = (process.env.PARCA || '0/1').split('/').map(Number);
const adet = Number(process.env.ADET || 100);
for (let i = p; i < adet; i += n) {
  const no = 51 + Math.floor((i * 12700) / adet);
  const sv = K.seviyeAl(no);
  tohumAyarla(77 * 7919 + no);
  M.turSayisiAyarla(sv.tur);
  const e = egriOlc(sv, 20, sv.hamle + 4, 3);
  top[zorMu(no) ? 'zor' : 'normal'].push([0, 2, 3, 4].map((k) => egriOran(e, sv.hamle + k)));
}
console.log(JSON.stringify(top));
