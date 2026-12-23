// Meyve albümü (23 Aralık 2026, Murat "Beşi yapalım"): karşılaşılan meyveler, engeller, hayvanlar ve sürprizler sayfa sayfa toplanır.
// Ayrı kayıt gerekmez: kart, onu tanıtan seviye geçilince (ilerleme.acik > seviye) bulunmuş sayılır; eski oyuncunun kartları hazır gelir.
// ilerleme.album = albüm en son açıldığındaki `acik`: arada bulunanlar "yeni" görünür (yalnız telefonda, bulut kaydına girmez).
// SAYFA ÖDÜLÜ (23 Aralık, Murat "Ekle"): tamamlanan her sayfa bir kez 1 çekiç + 30 dk sınırsız can verir; alınanlar ilerleme.albumOdul {sayfa: true}
// (bulut kaydında birleşim: iki kez alınmaz). Ad ve açıklama tanıtım metninden (TANITIM) gelir, yeni mekanik eklenince buraya anahtarını ekle.
import { SEVIYELER, TANITIM } from './seviyeler';
import { t, K } from './dil';
import { CANSIZ_SEVIYE } from './can';

export const ALBUM_SEVIYE = 5;

const MEYVE = [
  { ad: K('Çilek'), metin: K('Bahçenin en neşelisi. Kırmızıyı görünce hemen yan yana dizilmek ister.') },
  { ad: K('Limon'), metin: K('Yüzü ekşi değil, güneş gibi güler. Sabahları ilk o uyanır.') },
  { ad: K('Üzüm'), metin: K('Kalabalığı sever: hiç yalnız gezmez, hep salkım halinde dolaşır.') },
  { ad: K('Portakal'), metin: K('Yuvarlanmaya bayılır. Zincirleme patlamalarda en çok o eğlenir.') },
  { ad: K('Elma'), metin: K('Sakin ve sabırlıdır. Dalından düşmeden önce mutlaka etrafına bakar.') },
  { ad: K('Erik'), metin: K('Biraz utangaçtır ama arkadaşlarını bulunca parıl parıl parlar.') },
];
const SAYFALAR = [
  { k: 'meyve', ad: K('Meyveler'), kartlar: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'cizgili', 'bomba', 'gokkusagi'] },
  { k: 'engel', ad: K('Engeller'), kartlar: ['buz', 'kasa', 'kasa2', 'kar', 'sarmasik', 'fici', 'sis', 'saat', 'mantar', 'kafes', 'bal', 'kristal', 'lav', 'hayalet', 'su', 'firtina', 'karadelik', 'matruska', 'cit', 'bataklik', 'zincir', 'ok', 'yasak', 'yumak', 'saatbomba', 'goktasi'] },
  { k: 'hayvan', ad: K('Hayvanlar'), kartlar: ['civciv', 'bukalemun', 'kurbaga', 'kovan', 'istiridye', 'salyangoz', 'sincap', 'tirtil', 'karinca', 'ayi', 'orumcek', 'kostebek', 'ejderha', 'hayvan', 'balik', 'karanlik', 'yilan', 'tavuk', 'saksagan'] },
  { k: 'yardimci', ad: K('Yardımcılar'), kartlar: ['fener', 'domino', 'kartopu', 'dev', 'kurdele', 'can', 'bulut', 'kazan', 'boya', 'miknatis', 'boru', 'fidan', 'firildak', 'fisek', 'bowling', 'kumsaati', 'devre', 'sapka', 'prizma', 'bilardo', 'kopuk', 'misir', 'robot', 'mum'] },
  { k: 'surpriz', ad: K('Sürprizler'), kartlar: ['tohum', 'delik', 'cicek', 'bant', 'kapi', 'balon', 'siparis', 'uzay', 'ayna', 'cark', 'sandik', 'vagon', 'panayir', 'isik', 'terazi', 'kuyruklu', 'gizlikapi', 'mozaik', 'selale', 'nota', 'hazine', 'gunduz', 'kart', 'recel', 'pist', 'yanki', 'portal', 'renkkapi', 'kelime', 'dondurma', 'yapboz'] },
];
// Albümde olmayan tanıtımlar: aynı resmin kalın hali ya da eşya olmayanlar
export const ALBUM_DISI = ['guc', 'kar2', 'fici_odul'];

const ilk = {};
for (const s of SEVIYELER) if (s.yeni && !ilk[s.yeni]) ilk[s.yeni] = s.no;
const kart = (k) => (/^m\d$/.test(k) ? { k, meyve: +k[1], seviye: k === 'm5' ? 3 : 0 } : { k, seviye: ilk[k] || 0 });
export const ALBUM = SAYFALAR.map((s) => ({ ...s, kartlar: s.kartlar.map(kart).sort((a, b) => a.seviye - b.seviye) }));
export const KART_SAYISI = ALBUM.reduce((n, s) => n + s.kartlar.length, 0);

export const bulundu = (x, acik) => acik > x.seviye;
export const bulunanSayisi = (acik) => ALBUM.reduce((n, s) => n + s.kartlar.filter((x) => bulundu(x, acik)).length, 0);
// son: albümün son açıldığı `acik` (yoksa hiç açılmamış)
export const yeniMi = (x, acik, son) => son != null && bulundu(x, acik) && !bulundu(x, son);
export const yeniVar = (acik, son) => (son == null ? true : bulunanSayisi(acik) > bulunanSayisi(son));

// Sayfa ödülü. İlk 20 seviyede can harcanmadığı için sınırsız can yerine karıştır verilir (yıldız sandığındaki gibi).
export const sayfaOdulu = (acik) => (acik > CANSIZ_SEVIYE ? { cekic: 1, sinirsiz: 30 } : { cekic: 1, karistir: 1 });
export const sayfaTamam = (s, acik) => s.kartlar.every((x) => bulundu(x, acik));
export const odulHazir = (s, acik, alinan) => sayfaTamam(s, acik) && !(alinan && alinan[s.k]);
export const odulVar = (acik, alinan) => ALBUM.some((s) => odulHazir(s, acik, alinan));

export function kartYazisi(x) {
  if (x.meyve != null) return { ad: t(MEYVE[x.meyve].ad), metin: t(MEYVE[x.meyve].metin) };
  const y = TANITIM[x.k];
  return { ad: t(y.baslik.replace(/^Yeni:\s*/, '')), metin: t(y.metin) };
}
// Seviyeyi ilk kez geçince albüme giren kart (yoksa null)
export function albumKarti(yeni) {
  if (!yeni) return null;
  for (const s of ALBUM) for (const x of s.kartlar) if (x.k === yeni) return x;
  return null;
}
