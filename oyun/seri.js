// KAZANMA SERİSİ + SEVİYE ÖNCESİ GÜÇLENDİRİCİLER (20 Aralık 2026, Murat: "İki ve üçü yap şimdi. Oyunun dengesini bozmayacaksa").
// Seri: sıradaki (henüz geçilmemiş) seviye üst üste kazanıldıkça artar; kaybedince ya da seviyeden ortada çıkınca sıfırlanır.
// Seri ödülü sıradaki seviyenin başında tahtaya konan özel meyvelerdir (araclar/seri-olc.mjs ile ölçüldü, bot geçme oranına katkı):
//   1: 1 çizgili (+4 puan), 2: 2 çizgili (+8), 3+: 2 çizgili + 1 bomba (+11; zor seviyede +21 olduğu için ZOR SEVİYEDE BOMBA YOK, en çok 2 çizgili).
// Seviye öncesi güçlendiriciler (çizgiliyle başla, bombayla başla): oyuncunun elindeki sınırlı hak; 25. seviyede 2'şer hediye,
// her bölüm sonu ödülünde 1 tane (sırayla), takıldığı (son kaybettiği) seviyede hakkı yoksa ödüllü reklamla o deneme için.
export const SERI_ILK = 21; // can sisteminden itibaren
export const BAS_SEVIYE = 25;
export const SERI_EN_COK = 3;
export const BAS_GUC = [
  ['basCizgili', 'cizgili'],
  ['basBomba', 'bomba'],
];

export function seriOdulu(seri, zor) {
  const l = [];
  if (seri >= 1) l.push('cizgili');
  if (seri >= 2) l.push('cizgili');
  if (seri >= 3 && !zor) l.push('bomba');
  return l;
}
