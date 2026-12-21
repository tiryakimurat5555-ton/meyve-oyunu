// Günlük görevler (21 Aralık 2026, Murat "sekiz ile dördü yapalım": 4)
// Her gün 3 görev: biri meyve, biri özel meyve, biri seviye. Görevler tarihten türetilir (aynı gün hep aynı), zorluk açık seviyeye göre.
// Her görevin küçük ödülü, üçü de bitince sandık. Ödüller panelden "Al" ile alınır. Bot oyunları sayılmaz.
import { K } from './dil';

export const GOREV_SEVIYE = 10;
export const GOREV_KAYIT = 'meyve-gorev-v1';

// k: sayaç anahtarı, m: metin (t ile çevrilir), n: [kolay, orta, zor] hedef
const MEYVE = [
  { k: 'meyve', m: K('{n} meyve patlat'), n: [150, 250, 350] },
  { k: 'tur0', m: K('{n} çilek patlat'), n: [35, 50, 70] },
  { k: 'tur1', m: K('{n} limon patlat'), n: [35, 50, 70] },
  { k: 'tur2', m: K('{n} üzüm patlat'), n: [35, 50, 70] },
  { k: 'tur3', m: K('{n} portakal patlat'), n: [35, 50, 70] },
  { k: 'tur4', m: K('{n} elma patlat'), n: [35, 50, 70] },
  { k: 'tur5', m: K('{n} erik patlat'), n: [35, 50, 70] },
];
const OZEL = [
  { k: 'cizgili', m: K('{n} çizgili meyve yap'), n: [4, 6, 8] },
  { k: 'bomba', m: K('{n} bomba yap'), n: [2, 3, 5] },
  { k: 'gokkusagi', m: K('{n} gökkuşağı meyvesi yap'), n: [1, 1, 2] },
  { k: 'birlesim', m: K('{n} kez iki özel meyveyi birleştir'), n: [1, 2, 3] },
];
const SEVIYE = [
  { k: 'kazan', m: K('{n} seviye kazan'), n: [2, 3, 4] },
  { k: 'yildiz', m: K('{n} yıldız topla'), n: [4, 6, 8] },
  { k: 'ucyildiz', m: K('{n} seviyeyi 3 yıldızla geç'), n: [1, 1, 2] },
];
const HAVUZ = [MEYVE, OZEL, SEVIYE];
const BUTUN = Object.fromEntries([...MEYVE, ...OZEL, ...SEVIYE].map((g) => [g.k, g]));

export function gunAnahtari(d = new Date()) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function tohum(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function zorluk(acik) {
  return acik < 60 ? 0 : acik < 300 ? 1 : 2;
}

// Görevin ödülü (sırasıyla meyve, özel, seviye görevi) ve üçü bitince sandık
export function gorevOdulu(i, acik) {
  if (i === 0) return { hamle3: 1 };
  if (i === 1) return { cekic: 1 };
  return acik > 20 ? { can: 1 } : { karistir: 1 };
}
export function sandikOdulu(acik) {
  return acik >= 25 ? { basCizgili: 1, sinirsiz: 30 } : { cekic: 1, karistir: 1 };
}

// Bugünün görevleri: [{ k, n }] (3 tane)
export function gunGorevleri(gun, acik) {
  const z = zorluk(acik);
  let r = tohum('prism-gorev-' + gun);
  return HAVUZ.map((h) => {
    r = Math.imul(r ^ (r >>> 15), 2246822507) >>> 0;
    const g = h[r % h.length];
    return { k: g.k, n: g.n[z] };
  });
}

export function gorevMetni(g) {
  return BUTUN[g.k] ? BUTUN[g.k].m : '';
}

// Kayıt yoksa ya da gün değiştiyse yeni günün görevleri
export function gorevDurumu(kayit, acik, gun = gunAnahtari()) {
  if (kayit && kayit.gun === gun && Array.isArray(kayit.liste) && kayit.liste.length === 3) return kayit;
  return { gun, liste: gunGorevleri(gun, acik), ilerleme: [0, 0, 0], alindi: [false, false, false], sandik: false };
}

// Bir seviyenin sonucundan görev sayaçları
export function seviyeSayaclari(ist, { basarili, yildiz }) {
  const s = {};
  if (ist) {
    s.meyve = ist.meyve || 0;
    for (const [tur, n] of Object.entries(ist.tur || {})) s['tur' + tur] = n;
    s.cizgili = ist.cizgili || 0;
    s.bomba = ist.bomba || 0;
    s.gokkusagi = ist.gokkusagi || 0;
    s.birlesim = Object.values(ist.birlesim || {}).reduce((a, b) => a + b, 0);
  }
  if (basarili) {
    s.kazan = 1;
    s.yildiz = yildiz || 0;
    if (yildiz >= 3) s.ucyildiz = 1;
  }
  return s;
}

// Sayaçları uygula; dönüş { durum, yeniBiten: [görev indisi] }
export function gorevIlerlet(d, sayac) {
  const ilerleme = d.ilerleme.slice();
  const yeniBiten = [];
  d.liste.forEach((g, i) => {
    const once = ilerleme[i];
    if (once >= g.n) return;
    ilerleme[i] = Math.min(g.n, once + (sayac[g.k] || 0));
    if (ilerleme[i] >= g.n) yeniBiten.push(i);
  });
  return { durum: { ...d, ilerleme }, yeniBiten };
}

export function bitti(d, i) {
  return d.ilerleme[i] >= d.liste[i].n;
}
// Alınacak ödül var mı (ana ekrandaki nokta)
export function alinacakVar(d) {
  if (!d) return false;
  for (let i = 0; i < 3; i++) if (bitti(d, i) && !d.alindi[i]) return true;
  return d.alindi.every(Boolean) && !d.sandik;
}
