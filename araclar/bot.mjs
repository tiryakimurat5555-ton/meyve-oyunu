// Seviye botu: seviye-testi.mjs ile çift üreticisinin (cift-uretici.mjs) ortak oyun döngüsü.
// Bot her hamlede adaylardan hedefe en çok katkı yapanı seçer; inen parça (tohum, civciv, anahtar...) seviyelerinde iki hamle ileri bakar.
import * as M from '../oyun/mantik.js';
import { acikHedef, hedefTamam, yildizHesapla } from '../oyun/seviyeler.js';

// mulberry32: hızlı ve kaliteli rastgele üreteç (eski basit üreteç tekrarlı diziler verip sonuçları çarpıtıyordu)
let tohum = Number(process.env.TOHUM || 99) >>> 0;
export const tohumAyarla = (n) => {
  tohum = Number(n) >>> 0;
};
export const rnd = () => {
  tohum = (tohum + 0x6d2b79f5) >>> 0;
  let t = tohum;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Hamleyi uygular, zincirleri çözer (oyundaki bot ile aynı fonksiyon).
export const oyna = (t, oz, engel, a, b, izinli, zemin) => M.hamleSonucu(t, oz, engel, a, b, izinli, rnd, zemin);

// Seviye tanımının tutarlılık denetimi. Dönüş: hata metinleri listesi (boşsa sorun yok).
export function seviyeDenetle(sv) {
  const hatalar = [];
  M.seviyeKur(sv);
  // Düzen ile hedef sayıları tutarlı mı?
  if (sv.duzen) {
    const say = M.duzenSayilari(sv.duzen);
    for (const k of Object.keys(say)) if ((sv.hedef[k] || 0) !== say[k]) hatalar.push(`düzende ${say[k]} ${k}, hedef ${sv.hedef[k] || 0}`);
    for (const k of M.DUZEN_HEDEF_ANAHTAR) if (sv.hedef[k] && !say[k]) hatalar.push(`hedefte ${k} var, düzende yok`);
    for (let c = 0; c < 8; c++) {
      let a = 7;
      while (a >= 0 && sv.duzen[a][c] === 'x') a--;
      if (a >= 0 && M.INEN_DUZEN.includes(sv.duzen[a][c])) hatalar.push(`inen parça en alt sırada başlıyor (${c}. sütun)`);
    }
  }
  // Sandık: hücreleri kumlu olmalı, sayısı hedefle aynı
  if (sv.sandiklar) {
    for (const sd of sv.sandiklar) for (const [r, c] of M.sandikHucreleri(sd)) if (!sv.duzen || sv.duzen[r][c] !== 'r') hatalar.push(`sandık hücresi kumsuz (${r},${c})`);
    if ((sv.hedef.sandik || 0) !== sv.sandiklar.length) hatalar.push(`${sv.sandiklar.length} sandık, hedef ${sv.hedef.sandik}`);
  }
  // Anahtarın sütununda altında kafes olmamalı (kafesli meyve temizlenmez, anahtar takılı kalır)
  if (sv.duzen)
    for (let c = 0; c < 8; c++)
      for (let r = 0; r < 8; r++)
        if (sv.duzen[r][c] === 'a' && sv.duzen.slice(r + 1).some((s) => s[c] === 'c')) hatalar.push(`anahtarın (${c + 1}. sütun) altında kafes var`);
  // Akış zincirleri her deliksiz hücreyi bir kez içermeli (kapılar döngü kurmamalı)
  {
    const d = M.duzenliTahta(sv.duzen, rnd);
    const zs = M.akisZincirleri(d.t);
    const say = zs.reduce((a, z) => a + z.length, 0);
    const delik = d.t.flat().filter((v) => M.gecilmezMi(v)).length;
    if (say !== 64 - delik) hatalar.push(`akış zincirleri ${say} hücre, olması gereken ${64 - delik} (kapı döngüsü?)`);
  }
  return hatalar;
}

// Bir seviyeyi `deneme` kez oynar. Dönüş: { gecen, puanlar (geçen oyunların şenlikli puanı), kayipNeden }
// ADIL=1: bot, düşecek yeni meyveleri ÖNCEDEN GÖRMEZ (22 Aralık 2026). Eski ölçüm seçtiği hamlenin şanslı benzetimini aynen uyguluyordu
// (30 aday içinden en iyi zinciri alıyordu), gerçek oyuncudan çok daha iyi çıkıyordu. K = bir hamle kaç rastgele düşüşle ortalanıyor.
const ADIL = Number(process.env.ADIL || 0);
const oynaAdil = (t, oz, engel, h, sv, zemin, d0) => {
  let s = null, deger = 0;
  for (let i = 0; i < ADIL; i++) { s = oyna(t, oz, engel, h[0], h[1], sv.ozel, zemin); deger += M.hamleDegeri(s, sv.hedef, d0); }
  return { s, deger: deger / ADIL };
};
export function botOyna(sv, deneme, aday = 30, bas = null) {
  let gecen = 0;
  const puanlar = [];
  const kayipNeden = {};
  for (let d = 0; d < deneme; d++) {
    // Önce seviyeKur: düzen kurulurken seviye listeleri (hayvanlar, zincirler, yılanlar…) etkin seviyeden okunur
    // (20 Aralık 2026 düzeltmesi: önceden ilk oyun bir önceki seviyenin listeleriyle kuruluyordu, Oyun.js'te doğru sıradaydı)
    M.seviyeKur(sv);
    let durum = M.duzenliTahta(sv.duzen, rnd);
    let { t, oz, engel, zemin } = durum;
    if (bas && bas.length) M.baslangicOzelleri(t, oz, engel, bas, rnd);
    let puan = 0;
    const top = M.kalanlariYaz(M.baslangicToplanan(sv, engel), engel, zemin);
    let hamle = sv.hamle;
    let yapilan = 0;
    let bos = 0;
    let kaybetti = false;
    while (hamle > 0 && !hedefTamam(sv, top, puan)) {
      // Oyuncu sisin altını göremez: bot kararını görünür tahtada verir
      const gercek = t;
      t = M.gorunurTahta(gercek, engel);
      let hl = M.tumHamleler(t, oz, engel, zemin);
      if (!hl.length && t !== gercek) {
        t = gercek;
        hl = M.tumHamleler(t, oz, engel, zemin);
      }
      if (!hl.length) {
        t = gercek;
        // Karıştır: yalnız renkli, engelsiz, özel olmayan meyveler karışır
        if (++bos > 50) break;
        const k = M.karistir(t, rnd);
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (M.serbestMi(engel[r][c]) && !oz[r][c]) t[r][c] = k[r][c];
        continue;
      }
      const adaylar = hl.length <= aday ? hl : Array.from({ length: aday }, () => hl[Math.floor(rnd() * hl.length)]);
      const d0 = M.inenDerinligi(t);
      const sonuclar = [];
      let en = null;
      for (const h of adaylar) {
        let s, deger;
        if (ADIL) ({ s, deger } = oynaAdil(t, oz, engel, h, sv, zemin, d0));
        else { s = oyna(t, oz, engel, h[0], h[1], sv.ozel, zemin); deger = M.hamleDegeri(s, sv.hedef, d0); }
        sonuclar.push({ h, s, deger });
        if (!en || deger > en.deger) en = { deger, s, h };
      }
      // İnen parça (tohum, civciv, anahtar) seviyelerinde iki hamle ileri bakar
      if (M.inenHedefMi(sv.hedef) && !M.inenToplandi(en.s.sayac)) {
        sonuclar.sort((a, b) => b.deger - a.deger);
        let en2 = null;
        for (const x of sonuclar.slice(0, 6)) {
          const hl2 = M.tumHamleler(x.s.t, x.s.oz, x.s.engel, x.s.zemin).slice(0, 20);
          let iki = 0;
          const dd = M.inenDerinligi(x.s.t);
          for (const h2 of hl2) {
            const s2 = oyna(x.s.t, x.s.oz, x.s.engel, h2[0], h2[1], sv.ozel, x.s.zemin);
            iki = Math.max(iki, M.inenDegeri(s2, dd));
          }
          const tp = x.deger + iki * 0.8;
          if (!en2 || tp > en2.tp) en2 = { tp, s: x.s, h: x.h };
        }
        if (en2) en = en2;
      }
      if (ADIL || t !== gercek) en.s = oyna(gercek, oz, engel, en.h[0], en.h[1], sv.ozel, zemin);
      ({ t, oz, engel, zemin } = en.s);
      puan += en.s.puan;
      M.sayacEkle(top, en.s.sayac);
      hamle--;
      hamle += (en.s.sayac.kumsaati || 0) * M.KUM_HAMLE;
      if (en.s.sayac.yasak) hamle--;
      yapilan++;
      // Hamle sonrası kurallar (sarmaşık/mantar yayılır, bant kayar, bukalemun renk değiştirir, saatler azalır)
      const k = M.hamleSonrasiKurallar({ t, oz, engel, zemin }, sv, { yapilan, kesilen: en.s.sayac, top, puan, hedefTamam, sonHamle: en.h }, rnd);
      ({ t, oz, engel, zemin } = k.durum);
      puan += k.puan;
      M.sayacEkle(top, k.sayac);
      M.kalanlariYaz(top, engel, zemin);
      hamle -= k.ceza || 0;
      if (k.kaybetti) {
        kaybetti = true;
        kayipNeden.saat = (kayipNeden.saat || 0) + 1;
        break;
      }
    }
    const ok = !kaybetti && hedefTamam(sv, top, puan);
    if (ok) {
      gecen++;
      puanlar.push(puan + Math.min(15, hamle) * 220 + Math.max(0, hamle - 15) * 100);
    }
  }
  puanlar.sort((a, b) => a - b);
  return { gecen, puanlar, kayipNeden };
}

// EĞRİ ÖLÇÜMÜ (22 Aralık 2026): her oyun bol hamleyle (tavan) bir kez oynanır, kazanmak için gereken en az başlangıç hamlesi yazılır;
// tek ölçüm bütün hamle sayılarının geçme oranını verir. Bot düşecek meyveleri görmez (adil, `adil` düşüş ortalaması).
// Dönüş: oyun başına { gerek: en az hamle (Infinity = kazanamadı), puan, kullan: harcanan, puanlar: [hamle k sonunda puan] }
export function egriOlc(sv, deneme, tavan, adil = 3, aday = 30) {
  const cikti = [];
  for (let d = 0; d < deneme; d++) {
    M.seviyeKur(sv);
    let { t, oz, engel, zemin } = M.duzenliTahta(sv.duzen, rnd);
    let puan = 0;
    const top = M.kalanlariYaz(M.baslangicToplanan(sv, engel), engel, zemin);
    let kullan = 0;
    let gerek = 0;
    let yapilan = 0;
    let bos = 0;
    let kaybetti = false;
    const puanlar = [0];
    while (kullan < tavan && yapilan < tavan * 2 && !hedefTamam(sv, top, puan)) {
      const gercek = t;
      let g = M.gorunurTahta(gercek, engel);
      let hl = M.tumHamleler(g, oz, engel, zemin);
      if (!hl.length && g !== gercek) {
        g = gercek;
        hl = M.tumHamleler(g, oz, engel, zemin);
      }
      if (!hl.length) {
        if (++bos > 50) break;
        const k = M.karistir(t, rnd);
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (M.serbestMi(engel[r][c]) && !oz[r][c]) t[r][c] = k[r][c];
        continue;
      }
      gerek = Math.max(gerek, kullan + 1);
      const adaylar = hl.length <= aday ? hl : Array.from({ length: aday }, () => hl[Math.floor(rnd() * hl.length)]);
      const d0 = M.inenDerinligi(g);
      const hedef = acikHedef(sv.hedef, top);
      const inen = M.inenHedefMi(hedef);
      const sonuclar = [];
      for (const h of adaylar) {
        let s = null;
        let deger = 0;
        let indi = 0;
        for (let i = 0; i < adil; i++) {
          s = oyna(g, oz, engel, h[0], h[1], sv.ozel, zemin);
          deger += M.hamleDegeri(s, hedef, d0) / adil;
          if (inen && M.inenToplandi(s.sayac)) indi++;
        }
        sonuclar.push({ h, s, deger, indi: indi === adil });
      }
      sonuclar.sort((a, b) => b.deger - a.deger);
      let en = sonuclar[0];
      if (inen && !en.indi) {
        let en2 = null;
        for (const x of sonuclar.slice(0, 6)) {
          let iki = 0;
          const dd = M.inenDerinligi(x.s.t);
          for (const h2 of M.tumHamleler(x.s.t, x.s.oz, x.s.engel, x.s.zemin).slice(0, 20)) {
            const s2 = oyna(x.s.t, x.s.oz, x.s.engel, h2[0], h2[1], sv.ozel, x.s.zemin);
            iki = Math.max(iki, M.inenDegeri(s2, dd));
          }
          const tp = x.deger + iki * 0.8;
          if (!en2 || tp > en2.tp) en2 = { tp, h: x.h };
        }
        en = en2;
      }
      const s = oyna(gercek, oz, engel, en.h[0], en.h[1], sv.ozel, zemin);
      ({ t, oz, engel, zemin } = s);
      puan += s.puan;
      M.sayacEkle(top, s.sayac);
      kullan += 1 - (s.sayac.kumsaati || 0) * M.KUM_HAMLE + (s.sayac.yasak ? 1 : 0);
      yapilan++;
      const k = M.hamleSonrasiKurallar({ t, oz, engel, zemin }, sv, { yapilan, kesilen: s.sayac, top, puan, hedefTamam, sonHamle: en.h }, rnd);
      ({ t, oz, engel, zemin } = k.durum);
      puan += k.puan;
      M.sayacEkle(top, k.sayac);
      M.kalanlariYaz(top, engel, zemin);
      kullan += k.ceza || 0;
      puanlar.push(puan);
      if (k.kaybetti) {
        kaybetti = true;
        break;
      }
    }
    const ok = !kaybetti && hedefTamam(sv, top, puan);
    cikti.push({ gerek: ok ? gerek : Infinity, puan, kullan, puanlar, son: { t, oz, engel, zemin } });
  }
  return cikti;
}
export const egriOran = (e, h) => e.filter((x) => x.gerek <= h).length / e.length;
// h hamleyle kazanan oyunların şenlikli puanları (artan)
export const egriPuanlar = (e, h) => e.filter((x) => x.gerek <= h).map((x) => x.puan + Math.min(15, Math.max(0, h - x.kullan)) * 220 + Math.max(0, h - x.kullan - 15) * 100).sort((a, b) => a - b);

// Geçen botların puanlarından yıldız eşikleri: 2★ ≈ %40'lık, 3★ ≈ %75'lik (250'ye yuvarlı)
export function yildizEsikleri(puanlar) {
  const yuzde = (p) => (puanlar.length ? puanlar[Math.min(puanlar.length - 1, Math.floor(puanlar.length * p))] : 0);
  const yuvarla = (x) => Math.round(x / 250) * 250;
  return [yuvarla(yuzde(0.4)), yuvarla(yuzde(0.75))];
}

export function ortalamaYildiz(sv, puanlar, deneme) {
  const y = puanlar.map((p) => yildizHesapla(sv, p, true));
  return y.length ? y.reduce((a, b) => a + b, 0) / deneme : 0;
}
