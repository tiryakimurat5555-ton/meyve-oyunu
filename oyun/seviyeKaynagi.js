// SEVİYE KAYNAĞI (tohum sistemi): oyunun bütün seviyelerine tek kapı.
// Elle yazılmış seviyeler (seviyeler.js) olduğu gibi gelir. Çift bölümlerinin seviyeleri dosyada durmaz: ciftBolumleri.js'teki
// küçük tariflerden (iki bağışçı seviye + hamle + yıldız) oyuncu açtığı anda cift.js ile kurulur ve bellekte saklanır.
// Böylece 20.000 seviye birkaç yüz KB tutar. Ekranlar SEVIYELER/BOLUMLER yerine buradan okur.
import { SEVIYELER, TANITIM } from './seviyeler';
import { KISA } from './tanitimKisa';
import { BOLUMLER as ELLE_BOLUMLER } from './bolumler';
import { CIFT_BOLUMLERI } from './ciftBolumleri';
import * as C from './cift';
import { kivamUygula } from './kivam';
import { t as ce, dilKodu } from './dil';

// Çift bölümlerinin kaynak aldığı seviyeler: sonradan hafifletilenlerin eski hedef/düzeni (yoksa ileri seviyeler değişir ya da kurulamaz)
const BAGISCI = SEVIYELER.map((s) => {
  if (!s.bagis) return s;
  const { bagis, ...y } = s;
  return { ...y, ...bagis };
});
const ELLE = new Map(SEVIYELER.map((s) => [s.no, s]));
const RENK_YEDEK = '#7ab04a';

// Çift bölümü tarifi: { bolum: bölüm no, cift: [A, B] (mekanik = ilk getirdiği bölüm no), s: [[a, b, hamle, y2, y3, tur, kivam?], ...] }
// Şenlik bölümü: { bolum, senlik: true, ad, sahne, renk, ciftler: [[A, B]...], s: [...] } (her seviye başka bir çiftten)
// Bölüm no'su n olan bölüm (n-1)*10+1 ... n*10 seviyelerini kapsar (her bölüm 10 seviye).
let ekBolumler = CIFT_BOLUMLERI;
let BOLUM_LISTESI = [];
let SEVIYE_SAYISI = 0;
let tarifler = new Map(); // seviye no → { tarif, bolum }
let kurulan = new Map(); // seviye no → kurulmuş seviye (aynı nesne: Oyun her açılışta aynısını alır)
let katalog = null;

// Bir elle bölümün tanıttığı mekanik (tanıtım resmi için): bölümdeki ilk `yeni` anahtarı
function bolumYenisi(b) {
  const x = SEVIYELER.find((sv) => sv.no > (b - 1) * 10 && sv.no <= b * 10 && sv.yeni);
  return x ? x.yeni : null;
}

function kur() {
  const cift = ekBolumler.map((t) => {
    // Şenlik bölümünde cift yok: ad/sahne/renk tarifte, seviyeler farklı çiftlerden
    const [a, b] = t.cift || [Math.floor((t.s[0][0] - 1) / 10) + 1, Math.floor((t.s[0][1] - 1) / 10) + 1];
    const ba = ELLE_BOLUMLER[a - 1];
    const bb = ELLE_BOLUMLER[b - 1];
    const ilk = (t.bolum - 1) * 10 + 1;
    const ad = t.ad || `${ba ? ba.ad : a} + ${bb ? bb.ad : b}`;
    // Giriş kartı tanıtımı (bölümün ilk seviyesinde): şenlik ya da iki tanıdık bahçe bir arada.
    // Yazısı kullanılırken seçili dilde kurulur (tanitimAl).
    const parcalar = t.ad ? null : [ba ? ba.ad : String(a), bb ? bb.ad : String(b)];
    const tanitim = t.senlik ? { senlik: true, ad } : { parcalar, yeniler: [bolumYenisi(a), bolumYenisi(b)] };
    return {
      ad,
      parcalar,
      ilk,
      son: ilk + t.s.length - 1,
      renk: t.renk || (ba && ba.renk) || RENK_YEDEK,
      // Sahne: ilk mekaniğin bölümünün sahnesi (sahne.js bolumNo ile aynı sıra); şenlikte verilen sahne
      sahne: t.sahne != null ? t.sahne : a - 1,
      cift: t.cift,
      senlik: !!t.senlik,
      tanitim,
    };
  });
  BOLUM_LISTESI = [...ELLE_BOLUMLER, ...cift].sort((x, y) => x.ilk - y.ilk);
  SEVIYE_SAYISI = BOLUM_LISTESI.length ? BOLUM_LISTESI[BOLUM_LISTESI.length - 1].son : 0;
  tarifler = new Map();
  kurulan = new Map();
  ekBolumler.forEach((t, i) => t.s.forEach((x, j) => tarifler.set(cift[i].ilk + j, { x, bolum: cift[i] })));
}
kur();

// Tarayıcı/bilgisayar denemesi için: çift bölümlerini değiştirir (telefonda kullanılmaz)
export function ekBolumleriAyarla(liste) {
  ekBolumler = liste || CIFT_BOLUMLERI;
  kur();
}
if (typeof globalThis !== 'undefined' && globalThis.__denemeCift) ekBolumleriAyarla(globalThis.__denemeCift);

export const seviyeSayisi = () => SEVIYE_SAYISI;
export const bolumListesi = () => BOLUM_LISTESI;
export const bolumBul = (no) => BOLUM_LISTESI.find((b) => no >= b.ilk && no <= b.son) || BOLUM_LISTESI[BOLUM_LISTESI.length - 1];
export const seviyeVarMi = (no) => ELLE.has(no) || tarifler.has(no);
export const seviyeNolari = (b) => {
  const l = [];
  for (let n = b.ilk; n <= b.son; n++) if (seviyeVarMi(n)) l.push(n);
  return l;
};

// Hedefi olmadan anlamsız kalan nesneler (22 Aralık 2026): nota, gizli hazine, mozaik, güneş/ay, terazi tahtadaysa hedefte de olur.
// Bağışçısı bu hedefi taşımayan ~210 seviyede tahtada boşuna duruyorlardı; puan hedefliyse asıl hedef bu olur.
function hedefTamamla(sv) {
  const ek = {};
  if (sv.notalar) ek.nota = sv.notalar.length;
  if (sv.hazineler) ek.hazine = sv.hazineler.length;
  if (sv.mozaik) ek.mozaik = sv.mozaik.join('').replace(/[^1-6]/g, '').length;
  if (sv.gunesler) ek.gunes = sv.gunesler.length;
  if (sv.aylar) ek.ay = sv.aylar.length;
  if (sv.terazi) Object.assign(ek, { sol: 30, sag: 30 });
  const eksik = Object.keys(ek).filter((k) => ek[k] && sv.hedef[k] == null);
  if (!eksik.length) return sv;
  const { puan, ...hedef } = sv.hedef;
  for (const k of eksik) hedef[k] = ek[k];
  return { ...sv, hedef };
}

// Seviye no → seviye nesnesi (yoksa null)
const kivamli = new Set(); // hedef kıvamı uygulanmış elle seviyeler
export function seviyeAl(no) {
  if (ELLE.has(no)) {
    let sv = ELLE.get(no);
    // Hedef kıvamı (kivam.js): elle seviyede `kivam: [harf, çift sayısı]` → ek engeller bir kez eklenir
    if (sv.kivam && !kivamli.has(no)) {
      sv = kivamUygula(sv, sv.kivam);
      ELLE.set(no, sv);
      kivamli.add(no);
    }
    const tam = hedefTamamla(sv);
    if (tam !== sv) ELLE.set(no, (sv = tam));
    return sv;
  }
  if (kurulan.has(no)) return kurulan.get(no);
  const t = tarifler.get(no);
  if (!t) return null;
  if (!katalog) katalog = C.mekanikKatalogu(BAGISCI, ELLE_BOLUMLER);
  const [a, b, hamle, y2, y3, tur, kv] = t.x;
  let sv = C.ciftSeviyesi({ no, a, b, hamle, yildiz: [y2, y3], tur }, BAGISCI, katalog);
  if (kv) sv = kivamUygula(sv, kv); // 7. öğe: hedef kıvamı [harf, çift sayısı]
  sv = hedefTamamla(sv);
  sv.sahne = t.bolum.sahne;
  if (no === t.bolum.ilk) sv.tanitim = t.bolum.tanitim;
  sv.bolumAd = t.bolum.ad;
  kurulan.set(no, sv);
  return sv;
}

// Kıvamsız (ek engelsiz) ham seviye: yalnız ayar araçları kullanır (araclar/denge.mjs)
export function seviyeHam(no) {
  const e = SEVIYELER.find((s) => s.no === no);
  if (e) return hedefTamamla({ ...e, kivam: undefined });
  const t = tarifler.get(no);
  if (!t) return null;
  if (!katalog) katalog = C.mekanikKatalogu(BAGISCI, ELLE_BOLUMLER);
  const [a, b, hamle, y2, y3, tur] = t.x;
  return hedefTamamla(C.ciftSeviyesi({ no, a, b, hamle, yildiz: [y2, y3], tur }, BAGISCI, katalog));
}

// Sahne sırası: elle seviyelerde seviye numarasından, çift seviyelerinde ilk mekaniğin bölümünden
export const sahneSirasi = (seviye, bolumNo) => (seviye && seviye.sahne != null ? seviye.sahne : bolumNo(seviye.no));

export { TANITIM };

// ---------- Dil (18 Aralık 2026) ----------
// Bölüm adı seçili dilde: elle bölüm adı sözlükten, çift bölümü iki adın çevirisi, şenlik "Ad N" ya da "N Bin Meyve Şenliği"
const BIN = { Bin: 1, İki: 2, Üç: 3, Dört: 4, Beş: 5, Altı: 6, Yedi: 7, Sekiz: 8, Dokuz: 9, On: 10, 'On Bir': 11, 'On İki': 12 };
function sayiYaz(n) {
  const ayrac = { tr: '.', en: ',', es: '.', pt: '.', de: '.', fr: '\u202f' }[dilKodu()] || ',';
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ayrac);
}
export function adCevir(ad) {
  if (!ad || dilKodu() === 'tr') return ad;
  const bin = ad.match(/^(.+?) Bin Meyve Şenliği$/);
  if (bin && BIN[bin[1]]) return ce('{sayi} Meyve Şenliği', { sayi: sayiYaz(BIN[bin[1]] * 1000) });
  if (ad === 'Bin Meyve Şenliği') return ce('{sayi} Meyve Şenliği', { sayi: sayiYaz(1000) });
  const no = ad.match(/^(.+) (\d+)$/);
  if (no) return `${ce(no[1])} ${no[2]}`;
  return ce(ad);
}
export function bolumAdi(b) {
  if (!b) return '';
  if (b.parcalar) return b.parcalar.map(adCevir).join(' + ');
  return adCevir(b.ad);
}
// Seviyenin giriş kartındaki tanıtım (başlık + metin) seçili dilde; yoksa null
export function tanitimAl(seviye) {
  const x = seviye.tanitim;
  if (x && x.senlik)
    return { baslik: adCevir(x.ad), metin: ce('Şenlik bölümü! Her seviyede başka iki bahçe buluşuyor. Bildiğin bütün kurallar burada; hedefe bak, hangi bahçelerin geldiğini gör ve tadını çıkar.') };
  if (x && x.parcalar) {
    const [a, b] = x.parcalar.map(adCevir);
    return {
      baslik: ce('İki bahçe bir arada: {ad}', { ad: `${a} + ${b}` }),
      metin: ce('Bu bölümde {a} ile {b} bölümlerinden tanıdığın kurallar birlikte. İkisinin hedefleri de aynı tahtada; birinin yardımıyla öbürünü çöz.', { a, b }),
      yeniler: x.yeniler,
      // Görünen kısa hali (ekran okuyucu tam metni okur)
      kisa: `${a} + ${b}`,
      ozet: ce('İki bahçe bir arada!'),
    };
  }
  const y = seviye.yeni && TANITIM[seviye.yeni];
  if (!y) return null;
  // TANITIM başlıkları "Yeni: Ad" biçiminde; sözlük anahtarı yalnız ad
  const kisa = ce(y.baslik.replace(/^Yeni:\s*/, ''));
  return { baslik: ce('Yeni: {ad}', { ad: kisa }), kisa, yeni: true, metin: ce(y.metin), ozet: KISA[seviye.yeni] ? ce(KISA[seviye.yeni]) : null };
}
