// Zorluk eğrisi (20 Aralık 2026, Murat: "ilk başlarda kolay olabilir ama gittikçe zorlaşmalı, yoksa oyuncunun canı bitmez,
// reklam izlemez, arkadaş davet etmez"). Seviyelerin hamle sayıları araclar/zorlastir.mjs ile bu hedeflere göre botla ayarlanır.
// İlk 50 seviyeye dokunulmaz. Sonrasında her bölümün 8. seviyesi (300'den sonra 10. seviyesi de) ZOR SEVİYE (bot ~%40 → %35).
// Öteki seviyelerde oran %70'ten %55'e (3000+) yavaşça iner; bölüm içinde kolay-zor ritmi korunur.
export const ZOR_ILK = 51;

export function zorMu(no) {
  if (!no || no < ZOR_ILK) return false;
  const p = (no - 1) % 10;
  return p === 7 || (no > 300 && p === 9);
}

// Bölüm içi ritim (1.-10. seviye): kolay başlar, ortada nefes, sona doğru sıkılaşır
const RITIM = [0.05, 0.03, 0.01, -0.01, 0.04, -0.01, -0.03, -0.05, 0.02, -0.04];

// Botun geçme oranı hedefi (0-1); ilk 50 seviyede null (dokunulmaz)
// 2. tur (20 Aralık 2026, Murat "Zorlaştır"): normal 51-300 %70 → %66, 300 sonrası %62 → %55 (3000+); zor %40 → %35
export function hedefOran(no) {
  if (!no || no < ZOR_ILK) return null;
  const t = Math.min(1, Math.max(0, (no - ZOR_ILK) / (3000 - ZOR_ILK)));
  if (zorMu(no)) return 0.40 - 0.05 * t;
  const taban = no <= 300 ? 0.70 - 0.04 * ((no - ZOR_ILK) / (300 - ZOR_ILK)) : 0.62 - 0.07 * Math.min(1, (no - 300) / 2700);
  return Math.max(0.45, Math.min(0.80, taban + RITIM[(no - 1) % 10]));
}
