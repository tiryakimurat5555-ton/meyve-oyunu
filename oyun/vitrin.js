// Mağaza videosu için hazır tahtalar (18 Aralık 2026): yalnız deneme paketinde prismorchard://vitrin/<ad> bağlantısıyla kullanılır.
// Rastgele (eşleşmesiz) tahtaya özel meyveler yerleştirilir; hamle prismorchard://hamle/r1c1r2c2 ile yapılır. Oyun kuralları aynıdır.
import * as M from './mantik';

const SAHNE = {
  gc: { yer: [[4, 3, M.GOKKUSAGI, 'gokkusagi'], [4, 4, 0, 'satir'], [1, 6, 0, 'sutun'], [6, 1, 0, 'satir'], [0, 1, 0, null], [2, 2, 0, null], [2, 5, 0, null], [3, 7, 0, null], [5, 5, 0, null], [5, 0, 0, null], [7, 3, 0, null], [7, 6, 0, null]], hamle: '4344' },
  gg: { yer: [[3, 3, M.GOKKUSAGI, 'gokkusagi'], [3, 4, M.GOKKUSAGI, 'gokkusagi'], [1, 1, 2, 'bomba'], [6, 6, 4, 'satir']], hamle: '3334' },
  bb: { yer: [[5, 3, 1, 'bomba'], [5, 4, 3, 'bomba'], [2, 2, 5, 'sutun']], hamle: '5354' },
  cb: { yer: [[3, 4, 2, 'sutun'], [3, 5, 2, 'bomba'], [6, 1, 0, 'satir']], hamle: '3435' },
  gb: { yer: [[4, 4, M.GOKKUSAGI, 'gokkusagi'], [4, 5, 3, 'bomba'], [1, 2, 3, 'satir']], hamle: '4445' },
};

export function vitrinTahtasi(ad) {
  const s = SAHNE[ad];
  if (!s) return null;
  const t = M.yeniTahta();
  const oz = t.map((r) => r.map(() => null));
  for (const [r, c, tur, o] of s.yer) { t[r][c] = tur; oz[r][c] = o; }
  return { tur: t, oz, engel: t.map((r) => r.map(() => null)), zemin: t.map((r) => r.map(() => 0)) };
}
