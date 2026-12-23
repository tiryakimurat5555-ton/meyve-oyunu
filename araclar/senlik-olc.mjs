// Şenlik ölçümü (23 Aralık 2026): kalan n hamlenin gerçekte kaç puan getirdiği (Oyun.js senlik ile aynı kural), yıldız eşiklerindeki 220 × n varsayımıyla karşılaştırma
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { egriOlc, tohumAyarla, rnd } from './bot.mjs';
const [ilk, son, adet] = (process.env.ARALIK || '51-12800-90').split('-').map(Number);
const N = [0, 1, 2, 3, 5, 8, 11, 15];
const sabit = (t, e, oz, r, c) => t[r][c] > 5 || t[r][c] < 0 || oz[r][c] || !M.serbestMi(e[r][c]);
const top = N.map(() => []);
const son1 = [];
for (let i = 0; i < adet; i++) {
  const no = ilk + Math.floor((i * (son - ilk + 1)) / adet);
  const sv = K.seviyeAl(no);
  tohumAyarla(31 * 7919 + no);
  M.turSayisiAyarla(sv.tur);
  for (const x of egriOlc(sv, 3, sv.hamle + 6, 1, 12)) {
    if (x.gerek === Infinity) continue;
    if (x.gerek <= sv.hamle) son1.push([sv, x, sv.hamle - x.kullan]);
    N.forEach((n, j) => {
      const { t, oz, engel, zemin } = structuredClone(x.son);
      const ek = [];
      for (let k = 0; k < n; k++) {
        const a = [];
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (!sabit(t, engel, oz, r, c)) a.push([r, c]);
        if (!a.length) break;
        const [r, c] = a[Math.floor(rnd() * a.length)];
        oz[r][c] = rnd() < 0.5 ? 'satir' : 'sutun';
      }
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (oz[r][c]) ek.push([r, c]);
      top[j].push(ek.length ? M.zincirCoz(t, oz, engel, zemin, { ek, rnd }).puan : 0);
    });
  }
}
const ort = (a) => a.reduce((p, q) => p + q, 0) / a.length;
console.log(process.env.ARALIK || '51+', top[0].length, 'oyun');
N.forEach((n, j) => { const s = [...top[j]].sort((a, b) => a - b); console.log(n, 'hamle: ort', Math.round(ort(s)), 'orta', s[s.length >> 1], '%25', s[s.length >> 2], '%75', s[(s.length * 3) >> 2], 'varsayım', n * 220); });
// Yıldız dağılımı: eski kural (yalnız patlama), yeni kural (hamle başına +100), eşiklerin varsayımı (hamle başına 220)
const G = (n) => { const j = N.findIndex((x) => x >= n); if (n <= 0) return ort(top[0]); if (j < 0) return ort(top[N.length - 1]); const a = N[j - 1], b = N[j]; return ort(top[j - 1]) + ((ort(top[j]) - ort(top[j - 1])) * (n - a)) / (b - a); };
for (const [ad, f] of [['eski', (n) => G(Math.min(15, n)) + Math.max(0, n - 15) * 100], ['yeni', (n) => G(Math.min(15, n)) + n * 100], ['varsayim', (n) => Math.min(15, n) * 220 + Math.max(0, n - 15) * 100]]) {
  const s = [0, 0, 0, 0];
  const cok = [0, 0, 0, 0];
  for (const [sv, x, n] of son1) { const p = x.puan + f(Math.max(0, n)); const y = p >= sv.yildiz[1] ? 3 : p >= sv.yildiz[0] ? 2 : 1; s[y]++; if (n >= 10) cok[y]++; }
  console.log(ad, 'yıldız 1/2/3 %', s.slice(1).map((v) => Math.round((100 * v) / son1.length)).join('/'), '| 10+ hamle artıranda', cok.slice(1).join('/'));
}
