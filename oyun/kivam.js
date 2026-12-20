// HEDEF KIVAMI (20 Aralık 2026, Murat: "Gerçek oyun hedefleri kıvamına getir. Güzel bir algoritma oluştur")
// Gerçek bir eşleştirme oyununda seviye "az hedef + çok az hamle" değil, "dolu bir hedef + rahat bir hamle sayısı"dır:
// oyuncu 18-30 hamlede tahtadaki bol buzu/karı/kasayı temizlemeye çalışır ve sona doğru gerilir.
// Bu dosya seviyeye EK HEDEF ekler: tarifteki [harf, n] ile tahtanın boş karelerine n adet engel (buz/kar/kasa/sis) konur,
// hedef sayıları düzenden yeniden sayılır. Yerleşim deterministiktir (seviye no tohumlu) ve SİMETRİKTİR (sol-sağ ayna):
// görenler için düzenli, elle çizilmiş gibi bir desen çıkar. Engeller önce orta satırlara, sonra kenarlara yayılır.
// Hamle sayısı ve ek engel sayısı araclar/kivam.mjs ile botla ayarlanır (oyun/zorluk.js hedefOran'a göre).
import { duzenSayilari, DUZEN_HEDEF_ANAHTAR } from './mantik';

// Hedef hamle sayısı (gerçek oyun kıvamı): normal seviye 51'de 16, 300'de 20, 3000'de 28; zor seviyede +3;
// her seviyede ±2 çeşitlilik (aynı bölümde hepsi aynı sayıda olmasın)
export function kivamHamle(no, zor) {
  const b = no <= 300 ? 16 + (4 * (no - 51)) / 249 : Math.min(28, 20 + (8 * (no - 300)) / 2700);
  const cesit = ((no * 7) % 5) - 2;
  return Math.max(12, Math.round(b + (zor ? 3 : 0) + cesit));
}

// Seviyenin mevcut hedeflerine göre eklenecek engel harfi: aynı türden "yığın" en doğal olanı
const SIRA = [['buz', 'b'], ['kar', 's'], ['kasa', 'k'], ['sis', 'g']];
export function kivamHarfi(sv) {
  for (const [k, h] of SIRA) if (sv.hedef && sv.hedef[k]) return h;
  return 'b';
}

function rastgele(tohum) {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Seviyede listelerle anılan kareler (hayvan, zincir, sandık, nota, yol, kapı…): bunlara dokunulmaz
function anilanKareler(sv) {
  const s = new Set();
  const gez = (x, d) => {
    if (d > 5 || x == null || typeof x !== 'object') return;
    if (Array.isArray(x) && x.length >= 2 && Number.isInteger(x[0]) && Number.isInteger(x[1]) && x[0] >= 0 && x[0] < 8 && x[1] >= 0 && x[1] < 8) s.add(x[0] * 8 + x[1]);
    for (const k of Object.keys(x)) if (k !== 'duzen' && k !== 'hedef' && k !== 'yildiz' && k !== 'mozaik') gez(x[k], d + 1);
  };
  gez(sv, 0);
  // 2x2 kaplayanlar (dev meyve, değirmen çarkı) yalnız sol üst köşeleriyle anılır: dört karesi de dokunulmaz
  for (const [r, c] of [...(sv.devler || []), ...(sv.carklar || [])]) for (const [a, b] of [[r, c], [r + 1, c], [r, c + 1], [r + 1, c + 1]]) s.add(a * 8 + b);
  // Tren rayı ve ışık hattı satırları boş kalsın
  for (const r of [sv.ray, sv.isik].flat()) if (Number.isInteger(r)) for (let c = 0; c < 8; c++) s.add(r * 8 + c);
  return s;
}

// Aday kareler, yerleşim sırasıyla: [[r, c], [r, 7-c]] çiftleri. Orta satırlar (2-5) önce, sonra 1 ve 6, en son 0 ve 7.
export function kivamAdaylari(sv) {
  const duzen = sv.duzen || Array(8).fill('........');
  const anilan = anilanKareler(sv);
  const bos = (r, c) => duzen[r][c] === '.' && !anilan.has(r * 8 + c);
  const rnd = rastgele(sv.no * 2654435761);
  const katman = [[2, 3, 4, 5], [1, 6], [0, 7]];
  const sira = [];
  for (const satirlar of katman) {
    const k = [];
    for (const r of satirlar) for (let c = 0; c < 4; c++) if (bos(r, c) && bos(r, 7 - c)) k.push([r, c]);
    // Karıştır ama bitişik kümeler oluşsun: rastgele bir başlangıçtan yakınlık sırasıyla
    for (let i = k.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [k[i], k[j]] = [k[j], k[i]];
    }
    if (k.length) {
      const sec = [k.shift()];
      while (k.length) {
        const [r0, c0] = sec[sec.length - 1];
        let en = 0;
        let ed = 1e9;
        k.forEach(([r, c], i) => {
          const d = Math.abs(r - r0) + Math.abs(c - c0) + rnd() * 1.5;
          if (d < ed) [ed, en] = [d, i];
        });
        sec.push(k.splice(en, 1)[0]);
      }
      sira.push(...sec);
    }
  }
  return sira.map(([r, c]) => [[r, c], [r, 7 - c]]);
}

// En çok kaç çift eklenebilir: oynanır karelerin (delik hariç) en çok %55'i engelli olsun
export function kivamTavan(sv) {
  const duzen = sv.duzen || Array(8).fill('........');
  let dolu = 0;
  let oyun = 0;
  for (const s of duzen)
    for (const h of s)
      if (h !== 'x') {
        oyun++;
        if (h !== '.') dolu++;
      }
  return Math.max(0, Math.min(kivamAdaylari(sv).length, Math.floor((Math.floor(oyun * 0.55) - dolu) / 2)));
}

// Seviyeye kıvam uygular: kivam = [harf, ciftSayisi]. Yeni nesne döner (girdi değişmez).
export function kivamUygula(sv, kivam) {
  if (!kivam || !kivam[1]) return sv;
  const [harf, n] = kivam;
  const duzen = (sv.duzen || Array(8).fill('........')).map((s) => s.split(''));
  for (const cift of kivamAdaylari(sv).slice(0, n)) for (const [r, c] of cift) duzen[r][c] = harf;
  const yeni = { ...sv, duzen: duzen.map((s) => s.join('')), hedef: { ...sv.hedef } };
  const say = duzenSayilari(yeni.duzen);
  for (const k of DUZEN_HEDEF_ANAHTAR) if (say[k]) yeni.hedef[k] = say[k];
  yeni.kivam = kivam;
  return yeni;
}
