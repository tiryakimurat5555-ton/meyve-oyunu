// İlerleme kaydını temizleme ve iki kaydı birleştirme (17 Aralık 2026, bulut kaydı).
// AYNI DOSYA sunucuda da var (Deneme deposu, prism-sunucu dalı: prism-sunucu/src/kayitBirlestir.js); değişirse ikisini birden güncelle.
// Birleştirme hiçbir ilerlemeyi kaybettirmez: açık seviye en büyüğü, her seviyenin yıldızı ve en iyi puanı en büyüğü,
// bölüm ödülleri ikisinin toplamı. Güçlendiriciler, canlar ve günlük ödül daha yeni kaydedilenden (z) alınır.
const SEVIYE_EN_COK = 20000;

const tam = (v, en, ek) => (Number.isFinite(v) ? Math.min(ek, Math.max(en, Math.floor(v))) : null);
const nesne = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

function seviyeHaritasi(v, ek) {
  const s = {};
  for (const [k, d] of Object.entries(nesne(v))) {
    const no = tam(Number(k), 1, SEVIYE_EN_COK);
    const deger = tam(Number(d), 0, ek);
    if (no && deger != null && String(no) === k) s[k] = deger;
  }
  return s;
}

// Dışarıdan gelen (ya da bozuk) kaydı güvenli biçime getirir
export function kayitTemizle(k) {
  k = nesne(k);
  const guc = {};
  for (const ad of ['cekic', 'karistir', 'hamle3', 'basCizgili', 'basBomba']) guc[ad] = tam(Number(nesne(k.guc)[ad]), 0, 9999) ?? 0;
  const bolumOdul = {};
  for (const [b, v] of Object.entries(nesne(k.bolumOdul))) if (v && tam(Number(b), 1, SEVIYE_EN_COK) && Object.keys(bolumOdul).length < 5000) bolumOdul[b] = true;
  const albumOdul = {}; // ödülü alınmış albüm sayfaları (23 Aralık 2026)
  for (const [s, v] of Object.entries(nesne(k.albumOdul))) if (v && /^[a-z]{1,12}$/.test(s) && Object.keys(albumOdul).length < 20) albumOdul[s] = true;
  const g = nesne(k.gunluk);
  const c = nesne(k.can);
  return {
    acik: tam(Number(k.acik), 1, SEVIYE_EN_COK) || 1,
    yildiz: seviyeHaritasi(k.yildiz, 3),
    enIyi: seviyeHaritasi(k.enIyi, 1e9),
    guc,
    gunluk: { son: typeof g.son === 'string' ? g.son.slice(0, 12) : null, seri: tam(Number(g.seri), 0, 7) || 0 },
    bolumOdul,
    can: { n: tam(Number(c.n), 0, 99) ?? 5, zaman: c.zaman == null ? null : tam(Number(c.zaman), 0, 9e15), sinirsiz: tam(Number(c.sinirsiz), 0, 9e15) || 0 },
    albumOdul,
    yildizSandik: k.yildizSandik == null ? null : tam(Number(k.yildizSandik), 0, 9999),
    z: tam(Number(k.z), 0, 9e15) || 0,
  };
}

// Açılmış yıldız sandığı sayısı (23 Aralık 2026). Sandıktan önceki kayıtta yoktur: eski yıldızlar için en çok 3 sandık verilir.
export const sandikSayisi = (k) => {
  if (k.yildizSandik != null) return k.yildizSandik;
  const toplam = Object.values(k.yildiz || {}).reduce((t, v) => t + (v || 0), 0);
  return Math.max(0, Math.floor(toplam / 20) - 3);
};

export function kayitBirlestir(a, b) {
  if (!a) return kayitTemizle(b);
  if (!b) return kayitTemizle(a);
  a = kayitTemizle(a);
  b = kayitTemizle(b);
  const yeni = b.z > a.z ? b : a;
  const enBuyuk = (x, y) => {
    const s = { ...x };
    for (const [k, v] of Object.entries(y)) s[k] = Math.max(s[k] || 0, v);
    return s;
  };
  return {
    acik: Math.max(a.acik, b.acik),
    yildiz: enBuyuk(a.yildiz, b.yildiz),
    enIyi: enBuyuk(a.enIyi, b.enIyi),
    guc: yeni.guc,
    gunluk: yeni.gunluk,
    bolumOdul: { ...a.bolumOdul, ...b.bolumOdul },
    can: yeni.can,
    albumOdul: { ...a.albumOdul, ...b.albumOdul },
    yildizSandik: Math.max(sandikSayisi(a), sandikSayisi(b)),
    z: Math.max(a.z, b.z),
  };
}

// Kısa özet (sunucu yanıtında ve duyurularda): açık seviye ve toplam yıldız
export function kayitOzeti(k) {
  k = kayitTemizle(k);
  return { acik: k.acik, yildiz: Object.values(k.yildiz).reduce((t, v) => t + v, 0) };
}
