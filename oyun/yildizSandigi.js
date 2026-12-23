// Yıldız sandığı (23 Aralık 2026, Murat "Yap"): her 20 yeni yıldızda bir sandık, ödüller beşli sırayla döner.
// Yıldızlar harcanmaz; yalnız açılan sandık sayısı tutulur (ilerleme.yildizSandik). Bulut kaydında en büyüğü geçerli (iki kez açılmasın).
// Can 21., başlangıç meyveleri 25. seviyede açıldığı için daha önce yerlerine çekiç / karıştır verilir.
import { CANSIZ_SEVIYE } from './can';
import { BAS_SEVIYE } from './seri';

export const SANDIK_YILDIZ = 20;
export const SANDIK_SEVIYE = 5; // güçlendiriciler açılınca görünür

export const toplamYildiz = (il) => Object.values((il && il.yildiz) || {}).reduce((a, b) => a + (b || 0), 0);

// n: sandıktaki yıldız (0-20), hazir: açılmayı bekleyen sandık sayısı, sira: sıradaki sandığın numarası (0'dan)
export function sandikDurumu(toplam, alinan) {
  const k = Math.max(0, toplam - (alinan || 0) * SANDIK_YILDIZ);
  return { n: Math.min(SANDIK_YILDIZ, k), hazir: Math.floor(k / SANDIK_YILDIZ), sira: alinan || 0 };
}

export const buyukSandikMi = (sira) => sira % 5 === 4;

export function yildizSandikOdulu(sira, acik) {
  const can = acik > CANSIZ_SEVIYE;
  const bas = acik >= BAS_SEVIYE;
  switch (sira % 5) {
    case 0: return can ? { cekic: 1, can: 1 } : { cekic: 1, karistir: 1 };
    case 1: return can ? { karistir: 1, sinirsiz: 15 } : { karistir: 1, cekic: 1 };
    case 2: return can ? { hamle3: 1, can: 1 } : { hamle3: 1, karistir: 1 };
    case 3: return can ? { [bas ? 'basCizgili' : 'cekic']: 1, sinirsiz: 15 } : { cekic: 1, karistir: 1 };
    default: return { cekic: bas ? 1 : 2, karistir: can ? 1 : 2, hamle3: 1, ...(bas ? { basBomba: 1 } : {}), ...(can ? { sinirsiz: 60 } : {}) };
  }
}

// Takılana yardım: hiç geçilmemiş seviyede üst üste kayıptan sonra ek hamle (oyuncuya ayrıca söylenmez)
export const kayipHamlesi = (n) => (n >= 5 ? 4 : n >= 3 ? 2 : 0);
