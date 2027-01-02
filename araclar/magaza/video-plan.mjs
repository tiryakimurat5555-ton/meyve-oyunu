// Tanıtım videosunun sahneleri (2 Ocak 2027): gerçek seviyelerin tahtasına özel meyveler yerleştirilir. bun video-plan.mjs > plan.json
import * as M from '../../oyun/mantik.js';
import { seviyeAl } from '../../oyun/seviyeKaynagi.js';
const G = 'gokkusagi', R = (v, ...l) => l.map(([r, c]) => [r, c, v]);
const S = [
  { ad: 'gg', tohum: 5, no: 9, sn: 4, yer: [[3, 3, 9, G], [3, 4, 9, G], [1, 1, 2, 'bomba'], [6, 6, 4, 'satir'], [1, 6, 0, 'bomba'], [6, 1, 1, 'sutun']], is: [[0.35, 'hamle', [3, 3, 3, 4]]] },
  { ad: 'bb', tohum: 2, no: 262, sn: 3, yer: [[3, 3, 1, 'bomba'], [3, 4, 3, 'bomba'], [1, 1, 5, 'sutun'], [6, 5, 0, 'satir'], [1, 6, 0, 'bomba'], [6, 2, 4, 'bomba']], is: [[0.2, 'hamle', [3, 3, 3, 4]]] },
  { ad: 'cb', no: 37, sn: 3, yer: [[3, 3, 2, 'sutun'], [3, 4, 2, 'bomba'], [6, 2, 0, 'satir'], [1, 4, 4, 'bomba'], [5, 6, 3, 'bomba']], ek: [[6, 1], [6, 3], [6, 4], [6, 5], [6, 6], [7, 2], [7, 3], [7, 4], [7, 5], [0, 2], [0, 3], [0, 5]], is: [[0.2, 'hamle', [3, 3, 3, 4]]] },
  { ad: 'dev', no: 321, sn: 3.4, dev: 1, yer: [[2, 3, 1, 'bomba'], [2, 4, 4, 'bomba'], [6, 3, 3, 'satir'], [3, 1, 5, 'sutun'], [5, 6, 2, 'bomba'], ...R(0, [0, 1], [0, 6], [1, 0], [5, 1], [6, 6], [7, 3], [1, 7])], is: [[0.2, 'hamle', [2, 3, 2, 4]]] },
  { ad: 'fisek', no: 734, sn: 3.4, yer: [[4, 3, 0, 'satir'], [4, 4, 4, 'sutun'], [4, 1, 1, 'bomba'], [4, 6, 5, 'bomba'], [1, 4, 2, 'bomba']], is: [[0.2, 'hamle', [4, 3, 4, 4]]] },
  { ad: 'uz', no: 241, sn: 3.4, yer: [[4, 3, 0, 'satir'], [4, 4, 4, 'sutun'], [1, 3, 2, 'bomba'], [6, 4, 5, 'bomba'], [4, 1, 1, 'sutun'], [4, 6, 3, 'bomba'], [2, 1, 3, 'satir'], [6, 2, 0, 'bomba']], is: [[0.2, 'hamle', [4, 3, 4, 4]]] },
  { ad: 'gb', tohum: 12, no: 234, sn: 4, yer: [[2, 3, 9, G], [2, 4, 3, 'bomba'], ...R(3, [0, 2], [0, 6], [1, 1], [3, 0], [3, 6], [3, 3], [5, 1], [6, 3], [6, 6], [7, 0])], is: [[0.2, 'hamle', [2, 3, 2, 4]]] },
  { ad: 'parti', no: 61, sn: 12, yer: [[2, 3, 9, G], [2, 4, 0, 'satir'], ...R(0, [0, 1], [0, 6], [1, 3], [2, 0], [2, 6], [3, 2], [3, 5], [4, 1], [4, 6], [5, 3], [5, 7], [6, 2], [6, 5], [7, 0], [7, 4])], is: [[0.2, 'hamle', [2, 3, 2, 4]]] },
];
for (const s of S) {
  const sv = seviyeAl(s.no); M.turSayisiAyarla(sv.tur); M.seviyeKur(sv);
  const k = M.duzenliTahta(sv.duzen || Array(8).fill('........')), oz = k.t.map((r) => r.map(() => null));
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (k.t[r][c] >= 0 && k.t[r][c] < 6) k.t[r][c] = (c + r * 2 + (r >> 1)) % 6;
  for (const [r, c] of s.ek || []) k.engel[r][c] = 'buz';
  for (const [r, c, v, o] of s.yer) { k.t[r][c] = v; oz[r][c] = o || null; if (o) k.engel[r][c] = null; }
  if (s.dev) for (const r of k.engel) r.forEach((e, c) => { if (/^dv/.test(e || '')) r[c] = e.replace(/_\d/, '_' + s.dev); });
  s.tahta = { tur: k.t, oz, engel: k.engel, zemin: k.zemin }; delete s.yer; delete s.ek; delete s.dev;
}
console.log(JSON.stringify(S));
