// Başarımlar (19 Aralık 2026, Murat: "Başarımlar: Game Center ve Google Play Games'te rozetler"; 50 başarım, düğmesi Ayarlar'da).
// Oyun içi sayaçlar telefonda tutulur ('meyve-basarim-v1'; bulut kaydına girmez, başarımlar zaten hesaba bağlı).
// Seviye ve yıldız başarımları ilerleme kaydından hesaplanır (eski oyuncunun geçmişi de sayılır).
// Yerel modül (modules/oyun-basarim: iOS GameKit, Android Play Games v2) yalnızca yeni mağaza derlemesinde var;
// yoksa (eski derleme, Expo Go, tarayıcı) sayaçlar yine tutulur, düğme görünmez, hiçbir şey çökmez.
// Adlar ve açıklamalar mağaza tarafında (araclar/basarim/metinler.json); oyunda yalnız kimlik, kaynak ve hedef var.
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { GOOGLE_BASARIM, GOOGLE_SIRALAMA } from './basarimKimlik';
import { hataBildir } from './sunucu';

const KAYIT = 'meyve-basarim-v1';

// k: kimlik (Apple'da "po_" + k), s: kaynak sayaç, h: hedef, b: Google adım birimi (adım = değer / b; Google en çok 10.000 adım), tek: kilitli/açık
export const BASARIMLAR = [
  { k: 'sv5', s: 'seviye', h: 5 },
  { k: 'sv10', s: 'seviye', h: 10 },
  { k: 'sv25', s: 'seviye', h: 25 },
  { k: 'sv50', s: 'seviye', h: 50 },
  { k: 'sv100', s: 'seviye', h: 100 },
  { k: 'sv200', s: 'seviye', h: 200 },
  { k: 'sv300', s: 'seviye', h: 300 },
  { k: 'sv500', s: 'seviye', h: 500 },
  { k: 'sv1000', s: 'seviye', h: 1000 },
  { k: 'sv2000', s: 'seviye', h: 2000 },
  { k: 'sv3000', s: 'seviye', h: 3000 },
  { k: 'sv5000', s: 'seviye', h: 5000 },
  { k: 'sv8000', s: 'seviye', h: 8000 },
  { k: 'sv12800', s: 'seviye', h: 12800, b: 2 },
  { k: 'y25', s: 'yildiz', h: 25 },
  { k: 'y100', s: 'yildiz', h: 100 },
  { k: 'y250', s: 'yildiz', h: 250 },
  { k: 'y500', s: 'yildiz', h: 500 },
  { k: 'y1000', s: 'yildiz', h: 1000 },
  { k: 'y2500', s: 'yildiz', h: 2500 },
  { k: 'y5000', s: 'yildiz', h: 5000 },
  { k: 'y10000', s: 'yildiz', h: 10000 },
  { k: 'u10', s: 'uc', h: 10 },
  { k: 'u50', s: 'uc', h: 50 },
  { k: 'u200', s: 'uc', h: 200 },
  { k: 'oc1', s: 'cizgili', h: 1, tek: true },
  { k: 'ob1', s: 'bomba', h: 1, tek: true },
  { k: 'og1', s: 'gokkusagi', h: 1, tek: true },
  { k: 'oc100', s: 'cizgili', h: 100 },
  { k: 'ob50', s: 'bomba', h: 50 },
  { k: 'og25', s: 'gokkusagi', h: 25 },
  { k: 'barti', s: 'b_arti', h: 1, tek: true },
  { k: 'bbomba', s: 'b_bomba5', h: 1, tek: true },
  { k: 'barti3', s: 'b_arti3', h: 1, tek: true },
  { k: 'bgok', s: 'b_gokkusagi', h: 1, tek: true },
  { k: 'bhepsi', s: 'b_hepsi', h: 1, tek: true },
  { k: 'm1k', s: 'meyve', h: 1000 },
  { k: 'm10k', s: 'meyve', h: 10000, b: 10 },
  { k: 'm100k', s: 'meyve', h: 100000, b: 100 },
  { k: 'm1m', s: 'meyve', h: 1000000, b: 1000 },
  { k: 'fant', s: 'fantastic', h: 1, tek: true },
  { k: 'senlik10', s: 'senlik', h: 10 },
  { k: 'gun7', s: 'seri', h: 7, tek: true },
  { k: 'gun30', s: 'gun', h: 30 },
  { k: 'guc10', s: 'guc', h: 10 },
  { k: 'guc100', s: 'guc', h: 100 },
  { k: 'sonhamle', s: 'sonhamle2', h: 1, tek: true, gizli: true },
  { k: 'ikinci', s: 'ikinci', h: 1, tek: true, gizli: true },
  { k: 'gece', s: 'gece', h: 1, tek: true, gizli: true },
  { k: 'bulut', s: 'bulut', h: 1, tek: true, gizli: true },
];

const yerel = (() => {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') return null;
  try {
    return requireOptionalNativeModule('OyunBasarim');
  } catch {
    return null;
  }
})();

// Platformun kimliği: Apple'da vendor kimliği, Google'da Play Console'un verdiği kimlik (basarimKimlik.js; yoksa bildirilmez)
const kimlik = (b) => (Platform.OS === 'ios' ? 'po_' + b.k : GOOGLE_BASARIM[b.k] || null);

export const BASARIM_VAR = !!yerel && (Platform.OS === 'ios' || Object.keys(GOOGLE_BASARIM).length > 0);
// Sıralama tabloları (21 Aralık 2026): en yüksek seviye, toplam yıldız, haftalık puan (Apple'da her pazartesi 00:00 UTC sıfırlanan tekrarlı tablo)
export const SIRALAMALAR = ['seviye', 'yildiz', 'hafta'];
const siraKimlik = (k) => (Platform.OS === 'ios' ? 'po_lb_' + k : (GOOGLE_SIRALAMA || {})[k] || null);
export const SIRALAMA_VAR = !!yerel && !!yerel.skor && (Platform.OS === 'ios' || Object.keys(GOOGLE_SIRALAMA || {}).length > 0);
// Haftanın anahtarı: o haftanın pazartesisi (UTC)
export function haftaAnahtari(t = Date.now()) {
  const d = new Date(t);
  const gun = (d.getUTCDay() + 6) % 7;
  const p = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - gun));
  return p.toISOString().slice(0, 10);
}

let sayac = {}; // oyun içi sayaçlar
let bildirilen = {}; // kimlik → platforma son bildirilen değer (aynısı tekrar gönderilmez)
let yuklendi = null;
let girisDenendi = false;
let girisVar = false;

function yukle() {
  if (!yuklendi)
    yuklendi = AsyncStorage.getItem(KAYIT)
      .then((v) => {
        const d = v ? JSON.parse(v) : {};
        sayac = d.s || {};
        bildirilen = d.b || {};
      })
      .catch(() => {});
  return yuklendi;
}
const yaz = () => AsyncStorage.setItem(KAYIT, JSON.stringify({ s: sayac, b: bildirilen })).catch(() => {});

// İlerleme kaydından hesaplanan kaynaklar + oyun içi sayaçlar
function degerler(ilerleme) {
  const d = { ...sayac };
  if (ilerleme) {
    let seviye = 0;
    let yildiz = 0;
    let uc = 0;
    for (const [no, y] of Object.entries(ilerleme.yildiz || {})) {
      if (!(y > 0)) continue;
      seviye = Math.max(seviye, Number(no));
      yildiz += y;
      if (y >= 3) uc++;
    }
    d.seviye = seviye;
    d.yildiz = yildiz;
    d.uc = uc;
  }
  return d;
}

async function girisYap() {
  if (!yerel || girisDenendi) return girisVar;
  girisDenendi = true;
  try {
    girisVar = !!(await yerel.giris());
  } catch {
    girisVar = false;
  }
  return girisVar;
}

const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
let bekleyen = null;
let sonIlerleme = null;
// İlerleme değişince (App) ya da sayaç artınca çağrılır: artan başarımları platforma bildirir (art arda çağrılarda bir kez, 1,5 sn sonra).
// İlerlemeyi yalnız App verir (sayaç artışı eski ilerlemeyle üstüne yazmasın).
export function basarimlariGuncelle(ilerleme) {
  if (ilerleme) sonIlerleme = ilerleme;
  clearTimeout(bekleyen);
  bekleyen = setTimeout(() => bildir(sonIlerleme), 1500);
}

// Sıralama tabloları: yalnız artınca gönderilir (haftalık puan hafta değişince sıfırdan). hepsi: ekran açılırken değer aynı olsa da
// yeniden gönderilir (platform en iyisini tutar; önceki gönderim boşa gitmiş olabilir). Üçü birlikte gider, biri takılsa öbürü beklemez.
async function skorlariBildir(ilerleme, hepsi) {
  if (!SIRALAMA_VAR) return;
  const d = degerler(ilerleme);
  const hafta = haftaAnahtari();
  const degerTablo = { seviye: d.seviye || 0, yildiz: d.yildiz || 0, hafta: sayac.haftaAnahtar === hafta ? sayac.haftaPuan || 0 : 0 };
  let degisti = false;
  await Promise.all(
    SIRALAMALAR.map(async (k) => {
      const id = siraKimlik(k);
      const v = degerTablo[k];
      if (!id || !(v > 0)) return;
      const anahtar = 'lb:' + id + (k === 'hafta' ? ':' + hafta : '');
      if (!hepsi && v <= (bildirilen[anahtar] || 0)) return;
      try {
        await yerel.skor(id, Math.floor(v));
        if (k === 'hafta') for (const a of Object.keys(bildirilen)) if (a.startsWith('lb:' + id + ':') && a !== anahtar) delete bildirilen[a];
        bildirilen[anahtar] = v;
        degisti = true;
      } catch (e) {
        // Nedeni sunucudaki hata listesinde görünsün (tablo başına oturumda bir kez)
        if (!skorHatasi[k]) {
          skorHatasi[k] = true;
          hataBildir('siralama ' + k + ': ' + String((e && e.message) || e).slice(0, 160));
        }
      }
    })
  );
  if (degisti) yaz();
}
const skorHatasi = {};

async function bildir(ilerleme) {
  await yukle();
  if (!BASARIM_VAR || !(await girisYap())) return;
  // Önce sıralama: 50 başarım tek tek gittiği için sonda kalınca geç ulaşıyordu (26 Aralık 2026)
  await Promise.race([skorlariBildir(ilerleme, false), bekle(8000)]);
  const d = degerler(ilerleme);
  let degisti = false;
  for (const b of BASARIMLAR) {
    const id = kimlik(b);
    if (!id) continue;
    const v = Math.min(b.h, d[b.s] || 0);
    if (v <= (bildirilen[id] || 0)) continue;
    const yuzde = Math.min(100, (v / b.h) * 100);
    const adim = b.tek ? 0 : Math.floor(v / (b.b || 1));
    try {
      await yerel.bildir(id, yuzde, adim, !!b.tek || v >= b.h);
      bildirilen[id] = v;
      degisti = true;
    } catch {
      // ağ yok ya da giriş düştü: sonraki güncellemede yeniden denenir
    }
  }
  if (degisti) yaz();
}

export async function meyveSayilari() {
  await yukle();
  return [0, 1, 2, 3, 4, 5].map((i) => sayac['tur' + i] || 0);
}

// Oyun içi sayaç artırma: { cizgili: 2, meyve: 31 } gibi; 'max:' önekiyle en büyüğü tutulur (seri)
export async function sayacEkle(ekler) {
  await yukle();
  for (const [k, v] of Object.entries(ekler || {})) {
    if (!v) continue;
    if (k.startsWith('hafta:')) {
      const h = k.slice(6);
      if (sayac.haftaAnahtar !== h) {
        sayac.haftaAnahtar = h;
        sayac.haftaPuan = 0;
      }
      sayac.haftaPuan = (sayac.haftaPuan || 0) + v;
    } else if (k.startsWith('max:')) {
      const a = k.slice(4);
      sayac[a] = Math.max(sayac[a] || 0, v);
    } else sayac[k] = (sayac[k] || 0) + v;
  }
  yaz();
  basarimlariGuncelle(null);
}

// Ayarlar'daki düğme: telefonun kendi sıralama ekranını açar
export async function siralamalariGoster() {
  if (!yerel || !yerel.siralama) return false;
  girisDenendi = false;
  // Giriş yeni tamamlandıysa bekleyen puanlar önce gitsin; ağ yavaşsa ekran en çok 3 sn bekler
  if (await girisYap()) {
    await yukle();
    await Promise.race([skorlariBildir(sonIlerleme, true), bekle(3000)]);
    basarimlariGuncelle(null);
  }
  try {
    await yerel.siralama();
    return true;
  } catch {
    return false;
  }
}

// Ayarlar'daki düğme: telefonun kendi başarım ekranını açar (giriş yoksa önce giriş ister)
export async function basarimlariGoster() {
  if (!yerel) return false;
  girisDenendi = false;
  if (await girisYap()) basarimlariGuncelle(null);
  try {
    await yerel.goster();
    return true;
  } catch {
    return false;
  }
}

// Bir seviye bitince Oyun'un topladığı istatistik → sayaçlar
export function seviyeIstatistigi(ist, { basarili, kalan, ek, puan }) {
  const e = {};
  if (ist) {
    e.meyve = ist.meyve || 0;
    // Albümde meyve başına sayı (23 Aralık 2026'dan beri)
    for (let i = 0; i < 6; i++) if (ist.tur && ist.tur[i]) e['tur' + i] = ist.tur[i];
    e.cizgili = ist.cizgili || 0;
    e.bomba = ist.bomba || 0;
    e.gokkusagi = ist.gokkusagi || 0;
    for (const [k, v] of Object.entries(ist.birlesim || {})) e['b_' + k] = v;
    if (ist.fantastic) e['max:fantastic'] = 1;
    if (ist.senlik) e.senlik = 1;
  }
  if (basarili) {
    if (kalan === 0) e['max:sonhamle2'] = 1; // eski 'sonhamle' sayacı her galibiyette artıyordu (22 Aralık 2026)
    if (ek) e['max:ikinci'] = 1;
    const saat = new Date().getHours();
    if (saat < 5) e['max:gece'] = 1;
    // Haftalık puan: bu hafta kazanılan seviyelerin puanları toplanır (hafta değişince sıfırdan)
    e['hafta:' + haftaAnahtari()] = Math.max(0, Math.floor(puan || 0));
  }
  return sayacEkle(e);
}
