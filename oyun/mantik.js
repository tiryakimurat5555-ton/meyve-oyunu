// Meyve oyununun saf mantığı: tahta, eşleşme bulma, yerçekimi, hamle kontrolü, karıştırma.
// Bu dosya React'ten bağımsızdır; node ile test edilebilir (araclar/mantik-testi.js).
// Tahta: tahta[satir][sutun] = tür numarası (0..TUR_SAYISI-1) ya da boş için -1.

export const SATIR = 8;
export const SUTUN = 8;
export const TUR_SAYISI = 6;
// Gökkuşağı meyvesinin rengi yoktur; hiçbir meyveyle eşleşmez.
export const GOKKUSAGI = 9;
// Kasa: meyve değil; eşleşmez, takas edilemez, yerçekimiyle düşer. Kat sayısı engel ızgarasında tutulur.
export const KASA = 20;
// Fıçı (Bağ Bozumu): kasa gibi davranır (takas/eşleşme yok, düşer, yanında eşleşme ya da özel parça bir kat azaltır) ama 3 katlıdır.
// Ödüllü fıçı kırılınca yerinde özel meyve (çizgili ya da bomba) çıkar.
export const FICI = 22;
export const FICI_ODUL = 23;
// Yumurta (Kuş Yuvası): kasa gibi (2 kat), kırılınca yerinde civciv çıkar. Civciv tohum gibi iner, en alta inince yuvaya uçar.
// Kafes ve anahtar: engel 'kafes' meyveyi kilitler; eşleşme, özel parça ve çekiç kafesi açmaz, kafesli meyve de temizlenmez.
// ANAHTAR tohum gibi iner; en alta inince tahtadaki bütün kafesler açılır (hedef.kafes). Düzende 'c' kafesli meyve, 'a' anahtar.
export const ANAHTAR = 26;
export const YUMURTA = 24;
export const CIVCIV = 25;
// Arı kovanı (Kovan Arıları): kasa gibi vurulur ama kırılmaz; her vuruşta bir yardımcı arı çıkar, arı rastgele bir engele vurur
// (ariHedefleri). Düzende 'w'.
export const KOVAN = 31;
export const kasaMi = (v) => v === KASA || v === FICI || v === FICI_ODUL || v === YUMURTA || v === KOVAN || v === KOMUR || v === 77;
// Kafes gibi kilitleyen engeller: kafes ve zincir ('zn<id>')
const kafesliMi = (e) => e === 'kafes' || (typeof e === 'string' && e.startsWith('zn'));
export const ficiMi = (v) => v === FICI || v === FICI_ODUL;
// Tohum (4. bölüm sonrası, Çiçek Bahçesi): meyve değil; eşleşmez, patlamaz, takas edilebilir, yerçekimiyle düşer.
// En alt sıraya inince toplanır (çiçek açar). Özel parçalar ona işlemez.
export const TOHUM = 21;
// Delik (Kristal Bahçe, şekilli tahtalar): tahtada olmayan kare. Hiç değişmez, eşleşmez, takas edilmez, özel parçalar
// onu atlar; meyveler sütunda deliğin üstünden atlayarak düşer. Düzende 'x'.
export const DELIK = 30;
export const delikMi = (v) => v === DELIK;
// Balon (Balon Festivali): düşmez; yerçekimi onu delik gibi atlar (meyveler yanından geçip iner). Yanında eşleşme olunca ya da özel
// parça değince bir kare yükselir (üstündeki parçayla yer değiştirir); en üst hücredeyken yükselirse uçup gider (hedef.balon). Düzende 'o'.
export const BALON = 27;
export const balonMi = (v) => v === BALON;
// Kurbağa (Kurbağa Gölü): M.KURBAGA, engel 'kurb<n>' (n = yediği meyve). Takas edilebilir, eşleşmez, düşer. Her hamleden sonra yanındaki
// sade bir meyveye zıplayıp onu yer (meyve toplanmış sayılır). KURBAGA_DOY meyve yiyince doyar: çevresindeki 3x3 patlar, kurbağa gider
// (hedef.kurbaga). Düzende 'q'.
export const KURBAGA = 28;
// Fener (Fener Bahçesi): M.FENER; takas edilmez, eşleşmez, düşer. Yanındaki eşleşme işlemez; yalnız özel parça alanına girince
// (ya da çekiçle) yanar ve gider (hedef.fener). Düzende 'l'.
export const FENER = 29;
// Domino (Domino Bahçesi): M.DOMINO, engel 'domy' (yatay) / 'domd' (dikey). Takas yok, eşleşmez, düşer. Yanında eşleşme ya da özel
// parça değince devrilir: aynı yönde yan yana bitişik bütün dominolar birlikte devrilir ve dizinin iki ucundaki hücreler de patlar
// (hedef.domino). Düzende 'd' yatay, 'D' dikey.
export const DOMINO = 32;
export const dominoMi = (v) => v === DOMINO;
// Kartopu (Kartopu Tepesi): M.KARTOPU, engel 'kt<n>' (n = boy, 1-3). Tohum gibi iner (takas edilir, eşleşmez, düşer); yanında
// eşleşme oldukça büyür (en çok 3). En alta inince yuvarlanıp patlar: boy 1 artı, boy 2 3x3, boy 3 5x5 (hedef.kartopu). Düzende 'n'.
export const KARTOPU = 33;
export const ktMi = (e) => typeof e === 'string' && e.startsWith('kt');
export const ktDeger = (e) => Number(e.slice(2)) || 1;
export function kartopuAlani(r, c, boy) {
  const h = [];
  const y = boy >= 3 ? 2 : 1;
  for (let i = r - y; i <= r + y; i++)
    for (let j = c - y; j <= c + y; j++) {
      if (i < 0 || j < 0 || i >= SATIR || j >= SUTUN) continue;
      if (boy <= 1 && i !== r && j !== c) continue;
      h.push([i, j]);
    }
  return h;
}
// İstiridye (İnci Koyu): M.ISTIRIDYE, engel 'ist0' (kapalı) / 'ist1' (açık). Yerinden oynamaz (yerçekimi onu atlar), takas edilmez.
// Her hamleden sonra açılır ya da kapanır. AÇIKKEN yanında eşleşme olursa ya da özel parça değerse inci verir ve gider (hedef.istiridye);
// kapalıyken hiçbir şey işlemez. Düzende 'i' kapalı, 'I' açık başlar.
export const ISTIRIDYE = 34;
export const istMi = (e) => e === 'ist0' || e === 'ist1';
export function istiridyeDegistir(engel) {
  return engel.map((s) => s.map((e) => (e === 'ist0' ? 'ist1' : e === 'ist1' ? 'ist0' : e)));
}
export const KURBAGA_DOY = 5;
export const kurbMi = (e) => typeof e === 'string' && e.startsWith('kurb');
export const kurbDeger = (e) => Number(e.slice(4));
const gecilmez = (v) => v === DELIK || v === BALON || v === ISTIRIDYE || nesneMi(v) || v === VAGON || v === KAPALI;
export const gecilmezMi = (v) => gecilmez(v);
// Bir sütunda meyvelerin inebileceği en alt satır (tohum oraya inince toplanır)
export function enAltSatir(t, c) {
  for (let r = SATIR - 1; r >= 0; r--) if (t[r][c] !== DELIK) return r;
  return -1;
}
// Sis (Gece Bahçesi): engel 'sis'. Buz gibi meyveyi örter (takas edilemez; eşleşmeye katılınca, yanında eşleşme olunca, özel parça
// ya da çekiç değince dağılır, meyve kalır) ama üstelik altındaki meyveyi GİZLER: oyuncu (ve bot/ipucu) onu göremez.
// Mantar (Mantar Ormanı): engel 'mantar', sarmaşık gibi (takas yok; eşleşme / komşu eşleşme / özel parça / çekiç keser, meyve kalır)
// ama yayılma kuralı farklı: kesilse de kesilmese de her 3 hamlede bir yanındaki bir meyveye yayılır. Düzende 'm'.
export const MANTAR_ARALIK = 3;
export const ortuMu = (e) => e === 'buz' || e === 'sarmasik' || e === 'sis' || e === 'mantar' || e === 'lav' || e === 'tas' || e === 'su' || e === 'ag' || e === 'kos' || e === 'blk' || e === 'ip';
// Botun ve ipucunun gördüğü tahta: sisli hücrelerin türü bilinmez (birbirleriyle de eşleşmeyen benzersiz değerler)
export function gorunurTahta(t, engel) {
  if (!engel) return t;
  let var_ = false;
  const g = t.map((s, r) => s.map((v, c) => {
    if (engel[r][c] === 'sis' || (renkli(v) && karanlikMi(engel, r, c))) {
      var_ = true;
      return 100 + r * 8 + c;
    }
    return v;
  }));
  return var_ ? g : t;
}
// Sarmaşık (Tropik Bahçe): buz gibi meyveyi sarar (engel 'sarmasik'): takas edilemez; eşleşmeye katılınca, yanında eşleşme olunca
// ya da özel parça değince kesilir, meyve kalır. Bir hamlede hiç sarmaşık kesilmezse yanındaki bir meyveye yayılır (sarmasikYay).
// Kar (Kış Bahçesi): parçayla birlikte DÜŞMEYEN zemin katmanı, zemin[r][c] = kat sayısı (0, 1, 2).
// Üstündeki parça temizlenince (eşleşme, özel parça, kırılan kasa) ya da orada özel parça oluşunca bir kat erir.
// Buz yanındaki eşleşmeyle de kırılır (Murat 25 Kasım 2026'da onayladı; önceki kural yalnız eşleşmeye katılınca kırıyordu)
let buzKomsuKirar = true;
export function buzKuraliAyarla(komsu) {
  buzKomsuKirar = !!komsu;
}

// Seviyede kullanılan tür sayısı (ilk seviyelerde 5: erik çıkmaz)
let etkinTur = TUR_SAYISI;
export function turSayisiAyarla(n) {
  etkinTur = Math.max(3, Math.min(TUR_SAYISI, n));
}

export function rastgeleTur(rnd = Math.random) {
  return Math.floor(rnd() * etkinTur);
}

const renkli = (tur) => tur >= 0 && tur < TUR_SAYISI;

export function kopya(t) {
  return t.map((s) => s.slice());
}

// Bu hücreye bu tür konursa hemen üçlü oluşur mu (soldan ve yukarıdan bakar; ilk dolum için)
function ucluOlusturur(t, r, c, tur) {
  if (c >= 2 && t[r][c - 1] === tur && t[r][c - 2] === tur) return true;
  if (r >= 2 && t[r - 1][c] === tur && t[r - 2][c] === tur) return true;
  return false;
}

// Eşleşmesiz ve en az bir hamlesi olan yeni tahta
export function yeniTahta(rnd = Math.random) {
  for (let deneme = 0; deneme < 200; deneme++) {
    const t = [];
    for (let r = 0; r < SATIR; r++) {
      t.push([]);
      for (let c = 0; c < SUTUN; c++) {
        let tur;
        let say = 0;
        do {
          tur = rastgeleTur(rnd);
          say++;
        } while (ucluOlusturur(t, r, c, tur) && say < 50);
        t[r].push(tur);
      }
    }
    if (eslesmeleriBul(t).length === 0 && hamleBul(t)) return t;
  }
  throw new Error('Tahta kurulamadı');
}

// Yatay ve dikey üç ve üzeri dizileri bulur.
// Dönüş: [{ tur, hucreler: [[r,c],...], yon: 'yatay'|'dikey' }]
export function eslesmeleriBul(t) {
  const gruplar = [];
  for (let r = 0; r < SATIR; r++) {
    let c = 0;
    while (c < SUTUN) {
      const tur = t[r][c];
      let son = c;
      while (son + 1 < SUTUN && renkli(tur) && t[r][son + 1] === tur) son++;
      if (renkli(tur) && son - c + 1 >= 3) {
        const h = [];
        for (let k = c; k <= son; k++) h.push([r, k]);
        gruplar.push({ tur, hucreler: h, yon: 'yatay' });
      }
      c = son + 1;
    }
  }
  for (let c = 0; c < SUTUN; c++) {
    let r = 0;
    while (r < SATIR) {
      const tur = t[r][c];
      let son = r;
      while (son + 1 < SATIR && renkli(tur) && t[son + 1][c] === tur) son++;
      if (renkli(tur) && son - r + 1 >= 3) {
        const h = [];
        for (let k = r; k <= son; k++) h.push([k, c]);
        gruplar.push({ tur, hucreler: h, yon: 'dikey' });
      }
      r = son + 1;
    }
  }
  return gruplar;
}

// Gruplardaki hücrelerin tekil listesi
export function silinecekler(gruplar) {
  const gor = new Set();
  const liste = [];
  for (const g of gruplar) {
    for (const [r, c] of g.hucreler) {
      const k = r * SUTUN + c;
      if (!gor.has(k)) {
        gor.add(k);
        liste.push([r, c]);
      }
    }
  }
  return liste;
}

export function komsuMu(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
}

export function takasla(t, a, b) {
  const y = kopya(t);
  const g = y[a[0]][a[1]];
  y[a[0]][a[1]] = y[b[0]][b[1]];
  y[b[0]][b[1]] = g;
  return y;
}

// Eşleşme oluşturan ilk takası bulur (ipucu ve "hamle kaldı mı" denetimi için). Yoksa null.
// kilit: takas edilemeyen hücreler (buzlu meyve, kasa). Verilmezse kasalar yine de kilitli sayılır.
export function hamleBul(t, oz, kilit) {
  const kilitli = (r, c) => kasaMi(t[r][c]) || gecilmez(t[r][c]) || t[r][c] === FENER || t[r][c] === DOMINO || (kilit && kilit[r][c]);
  // Gökkuşağı her komşusuyla takas edilebilir; iki özel parça yan yanaysa birleşim de bir hamledir
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      if (kilitli(r, c)) continue;
      if (t[r][c] === GOKKUSAGI) {
        for (const b of [[r, c + 1], [r, c - 1], [r + 1, c], [r - 1, c]])
          if (b[0] >= 0 && b[1] >= 0 && b[0] < SATIR && b[1] < SUTUN && !kilitli(b[0], b[1])) return [[r, c], b];
      }
      if (oz && oz[r][c]) {
        if (c + 1 < SUTUN && oz[r][c + 1] && !kilitli(r, c + 1)) return [[r, c], [r, c + 1]];
        if (r + 1 < SATIR && oz[r + 1][c] && !kilitli(r + 1, c)) return [[r, c], [r + 1, c]];
      }
    }
  for (let r = 0; r < SATIR; r++) {
    for (let c = 0; c < SUTUN; c++) {
      const komsular = [
        [r, c + 1],
        [r + 1, c],
      ];
      for (const b of komsular) {
        if (b[0] >= SATIR || b[1] >= SUTUN) continue;
        if (kilitli(r, c) || kilitli(b[0], b[1])) continue;
        if (t[r][c] === t[b[0]][b[1]]) continue;
        if (eslesmeleriBul(takasla(t, [r, c], b)).length) return [[r, c], b];
      }
    }
  }
  return null;
}

// Boş (-1) hücreleri yerçekimiyle doldurur.
// Dönüş: { tahta, kaymalar: [{ eski:[r,c], yeni:[r,c] }], yeniler: [{ yeni:[r,c], tur, kacinci }] }
// kacinci: o sütunda yukarıdan düşen kaçıncı yeni meyve (1 = en alttaki); başlangıç yüksekliği için.
// Akış zincirleri: her zincir, parçaların düştüğü hücrelerin aşağıdan yukarı sırasıdır. Delikler atlanır; akıntı kapısının
// girişindeki (sütunun en alt hücresi) parçalar çıkış hücresine (başka sütunun en üst hücresi) akar.
// Yerçekimi yönü (Uzay Bahçesi): 'asagi' | 'yukari' | 'sol' | 'sag'. Döndürülmüş çerçevede (a, b) hücresi: a = düşüş ekseni.
let yerYonu = 'asagi';
export const yercekimiYonu = () => yerYonu;
export function yonAyarla(y) {
  yerYonu = y || 'asagi';
}
// Döndürülmüş çerçeve (a: yukarıdan aşağı, b: soldan sağa) → gerçek [r, c]
function gercekHucre(a, b) {
  if (yerYonu === 'yukari') return [SATIR - 1 - a, SUTUN - 1 - b];
  if (yerYonu === 'sol') return [b, SUTUN - 1 - a];
  if (yerYonu === 'sag') return [SATIR - 1 - b, a];
  return [a, b];
}
export const YON_AD = { asagi: 'aşağı', yukari: 'yukarı', sol: 'sola', sag: 'sağa' };

export function akisZincirleri(t) {
  const alt = new Map();
  const ust = new Map();
  for (let b = 0; b < SUTUN; b++) {
    let onceki = null;
    for (let a = 0; a < SATIR; a++) {
      const [r, c] = gercekHucre(a, b);
      if (gecilmez(t[r][c])) continue;
      if (onceki) {
        alt.set(anahtar(onceki[0], onceki[1]), [r, c]);
        ust.set(anahtar(r, c), onceki);
      }
      onceki = [r, c];
    }
  }
  if (yerYonu === 'asagi') for (const k of kapilar) {
    const [gr, gc] = k.giris;
    const [cr, cc] = k.cikis;
    if (alt.has(anahtar(gr, gc)) || ust.has(anahtar(cr, cc))) continue; // geçersiz kapı (giriş en alt, çıkış en üst olmalı)
    alt.set(anahtar(gr, gc), [cr, cc]);
    ust.set(anahtar(cr, cc), [gr, gc]);
  }
  const zincirler = [];
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      if (gecilmez(t[r][c]) || alt.has(anahtar(r, c))) continue;
      // Batak hücre (altında yer yok): yukarı doğru zinciri topla
      const z = [];
      let h = [r, c];
      while (h) {
        z.push(h);
        h = ust.get(anahtar(h[0], h[1]));
      }
      zincirler.push(z);
    }
  return zincirler;
}

// Boş (-1) hücreleri yerçekimiyle doldurur.
export function yercekimi(t, rnd = Math.random) {
  const y = kopya(t);
  const kaymalar = [];
  const yeniler = [];
  for (const yerler of akisZincirleri(t)) {
    let yaz = 0;
    for (const [r, c] of yerler) {
      if (y[r][c] >= 0) {
        const [hr, hc] = yerler[yaz];
        if (r !== hr || c !== hc) {
          y[hr][hc] = y[r][c];
          y[r][c] = -1;
          kaymalar.push({ eski: [r, c], yeni: [hr, hc] });
        }
        yaz++;
      }
    }
    let kacinci = 1;
    for (let i = yaz; i < yerler.length; i++) {
      const [r, c] = yerler[i];
      const sl = etkinSeviye && etkinSeviye.selale && etkinSeviye.selale.find((x) => x[0] === c);
      const tur = sl && rnd() < SELALE_SANS ? sl[1] : rastgeleTur(rnd);
      y[r][c] = tur;
      yeniler.push({ yeni: [r, c], tur, kacinci });
      kacinci++;
    }
  }
  return { tahta: y, kaymalar, yeniler };
}

// Meyveleri karıştırır: eşleşmesiz ve hamlesi olan bir düzen bulana kadar.
export function karistir(t, rnd = Math.random) {
  // Yalnız renkli meyveler karışır; delik, kasa, tohum gibi parçalar yerinde kalır
  const yerler = [];
  const hepsi = [];
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++)
      if (renkli(t[r][c])) {
        yerler.push([r, c]);
        hepsi.push(t[r][c]);
      }
  for (let deneme = 0; deneme < 500; deneme++) {
    for (let i = hepsi.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [hepsi[i], hepsi[j]] = [hepsi[j], hepsi[i]];
    }
    const y = kopya(t);
    yerler.forEach(([r, c], i) => (y[r][c] = hepsi[i]));
    if (eslesmeleriBul(y).length === 0 && hamleBul(y)) return y;
  }
  // Olmazsa renkli yerlere yeni meyveler
  for (let deneme = 0; deneme < 500; deneme++) {
    const y = kopya(t);
    for (const [r, c] of yerler) y[r][c] = rastgeleTur(rnd);
    if (eslesmeleriBul(y).length === 0 && hamleBul(y)) return y;
  }
  return yeniTahta(rnd);
}

// Puan: 3'lü 30, 4'lü 60, 5 ve üzeri 100; zincir çarpanı (1. patlama x1, 2. x2 ...)
// ÖNERİ: Murat henüz onaylamadı.
export const OZEL_HUCRE_PUANI = 20;

export function grupPuani(boy, zincir) {
  const taban = boy >= 5 ? 100 : boy === 4 ? 60 : 30;
  return taban * Math.max(1, zincir);
}

// ---------------- Özel parçalar ----------------
// Özel parça türleri: 'satir' (satırı temizler), 'sutun' (sütunu temizler), 'bomba' (3x3), 'gokkusagi' (bir rengin hepsi).
// izinli: { cizgili, bomba, gokkusagi } — seviyeye göre hangi özel parçaların oluşabileceği.

const anahtar = (r, c) => r * SUTUN + c;

// Eşleşme gruplarından hangi özel parçaların oluşacağını bulur.
// hamle: takas edilen iki hücre (özel parça oraya konur); zincirde null.
// Dönüş: [{ hucre:[r,c], ozel, tur, hucreler:[[r,c]...] }]
export function ozelOlusumlari(gruplar, hamle, izinli) {
  if (!izinli) return [];
  // Aynı türden ve ortak hücresi olan grupları birleştir (L ve T şekilleri)
  const ebeveyn = gruplar.map((_, i) => i);
  const bul = (i) => (ebeveyn[i] === i ? i : (ebeveyn[i] = bul(ebeveyn[i])));
  for (let i = 0; i < gruplar.length; i++)
    for (let j = i + 1; j < gruplar.length; j++) {
      if (gruplar[i].tur !== gruplar[j].tur) continue;
      const a = new Set(gruplar[i].hucreler.map(([r, c]) => anahtar(r, c)));
      if (gruplar[j].hucreler.some(([r, c]) => a.has(anahtar(r, c)))) ebeveyn[bul(i)] = bul(j);
    }
  const sekiller = new Map();
  gruplar.forEach((g, i) => {
    const k = bul(i);
    if (!sekiller.has(k)) sekiller.set(k, []);
    sekiller.get(k).push(g);
  });
  const sonuc = [];
  for (const gs of sekiller.values()) {
    const hucreMap = new Map();
    for (const g of gs) for (const [r, c] of g.hucreler) hucreMap.set(anahtar(r, c), [r, c]);
    const hucreler = [...hucreMap.values()];
    const enUzun = gs.reduce((a, g) => (g.hucreler.length > a.hucreler.length ? g : a), gs[0]);
    const yatay = gs.some((g) => g.yon === 'yatay');
    const dikey = gs.some((g) => g.yon === 'dikey');
    let ozel = null;
    if (enUzun.hucreler.length >= 5 && izinli.gokkusagi) ozel = 'gokkusagi';
    else if (yatay && dikey && hucreler.length >= 5 && izinli.bomba) ozel = 'bomba';
    else if (enUzun.hucreler.length >= 4 && izinli.cizgili) ozel = enUzun.yon === 'yatay' ? 'satir' : 'sutun';
    if (!ozel) continue;
    let yer = null;
    if (hamle) for (const h of hamle) if (hucreMap.has(anahtar(h[0], h[1]))) yer = h;
    if (!yer && ozel === 'bomba') {
      // L/T'nin köşesi: hem yatay hem dikey gruptaki hücre
      const y = new Set(gs.filter((g) => g.yon === 'yatay').flatMap((g) => g.hucreler.map(([r, c]) => anahtar(r, c))));
      yer = gs.filter((g) => g.yon === 'dikey').flatMap((g) => g.hucreler).find(([r, c]) => y.has(anahtar(r, c))) || null;
    }
    if (!yer) yer = enUzun.hucreler[Math.floor((enUzun.hucreler.length - 1) / 2)];
    sonuc.push({ hucre: yer, ozel, tur: ozel === 'gokkusagi' ? GOKKUSAGI : enUzun.tur, hucreler });
  }
  return sonuc;
}

// Tahtadaki en çok bulunan renk (gökkuşağı bir patlamayla tetiklenince bunu temizler)
export function enCokTur(t) {
  const say = {};
  for (const s of t) for (const v of s) if (renkli(v)) say[v] = (say[v] || 0) + 1;
  let en = 0;
  let tur = 0;
  for (const k of Object.keys(say)) if (say[k] > en) [en, tur] = [say[k], +k];
  return tur;
}

// Bir özel parçanın etki ettiği hücreler
export function etkiAlani(ozel, r, c, t, hedefTur) {
  const h = [];
  if (ozel === 'satir') for (let k = 0; k < SUTUN; k++) h.push([r, k]);
  else if (ozel === 'sutun') for (let k = 0; k < SATIR; k++) h.push([k, c]);
  else if (ozel === 'bomba' || ozel === 'bomba5') {
    const y = ozel === 'bomba5' ? 2 : 1;
    for (let i = r - y; i <= r + y; i++) for (let j = c - y; j <= c + y; j++) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN) h.push([i, j]);
  } else if (ozel === 'arti') {
    for (let k = 0; k < SUTUN; k++) h.push([r, k]);
    for (let k = 0; k < SATIR; k++) if (k !== r) h.push([k, c]);
  } else if (ozel === 'arti3') {
    for (let d = -1; d <= 1; d++) {
      if (r + d >= 0 && r + d < SATIR) for (let k = 0; k < SUTUN; k++) h.push([r + d, k]);
      if (c + d >= 0 && c + d < SUTUN) for (let k = 0; k < SATIR; k++) h.push([k, c + d]);
    }
  } else if (ozel === 'gokkusagi') {
    const hedef = hedefTur == null ? enCokTur(t) : hedefTur;
    for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (t[i][j] === hedef) h.push([i, j]);
    h.push([r, c]);
  } else if (ozel === 'hepsi') {
    for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) h.push([i, j]);
  }
  return h;
}

// İki hücrenin takası özel bir birleşim mi? (Gökkuşağı her şeyle; diğer özel parçalar birbiriyle)
// t: tür ızgarası, oz: özel ızgarası (null ya da tür adı). Dönüş null ya da
// { merkez:[r,c], etki:'arti'|'arti3'|'bomba5'|'gokkusagi'|'hepsi', hedefTur, donusum:[{hucre, ozel}] }
export function birlesim(t, oz, a, b) {
  const oa = oz[a[0]][a[1]];
  const ob = oz[b[0]][b[1]];
  if (!oa && !ob) return null;
  const cizgili = (o) => o === 'satir' || o === 'sutun';
  if (oa === 'gokkusagi' || ob === 'gokkusagi') {
    const [g, d] = oa === 'gokkusagi' ? [a, b] : [b, a];
    const od = oz[d[0]][d[1]];
    if (od === 'gokkusagi') return { merkez: d, etki: 'hepsi', donusum: [] };
    const hedefTur = t[d[0]][d[1]];
    const donusum = [];
    if (od) {
      // O renkteki bütün meyveler aynı özel parçaya dönüşür (çizgililer yön değiştirerek)
      let k = 0;
      for (let i = 0; i < SATIR; i++)
        for (let j = 0; j < SUTUN; j++)
          if (t[i][j] === hedefTur && !(i === g[0] && j === g[1])) donusum.push({ hucre: [i, j], ozel: cizgili(od) ? (k++ % 2 ? 'sutun' : 'satir') : od });
    }
    return { merkez: g, etki: 'gokkusagi', hedefTur, donusum };
  }
  if (!oa || !ob) return null; // özel + normal: eşleşme gerekir
  if (cizgili(oa) && cizgili(ob)) return { merkez: b, etki: 'arti', donusum: [] };
  if (oa === 'bomba' && ob === 'bomba') return { merkez: b, etki: 'bomba5', donusum: [] };
  return { merkez: b, etki: 'arti3', donusum: [] };
}

// Başlangıç hücrelerinden yola çıkıp içindeki özel parçaları zincirleme tetikler.
// korunan: bu adımda yeni oluşan özel parçaların hücreleri (silinmez, tetiklenmez).
// Dönüş: { hucreler:[[r,c]...], tetiklenen:[{ hucre, ozel, alan:[[r,c]...] }] }
export function genislet(t, oz, baslangic, korunan = []) {
  const kor = new Set(korunan.map(([r, c]) => anahtar(r, c)));
  const gor = new Set();
  const liste = [];
  const sira = [];
  const tetiklenen = [];
  const ekle = ([r, c]) => {
    const k = anahtar(r, c);
    if (gor.has(k) || kor.has(k) || t[r][c] === DELIK) return;
    gor.add(k);
    liste.push([r, c]);
    if (oz[r][c]) sira.push([r, c]);
  };
  baslangic.forEach(ekle);
  while (sira.length) {
    const [r, c] = sira.shift();
    const o = oz[r][c];
    const alan = etkiAlani(o, r, c, t);
    tetiklenen.push({ hucre: [r, c], ozel: o, alan });
    alan.forEach(ekle);
  }
  return { hucreler: liste, tetiklenen };
}

// Bir çözüm adımı: eşleşmeleri bulur, oluşacak özel parçaları ayırır, silinecekleri (tetiklenen özel parçalarla) genişletir.
// ek: eşleşme dışında temizlenecek hücreler (birleşim etkisi). Dönüş: { gruplar, olusan, hucreler, tetiklenen }
// engel: null | 'buz' | kasa kat sayısı (1, 2). Dönüşe kasaVurus eklenir: bu adımda bir kez vurulan kasalar
// (eşleşmeye komşu olanlar ve özel parça alanına girenler).
export function cozumAdimi(t, oz, { hamle = null, ek = [], izinli = null, engel = null } = {}) {
  const gruplar = eslesmeleriBul(t);
  const buzlu = (r, c) => engel && (ortuMu(engel[r][c]) || saatMi(engel[r][c]) || kafesliMi(engel[r][c]) || engel[r][c] === 'buk');
  // Yeni özel parça, zaten özel parça olan ya da buzlu bir hücreye konmaz; şeklin başka bir hücresi seçilir
  const olusan = [];
  for (const o of ozelOlusumlari(gruplar, hamle, izinli)) {
    if (oz[o.hucre[0]][o.hucre[1]] || buzlu(o.hucre[0], o.hucre[1])) {
      const bos = o.hucreler.find(([r, c]) => !oz[r][c] && !buzlu(r, c));
      if (!bos) continue;
      o.hucre = bos;
    }
    olusan.push(o);
  }
  const korunan = olusan.map((o) => o.hucre);
  const g = genislet(t, oz, [...silinecekler(gruplar), ...ek], korunan);
  // Kasa vuruşları
  const vur = new Map();
  for (const [r, c] of g.hucreler) if (kasaMi(t[r][c])) vur.set(anahtar(r, c), [r, c]);
  for (const [r, c] of silinecekler(gruplar))
    for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
      if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && kasaMi(t[i][j])) vur.set(anahtar(i, j), [i, j]);
  // Balonlar: özel parça alanına girenler ve eşleşmeye komşu olanlar yükselir
  const balon = new Map();
  for (const [r, c] of g.hucreler) if (t[r][c] === BALON) balon.set(anahtar(r, c), [r, c]);
  for (const [r, c] of silinecekler(gruplar))
    for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
      if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && t[i][j] === BALON) balon.set(anahtar(i, j), [i, j]);
  // İstiridyeler: açıkken özel parça alanında ya da eşleşmeye komşuysa inci verir. Kartopları: eşleşmeye komşuysa büyür.
  const ist = new Map();
  const buyuyen = new Map();
  for (const [r, c] of g.hucreler) if (t[r][c] === ISTIRIDYE && engel && engel[r][c] === 'ist1') ist.set(anahtar(r, c), [r, c]);
  for (const [r, c] of silinecekler(gruplar))
    for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (i < 0 || j < 0 || i >= SATIR || j >= SUTUN) continue;
      if (t[i][j] === ISTIRIDYE && engel && engel[i][j] === 'ist1') ist.set(anahtar(i, j), [i, j]);
      if (t[i][j] === KARTOPU) buyuyen.set(anahtar(i, j), [i, j]);
    }
  let hucreler = g.hucreler.filter(([r, c]) => t[r][c] !== ISTIRIDYE && !kasaMi(t[r][c]) && !inenMi(t[r][c]) && t[r][c] !== BALON && t[r][c] !== KURBAGA && t[r][c] !== FENER && t[r][c] !== DOMINO && !(engel && kafesliMi(engel[r][c])));
  if (buzKomsuKirar && engel) {
    // Eşleşmeye komşu buzlar da kırılır (meyve yerinde kalır): buzlu hücre listeye eklenir
    const var_ = new Set(hucreler.map(([r, c]) => anahtar(r, c)));
    for (const [r, c] of silinecekler(gruplar))
      for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
        if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && ortuMu(engel[i][j]) && !var_.has(anahtar(i, j))) {
          var_.add(anahtar(i, j));
          hucreler.push([i, j]);
        }
  }
  // En alt sıraya inmiş tohumlar toplanır
  const tohumlar = [];
  for (const z of akisZincirleri(t)) {
    const [r, c] = z[0];
    if (inenMi(t[r][c]) && !(t[r][c] === 86 && engel && Number(String(engel[r][c]).slice(2)) !== c)) tohumlar.push([r, c]);
  }
  const fenerler = g.hucreler.filter(([r, c]) => t[r][c] === FENER);
  // Dominolar: özel parça alanındakiler ve eşleşmeye komşu olanlar; bitişik aynı yöndekilerle birlikte devrilir
  const dom = new Map();
  const dVur = [];
  for (const [r, c] of g.hucreler) if (t[r][c] === DOMINO) dVur.push([r, c]);
  for (const [r, c] of silinecekler(gruplar))
    for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
      if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && t[i][j] === DOMINO) dVur.push([i, j]);
  const ucHucre = new Map();
  for (const [r0, c0] of dVur) {
    if (dom.has(anahtar(r0, c0))) continue;
    const yatay = !engel || engel[r0][c0] !== 'domd';
    const [dr, dc] = yatay ? [0, 1] : [1, 0];
    const ayni = (r, c) => r >= 0 && c >= 0 && r < SATIR && c < SUTUN && t[r][c] === DOMINO && (!engel || (engel[r][c] === 'domd') === !yatay);
    let [ar, ac] = [r0, c0];
    while (ayni(ar - dr, ac - dc)) [ar, ac] = [ar - dr, ac - dc];
    let [br, bc] = [r0, c0];
    while (ayni(br + dr, bc + dc)) [br, bc] = [br + dr, bc + dc];
    for (let r = ar, c = ac; ; r += dr, c += dc) {
      dom.set(anahtar(r, c), [r, c]);
      if (r === br && c === bc) break;
    }
    for (const [ur, uc] of [[ar - dr, ac - dc], [br + dr, bc + dc]])
      if (ur >= 0 && uc >= 0 && ur < SATIR && uc < SUTUN && renkli(t[ur][uc]) && !(engel && kafesliMi(engel[ur][uc]))) ucHucre.set(anahtar(ur, uc), [ur, uc]);
  }
  for (const [k, h] of ucHucre) if (!hucreler.some(([r, c]) => anahtar(r, c) === k)) hucreler.push(h);
  const yc = yeniCozum(t, engel, gruplar, g.hucreler, hucreler);
  hucreler = yc.hucreler;
  return { nesneler: yc.nesneler, gruplar, olusan, hucreler, fenerler, istiridyeler: [...ist.values()], buyuyen: [...buyuyen.values()], dominolar: [...dom.values()], tetiklenen: g.tetiklenen, kasaVurus: [...vur.values()], tohumlar, balonlar: [...balon.values()].sort((a, b) => a[0] - b[0]) };
}

// Çiçek (Arı Bahçesi): zemin değeri CICEK + meyve türü (10-15). Parçayla düşmez. Üstünde KENDİ RENGİNDEKİ meyve temizlenince
// ile eşleşince ya da orada o renkte özel parça oluşunca tozlanır; özel parçanın patlaması her rengi tozlar. Kasa kırılması tozlamaz.
export const CICEK = 10;
export const cicekMi = (z) => z >= CICEK && z < CICEK + TUR_SAYISI;
// Bal (Bal Kovanı): zemin değeri BAL. Üstündeki parça temizlenince (kar gibi) silinir; bir hamlede hiç bal silinmezse yanındaki bir
// kareye yayılır (balYay). Hedef tahtada kalan bal (toplanan.balKalan). Düzende 'h'.
export const BAL = 20;
// Kum (Define Adası): zemin değeri KUM, kar gibi tek katta silinir. seviye.sandiklar = [[r, c, 'y' (yatay) | 'd' (dikey)]] kumun altındaki
// 2 karelik sandıklar; bir sandığın bütün kumu temizlenince bulunur (hedef.sandik, tahtada kalan: toplanan.sandikKalan). Düzende 'r'.
export const KUM = 40;
export const sandikHucreleri = ([r, c, y]) => (y === 'd' ? [[r, c], [r + 1, c]] : [[r, c], [r, c + 1]]);
export const sandikHucreMi = (r, c) => !!(etkinSeviye && etkinSeviye.sandiklar && etkinSeviye.sandiklar.some((s) => sandikHucreleri(s).some(([a, b]) => a === r && b === c)));
export function sandikKalan(zemin) {
  if (!zemin || !etkinSeviye || !etkinSeviye.sandiklar) return 0;
  return etkinSeviye.sandiklar.filter((s) => sandikHucreleri(s).some(([r, c]) => zemin[r][c] === KUM)).length;
}

// Bu adımda karı eriyen hücreler: temizlenen parçalar (buz kırılması hariç), oluşan özel parçaların yeri, kırılan kasalar.
export function karEriyen(adim, engel, zemin, t = null) {
  if (!zemin) return [];
  const l = new Map();
  // tur: o hücrede temizlenen meyvenin rengi (çiçek yalnız kendi rengiyle tozlanır); null = kasa vb.
  const ekle = ([r, c], tur) => {
    const z = zemin[r][c];
    if (z <= 0 || z === KURU || z >= KAYA1) return;
    if (cicekMi(z) && tur !== 'ozel' && tur !== z - CICEK) return;
    l.set(anahtar(r, c), [r, c]);
  };
  // Eşleşmedeki hücreler meyvenin rengiyle, özel parçanın temizlediği hücreler her renkle ('ozel') sayılır
  const eslesen = new Set(silinecekler(adim.gruplar).map(([r, c]) => anahtar(r, c)));
  for (const h of adim.hucreler) if (!(engel && ortuMu(engel[h[0]][h[1]]))) ekle(h, eslesen.has(anahtar(h[0], h[1])) ? (t ? t[h[0]][h[1]] : null) : 'ozel');
  for (const o of adim.olusan) ekle(o.hucre, o.tur);
  for (const h of adim.kasaVurus) if (!engel || (engel[h[0]][h[1]] || 1) <= 1) ekle(h, null);
  return [...l.values()];
}

export const adimBos = (adim) => !adim.hucreler.length && !adim.olusan.length && !adim.kasaVurus.length && !(adim.tohumlar && adim.tohumlar.length) && !(adim.balonlar && adim.balonlar.length) && !(adim.fenerler && adim.fenerler.length) && !(adim.dominolar && adim.dominolar.length) && !(adim.istiridyeler && adim.istiridyeler.length) && !(adim.nesneler && adim.nesneler.length);

// Bir çözüm adımını ızgaralara uygular (bot ve testler için; oyun ekranı aynı kuralları animasyonla uygular).
// Dönüş: { t, oz, engel, sayac: { topla:{tur:n}, buz, kasa } } — yerçekimi ve yeni meyveler dahil.
export function adimUygula(t, oz, engel, adim, rnd = Math.random, zemin = null) {
  t = kopya(t);
  oz = kopya(oz);
  engel = kopya(engel);
  const sayac = { topla: {}, buz: 0, kasa: 0, kar: 0, tohum: 0, sarmasik: 0, fici: 0, vurus: 0, sis: 0 };
  const ekA = ekAdim(t, oz, engel, zemin, adim, rnd);
  sayacBirlestir(sayac, ekA.sayac);
  if (zemin) {
    zemin = kopya(zemin);
    for (const [r, c] of karEriyen(adim, engel, zemin, t)) {
      if (cicekMi(zemin[r][c])) {
        zemin[r][c] = 0;
        sayac.cicek = (sayac.cicek || 0) + 1;
      } else if (zemin[r][c] === TOZ) {
        zemin[r][c] = 0;
        sayac.toz = (sayac.toz || 0) + 1;
      } else if (zemin[r][c] === KUM) {
        zemin[r][c] = 0;
        sayac.kum = (sayac.kum || 0) + 1;
        if (sandikHucreMi(r, c)) sayac.sandik = (sayac.sandik || 0) + 1;
      } else if (zemin[r][c] === BAL) {
        zemin[r][c] = 0;
        sayac.bal = (sayac.bal || 0) + 1;
      } else {
        zemin[r][c]--;
        sayac.kar++;
      }
    }
  }
  let anahtarGeldi = false;
  const kartopuAlan = [];
  for (const [r, c] of adim.tohumlar || []) {
    if (t[r][c] === KARTOPU) {
      sayac.kartopu = (sayac.kartopu || 0) + 1;
      kartopuAlan.push(...kartopuAlani(r, c, ktDeger(engel[r][c] || 'kt1')));
      engel[r][c] = null;
    } else if (t[r][c] === CIVCIV) sayac.civciv = (sayac.civciv || 0) + 1;
    else if (t[r][c] === ANAHTAR) {
      sayac.anahtar = (sayac.anahtar || 0) + 1;
      anahtarGeldi = true;
    } else if (t[r][c] === FINDIK) sayac.findik = (sayac.findik || 0) + 1;
    else if (t[r][c] === KAVANOZ) sayac.kavanoz = (sayac.kavanoz || 0) + 1;
    else if (t[r][c] === 86) { sayac.yapboz = (sayac.yapboz || 0) + 1; engel[r][c] = null; }
    else sayac.tohum++;
    t[r][c] = -1;
    oz[r][c] = null;
  }
  if (anahtarGeldi)
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++)
        if (engel[r][c] === 'kafes') {
          engel[r][c] = null;
          sayac.kafes = (sayac.kafes || 0) + 1;
        }
  for (const [r, c] of adim.hucreler) {
    if (ekA.kalan.has(anahtar(r, c))) continue;
    if (kdMi(engel[r][c]) || engel[r][c] === 'hy1' || engel[r][c] === 'kpk') engel[r][c] = null;
    if (engel[r][c] === 'buz') {
      engel[r][c] = null;
      sayac.buz++;
      continue;
    }
    if (engel[r][c] === 'sarmasik') {
      engel[r][c] = null;
      sayac.sarmasik++;
      continue;
    }
    if (engel[r][c] === 'sis') {
      engel[r][c] = null;
      sayac.sis++;
      continue;
    }
    if (engel[r][c] === 'mantar') {
      engel[r][c] = null;
      sayac.mantar = (sayac.mantar || 0) + 1;
      continue;
    }
    if (saatMi(engel[r][c])) {
      engel[r][c] = null;
      sayac.saat = (sayac.saat || 0) + 1;
    }
    if (engel[r][c] === 'buk') {
      engel[r][c] = null;
      sayac.bukalemun = (sayac.bukalemun || 0) + 1;
    }
    if (renkli(t[r][c])) {
      sayac.topla[t[r][c]] = (sayac.topla[t[r][c]] || 0) + 1;
      if (carkHucreMi(r, c)) sayac.un = (sayac.un || 0) + 1;
    }
    t[r][c] = -1;
    oz[r][c] = null;
  }
  for (const [r, c] of adim.kasaVurus) {
    if (t[r][c] === KOVAN) {
      sayac.ari = (sayac.ari || 0) + 1;
      continue;
    }
    engel[r][c] = (engel[r][c] || 1) - 1;
    sayac.vurus++;
    if (engel[r][c] <= 0) {
      engel[r][c] = null;
      if (t[r][c] === FICI_ODUL) {
        // Ödüllü fıçıdan özel meyve çıkar
        t[r][c] = rastgeleTur(rnd);
        oz[r][c] = ODUL_OZEL[Math.floor(rnd() * ODUL_OZEL.length)];
        sayac.fici++;
        continue;
      }
      if (t[r][c] === YUMURTA) {
        // Yumurtadan civciv çıkar (yerinde kalır, sonra aşağı iner)
        t[r][c] = CIVCIV;
        sayac.yumurta = (sayac.yumurta || 0) + 1;
        continue;
      }
      if (t[r][c] === FICI) sayac.fici++;
      else if (t[r][c] === KOMUR) sayac.komur = (sayac.komur || 0) + 1;
      else if (t[r][c] === 77) sayac.camur = (sayac.camur || 0) + 1;
      else sayac.kasa++;
      t[r][c] = -1;
    }
  }
  for (const o of adim.olusan) {
    t[o.hucre[0]][o.hucre[1]] = o.tur;
    oz[o.hucre[0]][o.hucre[1]] = o.ozel;
    const k = 'ozel_' + ozelSiparisAdi(o.ozel);
    sayac[k] = (sayac[k] || 0) + 1;
  }
  for (const [r, c] of adim.buyuyen || []) {
    if (t[r][c] !== KARTOPU) continue;
    const n = ktDeger(engel[r][c] || 'kt1');
    if (n < 3) {
      engel[r][c] = 'kt' + (n + 1);
      sayac.ktBuyu = (sayac.ktBuyu || 0) + 1;
    }
  }
  for (const [r, c] of adim.istiridyeler || []) {
    t[r][c] = -1;
    oz[r][c] = null;
    engel[r][c] = null;
    sayac.istiridye = (sayac.istiridye || 0) + 1;
  }
  for (const [r, c] of adim.dominolar || []) {
    t[r][c] = -1;
    oz[r][c] = null;
    engel[r][c] = null;
    sayac.domino = (sayac.domino || 0) + 1;
  }
  for (const [r, c] of adim.fenerler || []) {
    t[r][c] = -1;
    oz[r][c] = null;
    engel[r][c] = null;
    sayac.fener = (sayac.fener || 0) + 1;
  }
  for (const [r, c] of adim.balonlar || []) {
    const h = balonYukselt(t, oz, engel, r, c);
    if (h === 'uctu') sayac.balon = (sayac.balon || 0) + 1;
    else if (h) sayac.balonKalk = (sayac.balonKalk || 0) + 1;
  }
  ekUygula(t, oz, engel, zemin, ekA);
  const g = yercekimiUygula(t, oz, engel, rnd);
  kartopuAlan.push(...ekA.alan, ...ikizAlan(g.engel, ekA.etiket));
  return { t: g.t, oz: g.oz, engel: g.engel, sayac, yercekimi: g.y, zemin, kartopuAlan };
}

const ODUL_OZEL = ['satir', 'sutun', 'bomba'];

// Seviye düzeninden (8 satırlık metin: '.' boş, 'b' buz, 'k' kasa, 'K' iki katlı kasa, 's' kar, 'S' iki katlı kar,
// 't' tohum, 'v' sarmaşık, 'g' sis, 'x' delik, 'o' balon, 'h' bal, 'q' kurbağa, 'l' fener, 'w' arı kovanı, 'd'/'D' yatay/dikey domino, 'z' saatli meyve, 'm' mantar, 'y' yumurta (2 kat, içinden civciv), 'c' kafesli meyve, 'a' anahtar, 'u' bukalemun, '1'-'6' çiçek (çilek, limon, üzüm, portakal, elma, erik), 'f' fıçı, 'F' ödüllü fıçı) başlangıç tahtası kurar. Dönüş: { t, oz, engel, zemin } — eşleşmesiz ve en az bir hamlesi olan.
export function duzenliTahta(duzen, rnd = Math.random) {
  for (let d = 0; d < 300; d++) {
    const t = yeniTahta(rnd);
    const oz = t.map((s) => s.map(() => null));
    const engel = t.map((s) => s.map(() => null));
    const zemin = t.map((s) => s.map(() => 0));
    if (duzen)
      for (let r = 0; r < SATIR; r++)
        for (let c = 0; c < SUTUN; c++) {
          const h = duzen[r][c];
          if (h === 'b') engel[r][c] = 'buz';
          else if (h === 'k' || h === 'K') {
            t[r][c] = KASA;
            engel[r][c] = h === 'K' ? 2 : 1;
          } else if (h === 's' || h === 'S') zemin[r][c] = h === 'S' ? 2 : 1;
          else if (h >= '1' && h <= '6') zemin[r][c] = CICEK + Number(h) - 1;
          else if (h === 'h') zemin[r][c] = BAL;
          else if (h === 'r') zemin[r][c] = KUM;
          else if (h === 't') t[r][c] = TOHUM;
          else if (h === 'v') engel[r][c] = 'sarmasik';
          else if (h === 'g') engel[r][c] = 'sis';
          else if (h === 'm') engel[r][c] = 'mantar';
          else if (h === 'c') engel[r][c] = 'kafes';
          else if (h === 'a') t[r][c] = ANAHTAR;
          else if (h === 'u') engel[r][c] = 'buk';
          else if (h === 'x') t[r][c] = DELIK;
          else if (h === 'o') t[r][c] = BALON;
          else if (h === 'l') t[r][c] = FENER;
          else if (h === 'n') {
            t[r][c] = KARTOPU;
            engel[r][c] = 'kt1';
          } else if (h === 'i' || h === 'I') {
            t[r][c] = ISTIRIDYE;
            engel[r][c] = h === 'I' ? 'ist1' : 'ist0';
          }
          else if (h === 'd' || h === 'D') {
            t[r][c] = DOMINO;
            engel[r][c] = h === 'd' ? 'domy' : 'domd';
          }
          else if (h === 'w') {
            t[r][c] = KOVAN;
            engel[r][c] = 9;
          }
          else if (h === 'q') {
            t[r][c] = KURBAGA;
            engel[r][c] = 'kurb0';
          }
          else if (h === 'z') engel[r][c] = 'saat' + ((etkinSeviye && etkinSeviye.saat) || 10);
          else if (h === 'y') {
            t[r][c] = YUMURTA;
            engel[r][c] = 2;
          } else if (h === 'f' || h === 'F') {
            t[r][c] = h === 'F' ? FICI_ODUL : FICI;
            engel[r][c] = 3;
          }
        }
    yeniDuzen(t, oz, engel, zemin, duzen);
    // Hazır özel meyveler: seviye.hazir = [[r, c, 'satir'|'sutun'|'bomba']] (22 Aralık 2026, Fener Bahçesi: nişan alıp fener yakmak için)
    for (const [r, c, o] of (etkinSeviye && etkinSeviye.hazir) || []) if (renkli(t[r][c]) && engel[r][c] == null) oz[r][c] = o;
    const kilit = engel.map((s) => s.map((e) => !serbestMi(e)));
    if (!eslesmeleriBul(t).length && hamleBul(t, oz, kilit)) return { t, oz, engel, zemin };
  }
  throw new Error('Düzenli tahta kurulamadı');
}

// ---------------- Sarmaşık ----------------
export function sarmasikSay(engel) {
  let n = 0;
  for (const s of engel) for (const e of s) if (e === 'sarmasik') n++;
  return n;
}

// Sarmaşık yayılır: rastgele bir sarmaşığın yanındaki sade bir meyveyi (engelsiz, özel değil) sarar.
// Dönüş: { engel, hucre } ya da yayılacak yer yoksa null. Yayıldıktan sonra tahtada hamle kalmazsa o yer seçilmez.
export function sarmasikYay(t, oz, engel, rnd = Math.random, tip = 'sarmasik') {
  const adaylar = [];
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      if (engel[r][c] !== tip) continue;
      for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
        if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && renkli(t[i][j]) && engel[i][j] == null && !oz[i][j]) adaylar.push([i, j]);
    }
  while (adaylar.length) {
    const k = Math.floor(rnd() * adaylar.length);
    const h = adaylar.splice(k, 1)[0];
    const y = kopya(engel);
    y[h[0]][h[1]] = tip;
    if (hamleBul(t, oz, y.map((s) => s.map((e) => !serbestMi(e))))) return { engel: y, hucre: h };
  }
  return null;
}

// ---------------- Otomatik oyun (bot) ----------------
// Bütün geçerli hamleler (kilitli hücreler ve kasalar hariç)
export function tumHamleler(t, oz, engel, zemin = null) {
  const l = [];
  const cit = zemin && etkinSeviye && (etkinSeviye.citler || etkinSeviye.oklar);
  const kilitli = (r, c) => kasaMi(t[r][c]) || gecilmez(t[r][c]) || t[r][c] === FENER || (engel && !serbestMi(engel[r][c]));
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++)
      for (const b of [[r, c + 1], [r + 1, c]]) {
        if (b[0] >= SATIR || b[1] >= SUTUN || kilitli(r, c) || kilitli(b[0], b[1])) continue;
        if (cit && takasEngelli(zemin, [r, c], b)) continue;
        if (birlesim(t, oz, [r, c], b) || eslesmeleriBul(pistTakasla(t, [r, c], b, t)).length) l.push([[r, c], b]);
        else if (pistHucre.size && eslesmeleriBul(pistTakasla(t, b, [r, c], t)).length) l.push([b, [r, c]]);
      }
  return l;
}

// Bir hamlenin sonucunu (zincirler dahil) hesaplar: { t, oz, engel, puan, sayac }
export function hamleSonucu(t, oz, engel, a, b, izinli, rnd = Math.random, zemin = null) {
  let puan = 0;
  const sayac = { topla: {}, buz: 0, kasa: 0, kar: 0, tohum: 0, sarmasik: 0, fici: 0, vurus: 0, sis: 0 };
  const bir = birlesim(t, oz, a, b);
  if (bir) {
    t = takasla(t, a, b);
    oz = takasla(oz, a, b);
  } else {
    const t0 = t;
    t = pistTakasla(t, a, b, t0);
    oz = pistTakasla(oz, a, b, t0);
    engel = pistTakasla(engel, a, b, t0);
  }
  let ek = [];
  if (bir) {
    const merkez = bir.merkez[0] === a[0] && bir.merkez[1] === a[1] ? b : a;
    for (const d of bir.donusum) if (!(d.hucre[0] === merkez[0] && d.hucre[1] === merkez[1])) oz[d.hucre[0]][d.hucre[1]] = d.ozel;
    for (const h of [a, b]) if (oz[h[0]][h[1]] === 'gokkusagi' || bir.etki !== 'gokkusagi') oz[h[0]][h[1]] = null;
    ek = [...etkiAlani(bir.etki, merkez[0], merkez[1], t, bir.hedefTur), a, b];
  }
  const z = zincirCoz(t, oz, engel, zemin, { hamle: [a, b], ek, izinli, rnd });
  sayacBirlestir(sayac, z.sayac);
  return z.sonuc(puan, sayac);
}

// Tahtadaki eşleşmeleri zincirleme çözer (hamle sonrası, bant kayması, renk değişimi vb.)
export function zincirCoz(t, oz, engel, zemin, { hamle = null, ek = [], izinli = null, rnd = Math.random } = {}) {
  let puan = 0;
  const sayac = { topla: {} };
  let zincir = 0;
  for (;;) {
    const adim = cozumAdimi(t, oz, { hamle: zincir === 0 ? hamle : null, ek, izinli, engel });
    ek = [];
    if (adimBos(adim)) break;
    zincir++;
    if (zincir > 60) break;
    for (const g of adim.gruplar) puan += grupPuani(g.hucreler.length, zincir);
    const eslesen = new Set(silinecekler(adim.gruplar).map(([r, c]) => anahtar(r, c)));
    puan += adim.hucreler.filter(([r, c]) => !eslesen.has(anahtar(r, c))).length * OZEL_HUCRE_PUANI * Math.max(1, zincir);
    const u = adimUygula(t, oz, engel, adim, rnd, zemin);
    t = u.t;
    oz = u.oz;
    engel = u.engel;
    zemin = u.zemin;
    sayacBirlestir(sayac, u.sayac);
    if (u.sayac.ari) ek = ariHedefleri(t, engel, zemin, u.sayac.ari, rnd);
    if (u.kartopuAlan && u.kartopuAlan.length) ek = [...ek, ...u.kartopuAlan];
  }
  let enAzSaat = null;
  for (const s of engel) for (const e of s) if (saatMi(e)) enAzSaat = enAzSaat == null ? saatDeger(e) : Math.min(enAzSaat, saatDeger(e));
  return {
    t,
    oz,
    engel,
    puan,
    sayac,
    zemin,
    zincir,
    // hamleSonucu için: önceki puan/sayaçla birleştirip tek sonuç döndürür
    sonuc: (p0, s0) => ({ t, oz, engel, puan: p0 + puan, sayac: s0, zemin, enAzSaat }),
  };
}

// ---------------- Sipariş (Hasat Pazarı) ----------------
// seviye.siparisler = [{ tur: 0, n: 12 } (o meyveden topla) | { ozel: 'cizgili'|'bomba'|'gokkusagi', n: 2 } (o özel parçayı yap)].
// Siparişler sırayla gelir; yalnız açık sipariş sayılır, fazlası sonrakine geçmez. hedef.siparis = sipariş sayısı.
// toplanan.siparis = biten sipariş, toplanan.siparisAdim = açık siparişteki ilerleme.
export const ozelSiparisAdi = (o) => (o === 'satir' || o === 'sutun' ? 'cizgili' : o);
let aktifSiparis = null;
export function siparisIlerlet(top, seviye, sayacIc) {
  const l = seviye.siparisler || [];
  top.siparis = top.siparis || 0;
  top.siparisAdim = top.siparisAdim || 0;
  const s = l[top.siparis];
  if (s) {
    const n = s.ozel ? sayacIc['ozel_' + s.ozel] || 0 : (sayacIc.topla && sayacIc.topla[s.tur]) || 0;
    top.siparisAdim += n;
    if (top.siparisAdim >= s.n) {
      top.siparis++;
      top.siparisAdim = 0;
    }
  }
  aktifSiparis = l[top.siparis] || null;
  return top;
}
export function siparisSifirla(seviye) {
  aktifSiparis = (seviye && seviye.siparisler && seviye.siparisler[0]) || null;
}

// Yerçekimini tür, özel ve engel ızgaralarına birlikte uygular
export function yercekimiUygula(t, oz, engel, rnd = Math.random) {
  const y = yercekimi(t, rnd);
  const yoz = kopya(oz);
  const yen = kopya(engel);
  for (const k of y.kaymalar) {
    yoz[k.eski[0]][k.eski[1]] = null;
    yen[k.eski[0]][k.eski[1]] = null;
  }
  for (const k of y.kaymalar) {
    yoz[k.yeni[0]][k.yeni[1]] = oz[k.eski[0]][k.eski[1]];
    yen[k.yeni[0]][k.yeni[1]] = engel[k.eski[0]][k.eski[1]];
  }
  for (const n of y.yeniler) {
    yoz[n.yeni[0]][n.yeni[1]] = null;
    yen[n.yeni[0]][n.yeni[1]] = null;
  }
  return { t: y.tahta, oz: yoz, engel: yen, y };
}

// Kurbağanın yiyeceği komşu meyve (sade, engelsiz, özel olmayan); yoksa null
export function kurbagaHedefi(t, oz, engel, r, c, rnd = Math.random) {
  const ad = [];
  for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
    if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && renkli(t[i][j]) && engel[i][j] == null && !oz[i][j]) ad.push([i, j]);
  return ad.length ? ad[Math.floor(rnd() * ad.length)] : null;
}
// Bütün kurbağalar birer meyve yer. Dönüş: { t, oz, engel, sayac, patlamalar: [[r,c]] } (ızgaralar yerinde değişmez, kopya)
export function kurbagaBeslen(t, oz, engel, rnd = Math.random) {
  t = kopya(t);
  oz = kopya(oz);
  engel = kopya(engel);
  const sayac = { topla: {} };
  const patlamalar = [];
  const kurbalar = [];
  for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (t[r][c] === KURBAGA) kurbalar.push([r, c]);
  for (const [r, c] of kurbalar) {
    const h = kurbagaHedefi(t, oz, engel, r, c, rnd);
    if (!h) continue;
    const n = kurbDeger(engel[r][c] || 'kurb0') + 1;
    sayac.topla[t[h[0]][h[1]]] = (sayac.topla[t[h[0]][h[1]]] || 0) + 1;
    t[h[0]][h[1]] = KURBAGA;
    engel[h[0]][h[1]] = 'kurb' + n;
    t[r][c] = -1;
    engel[r][c] = null;
    if (n >= KURBAGA_DOY) {
      t[h[0]][h[1]] = -1;
      engel[h[0]][h[1]] = null;
      sayac.kurbaga = (sayac.kurbaga || 0) + 1;
      patlamalar.push(h);
    }
  }
  return { t, oz, engel, sayac, patlamalar };
}
export const kurbagaAlani = (patlamalar) => {
  const m = new Map();
  for (const [r, c] of patlamalar)
    for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN) m.set(i * SUTUN + j, [i, j]);
  return [...m.values()];
};

// Kovandan çıkan arıların vuracağı hücreler: engelli (buz, sis, sarmaşık, mantar), zemini olan (kar, bal, çiçek) ya da kasa/fener
export function ariHedefleri(t, engel, zemin, n, rnd = Math.random) {
  const ad = [];
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      const v = t[r][c];
      if (v === KOVAN || gecilmez(v) || inenMi(v)) continue;
      if (ortuMu(engel[r][c]) || (zemin && zemin[r][c] > 0) || (kasaMi(v) && v !== KOVAN) || v === FENER) ad.push([r, c]);
    }
  const l = [];
  for (let i = 0; i < n && ad.length; i++) l.push(ad.splice(Math.floor(rnd() * ad.length), 1)[0]);
  return l;
}

// Ayna Gölü: hamlenin aynası (sütun 7 - c). Geçerli (eşleşme/birleşim yapan) ve hamlenin kendisinden farklıysa döner, yoksa null.
export function aynaHamlesi(h, t, oz, engel) {
  const [a, b] = h;
  const m = [[a[0], SUTUN - 1 - a[1]], [b[0], SUTUN - 1 - b[1]]];
  const ayni = (x, y) => x[0] === y[0] && x[1] === y[1];
  if ((ayni(m[0], a) && ayni(m[1], b)) || (ayni(m[0], b) && ayni(m[1], a))) return null;
  const k = (x, y) => tumHamleler(t, oz, engel).some(([p, q]) => (ayni(p, x) && ayni(q, y)) || (ayni(p, y) && ayni(q, x)));
  return k(m[0], m[1]) ? m : null;
}

// Balonu bir kare yükseltir (üstündeki parçayla yer değiştirir; yerinde değiştirir). En üstteyse uçar: 'uctu'.
export function balonYukselt(t, oz, engel, r, c) {
  if (t[r][c] !== BALON) return null;
  const u = r - 1;
  if (u < 0 || t[u][c] === DELIK) {
    t[r][c] = -1;
    oz[r][c] = null;
    engel[r][c] = null;
    return 'uctu';
  }
  if (t[u][c] === BALON) return null;
  for (const g of [t, oz, engel]) [g[u][c], g[r][c]] = [g[r][c], g[u][c]];
  return 'kalkti';
}

// Düzendeki bal zemini (başlangıç kalan sayısı için)
function duzenliZemin(duzen) {
  return duzen.map((s) => s.split('').map((h) => (h === 'h' ? BAL : h === 'r' ? KUM : 0)));
}
// Bal yayılır: rastgele bir bal karesinin yanındaki balsız, deliksiz bir kareye
export function balYay(t, zemin, rnd = Math.random) {
  const ad = [];
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      if (zemin[r][c] !== BAL) continue;
      for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
        if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && zemin[i][j] === 0 && !gecilmez(t[i][j])) ad.push([i, j]);
    }
  if (!ad.length) return null;
  const h = ad[Math.floor(rnd() * ad.length)];
  const z = kopya(zemin);
  z[h[0]][h[1]] = BAL;
  return { zemin: z, hucre: h };
}

// Bukalemun meyveler bir sonraki renge geçer
export function bukalemunDegistir(t, engel) {
  return t.map((s, r) => s.map((v, c) => (engel[r][c] === 'buk' && renkli(v) ? (v + 1) % etkinTur : v)));
}

// Taşıyıcı bant (Rüzgârlı Tepe): seviye.bant = [{ satir, yon: 1 (sağa) | -1 (sola) }]. Her hamleden sonra o satırdaki parçalar
// (meyve, engeli ve özel hali ile) bir kare kayar; uçtan çıkan öbür uçtan girer. Zemin (kar, çiçek) yerinde kalır.
export function bantKaydir(t, oz, engel, bantlar) {
  t = kopya(t);
  oz = kopya(oz);
  engel = kopya(engel);
  const tasimalar = [];
  for (const { satir: r, yon } of bantlar) {
    const yt = t[r].slice();
    const yo = oz[r].slice();
    const ye = engel[r].slice();
    for (let c = 0; c < SUTUN; c++) {
      const y = (c + yon + SUTUN) % SUTUN;
      t[r][y] = yt[c];
      oz[r][y] = yo[c];
      engel[r][y] = ye[c];
      tasimalar.push({ eski: [r, c], yeni: [r, y], sarma: Math.abs(y - c) > 1 });
    }
  }
  return { t, oz, engel, tasimalar };
}

// Hedefe en çok katkı yapan hamleyi seçer. hedef: seviye hedefi. Hamle yoksa null.
// Tohumların toplam derinliği (bot için: tohumu aşağı indiren hamle iyidir)
// ---------------- Ortak kurallar (oyun, bot ve simülasyon aynı fonksiyonları kullanır) ----------------
// İnen parçalar: en alta inince toplanır (tohum; ileride civciv ve anahtar)
export const INEN = [TOHUM, CIVCIV, ANAHTAR, KARTOPU, 44, 46, 86];
export const INEN_DUZEN = 'tane';
export const inenMi = (v) => INEN.includes(v);
const INEN_SAYAC = ['tohum', 'civciv', 'anahtar', 'kartopu', 'findik', 'kavanoz', 'yapboz'];
export const inenHedefMi = (hedef) => INEN_SAYAC.some((k) => hedef[k]) || !!hedef.kafes;
export const inenToplandi = (sayac) => INEN_SAYAC.some((k) => sayac[k]);
export function inenDerinligi(t) {
  let d = 0;
  for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (inenMi(t[r][c])) d += r;
  return d;
}
export const inenDegeri = (s, d0) => INEN_SAYAC.reduce((a, k) => a + (s.sayac[k] || 0) * 400, 0) + (inenDerinligi(s.t) - d0) * 60;

// Bot: hamle sonucunun hedefe katkısı
export const HEDEF_AGIRLIK = { buz: 150, kasa: 150, kar: 150, sarmasik: 170, fici: 200, sis: 160, cicek: 180, saat: 220, mantar: 180, kafes: 300, bukalemun: 200, balon: 400, bal: 170, fener: 500, ari: 120, domino: 220, istiridye: 380, un: 140, sandik: 160, dev: 600, can: 400, toprak: 150, salyangoz: 500, kazan: 300, vagon: 500, lav: 170, hayalet: 220, boya: 400, toz: 150, sol: 40, sag: 40, kurdele: 150, kristal: 200, pompa: 260, kelebek: 450, kapi: 500, mozaik: 200, miknatis: 500, kaya: 160, karinca: 500, komur: 200, kavanoz: 0, ag: 170, orumcek: 450, nota: 300, hazine: 700, kostebek: 500, boru: 700, agac: 500, firildak: 260, gunes: 200, ay: 200, kart: 600, hayvan: 500, recel: 120, fisek: 450, balik: 450, labut: 400, yilan: 700, karadelik: 700, matruska: 500, devre: 800, sihir: 300, cit: 260, prizma: 800, bilardo: 600, kopuk: 160, renkkapi: 700, bataklik: 220, tavuk: 600, zincir: 700, saksagan: 600, misir: 500, kelime: 400, dondurma: 700, ok: 220, yumak: 500, ip: 170, saatbomba: 600, goktasi: 500, mum: 1500 };
export function hamleDegeri(s, hedef, derin0 = 0) {
  // Puan hedefinde oluşan özel meyve de değerlidir (sonraki hamlelerde puan getirir)
  if (hedef.puan) return s.puan + (s.sayac.ozel_cizgili || 0) * 250 + (s.sayac.ozel_bomba || 0) * 400 + (s.sayac.ozel_gokkusagi || 0) * 600;
  let d = s.puan / 100;
  if (hedef.topla) d += Object.keys(hedef.topla).reduce((a, k) => a + (s.sayac.topla[k] || 0), 0) * 100;
  for (const k in HEDEF_AGIRLIK) if (hedef[k]) d += (s.sayac[k] || 0) * HEDEF_AGIRLIK[k];
  if (hedef.fici) d += (s.sayac.vurus || 0) * 60;
  if (hedef.siparis && aktifSiparis) {
    const s0 = aktifSiparis;
    d += (s0.ozel ? (s.sayac['ozel_' + s0.ozel] || 0) * 500 : ((s.sayac.topla && s.sayac.topla[s0.tur]) || 0) * 120);
  }
  if (hedef.fener) d += (s.sayac.ozel_cizgili || 0) * 90 + (s.sayac.ozel_bomba || 0) * 110 + (s.sayac.ozel_gokkusagi || 0) * 140;
  if (hedef.balon) d += (s.sayac.balonKalk || 0) * 110;
  if (hedef.dev) d += (s.sayac.devVurus || 0) * 160;
  if (hedef.salyangoz) d += (s.sayac.slyAdim || 0) * 160;
  if (hedef.kazan) d += (s.sayac.kazanDol || 0) * 90;
  if (hedef.findik) d += (s.sayac.findikDus || 0) * 150;
  if (hedef.kartopu) d += (s.sayac.ktBuyu || 0) * 90;
  if (hedef.civciv) d += (s.sayac.vurus || 0) * 70 + (s.sayac.yumurta || 0) * 200;
  if (hedef.kelebek) d += (s.sayac.koza || 0) * 220;
  if (hedef.agac) d += (s.sayac.fdBuyu || 0) * 200;
  if (hedef.boru) d += (s.sayac.boruDon || 0) * 60;
  if (hedef.kart) d += (s.sayac.kartAc || 0) * 150;
  if (hedef.hayvan) d += (s.sayac.hayvanYe || 0) * 200;
  if (hedef.labut) d += (s.sayac.topYuvarlan || 0) * 300;
  if (hedef.miknatis) d += (s.sayac.mkDol || 0) * 90;
  if (hedef.yilan) d += (s.sayac.yilanKisa || 0) * 300;
  if (hedef.karadelik) d += (s.sayac.kbKucul || 0) * 260;
  if (hedef.matruska) d += (s.sayac.mtAc || 0) * 220;
  if (hedef.devre) d += (s.sayac.ampul || 0) * 260;
  if (hedef.prizma) d += (s.sayac.pzRenk || 0) * 160;
  d += (s.sayac.kumsaati || 0) * 260;
  if (hedef.renkkapi) d += (s.sayac.rkSay || 0) * 40;
  if (hedef.misir) d += (s.sayac.msIsin || 0) * 200;
  if (hedef.dondurma) d += (s.sayac.ddTop || 0) * 400;
  if (hedef.mum) d += (s.sayac.mumYak || 0) * 300;
  d += (s.sayac.robot || 0) * 120 - (s.sayac.yasak ? 700 : 0);
  if (hedef.bataklik) d -= (s.sayac.camur ? 0 : 0);
  if (hedef.komur) d += (s.sayac.vurus || 0) * 70;
  if (hedef.su || hedef.pompa) d += (s.sayac.su || 0) * 70;
  if (hedef.karinca) d += (s.sayac.buz || 0) * 60;
  if (inenHedefMi(hedef)) d += inenDegeri(s, derin0);
  if (hedef.saat && s.enAzSaat != null) d -= Math.max(0, 6 - s.enAzSaat) * 120;
  return d;
}

// İç sayaçları birleştirir (topla iç içe kalır): hamle/zincir sonuçları için
export function sayacBirlestir(a, b) {
  for (const k in b) {
    if (k === 'topla') {
      a.topla = a.topla || {};
      for (const t in b.topla) a.topla[t] = (a.topla[t] || 0) + b.topla[t];
    } else if (typeof b[k] === 'number') a[k] = (a[k] || 0) + b[k];
  }
  return a;
}
// Toplanan hedef sayaçlarına ekler (meyve türleri düz anahtar olur: toplanan[0] = çilek sayısı)
export function sayacEkle(hedef, ek) {
  for (const k in ek) {
    if (k === 'topla') for (const t in ek.topla) hedef[t] = (hedef[t] || 0) + ek.topla[t];
    else if (typeof ek[k] === 'number') hedef[k] = (hedef[k] || 0) + ek[k];
  }
  return hedef;
}

// Düzen harfi -> hedef anahtarı ve sayısı (düzen ile hedef tutarlı mı denetimi için)
const DUZEN_HEDEF = { b: ['buz', 1], k: ['kasa', 1], K: ['kasa', 1], s: ['kar', 1], S: ['kar', 2], t: ['tohum', 1], v: ['sarmasik', 1], f: ['fici', 1], F: ['fici', 1], g: ['sis', 1], 1: ['cicek', 1], 2: ['cicek', 1], 3: ['cicek', 1], 4: ['cicek', 1], 5: ['cicek', 1], 6: ['cicek', 1], z: ['saat', 1], m: ['mantar', 1], y: ['civciv', 1], c: ['kafes', 1], u: ['bukalemun', 1], o: ['balon', 1], h: ['bal', 1], q: ['kurbaga', 1], l: ['fener', 1], d: ['domino', 1], D: ['domino', 1], n: ['kartopu', 1], i: ['istiridye', 1], I: ['istiridye', 1], C: ['can', 1], L: ['salyangoz', 1], V: ['vagon', 1], R: ['lav', 1], H: ['hayalet', 1], G: ['hayalet', 1], B: ['boya', 1], p: ['toz', 1], T: ['toprak', 1], e: ['kavanoz', 1], A: ['karinca', 1], Y: ['kapi', 1], O: ['kaya', 2], U: ['kelebek', 1], Z: ['miknatis', 1], '#': ['ag', 1], '@': ['orumcek', 1], 9: ['agac', 1], '%': ['fisek', 1], '!': ['labut', 1], '^': ['hayvan', 1], '~': ['balik', 1], '?': ['kart', 0.5], '(': ['matruska', 1], '{': ['karadelik', 1], '<': ['prizma', 1], ')': ['bilardo', 1], ';': ['kopuk', 1], '[': ['bataklik', 1], '/': ['tavuk', 1], ']': ['saksagan', 1], ',': ['misir', 1] };
export const DUZEN_HEDEF_ANAHTAR = [...new Set(Object.values(DUZEN_HEDEF).map((x) => x[0]))];
export function duzenSayilari(duzen) {
  const say = {};
  for (const satir of duzen)
    for (const h of satir)
      if (DUZEN_HEDEF[h]) {
        const [k, n] = DUZEN_HEDEF[h];
        say[k] = (say[k] || 0) + n;
      }
  return say;
}

// Tahtada kalanla ölçülen hedefler (yayılabildikleri için): sarmaşık
const KALAN_ENGEL = { sarmasik: 'sarmasik', mantar: 'mantar', ag: 'ag', ip: 'ip' };
export function kalanlariYaz(toplanan, engel, zemin = null) {
  if (zemin) {
    let n = 0;
    for (const s of zemin) for (const z of s) if (z === BAL) n++;
    toplanan.balKalan = n;
    if (etkinSeviye && etkinSeviye.sandiklar) toplanan.sandikKalan = sandikKalan(zemin);
    let k = 0;
    for (const s of zemin) for (const z of s) if (z === KURU) k++;
    toplanan.toprakKalan = k;
    if (etkinSeviye && etkinSeviye.recel) {
      let n = 0;
      for (const s of zemin) for (const z of s) if (z !== RECEL) n++;
      toplanan.recelKalan = n;
    }
  }
  let lv = 0;
  for (const s of engel) for (const e of s) if (e === 'lav' || e === 'tas') lv++;
  toplanan.lavKalan = lv;
  for (const k in KALAN_ENGEL) {
    let n = 0;
    for (const s of engel) for (const e of s) if (e === KALAN_ENGEL[k]) n++;
    toplanan[k + 'Kalan'] = n;
  }
  return toplanan;
}
export function baslangicToplanan(seviye, engel) {
  return kalanlariYaz({}, engel, seviye && seviye.duzen ? duzenliZemin(seviye.duzen) : null);
}

// Takası engellemeyen engel değerleri (ileride: saat, bukalemun)
// Saat (Saat Kulesi): engel 'saat<n>' (n = kalan hamle). Meyve takas edilir, eşleşir; temizlenince saat gider (hedef.saat).
// Her hamleden sonra bir azalır; sıfıra inen saat olursa seviye kaybedilir. Düzende 'z' (başlangıç seviye.saat, yoksa 10).
export const saatMi = (e) => typeof e === 'string' && e.startsWith('saat');
export const saatDeger = (e) => Number(e.slice(4));
// Bukalemun (Bukalemun Bahçesi): engel 'buk'. Meyve takas edilir ve eşleşir; her hamleden sonra bir sonraki renge geçer
// (çilek → limon → ... ). Temizlenince hedef.bukalemun sayılır. Düzende 'u'.
export const serbestMi = (e) => e == null || saatMi(e) || e === 'buk' || kurbMi(e) || ktMi(e) || kdMi(e) || e === 'hy1' || e === 'ab' || e === 'kpk' || (typeof e === 'string' && e.startsWith('yp'));

// Seviyeye özel ayarlar (ileride: kapılar)
let etkinSeviye = null;
// Akıntı kapıları (Göl Kıyısı): seviye.kapilar = [{ giris: [r, c], cikis: [r, c] }]
let kapilar = [];
// ---------------- Değirmen çarkları (Değirmen Tepesi) ----------------
// seviye.carklar = [[r, c], ...] her biri 2x2 çarkın sol üst hücresi. Her CARK_ARALIK çekiçsiz hamlede çarkların üstündeki
// parçalar (engeli ve özel haliyle) saat yönünde bir kare döner; zemin yerinde kalır. Çark hücresinde patlayan her meyve 1 çuval un (hedef.un).
export const CARK_ARALIK = 2;
let carkHucre = new Set();
export const carkHucreMi = (r, c) => carkHucre.has(r * 100 + c);
// Saat yönünde: sol üst → sağ üst → sağ alt → sol alt → sol üst
export const carkSirasi = (r, c) => [[r, c], [r, c + 1], [r + 1, c + 1], [r + 1, c]];
export function carkDondur(t, oz, engel, carklar) {
  t = kopya(t);
  oz = kopya(oz);
  engel = kopya(engel);
  const tasimalar = [];
  for (const [r0, c0] of carklar) {
    const h = carkSirasi(r0, c0);
    if (h.some(([r, c]) => t[r][c] === DELIK)) continue;
    const eski = h.map(([r, c]) => [t[r][c], oz[r][c], engel[r][c]]);
    h.forEach(([r, c], i) => {
      const [y0, y1] = h[(i + 1) % 4];
      [t[y0][y1], oz[y0][y1], engel[y0][y1]] = eski[i];
      tasimalar.push({ eski: [r, c], yeni: [y0, y1] });
    });
  }
  return { t, oz, engel, tasimalar };
}

export function seviyeKur(seviye) {
  etkinSeviye = seviye;
  carkHucre = new Set();
  for (const [r, c] of (seviye && seviye.carklar) || []) for (const [a, b] of carkSirasi(r, c)) carkHucre.add(a * 100 + b);
  yonAyarla(seviye && seviye.yercekimi ? seviye.yercekimi.yonler[0] : 'asagi');
  siparisSifirla(seviye);
  kapilar = (seviye && seviye.kapilar) || [];
  gunduz = true;
  pistHucre = new Set();
  yasakSira = 0;
  if (seviye && seviye.duzen) for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (seviye.duzen[r][c] === '_') pistHucre.add(r * 100 + c);
}
export const kapiGirisMi = (r, c) => kapilar.some((k) => k.giris[0] === r && k.giris[1] === c);
export const kapiCikisMi = (r, c) => kapilar.some((k) => k.cikis[0] === r && k.cikis[1] === c);

// Hamle (ve zincirleri) bittikten sonra işleyen kurallar. ctx: { yapilan, kesilen (hamlenin sayacı), top, puan, hedefTamam }
// Dönüş: { durum, sayac, puan, kaybetti, olaylar }
export function hamleSonrasiKurallar(durum, seviye, ctx, rnd = Math.random) {
  let { t, oz, engel, zemin } = durum;
  const sayac = {};
  const olaylar = [];
  let puan = 0;
  const h = seviye.hedef;
  // Sarmaşık: hamlede hiç kesilmediyse yayılır
  if (h.sarmasik && !(ctx.kesilen && ctx.kesilen.sarmasik) && !ctx.hedefTamam(seviye, kalanlariYaz({ ...ctx.top }, engel), ctx.puan)) {
    const y = sarmasikYay(t, oz, engel, rnd);
    if (y) {
      engel = y.engel;
      olaylar.push({ tip: 'sarmasikYay', hucre: y.hucre });
    }
  }
  // Bal: hamlede hiç bal silinmediyse yayılır
  if (h.bal && zemin && !(ctx.kesilen && ctx.kesilen.bal) && !ctx.hedefTamam(seviye, kalanlariYaz({ ...ctx.top }, engel, zemin), ctx.puan)) {
    const y = balYay(t, zemin, rnd);
    if (y) {
      zemin = y.zemin;
      olaylar.push({ tip: 'balYay', hucre: y.hucre });
    }
  }
  // Mantar: her MANTAR_ARALIK hamlede bir (kalan varsa) yayılır
  if (h.mantar && ctx.yapilan % MANTAR_ARALIK === 0 && !ctx.hedefTamam(seviye, kalanlariYaz({ ...ctx.top }, engel), ctx.puan)) {
    const y = sarmasikYay(t, oz, engel, rnd, 'mantar');
    if (y) {
      engel = y.engel;
      olaylar.push({ tip: 'mantarYay', hucre: y.hucre });
    }
  }
  // Ayna: hamlenin aynası eşleşme yapıyorsa kendiliğinden yapılır
  if (seviye.ayna && ctx.sonHamle) {
    const m = aynaHamlesi(ctx.sonHamle, t, oz, engel);
    if (m) {
      const a = hamleSonucu(t, oz, engel, m[0], m[1], seviye.ozel, rnd, zemin);
      ({ t, oz, engel, zemin } = a);
      puan += a.puan;
      sayacBirlestir(sayac, a.sayac);
      olaylar.push({ tip: 'ayna' });
    }
  }
  // Yerçekimi yönü her N hamlede bir sıradaki yöne döner (boşluk varsa parçalar yeni yöne kayar)
  if (seviye.yercekimi && ctx.yapilan % seviye.yercekimi.aralik === 0) {
    const l = seviye.yercekimi.yonler;
    yonAyarla(l[(l.indexOf(yerYonu) + 1) % l.length]);
    olaylar.push({ tip: 'yon', yon: yerYonu });
  }
  // Kurbağa: komşu meyveyi yer; doyan kurbağa çevresini patlatır
  if (h.kurbaga && t.some((s) => s.includes(KURBAGA))) {
    const k = kurbagaBeslen(t, oz, engel, rnd);
    sayacBirlestir(sayac, k.sayac);
    const g = yercekimiUygula(k.t, k.oz, k.engel, rnd);
    const z = zincirCoz(g.t, g.oz, g.engel, zemin, { izinli: seviye.ozel, rnd, ek: kurbagaAlani(k.patlamalar) });
    ({ t, oz, engel, zemin } = z);
    puan += z.puan;
    sayacBirlestir(sayac, z.sayac);
    olaylar.push({ tip: 'kurbaga' });
  }
  // Bukalemun: renk değiştirir, oluşan eşleşmeler çözülür
  if (h.bukalemun && engel.some((s) => s.includes('buk'))) {
    t = bukalemunDegistir(t, engel);
    const z = zincirCoz(t, oz, engel, zemin, { izinli: seviye.ozel, rnd });
    ({ t, oz, engel, zemin } = z);
    puan += z.puan;
    sayacBirlestir(sayac, z.sayac);
    olaylar.push({ tip: 'bukalemun' });
  }
  // Taşıyıcı bant: satırlar kayar, oluşan eşleşmeler çözülür
  if (seviye.bant && seviye.bant.length) {
    const b = bantKaydir(t, oz, engel, seviye.bant);
    const z = zincirCoz(b.t, b.oz, b.engel, zemin, { izinli: seviye.ozel, rnd });
    ({ t, oz, engel, zemin } = z);
    puan += z.puan;
    sayacBirlestir(sayac, z.sayac);
    olaylar.push({ tip: 'bant' });
  }
  // Değirmen çarkları: her CARK_ARALIK hamlede saat yönünde döner, oluşan eşleşmeler çözülür
  if (seviye.carklar && seviye.carklar.length && ctx.yapilan % CARK_ARALIK === 0) {
    const d = carkDondur(t, oz, engel, seviye.carklar);
    const z = zincirCoz(d.t, d.oz, d.engel, zemin, { izinli: seviye.ozel, rnd });
    ({ t, oz, engel, zemin } = z);
    puan += z.puan;
    sayacBirlestir(sayac, z.sayac);
    olaylar.push({ tip: 'cark' });
  }
  // İstiridyeler açılır / kapanır
  if (h.istiridye && engel.some((s) => s.some(istMi))) {
    engel = istiridyeDegistir(engel);
    olaylar.push({ tip: 'istiridye' });
  }
  // Yeni kurallar (33-59. bölümler)
  let ceza = 0;
  let ekKayip = null;
  {
    const y = ekKurallar({ t, oz, engel, zemin }, seviye, ctx, rnd);
    ({ t, oz, engel, zemin } = y);
    puan += y.puan;
    sayacBirlestir(sayac, y.sayac);
    olaylar.push(...y.olaylar);
    ceza += y.ceza || 0;
    if (y.kaybet) ekKayip = y.kaybet;
    if (y.ek.length || y.olaylar.length) {
      const z = zincirCoz(t, oz, engel, zemin, { izinli: seviye.ozel, rnd, ek: y.ek });
      ({ t, oz, engel, zemin } = z);
      puan += z.puan;
      sayacBirlestir(sayac, z.sayac);
    }
  }
  // Sipariş: hamlenin ve bu kuralların sayacı açık siparişe işlenir
  if (h.siparis) siparisIlerlet(ctx.top, seviye, sayacBirlestir(sayacBirlestir({ topla: {} }, ctx.kesilen || {}), sayac));
  // Saatler: her hamlede bir azalır; sıfıra inen varsa kaybedilir
  let kaybetti = false;
  if (h.saat) {
    engel = engel.map((s) => s.map((e) => (saatMi(e) ? 'saat' + (saatDeger(e) - 1) : e)));
    for (const s of engel) for (const e of s) if (saatMi(e) && saatDeger(e) <= 0) kaybetti = true;
    if (kaybetti) olaylar.push({ tip: 'saatDoldu' });
  }
  if (ekKayip) kaybetti = true;
  return { durum: { t, oz, engel, zemin }, sayac, puan, kaybetti, olaylar, ceza };
}

export function enIyiHamle(t0, oz, engel, hedef, izinli, enFazla = 30, zemin = null) {
  // Sisin altını görmeden karar verir; görünür hamle yoksa gerçek tahtaya bakar
  let t = gorunurTahta(t0, engel);
  let hl = tumHamleler(t, oz, engel, zemin);
  if (!hl.length && t !== t0) {
    t = t0;
    hl = tumHamleler(t, oz, engel, zemin);
  }
  if (!hl.length) return null;
  const adaylar = hl.length <= enFazla ? hl : hl.slice().sort(() => Math.random() - 0.5).slice(0, enFazla);
  let en = null;
  const derin0 = inenDerinligi(t);
  const adayDeger = [];
  for (const h of adaylar) {
    // Düşecek meyveler bilinmez: üç rastgele düşüşün ortalaması (tek denemede şanslı zincir kötü hamleyi iyi gösteriyordu)
    let s = null, deger = 0;
    for (let i = 0; i < 3; i++) {
      s = hamleSonucu(t, oz, engel, h[0], h[1], izinli, Math.random, zemin);
      deger += hamleDegeri(s, hedef, derin0) / 3;
    }
    deger += Math.random() * 0.01; // eşitlikte çeşitlilik
    adayDeger.push({ deger, h, s });
    if (!en || deger > en.deger) en = { deger, h };
  }
  // İnen parça (tohum, civciv, anahtar) seviyelerinde iki hamle ileri bak; en iyi 4 aday, her birinde 12 devam
  if (inenHedefMi(hedef) && !(en && inenToplandi(adayDeger.find((x) => x.h === en.h).s.sayac))) {
    adayDeger.sort((a, b) => b.deger - a.deger);
    let en2 = null;
    for (const x of adayDeger.slice(0, 4)) {
      const d1 = inenDerinligi(x.s.t);
      let iki = 0;
      for (const h2 of tumHamleler(x.s.t, x.s.oz, x.s.engel).slice(0, 12)) {
        const s2 = hamleSonucu(x.s.t, x.s.oz, x.s.engel, h2[0], h2[1], izinli, Math.random, x.s.zemin);
        iki = Math.max(iki, inenDegeri(s2, d1));
      }
      const top = x.deger + iki * 0.8;
      if (!en2 || top > en2.top) en2 = { top, h: x.h };
    }
    if (en2) return en2.h;
  }
  return en.h;
}

// =====================================================================================================
// 33-49. bölümlerin nesneleri (yeni mekanikler tek yerde). Oyun ekranı da aynı fonksiyonları çağırır (ekAdim, ekKurallar).
// t türleri: DEV (2x2 dev meyve), CAN (çan), SALYANGOZ, KAZAN (sihirli kazan), VAGON (tren), BOYA (boya kovası), AYNA_T (ışık
// aynası), SINCAP, FINDIK (inen), HAYALET (görünmez hayalet meyve). Zemin: KURU (kuru toprak), TOZ (yıldız tozu).
// Engeller: 'dv<tür>_<kat>' dev meyve hücresi, 'kd<n>' kurdele (ikiz), 'kr<tür>' renkli kristal, 'kz<n>' kazan dolumu, 'by<tür>' boya
// rengi, 'ayA' (/) 'ayB' (\) ayna, 'lav' / 'tas' lav ve soğuyup taşlaşmış lav, 'hy1' görünür hayalet, 'hy0_<tür>' görünmez hayalet,
// 'can', 'sly', 'sn', 'vg' nesnelerin kilidi.
export const DEV = 35;
export const CAN = 36;
export const SALYANGOZ = 37;
export const KAZAN = 38;
export const VAGON = 39;
export const BOYA = 41;
export const AYNA_T = 42;
export const SINCAP = 43;
export const FINDIK = 44;
export const HAYALET = 45;
export const KURU = 50;
export const TOZ = 51;
// 51-59. bölümler: t türleri KAVANOZ (bal kavanozu, iner), KAPALI (gizli kapının ardındaki kapalı kare), BASINC (basınç taşı),
// POMPA, TIRTIL (koza), MIKNATIS, KARINCA, KOMUR (2 vuruşluk kasa), PARATONER, AYI. Zemin: KAYA1/KAYA2 (şelale taşı), MOZAIK + tür.
// Engeller: 'su' (suyun altındaki meyve), 'pmp', 'tr0' tırtıl / 'tr1' koza, 'bs', 'mk<tür>_<n>' mıknatıs, 'krn', 'pt<n>' paratoner, 'ayi'.
export const KAVANOZ = 46;
export const KAPALI = 47;
export const BASINC = 48;
export const POMPA = 49;
export const TIRTIL = 52;
export const MIKNATIS = 53;
export const KARINCA = 54;
export const KOMUR = 55;
export const PARATONER = 56;
export const AYI = 57;
export const KAYA1 = 52;
export const KAYA2 = 53;
export const MOZAIK = 60;
export const mozaikMi = (z) => z >= MOZAIK && z < MOZAIK + TUR_SAYISI;
export const kayaMi = (z) => z === KAYA1 || z === KAYA2;
export const SU_ARALIK = 3;
// 61-69. bölümler: t ORUMCEK, BORU ('bry' yatay / 'brd' dikey), FIDAN ('fd0'-'fd3'; 3 = ağaç), FIRILDAK ('fr0'-'fr3': yukarı, sağ, aşağı, sol), EJDERHA.
// Engeller 'ag' (örümcek ağı, örtü), 'kos' (köstebek, örtü). Zemin NOTA 70-73 (1-4. nota), HAZINE 80 (gizli), YUVA 81 (köstebek yuvası), GUNES 82, AY 83.
export const ORUMCEK = 58;
export const BORU = 59;
export const FIDAN = 61;
export const FIRILDAK = 62;
export const EJDERHA = 63;
export const NOTA = 70;
export const notaMi = (z) => z >= NOTA && z < NOTA + 4;
export const HAZINE = 80;
export const YUVA = 81;
export const GUNES = 82;
export const AY = 83;
export const AG_ARALIK = 3;
// 71-79. bölümler: t KART ('hk<resim>_<0 kapalı | 1-2 açık>'), HAYVAN ('cf<tür>_<n>', sevdiği meyve tür, n doyma), FISEK, LABUT, TOP (bowling).
// Engeller 'blk' (balık, örtü; yalnız olta sütununda yakalanır), 'ab' (ateşböceği; serbest, çevresi aydınlık). Zemin RECEL 84 (yayılır),
// YANKI1/YANKI2 86/87 (gecikmeli patlama). Buz pisti hücreleri seviye.duzen '_' (pistHucre; takasta meyve kayar).
export const KART = 64;
export const HAYVAN = 65;
export const FISEK = 66;
export const LABUT = 67;
export const TOP = 68;
export const RECEL = 84;
export const YANKI1 = 86;
export const YANKI2 = 87;
export const HAYVAN_DOY = 2;
// 81-89. bölümler: t YILAN ('yl<id>_<k>', k = 0 baş), KARADELIK ('kb<n>', n büyüklük), MATRUSKA ('mt3'-'mt1'), AMPUL ('el<devre>_<0|1>'),
// SAPKA ('spk'), PRIZMA ('pz<toplanan renk bitleri>'); zemin KUMSAAT (üstündeki meyve patlayınca +KUM_HAMLE hamle), CIT + bit (1: sağında çit, 2: altında).
// Işınlanma kapıları seviye.portallar [[[r, c], [r, c]]] (ızgarada tutulmaz).
export const YILAN = 69;
export const KARADELIK = 70;
export const MATRUSKA = 71;
export const AMPUL = 72;
export const SAPKA = 73;
export const PRIZMA = 74;
export const KUMSAAT = 88;
// 91-99. bölümler: t BILARDO 75 ('bil'), RKAPI 76 ('rk<tür>_<kalan>', renkli kapı), CAMUR 77 (kasaMi, bataklıkta batan meyve), TAVUK 78 ('tvk'),
// KILIT 79 ('kl<id>'; zincirli meyveler 'zn<id>' kafes gibi kilitli), SAKSAGAN 80 ('ssk<çalınan>'), MISIR 81 ('ms<ısı>'). Engel 'kpk' köpük (serbest).
// Zemin BATAK 89 (bataklık), HARF 100 + sıra (kelime harfleri; yalnız sıradaki harf sayılır).
export const BILARDO = 75;
export const RKAPI = 76;
export const CAMUR = 77;
export const TAVUK = 78;
export const KILIT = 79;
export const SAKSAGAN = 80;
export const MISIR = 81;
export const BATAK = 89;
export const HARF = 100;
export const harfMi = (z) => z >= HARF && z < HARF + 20;
export const BATAK_ARALIK = 2;
export const SAKSAGAN_ARALIK = 3;
export const MISIR_PATLA = 3;
export const rkBilgi = ikili2;
// 101-109. bölümler: t DONDURMA 82 ('dd<renk dizisi>', en üstteki top ilk rakam), ROBOT 83 ('rb<yön>'), YUMAK 84 ('ym'; arkasında 'ip' örtüsü bırakır),
// SAATBOMBA 85 ('sb<kalan>'), YAPBOZ 86 (INEN; 'yp<hedef sütun>'), MUM 87 ('mm<0 sönük|1 yanık>'). Zemin OK 120 + yön (FR_YON sırası), GOKTAS 124 (düşecek göktaşı).
// Yasak renk: seviye.yasaklar sırası, her YASAK_ARALIK hamlede bir sonraki (modül durumu yasak).
export const DONDURMA = 82;
export const ROBOT = 83;
export const YUMAK = 84;
export const SAATBOMBA = 85;
export const YAPBOZ = 86;
export const MUM = 87;
export const OKZ = 120;
export const okMu = (z) => z >= OKZ && z < OKZ + 4;
export const GOKTAS = 124;
export const YASAK_ARALIK = 4;
export const MUM_ARALIK = 3;
export const GOKTAS_ARALIK = 4;
let yasakSira = 0;
export const yasakRenk = () => (etkinSeviye && etkinSeviye.yasaklar ? etkinSeviye.yasaklar[yasakSira % etkinSeviye.yasaklar.length] : -1);
export const yasakSifirla = () => { yasakSira = 0; };
// Oklu kareler yalnız okun gösterdiği komşuyla yer değiştirir
function okEngel(zemin, a, b) {
  for (const [x, y] of [[a, b], [b, a]]) {
    const z = zemin[x[0]][x[1]];
    if (okMu(z)) {
      const [dr, dc] = FR_YON[z - OKZ];
      if (x[0] + dr !== y[0] || x[1] + dc !== y[1]) return true;
    }
  }
  return false;
}
export const takasEngelli = (zemin, a, b) => !!zemin && (citArasi(zemin, a, b) || okEngel(zemin, a, b));
export const etkinKelime = () => (etkinSeviye && etkinSeviye.kelime) || '';
export function enKucukHarf(zemin) {
  let m = 999;
  if (zemin) for (const s of zemin) for (const z of s) if (harfMi(z) && z < m) m = z;
  return m;
}
export const CIT = 90;
export const citMi = (z) => z > CIT && z <= CIT + 3;
export const KUM_HAMLE = 2;
export const YILAN_ARALIK = 3;
export const YILAN_UZUN = 6;
export const KARADELIK_ARALIK = 2;
export const KARADELIK_EN = 5;
function ikili2(e) { return { tur: Number(e.slice(2, e.indexOf('_'))), n: Number(e.slice(e.indexOf('_') + 1)) }; }
const ikiliBilgi = (e) => ({ id: Number(e.slice(2, e.indexOf('_'))), k: Number(e.slice(e.indexOf('_') + 1)) });
export const ylBilgi = ikiliBilgi;
export const elBilgi = ikiliBilgi;
export const kbDeger = (e) => Number(String(e).slice(2)) || 0;
export const pzBit = (e) => Number(String(e).slice(2)) || 0;
export const prizmaRenkSayisi = () => etkinTur;
export const prizmaTam = (bit) => bit === (1 << etkinTur) - 1;
// İki komşu hücre arasında çit var mı (zemin bitleri)
export function citArasi(zemin, a, b) {
  if (!zemin) return false;
  if (a[0] === b[0]) {
    const z = zemin[a[0]][Math.min(a[1], b[1])];
    return citMi(z) && ((z - CIT) & 1) > 0;
  }
  if (a[1] === b[1]) {
    const z = zemin[Math.min(a[0], b[0])][a[1]];
    return citMi(z) && ((z - CIT) & 2) > 0;
  }
  return false;
}
export function citSayisi(zemin) {
  let n = 0;
  if (zemin) for (const s of zemin) for (const z of s) if (citMi(z)) n += ((z - CIT) & 1 ? 1 : 0) + ((z - CIT) & 2 ? 1 : 0);
  return n;
}
export const KART_RESIM = ['yıldız', 'kalp', 'ay', 'güneş', 'çiçek', 'yonca'];
export const HAYVAN_AD = ['kirpi', 'maymun', 'tilki', 'tavşan', 'at', 'ayı'];
let pistHucre = new Set();
export const pistMi = (r, c) => pistHucre.has(r * 100 + c);
// Buz pisti takası: a'daki meyve b'ye geçer; b pistteyse aynı yönde pist ve meyve bittiği yere kadar kayar, aradakiler birer kare geri gelir.
// Dönüş: [[eski, yeni], ...] (kayma yoksa null)
export function pistHareket(t, a, b) {
  if (!pistHucre.size || !pistMi(b[0], b[1])) return null;
  const dr = b[0] - a[0];
  const dc = b[1] - a[1];
  let f = b;
  for (;;) {
    const n = [f[0] + dr, f[1] + dc];
    if (n[0] < 0 || n[1] < 0 || n[0] >= SATIR || n[1] >= SUTUN || !pistMi(n[0], n[1]) || !renkli(t[n[0]][n[1]])) break;
    f = n;
  }
  if (f === b) return null;
  const l = [[a, f]];
  for (let x = b; ; x = [x[0] + dr, x[1] + dc]) {
    l.push([x, [x[0] - dr, x[1] - dc]]);
    if (x[0] === f[0] && x[1] === f[1]) break;
  }
  return l;
}
export function pistTakasla(g, a, b, t) {
  const h = pistHareket(t, a, b);
  if (!h) return takasla(g, a, b);
  const y = g.map((s) => s.slice());
  for (const [e, n] of h) y[n[0]][n[1]] = g[e[0]][e[1]];
  return y;
}
export const kartBilgi = (e) => ({ resim: Number(e.slice(2, e.indexOf('_'))), acik: Number(e.slice(e.indexOf('_') + 1)) });
export const cfBilgi = (e) => ({ tur: Number(e.slice(2, e.indexOf('_'))), n: Number(e.slice(e.indexOf('_') + 1)) });
// Ateşböcekleri: seviye.karanlik iken bir ateşböceğinin (engel 'ab') çevresi dışı karanlık
export function karanlikMi(engel, r, c) {
  if (!etkinSeviye || !etkinSeviye.karanlik) return false;
  for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && engel[i][j] === 'ab') return false;
  return true;
}
export const AGAC_ARALIK = 3;
export const GUN_ARALIK = 4;
export const FR_YON = [[-1, 0], [0, 1], [1, 0], [0, -1]];
export const FR_AD = ['yukarı', 'sağa', 'aşağı', 'sola'];
let gunduz = true;
export const gunduzMu = () => gunduz;
export const gunduzAyarla = (g) => { gunduz = g; };
export function enKucukNota(zemin) {
  let m = 99;
  if (zemin) for (const s of zemin) for (const z of s) if (notaMi(z) && z < m) m = z;
  return m;
}
export function hazineIpucu(zemin, hucreler) {
  let en = 99;
  for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (zemin[r][c] === HAZINE) for (const [a, b] of hucreler) en = Math.min(en, Math.abs(a - r) + Math.abs(b - c));
  if (en === 99) return null;
  return en <= 1 ? 'çok sıcak' : en <= 2 ? 'sıcak' : en <= 4 ? 'ılık' : 'soğuk';
}
export const SELALE_SANS = 0.45;
export const SU_SINIR = 1; // su bu satıra (üstten 2. satır) ulaşırsa seviye kaybedilir
export const TIRTIL_ARALIK = 2;
export const MIKNATIS_DOLU = 5;
export const SIMSEK_ARALIK = 4;
export const mkBilgi = (e) => ({ tur: Number(e.slice(2, e.indexOf('_'))), n: Number(e.slice(e.indexOf('_') + 1)) });
export const ptDeger = (e) => (typeof e === 'string' && e.startsWith('pt') ? Number(e.slice(2)) : 0);
export const DEV_KAT = 4;
export const KAZAN_DOLU = 4;
export const LAV_ARALIK = 4;
export const SINCAP_ARALIK = 3;
export const PANAYIR_ARALIK = 5;
export const YILDIZ_ARALIK = 5;
const NESNE = [DEV, CAN, SALYANGOZ, KAZAN, BOYA, AYNA_T, SINCAP, POMPA, TIRTIL, BASINC, MIKNATIS, KARINCA, PARATONER, AYI, ORUMCEK, BORU, FIDAN, FIRILDAK, EJDERHA, KART, HAYVAN, FISEK, LABUT, TOP, YILAN, KARADELIK, MATRUSKA, AMPUL, SAPKA, PRIZMA, BILARDO, RKAPI, TAVUK, KILIT, SAKSAGAN, MISIR, DONDURMA, ROBOT, YUMAK, SAATBOMBA, MUM];
export const nesneMi = (v) => NESNE.includes(v);
const str = (e) => typeof e === 'string';
export const dvMi = (e) => str(e) && e.startsWith('dv');
export const dvBilgi = (e) => ({ tur: Number(e.slice(2, e.indexOf('_'))), kat: Number(e.slice(e.indexOf('_') + 1)) });
export const kdMi = (e) => str(e) && e.startsWith('kd');
export const krMi = (e) => str(e) && e.startsWith('kr');
export const kzDeger = (e) => (str(e) && e.startsWith('kz') ? Number(e.slice(2)) : 0);
export const byTur = (e) => (str(e) && e.startsWith('by') ? Number(e.slice(2)) : 0);
export const hy0Mi = (e) => str(e) && e.startsWith('hy0');
export const RENK_SIFAT = ['kırmızı', 'sarı', 'mor', 'turuncu', 'yeşil', 'lacivert'];

// Düzen harfleri: E dev meyve (seviye.devler = [[r, c, tür]] sol üst köşe), C çan, L salyangoz, Q kazan, V vagon, R lav, H görünür /
// G görünmez hayalet, B boya kovası (seviye.boyalar = [[r, c, tür]]), M / N ayna (/ \), J sincap, p yıldız tozu, T kuru toprak.
// Listeyle verilenler: seviye.ikizler = [[[r, c], [r, c]]], seviye.kristaller = [[r, c, tür]].
function yeniDuzen(t, oz, engel, zemin, duzen) {
  const sv = etkinSeviye || {};
  const kartlar = [];
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      const h = duzen ? duzen[r][c] : '.';
      if (h === 'E') t[r][c] = DEV;
      else if (h === 'C') { t[r][c] = CAN; engel[r][c] = 'can'; }
      else if (h === 'L') { t[r][c] = SALYANGOZ; engel[r][c] = 'sly'; }
      else if (h === 'Q') { t[r][c] = KAZAN; engel[r][c] = 'kz0'; }
      else if (h === 'V') { t[r][c] = VAGON; engel[r][c] = 'vg'; }
      else if (h === 'R') engel[r][c] = 'lav';
      else if (h === 'H') engel[r][c] = 'hy1';
      else if (h === 'G') { engel[r][c] = 'hy0_' + t[r][c]; t[r][c] = HAYALET; }
      else if (h === 'B') { t[r][c] = BOYA; engel[r][c] = 'by0'; }
      else if (h === 'M' || h === 'N') { t[r][c] = AYNA_T; engel[r][c] = h === 'M' ? 'ayA' : 'ayB'; }
      else if (h === 'J') { t[r][c] = SINCAP; engel[r][c] = 'sn'; }
      else if (h === 'p') zemin[r][c] = TOZ;
      else if (h === 'T') zemin[r][c] = KURU;
      else if (h === 'W') engel[r][c] = 'su';
      else if (h === 'P') { t[r][c] = POMPA; engel[r][c] = 'pmp'; }
      else if (h === 'U') { t[r][c] = TIRTIL; engel[r][c] = 'tr0'; }
      else if (h === 'X') t[r][c] = KAPALI;
      else if (h === 'Y') { t[r][c] = BASINC; engel[r][c] = 'bs'; }
      else if (h === 'Z') { t[r][c] = MIKNATIS; engel[r][c] = 'mk0_0'; }
      else if (h === 'O') zemin[r][c] = KAYA2;
      else if (h === 'A') { t[r][c] = KARINCA; engel[r][c] = 'krn'; }
      else if (h === '7') { t[r][c] = KOMUR; engel[r][c] = 2; }
      else if (h === '8') { t[r][c] = PARATONER; engel[r][c] = 'pt0'; }
      else if (h === 'e') t[r][c] = KAVANOZ;
      else if (h === 'j') { t[r][c] = AYI; engel[r][c] = 'ayi'; }
      else if (h === '@') { t[r][c] = ORUMCEK; engel[r][c] = 'org'; }
      else if (h === '#') engel[r][c] = 'ag';
      else if (h === '-' || h === '|') { t[r][c] = BORU; engel[r][c] = h === '-' ? 'bry' : 'brd'; }
      else if (h === '9') { t[r][c] = FIDAN; engel[r][c] = 'fd0'; }
      else if (h === '*') { t[r][c] = FIRILDAK; engel[r][c] = 'fr0'; }
      else if (h === '&') { t[r][c] = EJDERHA; engel[r][c] = 'ejd'; }
      else if (h === '0') zemin[r][c] = YUVA;
      else if (h === '?') { t[r][c] = KART; kartlar.push([r, c]); }
      else if (h === '^') { t[r][c] = HAYVAN; engel[r][c] = 'cf0_0'; }
      else if (h === '%') { t[r][c] = FISEK; engel[r][c] = 'fsk'; }
      else if (h === '!') { t[r][c] = LABUT; engel[r][c] = 'lbt'; }
      else if (h === '$') { t[r][c] = TOP; engel[r][c] = 'top'; }
      else if (h === '~') engel[r][c] = 'blk';
      else if (h === '+') engel[r][c] = 'ab';
      else if (h === '=') zemin[r][c] = RECEL;
      else if (h === '(') { t[r][c] = MATRUSKA; engel[r][c] = 'mt3'; }
      else if (h === '{') { t[r][c] = KARADELIK; engel[r][c] = 'kb3'; }
      else if (h === '}') { t[r][c] = SAPKA; engel[r][c] = 'spk'; }
      else if (h === '<') { t[r][c] = PRIZMA; engel[r][c] = 'pz0'; }
      else if (h === ':') zemin[r][c] = KUMSAAT;
      else if (h === ')') { t[r][c] = BILARDO; engel[r][c] = 'bil'; }
      else if (h === ';') engel[r][c] = 'kpk';
      else if (h === '[') zemin[r][c] = BATAK;
      else if (h === '/') { t[r][c] = TAVUK; engel[r][c] = 'tvk'; }
      else if (h === ']') { t[r][c] = SAKSAGAN; engel[r][c] = 'ssk0'; }
      else if (h === ',') { t[r][c] = MISIR; engel[r][c] = 'ms0'; }
    }
  (sv.yilanlar || []).forEach((yl, id) => yl.forEach(([r, c], k) => { t[r][c] = YILAN; oz[r][c] = null; engel[r][c] = 'yl' + id + '_' + k; }));
  (sv.devreler || []).forEach((dv, id) => dv.forEach(([r, c]) => { t[r][c] = AMPUL; oz[r][c] = null; engel[r][c] = 'el' + id + '_0'; }));
  for (const [r, c, tur, n] of sv.renkKapilari || []) { t[r][c] = RKAPI; oz[r][c] = null; engel[r][c] = 'rk' + tur + '_' + n; }
  (sv.zincirler || []).forEach((z, id) => {
    t[z.kilit[0]][z.kilit[1]] = KILIT;
    oz[z.kilit[0]][z.kilit[1]] = null;
    engel[z.kilit[0]][z.kilit[1]] = 'kl' + id;
    for (const [r, c] of z.hucreler) { engel[r][c] = 'zn' + id; oz[r][c] = null; }
  });
  (sv.harfler || []).forEach(([r, c], i) => { zemin[r][c] = HARF + i; });
  for (const [r, c, d] of sv.dondurmalar || []) { t[r][c] = DONDURMA; oz[r][c] = null; engel[r][c] = 'dd' + d; }
  for (const [r, c, y] of sv.robotlar || []) { t[r][c] = ROBOT; oz[r][c] = null; engel[r][c] = 'rb' + y; }
  for (const [r, c] of sv.yumaklar || []) { t[r][c] = YUMAK; oz[r][c] = null; engel[r][c] = 'ym'; }
  for (const [r, c, n] of sv.bombalar || []) { t[r][c] = SAATBOMBA; oz[r][c] = null; engel[r][c] = 'sb' + n; }
  for (const [r, c, h] of sv.yapbozlar || []) { t[r][c] = YAPBOZ; oz[r][c] = null; engel[r][c] = 'yp' + h; }
  for (const [r, c] of sv.mumlar || []) { t[r][c] = MUM; oz[r][c] = null; engel[r][c] = 'mm0'; }
  for (const [r, c, y] of sv.oklar || []) zemin[r][c] = OKZ + y;
  for (const [r, c, y] of sv.citler || []) zemin[r][c] = CIT + ((citMi(zemin[r][c]) ? zemin[r][c] - CIT : 0) | (y === 's' ? 1 : 2));
  for (const [r, c, tur] of sv.miknatislar || []) engel[r][c] = 'mk' + tur + '_0';
  for (const [r, c, k] of sv.notalar || []) zemin[r][c] = NOTA + k - 1;
  for (const [r, c, tur] of sv.hayvanlar || []) engel[r][c] = 'cf' + tur + '_0';
  // Kartlar çift çift aynı resim (karışık sırayla)
  const resimler = kartlar.map((_, i) => Math.floor(i / 2) % KART_RESIM.length);
  for (let i = resimler.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [resimler[i], resimler[j]] = [resimler[j], resimler[i]]; }
  kartlar.forEach(([r, c], i) => { engel[r][c] = 'hk' + resimler[i] + '_0'; });
  for (const [r, c] of sv.hazineler || []) zemin[r][c] = HAZINE;
  for (const [r, c] of sv.gunesler || []) zemin[r][c] = GUNES;
  for (const [r, c] of sv.aylar || []) zemin[r][c] = AY;
  if (sv.mozaik) for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) { const h = sv.mozaik[r][c]; if (h >= '1' && h <= '6') zemin[r][c] = MOZAIK + Number(h) - 1; }
  for (const [r, c, tur] of sv.devler || []) for (const [a, b] of [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]]) { t[a][b] = DEV; oz[a][b] = null; engel[a][b] = 'dv' + tur + '_' + DEV_KAT; }
  for (const [r, c, tur] of sv.boyalar || []) engel[r][c] = 'by' + tur;
  (sv.ikizler || []).forEach((cift, i) => { for (const [r, c] of cift) { engel[r][c] = 'kd' + i; oz[r][c] = null; } });
  for (const [r, c, tur] of sv.kristaller || []) { engel[r][c] = 'kr' + tur; oz[r][c] = null; }
}

// Dev meyvenin sol üst köşesi (bir DEV hücresinden)
function devKosesi(r, c) {
  for (const [a, b] of (etkinSeviye && etkinSeviye.devler) || []) if (r >= a && r <= a + 1 && c >= b && c <= b + 1) return [a, b];
  return null;
}
export const devKoseleri = () => ((etkinSeviye && etkinSeviye.devler) || []).map(([a, b]) => [a, b]);

// cozumAdimi'nin yeni nesne kısmı: kristal süzgeci ve vurulan nesneler. Dönüş: { hucreler (süzülmüş), nesneler }
function yeniCozum(t, engel, gruplar, gHucreler, hucreler) {
  if (!engel) return { hucreler, nesneler: [] };
  const sil = silinecekler(gruplar);
  const silK = new Set(sil.map(([r, c]) => anahtar(r, c)));
  const komsu = (r, c) => [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([i, j]) => i >= 0 && j >= 0 && i < SATIR && j < SUTUN);
  // Kristal: yalnız kendi rengindeki eşleşme (içinde ya da yanında) ya da özel parça kırar
  const krEvet = new Map();
  for (const [r, c] of gHucreler) if (krMi(engel[r][c]) && !silK.has(anahtar(r, c))) krEvet.set(anahtar(r, c), [r, c]);
  for (const g of gruplar) {
    const renk = t[g.hucreler[0][0]][g.hucreler[0][1]];
    for (const [r, c] of g.hucreler)
      for (const [i, j] of [[r, c], ...komsu(r, c)]) if (engel[i][j] === 'kr' + renk) krEvet.set(anahtar(i, j), [i, j]);
  }
  let h = hucreler.filter(([r, c]) => !krMi(engel[r][c]) && !nesneMi(t[r][c]) && t[r][c] !== VAGON && t[r][c] !== HAYALET && t[r][c] !== DEV && t[r][c] !== KAPALI);
  const var_ = new Set(h.map(([r, c]) => anahtar(r, c)));
  for (const [k, x] of krEvet) if (!var_.has(k)) h.push(x);
  // Vurulan nesneler: özel parça alanında ya da eşleşmeye komşu
  const nes = new Map();
  for (const [r, c] of gHucreler) if (nesneMi(t[r][c])) nes.set(anahtar(r, c), [r, c]);
  for (const [r, c] of sil) for (const [i, j] of komsu(r, c)) if (nesneMi(t[i][j])) nes.set(anahtar(i, j), [i, j]);
  return { hucreler: h, nesneler: [...nes.values()] };
}

// Bir çözüm adımının yeni mekanik kısmı (adımdan ÖNCEKİ ızgaralarla). Dönüş:
// { kalan: Set (silinmeyip engeli değişen hücreler), degis: [{ r, c, tur, oz, engel }], zemin: [{ r, c, v }], sayac, alan (sonraki adımda
//   temizlenecek hücreler), etiket (kurdele etiketleri: eşleri bir sonraki adımda patlar), efekt: [{ tip, r, c }] }
export function ekAdim(t, oz, engel, zemin, adim, rnd = Math.random) {
  const kalan = new Set();
  const degis = new Map();
  const zem = [];
  const sayac = {};
  const alan = [];
  const etiket = [];
  const efekt = [];
  const ekle = (k, n = 1) => (sayac[k] = (sayac[k] || 0) + n);
  const yaz = (r, c, d) => degis.set(anahtar(r, c), { r, c, tur: t[r][c], oz: oz[r][c], engel: engel[r][c], ...(degis.get(anahtar(r, c)) || {}), ...d });
  if (!engel) return { kalan, degis: [], zemin: zem, sayac, alan, etiket, efekt };
  const silK = new Set(adim.hucreler.map(([r, c]) => anahtar(r, c)));
  const sv = etkinSeviye || {};
  const sutunVurulan = new Set();
  const notaSira = enKucukNota(zemin);
  const harfSira = enKucukHarf(zemin);
  const batakKuru = new Set();
  const okKirik = new Set();
  for (const [r, c] of adim.hucreler) {
    const e = engel[r][c];
    if (krMi(e)) { kalan.add(anahtar(r, c)); yaz(r, c, { engel: null }); ekle('kristal'); efekt.push({ tip: 'kristal', r, c }); continue; }
    if (e === 'lav') { kalan.add(anahtar(r, c)); yaz(r, c, { engel: 'tas' }); ekle('lav'); efekt.push({ tip: 'lav', r, c }); continue; }
    if (e === 'tas') { kalan.add(anahtar(r, c)); yaz(r, c, { engel: null }); ekle('lav'); efekt.push({ tip: 'tas', r, c }); continue; }
    if (e === 'su') { kalan.add(anahtar(r, c)); yaz(r, c, { engel: null }); ekle('su'); efekt.push({ tip: 'su', r, c }); continue; }
    if (e === 'ag') { kalan.add(anahtar(r, c)); yaz(r, c, { engel: null }); ekle('ag'); efekt.push({ tip: 'ag', r, c }); continue; }
    if (e === 'blk') {
      kalan.add(anahtar(r, c));
      if ((sv.oltalar || []).includes(c)) { yaz(r, c, { engel: null }); ekle('balik'); efekt.push({ tip: 'balik', r, c }); }
      continue;
    }
    if (e === 'kos') { kalan.add(anahtar(r, c)); yaz(r, c, { engel: null }); ekle('kostebek'); efekt.push({ tip: 'kostebek', r, c }); continue; }
    if (e === 'ip') { kalan.add(anahtar(r, c)); yaz(r, c, { engel: null }); ekle('ip'); efekt.push({ tip: 'ip', r, c }); continue; }
    if (zemin && zemin[r][c] === GOKTAS) { zem.push({ r, c, v: 0 }); ekle('goktasi'); efekt.push({ tip: 'goktasi', r, c }); }
    if (zemin && okMu(zemin[r][c]) && !okKirik.has(anahtar(r, c))) { okKirik.add(anahtar(r, c)); zem.push({ r, c, v: 0 }); ekle('ok'); }
    if (e === 'kpk') {
      ekle('kopuk');
      efekt.push({ tip: 'kopuk', r, c });
      for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && engel[i][j] === 'kpk' && !silK.has(anahtar(i, j))) alan.push([i, j]);
    }
    if (zemin && harfMi(zemin[r][c]) && zemin[r][c] === harfSira && !ortuMu(e)) { zem.push({ r, c, v: 0 }); ekle('kelime'); efekt.push({ tip: 'harf', r, c, i: zemin[r][c] - HARF }); }
    if (zemin && zemin[r][c] === BATAK && !batakKuru.has(anahtar(r, c))) { batakKuru.add(anahtar(r, c)); zem.push({ r, c, v: 0 }); ekle('bataklik'); }
    if (zemin && !ortuMu(e) && renkli(t[r][c])) {
      const z = zemin[r][c];
      if (notaMi(z) && z === notaSira) { zem.push({ r, c, v: 0 }); ekle('nota'); efekt.push({ tip: 'nota', r, c, k: z - NOTA + 1 }); }
      else if (z === HAZINE) { zem.push({ r, c, v: 0 }); ekle('hazine'); efekt.push({ tip: 'hazine', r, c }); }
      else if (z === GUNES && gunduz) { zem.push({ r, c, v: 0 }); ekle('gunes'); efekt.push({ tip: 'gunes', r, c }); }
      else if (z === AY && !gunduz) { zem.push({ r, c, v: 0 }); ekle('ay'); efekt.push({ tip: 'ay', r, c }); }
      else if (z === KUMSAAT) { zem.push({ r, c, v: 0 }); ekle('kumsaati'); efekt.push({ tip: 'kumsaati', r, c }); }
    }
    if (zemin && kayaMi(zemin[r][c]) && !ortuMu(e)) { zem.push({ r, c, v: zemin[r][c] === KAYA2 ? KAYA1 : 0 }); ekle('kaya'); efekt.push({ tip: 'kaya', r, c }); }
    if (zemin && mozaikMi(zemin[r][c]) && !ortuMu(e) && t[r][c] === zemin[r][c] - MOZAIK && !zem.some((z) => z.r === r && z.c === c)) { zem.push({ r, c, v: 0 }); ekle('mozaik'); efekt.push({ tip: 'mozaik', r, c }); }
    if (ortuMu(e)) continue; // eski örtüler (buz vb.) kendi kurallarıyla
    if (e === 'hy1' && renkli(t[r][c])) ekle('hayalet');
    if (kdMi(e)) { ekle('kurdele'); etiket.push(e); }
    if (renkli(t[r][c])) {
      if (sv.terazi) ekle(c < SUTUN / 2 ? 'sol' : 'sag');
      sutunVurulan.add(c);
    }
  }
  const sil = (r, c) => yaz(r, c, { tur: -1, oz: null, engel: null });
  const bosMeyve = (r, c) => renkli(t[r][c]) && !oz[r][c] && engel[r][c] == null && !silK.has(anahtar(r, c));
  // Mozaik: kendi rengindeki eşleşmenin hemen yanındaki karolar da boyanır
  if (zemin) {
    const boyandi = new Set(zem.map((z) => anahtar(z.r, z.c)));
    for (const g of adim.gruplar || []) {
      const renk = t[g.hucreler[0][0]][g.hucreler[0][1]];
      for (const [r, c] of g.hucreler)
        for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
          if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && zemin[i][j] === MOZAIK + renk && !boyandi.has(anahtar(i, j))) {
            boyandi.add(anahtar(i, j));
            zem.push({ r: i, c: j, v: 0 });
            ekle('mozaik');
            efekt.push({ tip: 'mozaik', r: i, c: j });
          }
    }
  }
  const devVurulan = new Map();
  for (const [r, c] of adim.nesneler || []) {
    const v = t[r][c];
    if (v === DEV) {
      const k = devKosesi(r, c);
      if (k) devVurulan.set(anahtar(k[0], k[1]), k);
    } else if (v === CAN) {
      sil(r, c);
      ekle('can');
      efekt.push({ tip: 'can', r, c });
      for (let i = 0; i < SATIR; i++) alan.push([i, c]);
      for (let j = 0; j < SUTUN; j++) alan.push([r, j]);
    } else if (v === KAZAN) {
      let n = kzDeger(engel[r][c]) + 1;
      ekle('kazanDol');
      if (n >= KAZAN_DOLU) {
        n = 0;
        ekle('kazan');
        efekt.push({ tip: 'kazan', r, c });
        const aday = [];
        for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (bosMeyve(i, j) && !degis.has(anahtar(i, j))) aday.push([i, j]);
        for (let s = 0; s < 3 && aday.length; s++) {
          const [i, j] = aday.splice(Math.floor(rnd() * aday.length), 1)[0];
          yaz(i, j, { oz: ['satir', 'sutun', 'bomba'][Math.floor(rnd() * 3)] });
          efekt.push({ tip: 'donusum', r: i, c: j });
        }
      }
      yaz(r, c, { engel: 'kz' + n });
    } else if (v === BOYA) {
      const renk = byTur(engel[r][c]);
      sil(r, c);
      ekle('boya');
      efekt.push({ tip: 'boya', r, c, renk });
      for (let i = r - 1; i <= r + 1; i++)
        for (let j = c - 1; j <= c + 1; j++)
          if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && renkli(t[i][j]) && !silK.has(anahtar(i, j)) && !oz[i][j]) yaz(i, j, { tur: renk });
    } else if (v === AYNA_T) {
      yaz(r, c, { engel: engel[r][c] === 'ayA' ? 'ayB' : 'ayA' });
      ekle('aynaDon');
      efekt.push({ tip: 'ayna', r, c });
    } else if (v === SALYANGOZ) {
      const j = c + 1;
      if (j >= SUTUN) continue;
      const sag = t[r][j];
      const bos = silK.has(anahtar(r, j)) || sag === -1;
      if (!bos && !(renkli(sag) && (engel[r][j] == null || kdMi(engel[r][j])))) continue;
      ekle('slyAdim');
      if (j === SUTUN - 1) {
        sil(r, c);
        ekle('salyangoz');
        efekt.push({ tip: 'salyangoz', r, c: j });
      } else {
        yaz(r, j, { tur: SALYANGOZ, oz: null, engel: 'sly' });
        if (bos) sil(r, c);
        else yaz(r, c, { tur: sag, oz: oz[r][j], engel: engel[r][j] });
      }
    } else if (v === SINCAP) {
      const k = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([i, j]) => i >= 0 && j >= 0 && i < SATIR && j < SUTUN && bosMeyve(i, j) && !degis.has(anahtar(i, j)));
      if (k.length) {
        const [i, j] = k[Math.floor(rnd() * k.length)];
        yaz(i, j, { tur: FINDIK, oz: null, engel: null });
        ekle('findikDus');
        efekt.push({ tip: 'findik', r: i, c: j });
      }
    }
  }
  const boruSatir = new Set();
  const yilanVurulan = new Set();
  let devreDegisti = false;
  let mumDegisti = false;
  // Pompa: suyu boşaltır (satırındaki ve sütunundaki bütün su)
  const suSil = (i, j) => { if (engel[i][j] === 'su' && !degis.has(anahtar(i, j))) { yaz(i, j, { engel: null }); ekle('su'); } };
  for (const [r, c] of adim.nesneler || []) {
    const v = t[r][c];
    if (v === POMPA) {
      ekle('pompa');
      efekt.push({ tip: 'pompa', r, c });
      for (let i = 0; i < SATIR; i++) suSil(i, c);
      for (let j = 0; j < SUTUN; j++) suSil(r, j);
    } else if (v === TIRTIL) {
      if (engel[r][c] === 'tr0') { yaz(r, c, { engel: 'tr1' }); ekle('koza'); efekt.push({ tip: 'koza', r, c }); }
      else { sil(r, c); ekle('kelebek'); efekt.push({ tip: 'kelebek', r, c }); }
    } else if (v === BASINC) {
      sil(r, c);
      ekle('kapi');
      efekt.push({ tip: 'kapi', r, c });
      // Basınç taşına komşu kapalı bölge açılır
      const yigin = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
      const gor = new Set();
      while (yigin.length) {
        const [i, j] = yigin.pop();
        if (i < 0 || j < 0 || i >= SATIR || j >= SUTUN || t[i][j] !== KAPALI || gor.has(anahtar(i, j))) continue;
        gor.add(anahtar(i, j));
        yaz(i, j, { tur: -1, oz: null, engel: null });
        yigin.push([i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]);
      }
    } else if (v === MIKNATIS) {
      const b = mkBilgi(engel[r][c]);
      const n = b.n + 1;
      ekle('mkDol');
      if (n >= MIKNATIS_DOLU) {
        sil(r, c);
        ekle('miknatis');
        efekt.push({ tip: 'miknatis', r, c });
        for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && !(i === r && j === c)) alan.push([i, j]);
      } else yaz(r, c, { engel: 'mk' + b.tur + '_' + n });
    } else if (v === KART) {
      const k = kartBilgi(engel[r][c]);
      if (!k.acik) { yaz(r, c, { engel: 'hk' + k.resim + '_1' }); ekle('kartAc'); efekt.push({ tip: 'kart', r, c, resim: k.resim }); }
    } else if (v === FISEK) {
      sil(r, c);
      ekle('fisek');
      efekt.push({ tip: 'fisek', r, c });
      for (let i = r - 1; i >= 0; i--) alan.push([i, c]);
      for (let i = 0; i <= 1; i++) for (let j = c - 1; j <= c + 1; j++) if (j >= 0 && j < SUTUN && !(i === r && j === c)) alan.push([i, j]);
    } else if (v === LABUT) {
      sil(r, c);
      ekle('labut');
      efekt.push({ tip: 'labut', r, c });
    } else if (v === ROBOT) {
      let y = Number(String(engel[r][c]).slice(2)) || 0;
      let i = r;
      let j = c;
      for (let k = 0; k < 3; k++) {
        let [dr, dc] = FR_YON[y];
        if (i + dr < 0 || j + dc < 0 || i + dr >= SATIR || j + dc >= SUTUN) { y = (y + 2) % 4; [dr, dc] = FR_YON[y]; }
        const a = i + dr;
        const b = j + dc;
        if (!(renkli(t[a][b]) && engel[a][b] == null && !silK.has(anahtar(a, b)) && !degis.has(anahtar(a, b)))) { alan.push([a, b]); break; }
        alan.push([i, j]);
        i = a;
        j = b;
      }
      ekle('robot');
      efekt.push({ tip: 'robot', r, c });
      if (i !== r || j !== c) {
        sil(r, c);
        yaz(i, j, { tur: ROBOT, oz: null, engel: 'rb' + y });
        const x = alan.findIndex(([a, b]) => a === r && b === c);
        if (x >= 0) alan.splice(x, 1);
      } else yaz(r, c, { engel: 'rb' + y });
    } else if (v === YUMAK) {
      sil(r, c);
      ekle('yumak');
      efekt.push({ tip: 'yumak', r, c });
    } else if (v === SAATBOMBA) {
      sil(r, c);
      ekle('saatbomba');
      efekt.push({ tip: 'saatbomba', r, c });
    } else if (v === MUM) {
      if (String(engel[r][c]) === 'mm0') { yaz(r, c, { engel: 'mm1' }); ekle('mumYak'); efekt.push({ tip: 'mumYak', r, c }); mumDegisti = true; }
    } else if (v === BILARDO) {
      sil(r, c);
      ekle('bilardo');
      efekt.push({ tip: 'bilardo', r, c });
      let dr = r < SATIR / 2 ? 1 : -1;
      let dc = c < SUTUN / 2 ? 1 : -1;
      let i = r;
      let j = c;
      for (let k = 0; k < 12; k++) {
        if (i + dr < 0 || i + dr >= SATIR) dr = -dr;
        if (j + dc < 0 || j + dc >= SUTUN) dc = -dc;
        i += dr;
        j += dc;
        alan.push([i, j]);
      }
    } else if (v === TAVUK) {
      sil(r, c);
      ekle('tavuk');
      efekt.push({ tip: 'tavuk', r, c });
    } else if (v === KILIT) {
      const id = String(engel[r][c]).slice(2);
      sil(r, c);
      ekle('zincir');
      efekt.push({ tip: 'zincir', r, c });
      for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (engel[i][j] === 'zn' + id) yaz(i, j, { engel: null });
    } else if (v === SAKSAGAN) {
      const n = Number(String(engel[r][c]).slice(3)) || 0;
      sil(r, c);
      ekle('saksagan');
      efekt.push({ tip: 'saksagan', r, c, n });
      const aday = [];
      for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (bosMeyve(i, j) && !degis.has(anahtar(i, j))) aday.push([i, j]);
      for (let k = 0; k < n && aday.length; k++) {
        const [i, j] = aday.splice(Math.floor(rnd() * aday.length), 1)[0];
        yaz(i, j, { oz: ['satir', 'sutun', 'bomba'][Math.floor(rnd() * 3)] });
        efekt.push({ tip: 'donusum', r: i, c: j });
      }
    } else if (v === MISIR) {
      const n = (Number(String(engel[r][c]).slice(2)) || 0) + 1;
      if (n >= MISIR_PATLA) {
        sil(r, c);
        ekle('misir');
        efekt.push({ tip: 'misir', r, c });
        for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && !(i === r && j === c)) alan.push([i, j]);
      } else { yaz(r, c, { engel: 'ms' + n }); ekle('msIsin'); efekt.push({ tip: 'msIsin', r, c, n }); }
    } else if (v === YILAN) {
      yilanVurulan.add(ylBilgi(engel[r][c]).id);
    } else if (v === KARADELIK) {
      const ozelle = (adim.tetiklenen || []).some((x) => (x.alan || []).some(([i, j]) => i === r && j === c));
      const m = kbDeger(engel[r][c]) - (ozelle ? 2 : 1);
      if (m <= 0) { sil(r, c); ekle('karadelik'); efekt.push({ tip: 'karadelik', r, c }); }
      else { yaz(r, c, { engel: 'kb' + m }); ekle('kbKucul'); efekt.push({ tip: 'kbKucul', r, c }); }
    } else if (v === MATRUSKA) {
      const m = Number(String(engel[r][c]).slice(2)) || 1;
      if (m > 1) { yaz(r, c, { engel: 'mt' + (m - 1) }); ekle('mtAc'); efekt.push({ tip: 'matruska', r, c, n: m - 1 }); }
      else {
        yaz(r, c, { tur: Math.floor(rnd() * etkinTur), oz: ['satir', 'sutun', 'bomba'][Math.floor(rnd() * 3)], engel: null });
        ekle('matruska');
        efekt.push({ tip: 'matruskaSon', r, c });
      }
    } else if (v === AMPUL) {
      const b = elBilgi(engel[r][c]);
      if (!b.k) { yaz(r, c, { engel: 'el' + b.id + '_1' }); ekle('ampul'); efekt.push({ tip: 'ampul', r, c }); devreDegisti = true; }
    } else if (v === SAPKA) {
      ekle('sihir');
      const s = Math.floor(rnd() * 3);
      if (s === 0) {
        for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && !(i === r && j === c)) alan.push([i, j]);
        efekt.push({ tip: 'tavsan', r, c });
      } else if (s === 1) {
        const aday = [];
        for (let i = 0; i < SATIR; i++)
          for (let j = 0; j < SUTUN; j++)
            if (!silK.has(anahtar(i, j)) && (ortuMu(engel[i][j]) || kasaMi(t[i][j]) || (zemin && zemin[i][j] > 0 && zemin[i][j] < KAYA1))) aday.push([i, j]);
        for (let k = 0; k < 2 && aday.length; k++) alan.push(aday.splice(Math.floor(rnd() * aday.length), 1)[0]);
        efekt.push({ tip: 'guvercin', r, c });
      } else {
        const aday = [];
        for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (bosMeyve(i, j) && !degis.has(anahtar(i, j))) aday.push([i, j]);
        for (let k = 0; k < 2 && aday.length; k++) {
          const [i, j] = aday.splice(Math.floor(rnd() * aday.length), 1)[0];
          yaz(i, j, { oz: ['satir', 'sutun', 'bomba'][Math.floor(rnd() * 3)] });
          efekt.push({ tip: 'donusum', r: i, c: j });
        }
        efekt.push({ tip: 'konfeti', r, c });
      }
    } else if (v === TOP) {
      sil(r, c);
      ekle('topYuvarlan');
      efekt.push({ tip: 'top', r, c });
      for (let j = c + 1; j < SUTUN; j++) alan.push([r, j]);
    } else if (v === ORUMCEK) {
      sil(r, c);
      ekle('orumcek');
      efekt.push({ tip: 'orumcek', r, c });
    } else if (v === BORU) {
      yaz(r, c, { engel: engel[r][c] === 'bry' ? 'brd' : 'bry' });
      ekle('boruDon');
      boruSatir.add(r);
    } else if (v === FIDAN) {
      const n = Number(String(engel[r][c]).slice(2)) || 0;
      if (n < 3) {
        yaz(r, c, { engel: 'fd' + (n + 1) });
        ekle('fdBuyu');
        efekt.push({ tip: n + 1 === 3 ? 'agac' : 'fidan', r, c });
        if (n + 1 === 3) ekle('agac');
      }
    } else if (v === FIRILDAK) {
      const y = Number(String(engel[r][c]).slice(2)) || 0;
      const [dr, dc] = FR_YON[y];
      for (let i = r + dr, j = c + dc; i >= 0 && j >= 0 && i < SATIR && j < SUTUN; i += dr, j += dc) alan.push([i, j]);
      ekle('firildak');
      efekt.push({ tip: 'firildak', r, c, yon: y });
    } else if (v === EJDERHA) {
      for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && !(i === r && j === c)) alan.push([i, j]);
      ekle('ates');
      efekt.push({ tip: 'ates', r, c });
    } else if (v === PARATONER) {
      const n = Math.min(3, ptDeger(engel[r][c]) + 1);
      yaz(r, c, { engel: 'pt' + n });
      ekle('ptDol');
      efekt.push({ tip: 'paratoner', r, c });
    }
  }
  // Su boruları: bir satırdaki bitişik boruların hepsi yataysa su akar, borular gider, satır temizlenir
  for (const r of boruSatir) {
    const yon = (c) => (degis.get(anahtar(r, c)) || {}).engel || engel[r][c];
    for (let c = 0; c < SUTUN; c++) {
      if (t[r][c] !== BORU) continue;
      let son = c;
      while (son + 1 < SUTUN && t[r][son + 1] === BORU) son++;
      let tam = true;
      for (let j = c; j <= son; j++) if (yon(j) !== 'bry') tam = false;
      if (tam) {
        for (let j = c; j <= son; j++) sil(r, j);
        for (let j = 0; j < SUTUN; j++) if (j < c || j > son) alan.push([r, j]);
        ekle('boru');
        efekt.push({ tip: 'boru', r, c });
      }
      c = son;
    }
  }
  // Dondurma: yanındaki eşleşme en üstteki topun rengindeyse top gider
  {
    const yeniD = new Map();
    for (const g of adim.gruplar || []) {
      const renk = t[g.hucreler[0][0]][g.hucreler[0][1]];
      if (!renkli(renk)) continue;
      const gor = new Set();
      for (const [r, c] of g.hucreler)
        for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
          if (i < 0 || j < 0 || i >= SATIR || j >= SUTUN || t[i][j] !== DONDURMA || gor.has(anahtar(i, j))) continue;
          gor.add(anahtar(i, j));
          const d = yeniD.has(anahtar(i, j)) ? yeniD.get(anahtar(i, j))[2] : String(engel[i][j]).slice(2);
          if (d && Number(d[0]) === renk) { yeniD.set(anahtar(i, j), [i, j, d.slice(1)]); ekle('ddTop'); efekt.push({ tip: 'ddTop', r: i, c: j, kalan: d.slice(1) }); }
        }
    }
    // Özel parça alanına giren dondurmanın en üstteki topu her renkte gider
    for (const x of adim.tetiklenen || [])
      for (const [i, j] of x.alan || []) {
        if (t[i][j] !== DONDURMA) continue;
        const d = yeniD.has(anahtar(i, j)) ? yeniD.get(anahtar(i, j))[2] : String(engel[i][j]).slice(2);
        if (d) { yeniD.set(anahtar(i, j), [i, j, d.slice(1)]); ekle('ddTop'); efekt.push({ tip: 'ddTop', r: i, c: j, kalan: d.slice(1) }); }
      }
    for (const [i, j, d] of yeniD.values()) {
      if (d) yaz(i, j, { engel: 'dd' + d });
      else { sil(i, j); ekle('dondurma'); efekt.push({ tip: 'dondurma', r: i, c: j }); }
    }
  }
  // Mumlar: hepsi aynı anda yanınca hedef
  if (mumDegisti) {
    let hepsi = true;
    let var_ = false;
    for (let i = 0; i < SATIR; i++)
      for (let j = 0; j < SUTUN; j++)
        if (t[i][j] === MUM) { var_ = true; if (((degis.get(anahtar(i, j)) || {}).engel || engel[i][j]) !== 'mm1') hepsi = false; }
    if (var_ && hepsi) { ekle('mum'); efekt.push({ tip: 'mumTamam', r: 0, c: 0 }); }
  }
  // Oklar: eşleşmenin yanındaki oklar da kırılır
  if (zemin && sv.oklar)
    for (const g of adim.gruplar || [])
      for (const [r, c] of g.hucreler)
        for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
          if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && okMu(zemin[i][j]) && !okKirik.has(anahtar(i, j))) { okKirik.add(anahtar(i, j)); zem.push({ r: i, c: j, v: 0 }); ekle('ok'); }
  if (okKirik.size) efekt.push({ tip: 'ok', r: 0, c: 0 });
  // Yasak renk: o renkten eşleşme hamle cezası
  if (sv.yasaklar) { const y = yasakRenk(); if ((adim.gruplar || []).some((g) => t[g.hucreler[0][0]][g.hucreler[0][1]] === y)) ekle('yasak'); }
  // Bataklık: eşleşmenin yanındaki bataklık kareleri de kurur
  if (zemin && sv.batak)
    for (const g of adim.gruplar || [])
      for (const [r, c] of g.hucreler)
        for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
          if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && zemin[i][j] === BATAK && !batakKuru.has(anahtar(i, j))) { batakKuru.add(anahtar(i, j)); zem.push({ r: i, c: j, v: 0 }); ekle('bataklik'); }
  if (batakKuru.size) efekt.push({ tip: 'bataklik', r: 0, c: 0 });
  // Renkli kapılar: kendi renginden meyve patladıkça sayaç azalır; sıfırda kapı ve arkasındaki kapalı bölüm açılır
  if (sv.renkKapilari) {
    const sayi = {};
    for (const [r, c] of adim.hucreler) if (renkli(t[r][c]) && !kalan.has(anahtar(r, c))) sayi[t[r][c]] = (sayi[t[r][c]] || 0) + 1;
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== RKAPI || !str(engel[r][c])) continue;
        const b = rkBilgi(engel[r][c]);
        const d = sayi[b.tur] || 0;
        if (!d) continue;
        if (b.n - d > 0) { yaz(r, c, { engel: 'rk' + b.tur + '_' + (b.n - d) }); ekle('rkSay', d); continue; }
        sil(r, c);
        ekle('renkkapi');
        efekt.push({ tip: 'renkkapi', r, c });
        const yigin = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
        const gor = new Set();
        while (yigin.length) {
          const [i, j] = yigin.pop();
          if (i < 0 || j < 0 || i >= SATIR || j >= SUTUN || t[i][j] !== KAPALI || gor.has(anahtar(i, j))) continue;
          gor.add(anahtar(i, j));
          yaz(i, j, { tur: -1, oz: null, engel: null });
          yigin.push([i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]);
        }
      }
  }
  // Yılan: vurulunca kuyruğundan bir parça düşer; tek parça kalmışsa kaçar
  for (const id of yilanVurulan) {
    const gov = [];
    for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (t[i][j] === YILAN && str(engel[i][j]) && ylBilgi(engel[i][j]).id === id) gov.push([ylBilgi(engel[i][j]).k, i, j]);
    gov.sort((a, b) => a[0] - b[0]);
    const [, i, j] = gov[gov.length - 1];
    sil(i, j);
    if (gov.length === 1) { ekle('yilan'); efekt.push({ tip: 'yilan', r: i, c: j }); }
    else { ekle('yilanKisa'); efekt.push({ tip: 'yilanKisa', r: i, c: j, n: gov.length - 1 }); }
  }
  // Elektrik devresi: bir devrenin bütün ampulleri yanınca devre çalışır, ampuller gider, çevreleri temizlenir
  if (devreDegisti) {
    const devre = {};
    for (let i = 0; i < SATIR; i++)
      for (let j = 0; j < SUTUN; j++)
        if (t[i][j] === AMPUL && str(engel[i][j])) {
          const e = (degis.get(anahtar(i, j)) || {}).engel || engel[i][j];
          const b = elBilgi(e);
          (devre[b.id] = devre[b.id] || []).push([i, j, b.k]);
        }
    for (const l of Object.values(devre))
      if (l.every((x) => x[2])) {
        for (const [i, j] of l) {
          sil(i, j);
          for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (a >= 0 && b >= 0 && a < SATIR && b < SUTUN) alan.push([a, b]);
        }
        ekle('devre');
        efekt.push({ tip: 'devre', r: l[0][0], c: l[0][1] });
      }
  }
  // Prizma: yanında patlayan her renk prizmada birikir; bütün renkler toplanınca ışık satırı, sütunu ve çaprazları temizler
  {
    const bitler = new Map();
    for (const g of adim.gruplar || []) {
      const renk = t[g.hucreler[0][0]][g.hucreler[0][1]];
      if (!renkli(renk)) continue;
      for (const [r, c] of g.hucreler)
        for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
          if (i < 0 || j < 0 || i >= SATIR || j >= SUTUN || t[i][j] !== PRIZMA) continue;
          const k = anahtar(i, j);
          const b = bitler.has(k) ? bitler.get(k)[2] : pzBit(engel[i][j]);
          if (!(b & (1 << renk))) { bitler.set(k, [i, j, b | (1 << renk)]); ekle('pzRenk'); }
        }
    }
    for (const [i, j, b] of bitler.values()) {
      if (prizmaTam(b)) {
        sil(i, j);
        ekle('prizma');
        efekt.push({ tip: 'prizma', r: i, c: j });
        for (let a = 0; a < SATIR; a++) for (let d = 0; d < SUTUN; d++) if ((a === i || d === j || a - d === i - j || a + d === i + j) && !(a === i && d === j)) alan.push([a, d]);
      } else {
        yaz(i, j, { engel: 'pz' + b });
        efekt.push({ tip: 'pzRenk', r: i, c: j });
      }
    }
  }
  // Işınlanma kapıları: bir kapının yanındaki eşleşme öbür kapının yanında aynı şekilde tekrarlanır
  for (const [A, B] of sv.portallar || []) {
    for (const g of adim.gruplar || []) {
      const yakin = (P) => g.hucreler.some(([r, c]) => Math.abs(r - P[0]) + Math.abs(c - P[1]) <= 1);
      const a = yakin(A);
      const b = yakin(B);
      if (a === b) continue;
      const [k, h] = a ? [A, B] : [B, A];
      for (const [r, c] of g.hucreler) {
        const i = r + h[0] - k[0];
        const j = c + h[1] - k[1];
        if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN) alan.push([i, j]);
      }
      ekle('isinlanma');
      efekt.push({ tip: 'isinlanma', r: h[0], c: h[1] });
    }
  }
  // Çit: temizlenen bir karenin kenarındaki çitler kırılır
  if (zemin && sv.citler) {
    const yeni = new Map();
    const bit = (r, c) => (yeni.has(anahtar(r, c)) ? yeni.get(anahtar(r, c)) : citMi(zemin[r][c]) ? zemin[r][c] - CIT : 0);
    let n = 0;
    const kir = (r, c, b) => { const v = bit(r, c); if (v & b) { yeni.set(anahtar(r, c), v & ~b); n++; } };
    for (const [r, c] of adim.hucreler) {
      kir(r, c, 1);
      kir(r, c, 2);
      if (c > 0) kir(r, c - 1, 1);
      if (r > 0) kir(r - 1, c, 2);
    }
    for (const [k, v] of yeni) {
      const r = Math.floor(k / SUTUN);
      const c = k % SUTUN;
      zem.push({ r, c, v: v ? CIT + v : 0 });
    }
    if (n) { ekle('cit', n); efekt.push({ tip: 'cit', r: 0, c: 0 }); }
  }
  // Çiftlik hayvanları: yalnız sevdiği renkteki eşleşme yanında olunca doyar
  {
    const beslenen = new Set();
    for (const g of adim.gruplar || []) {
      const renk = t[g.hucreler[0][0]][g.hucreler[0][1]];
      for (const [r, c] of g.hucreler)
        for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
          if (i < 0 || j < 0 || i >= SATIR || j >= SUTUN || t[i][j] !== HAYVAN || beslenen.has(anahtar(i, j))) continue;
          const b = cfBilgi(engel[i][j]);
          if (b.tur !== renk) continue;
          beslenen.add(anahtar(i, j));
          if (b.n + 1 >= HAYVAN_DOY) { sil(i, j); ekle('hayvan'); efekt.push({ tip: 'hayvan', r: i, c: j }); }
          else { yaz(i, j, { engel: 'cf' + b.tur + '_' + (b.n + 1) }); ekle('hayvanYe'); efekt.push({ tip: 'hayvanYe', r: i, c: j }); }
        }
    }
  }
  // Reçel: reçelli kareye değen (içinde ya da yanında) eşleşme reçeli bütün eşleşmeye yayar; reçelli kareden tetiklenen özel parça alanına yayar
  if (zemin && sv.recel) {
    const yeni = new Set();
    const recelli = (r, c) => zemin[r][c] === RECEL;
    for (const g of adim.gruplar || []) {
      const degdi = g.hucreler.some(([r, c]) => recelli(r, c) || [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].some(([i, j]) => i >= 0 && j >= 0 && i < SATIR && j < SUTUN && recelli(i, j)));
      if (degdi)
        for (const [r, c] of g.hucreler)
          for (const [i, j] of [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) if (i >= 0 && j >= 0 && i < SATIR && j < SUTUN && !recelli(i, j)) yeni.add(anahtar(i, j));
    }
    for (const x of adim.tetiklenen || []) if (recelli(x.hucre[0], x.hucre[1])) for (const [r, c] of x.alan || []) if (!recelli(r, c)) yeni.add(anahtar(r, c));
    for (const k of yeni) {
      const r = Math.floor(k / SUTUN);
      const c = k % SUTUN;
      zem.push({ r, c, v: RECEL });
      ekle('recel');
    }
    if (yeni.size) efekt.push({ tip: 'recel', r: 0, c: 0 });
  }
  // Yankı mağarası: her eşleşme ortasında bir yankı bırakır; iki hamle sonra orada patlar
  if (zemin && sv.yanki)
    for (const g of adim.gruplar || []) {
      const [r, c] = g.hucreler[Math.floor(g.hucreler.length / 2)];
      if (zemin[r][c] === 0 && !zem.some((z) => z.r === r && z.c === c)) zem.push({ r, c, v: YANKI2 });
    }
  // Uykucu ayı: bomba ya da gökkuşağı patlaması ayıyı uyandırır; ayı üç meyveyi devirip kasaya çevirir
  if ((adim.tetiklenen || []).some((x) => x.ozel === 'bomba' || x.ozel === 'gokkusagi')) {
    let ayiVar = false;
    for (let r = 0; r < SATIR && !ayiVar; r++) for (let c = 0; c < SUTUN; c++) if (t[r][c] === AYI) { ayiVar = [r, c]; break; }
    if (ayiVar) {
      const aday = [];
      for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (bosMeyve(i, j) && !degis.has(anahtar(i, j))) aday.push([i, j]);
      for (let s = 0; s < 3 && aday.length; s++) {
        const [i, j] = aday.splice(Math.floor(rnd() * aday.length), 1)[0];
        yaz(i, j, { tur: KASA, oz: null, engel: 1 });
      }
      ekle('ayi');
      efekt.push({ tip: 'ayi', r: ayiVar[0], c: ayiVar[1] });
    }
  }
  for (const [, [r, c]] of devVurulan) {
    const { tur, kat } = dvBilgi(engel[r][c]);
    const hs = [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]];
    ekle('devVurus');
    if (kat <= 1) {
      for (const [a, b] of hs) sil(a, b);
      ekle('dev');
      efekt.push({ tip: 'dev', r, c, tur });
      for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (t[i][j] === tur && !silK.has(anahtar(i, j))) alan.push([i, j]);
    } else {
      for (const [a, b] of hs) yaz(a, b, { engel: 'dv' + tur + '_' + (kat - 1) });
      efekt.push({ tip: 'devCatla', r, c });
    }
  }
  // Yağmur bulutu: bulutlu sütunda meyve patlayınca o sütunun kuru toprağı sulanır
  if (zemin && sv.bulutlar)
    for (const c of sv.bulutlar)
      if (sutunVurulan.has(c)) {
        let n = 0;
        for (let r = 0; r < SATIR; r++) if (zemin[r][c] === KURU) { zem.push({ r, c, v: 0 }); n++; }
        if (n) { ekle('toprak', n); efekt.push({ tip: 'yagmur', r: 0, c }); }
      }
  return { kalan, degis: [...degis.values()], zemin: zem, sayac, alan, etiket, efekt };
}

// ekAdim sonucunu ızgaralara uygular (yerinde)
export function ekUygula(t, oz, engel, zemin, ek) {
  for (const d of ek.degis) { t[d.r][d.c] = d.tur; oz[d.r][d.c] = d.oz; engel[d.r][d.c] = d.engel; }
  if (zemin) for (const z of ek.zemin) zemin[z.r][z.c] = z.v;
}
// Kurdele etiketli hücreler (eşi patlayan ikizler)
export function ikizAlan(engel, etiketler) {
  if (!etiketler || !etiketler.length) return [];
  const l = [];
  for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (etiketler.includes(engel[r][c])) l.push([r, c]);
  return l;
}

// Işık kulesi: seviye.isik = satır; ışık sol kenardan sağa gider, aynalarda döner. Yol üstündeki hücreler (en çok 40 adım).
export function isikYolu(t, engel, satir) {
  const yol = [];
  let r = satir;
  let c = 0;
  let dr = 0;
  let dc = 1;
  for (let n = 0; n < 40 && r >= 0 && c >= 0 && r < SATIR && c < SUTUN; n++) {
    yol.push([r, c]);
    if (t[r][c] === AYNA_T) {
      if (engel[r][c] === 'ayA') [dr, dc] = [-dc, -dr]; // '/'
      else [dr, dc] = [dc, dr]; // '\'
    }
    r += dr;
    c += dc;
  }
  return yol;
}

// Hamle sonrası yeni kurallar. Dönüş: { t, oz, engel, zemin, olaylar, ek (temizlenecek hücreler), tasimalar, sayac, puan }
export function ekKurallar(durum, seviye, ctx, rnd = Math.random) {
  let { t, oz, engel, zemin } = durum;
  t = kopya(t);
  oz = kopya(oz);
  engel = kopya(engel);
  zemin = zemin ? kopya(zemin) : zemin;
  const olaylar = [];
  const ek = [];
  const tasimalar = [];
  const sayac = {};
  let puan = 0;
  const ekle = (k, n = 1) => (sayac[k] = (sayac[k] || 0) + n);
  const n = ctx.yapilan;
  const bosMeyve = (r, c) => renkli(t[r][c]) && !oz[r][c] && engel[r][c] == null;
  const rastgeleBos = (adet) => {
    const a = [];
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (bosMeyve(r, c)) a.push([r, c]);
    const s = [];
    while (s.length < adet && a.length) s.push(a.splice(Math.floor(rnd() * a.length), 1)[0]);
    return s;
  };
  // Hayaletler görünür / görünmez olur
  let hy = 0;
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      const e = engel[r][c];
      if (e === 'hy1' && renkli(t[r][c])) { engel[r][c] = 'hy0_' + t[r][c]; t[r][c] = HAYALET; oz[r][c] = null; hy++; }
      else if (hy0Mi(e)) { t[r][c] = Number(e.slice(4)); engel[r][c] = 'hy1'; hy++; }
    }
  if (hy) olaylar.push({ tip: 'hayalet' });
  // Lav her LAV_ARALIK hamlede yayılır
  if (seviye.hedef.lav && n % LAV_ARALIK === 0 && engel.some((s) => s.includes('lav'))) {
    const y = sarmasikYay(t, oz, engel, rnd, 'lav');
    if (y) { engel = y.engel; olaylar.push({ tip: 'lavYay', hucre: y.hucre }); }
  }
  // Sincap her SINCAP_ARALIK hamlede yanındaki bir meyveyi fındığa çevirir
  if (n % SINCAP_ARALIK === 0)
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== SINCAP) continue;
        const k = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([i, j]) => i >= 0 && j >= 0 && i < SATIR && j < SUTUN && bosMeyve(i, j));
        if (!k.length) continue;
        const [i, j] = k[Math.floor(rnd() * k.length)];
        t[i][j] = FINDIK;
        olaylar.push({ tip: 'sincap', hucre: [i, j] });
      }
  // Tren: her vagon önü boşsa (engelsiz meyve) bir kare sağa gider; sağ kenara varınca istasyonda toplanır
  for (let r = 0; r < SATIR; r++)
    for (let c = SUTUN - 2; c >= 0; c--) {
      if (t[r][c] !== VAGON) continue;
      const j = c + 1;
      if (!(renkli(t[r][j]) && (engel[r][j] == null || kdMi(engel[r][j])))) continue;
      if (j === SUTUN - 1) {
        t[r][c] = -1;
        oz[r][c] = null;
        engel[r][c] = null;
        ekle('vagon');
        olaylar.push({ tip: 'vagonVardi', hucre: [r, j] });
        continue;
      }
      for (const g of [t, oz, engel]) [g[r][c], g[r][j]] = [g[r][j], g[r][c]];
      tasimalar.push({ eski: [r, c], yeni: [r, j] }, { eski: [r, j], yeni: [r, c] });
      olaylar.push({ tip: 'vagon' });
    }
  // Panayır çarkı: her PANAYIR_ARALIK hamlede döner
  if (seviye.panayir && n % PANAYIR_ARALIK === 0) {
    const s = ['ozel', 'buz', 'puan', 'ozel'][Math.floor(rnd() * 4)];
    if (s === 'ozel') for (const [r, c] of rastgeleBos(2)) oz[r][c] = ['satir', 'sutun', 'bomba'][Math.floor(rnd() * 3)];
    else if (s === 'buz') for (const [r, c] of rastgeleBos(2)) engel[r][c] = 'buz';
    else puan += 300;
    olaylar.push({ tip: 'panayir', sonuc: s });
  }
  // Kuyruklu yıldız: her YILDIZ_ARALIK hamlede bir sütuna düşer, sütunu temizler
  if (seviye.kuyruklu && n % YILDIZ_ARALIK === 0) {
    const sut = [];
    for (let c = 0; c < SUTUN; c++) if (t.some((s) => renkli(s[c]))) sut.push(c);
    if (sut.length) {
      const c = sut[Math.floor(rnd() * sut.length)];
      for (let r = 0; r < SATIR; r++) ek.push([r, c]);
      olaylar.push({ tip: 'yildiz', c });
    }
  }
  // Işık kulesi: ışığın yolundaki buzlar erir
  if (seviye.isik != null) {
    let m = 0;
    for (const [r, c] of isikYolu(t, engel, seviye.isik)) if (engel[r][c] === 'buz') { engel[r][c] = null; m++; }
    if (m) { ekle('buz', m); olaylar.push({ tip: 'isik', n: m }); }
  }
  let ceza = 0;
  let kaybet = null;
  const icinde = (r, c) => r >= 0 && c >= 0 && r < SATIR && c < SUTUN;
  const yerDegis = (a, b) => {
    for (const g of [t, oz, engel]) [g[a[0]][a[1]], g[b[0]][b[1]]] = [g[b[0]][b[1]], g[a[0]][a[1]]];
    tasimalar.push({ eski: a, yeni: b }, { eski: b, yeni: a });
  };
  // Su: her SU_ARALIK hamlede her sütunda bir kare yükselir; üstten ikinci satıra ulaşırsa seviye kaybedilir
  if (seviye.su && n % SU_ARALIK === 0) {
    let y = 0;
    for (let c = 0; c < SUTUN; c++) {
      let ust = SATIR;
      for (let r = SATIR - 1; r >= 0; r--) {
        if (engel[r][c] === 'su' || gecilmez(t[r][c])) { if (engel[r][c] === 'su') ust = r; continue; }
        break;
      }
      const r = ust - 1;
      if (r >= 0 && renkli(t[r][c]) && engel[r][c] == null) { engel[r][c] = 'su'; y++; if (r <= SU_SINIR) kaybet = 'su'; }
    }
    if (y) olaylar.push({ tip: 'suYukseldi', n: y });
    if (kaybet) olaylar.push({ tip: 'suBasti' });
  } else if (seviye.su) {
    let enUst = SATIR;
    for (let r = 0; r < SATIR; r++) if (engel[r].includes('su')) { enUst = r; break; }
    if (enUst < SATIR) olaylar.push({ tip: 'suBekle', satir: enUst, kalan: SU_ARALIK - (n % SU_ARALIK) });
  }
  // Tırtıl: her TIRTIL_ARALIK hamlede bir kare aşağı iner; en alt sıradaysa yaprağı yer (bir hamle kaybedilir)
  if (n % TIRTIL_ARALIK === 0) {
    const gidenler = new Set();
    for (let r = SATIR - 1; r >= 0; r--)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== TIRTIL || engel[r][c] !== 'tr0' || gidenler.has(anahtar(r, c))) continue;
        const alt = r + 1;
        if (alt >= SATIR) { ceza++; olaylar.push({ tip: 'yaprakYendi', hucre: [r, c] }); continue; }
        if (renkli(t[alt][c]) && engel[alt][c] == null && !oz[alt][c]) {
          yerDegis([r, c], [alt, c]);
          gidenler.add(anahtar(alt, c));
          olaylar.push({ tip: 'tirtil', hucre: [alt, c] });
        }
      }
  }
  // Mıknatıs: kendi rengindeki en yakın meyveyi bir kare çeker; yanına gelen meyveyi yutar, 5 meyvede patlar
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      if (t[r][c] !== MIKNATIS || !str(engel[r][c]) || !engel[r][c].startsWith('mk')) continue;
      const b = mkBilgi(engel[r][c]);
      const komsu = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([i, j]) => icinde(i, j));
      const yan = komsu.find(([i, j]) => t[i][j] === b.tur && engel[i][j] == null && !oz[i][j]);
      if (yan) {
        ek.push(yan);
        const m = b.n + 1;
        ekle('mkDol');
        if (m >= MIKNATIS_DOLU) {
          t[r][c] = -1; oz[r][c] = null; engel[r][c] = null;
          ekle('miknatis');
          for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (icinde(i, j) && !(i === r && j === c)) ek.push([i, j]);
          olaylar.push({ tip: 'miknatisPatladi', hucre: [r, c] });
        } else {
          engel[r][c] = 'mk' + b.tur + '_' + m;
          olaylar.push({ tip: 'miknatis', n: m });
        }
        continue;
      }
      // En yakın aynı renk meyve, bir kare yaklaşır
      let en = null;
      for (let i = 0; i < SATIR; i++)
        for (let j = 0; j < SUTUN; j++)
          if (t[i][j] === b.tur && engel[i][j] == null && !oz[i][j]) {
            const d = Math.abs(i - r) + Math.abs(j - c);
            if (d > 1 && (!en || d < en.d)) en = { i, j, d };
          }
      if (!en) continue;
      const adim = [[en.i + Math.sign(r - en.i), en.j], [en.i, en.j + Math.sign(c - en.j)]].filter(([i, j]) => (i !== en.i || j !== en.j) && icinde(i, j) && renkli(t[i][j]) && engel[i][j] == null && !oz[i][j]);
      if (adim.length) { yerDegis([en.i, en.j], adim[0]); olaylar.push({ tip: 'cekim' }); }
    }
  // Karınca kervanı: her karınca yolunda bir kare ilerler (önündeki kare engelsiz meyveyse); yolun sonundaki yuvaya varınca toplanır
  if (seviye.yol) {
    const yol = seviye.yol;
    for (let k = yol.length - 2; k >= 0; k--) {
      const [r, c] = yol[k];
      if (t[r][c] !== KARINCA) continue;
      const [i, j] = yol[k + 1];
      if (k + 1 === yol.length - 1 && (renkli(t[i][j]) && engel[i][j] == null)) {
        t[r][c] = -1; oz[r][c] = null; engel[r][c] = null;
        ekle('karinca');
        olaylar.push({ tip: 'karincaVardi' });
        continue;
      }
      if (renkli(t[i][j]) && engel[i][j] == null) { yerDegis([r, c], [i, j]); olaylar.push({ tip: 'karinca' }); }
    }
  }
  // Fırtına: her SIMSEK_ARALIK hamlede şimşek çakar. Dolu paratoner varsa ona düşer ve sütununu temizler; yoksa bir meyve kömür olur
  if (seviye.firtina && n % SIMSEK_ARALIK === 0) {
    let pt = null;
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (t[r][c] === PARATONER && ptDeger(engel[r][c]) > 0 && (!pt || ptDeger(engel[r][c]) > ptDeger(engel[pt[0]][pt[1]]))) pt = [r, c];
    if (pt) {
      engel[pt[0]][pt[1]] = 'pt0';
      for (let r = 0; r < SATIR; r++) if (r !== pt[0]) ek.push([r, pt[1]]);
      olaylar.push({ tip: 'simsekParatoner', c: pt[1] });
    } else {
      const [h] = rastgeleBos(1);
      if (h) { t[h[0]][h[1]] = KOMUR; oz[h[0]][h[1]] = null; engel[h[0]][h[1]] = 2; olaylar.push({ tip: 'simsek', hucre: h }); }
    }
  }
  // Örümcek her AG_ARALIK hamlede yakınındaki bir meyveye ağ örer
  if (n % AG_ARALIK === 0)
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== ORUMCEK) continue;
        const a = [];
        for (let i = r - 2; i <= r + 2; i++) for (let j = c - 2; j <= c + 2; j++) if (icinde(i, j) && bosMeyve(i, j)) a.push([i, j]);
        if (!a.length) continue;
        const [i, j] = a[Math.floor(rnd() * a.length)];
        engel[i][j] = 'ag';
        olaylar.push({ tip: 'ag', hucre: [i, j] });
      }
  // Köstebek: her hamle başka bir yuvadan çıkar
  if (zemin && seviye.hedef.kostebek) {
    let eski = null;
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (engel[r][c] === 'kos') { engel[r][c] = null; eski = [r, c]; }
    const a = [];
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (zemin[r][c] === YUVA && bosMeyve(r, c) && !(eski && eski[0] === r && eski[1] === c)) a.push([r, c]);
    if (a.length) {
      const [i, j] = a[Math.floor(rnd() * a.length)];
      engel[i][j] = 'kos';
      olaylar.push({ tip: 'kostebek', hucre: [i, j] });
    }
  }
  // Ağaç her AGAC_ARALIK hamlede yanındaki bir meyveyi özel meyveye çevirir
  if (n % AGAC_ARALIK === 0)
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== FIDAN || engel[r][c] !== 'fd3') continue;
        const k = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([i, j]) => icinde(i, j) && bosMeyve(i, j));
        if (!k.length) continue;
        const [i, j] = k[Math.floor(rnd() * k.length)];
        oz[i][j] = ['satir', 'sutun', 'bomba'][Math.floor(rnd() * 3)];
        olaylar.push({ tip: 'agac', hucre: [i, j] });
      }
  // Fırıldaklar her hamle bir sonraki yöne döner
  {
    let f = 0;
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (t[r][c] === FIRILDAK) { engel[r][c] = 'fr' + ((Number(String(engel[r][c]).slice(2)) + 1) % 4); f++; }
    if (f) olaylar.push({ tip: 'firildak', yon: Number(String(engel.flat().find((e) => str(e) && e.startsWith('fr'))).slice(2)) });
  }
  // Gece ve gündüz her GUN_ARALIK hamlede yer değiştirir
  if (seviye.gunduzGece && n % GUN_ARALIK === 0) {
    gunduz = !gunduz;
    olaylar.push({ tip: 'gunduz', gunduz });
  }
  // Ejderha her hamle yanındaki bir meyveyle yer değiştirerek dolaşır
  {
    const gitti = new Set();
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== EJDERHA || gitti.has(anahtar(r, c))) continue;
        const k = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([i, j]) => icinde(i, j) && bosMeyve(i, j));
        if (!k.length) continue;
        const h = k[Math.floor(rnd() * k.length)];
        yerDegis([r, c], h);
        gitti.add(anahtar(h[0], h[1]));
        olaylar.push({ tip: 'ejderha' });
      }
  }
  // Hafıza kartları: aynı resimli iki açık kart toplanır; eşi açılmayan kart bir hamle daha açık kalır, sonra kapanır
  {
    const acik = {};
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (t[r][c] === KART && str(engel[r][c])) { const k = kartBilgi(engel[r][c]); if (k.acik) (acik[k.resim] = acik[k.resim] || []).push([r, c]); }
    for (const [resim, l] of Object.entries(acik)) {
      if (l.length >= 2) {
        for (const [r, c] of l.slice(0, 2)) { t[r][c] = -1; oz[r][c] = null; engel[r][c] = null; }
        ekle('kart');
        olaylar.push({ tip: 'kartCift', resim: Number(resim) });
        l.splice(0, 2);
      }
      for (const [r, c] of l) {
        const k = kartBilgi(engel[r][c]);
        engel[r][c] = 'hk' + k.resim + '_' + (k.acik >= 2 ? 0 : 2);
        if (k.acik >= 2) olaylar.push({ tip: 'kartKapandi', resim: k.resim });
      }
    }
  }
  // Balıklar her hamle bir kare sola yüzer (sol kenardan çıkan sağdan girer)
  {
    const gitti = new Set();
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (engel[r][c] !== 'blk' || gitti.has(anahtar(r, c))) continue;
        const j = (c + SUTUN - 1) % SUTUN;
        if (!bosMeyve(r, j)) continue;
        engel[r][c] = null;
        engel[r][j] = 'blk';
        gitti.add(anahtar(r, j));
        if (!olaylar.some((o) => o.tip === 'balik')) olaylar.push({ tip: 'balik' });
      }
  }
  // Ateşböcekleri her hamle yanındaki bir meyveye uçar; eksilen yeniden gelir
  if (seviye.karanlik) {
    const l = [];
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (engel[r][c] === 'ab') l.push([r, c]);
    for (const [r, c] of l) {
      const k = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1], [r - 1, c - 1], [r + 1, c + 1]].filter(([i, j]) => icinde(i, j) && bosMeyve(i, j));
      if (!k.length) continue;
      const [i, j] = k[Math.floor(rnd() * k.length)];
      engel[r][c] = null;
      engel[i][j] = 'ab';
    }
    for (const [r, c] of rastgeleBos(Math.max(0, (seviye.atesbocegi || 3) - l.length))) engel[r][c] = 'ab';
    olaylar.push({ tip: 'atesbocegi' });
  }
  // Yün yumağı: yanındaki bir meyveye yuvarlanır, bıraktığı yere ip sarar
  {
    const gitti = new Set();
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== YUMAK || gitti.has(anahtar(r, c))) continue;
        const k = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([i, j]) => icinde(i, j) && bosMeyve(i, j));
        if (!k.length) continue;
        const h = k[Math.floor(rnd() * k.length)];
        yerDegis([r, c], h);
        engel[r][c] = 'ip';
        gitti.add(anahtar(h[0], h[1]));
        if (!olaylar.some((o) => o.tip === 'yumak')) olaylar.push({ tip: 'yumak' });
      }
  }
  // Yapboz: yanlış sütunun dibine inen parça dipte kendi sütununa doğru bir kare kayar
  {
    const gitti = new Set();
    for (let c = 0; c < SUTUN; c++) {
      const r = enAltSatir(t, c);
      if (r < 0 || t[r][c] !== YAPBOZ || gitti.has(anahtar(r, c))) continue;
      const h = Number(String(engel[r][c]).slice(2));
      if (h === c) continue;
      const j = c + (h > c ? 1 : -1);
      if (!icinde(r, j) || !bosMeyve(r, j)) continue;
      yerDegis([r, c], [r, j]);
      gitti.add(anahtar(r, j));
      if (!olaylar.some((o) => o.tip === 'yapboz')) olaylar.push({ tip: 'yapboz' });
    }
  }
  // Saatli bombalar geri sayar; sıfırda patlar, çevresindeki meyveleri taşa çevirir
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      if (t[r][c] !== SAATBOMBA) continue;
      const k = (Number(String(engel[r][c]).slice(2)) || 1) - 1;
      if (k > 0) { engel[r][c] = 'sb' + k; olaylar.push(k <= 2 ? { tip: 'bombaUyari', hucre: [r, c], n: k } : { tip: 'bombaSay' }); continue; }
      t[r][c] = -1;
      oz[r][c] = null;
      engel[r][c] = null;
      for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (icinde(i, j) && bosMeyve(i, j)) engel[i][j] = 'tas';
      olaylar.push({ tip: 'bombaPatladi', hucre: [r, c] });
    }
  // Göktaşı: işaretli kareye düşer (taşa çevirir); yenisi iki hamle önceden işaretlenir
  if (zemin && seviye.goktasi) {
    if (n % GOKTAS_ARALIK === 0)
      for (let r = 0; r < SATIR; r++)
        for (let c = 0; c < SUTUN; c++)
          if (zemin[r][c] === GOKTAS) { zemin[r][c] = 0; if (renkli(t[r][c]) && engel[r][c] == null) { engel[r][c] = 'tas'; oz[r][c] = null; } olaylar.push({ tip: 'goktasiDustu', hucre: [r, c] }); }
    if (n % GOKTAS_ARALIK === GOKTAS_ARALIK - 2) {
      const a = [];
      for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (bosMeyve(r, c) && zemin[r][c] === 0) a.push([r, c]);
      for (let k = 0; k < (seviye.goktasi || 1) && a.length; k++) {
        const [r, c] = a.splice(Math.floor(rnd() * a.length), 1)[0];
        zemin[r][c] = GOKTAS;
        olaylar.push({ tip: 'goktasiIsaret', hucre: [r, c] });
      }
    }
  }
  // Rüzgâr her MUM_ARALIK hamlede yanan bir mumu söndürür
  if (n % MUM_ARALIK === 0) {
    const a = [];
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (t[r][c] === MUM && engel[r][c] === 'mm1') a.push([r, c]);
    if (a.length) { const [r, c] = a[Math.floor(rnd() * a.length)]; engel[r][c] = 'mm0'; olaylar.push({ tip: 'mumSondu', hucre: [r, c] }); }
  }
  // Yasak renk her YASAK_ARALIK hamlede değişir
  if (seviye.yasaklar && n % YASAK_ARALIK === 0) { yasakSira++; olaylar.push({ tip: 'yasak', tur: yasakRenk() }); }
  // Tavuklar: son takastan uzaklaşan komşu kareye kaçar (daha uzak kare yoksa kalır)
  if (ctx.sonHamle) {
    const [hr, hc] = ctx.sonHamle[0];
    const uz = (i, j) => Math.abs(i - hr) + Math.abs(j - hc);
    const gitti = new Set();
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== TAVUK || gitti.has(anahtar(r, c))) continue;
        let en = null;
        for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) if (icinde(i, j) && bosMeyve(i, j) && uz(i, j) > uz(r, c) && (!en || uz(i, j) > uz(en[0], en[1]))) en = [i, j];
        if (!en) continue;
        yerDegis([r, c], en);
        gitti.add(anahtar(en[0], en[1]));
        if (!olaylar.some((o) => o.tip === 'tavuk')) olaylar.push({ tip: 'tavuk' });
      }
  }
  // Saksağan her SAKSAGAN_ARALIK hamlede tahtadaki bir özel meyveyi çalar
  if (n % SAKSAGAN_ARALIK === 0)
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (t[r][c] !== SAKSAGAN) continue;
        const a = [];
        for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) if (renkli(t[i][j]) && oz[i][j] && oz[i][j] !== 'gokkusagi') a.push([i, j]);
        if (!a.length) continue;
        const [i, j] = a[Math.floor(rnd() * a.length)];
        olaylar.push({ tip: 'saksagan', hucre: [i, j], ozel: oz[i][j], tur: t[i][j] });
        oz[i][j] = null;
        engel[r][c] = 'ssk' + ((Number(String(engel[r][c]).slice(3)) || 0) + 1);
      }
  // Bataklık: her BATAK_ARALIK hamlede bataklıktaki sade meyveler batar, yerlerinde çamur kalır
  if (zemin && seviye.batak && n % BATAK_ARALIK === 0) {
    let b = 0;
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++)
        if (zemin[r][c] === BATAK && bosMeyve(r, c)) { t[r][c] = CAMUR; oz[r][c] = null; engel[r][c] = 1; b++; }
    if (b) olaylar.push({ tip: 'batti', n: b });
  }
  // Yılanlar: başı yanındaki bir meyveye ilerler, gövde arkasından gelir; her YILAN_ARALIK hamlede bir meyve yiyip uzar
  {
    const yilanlar = {};
    for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (t[r][c] === YILAN && str(engel[r][c])) { const b = ylBilgi(engel[r][c]); (yilanlar[b.id] = yilanlar[b.id] || []).push([b.k, r, c]); }
    for (const [id, l] of Object.entries(yilanlar)) {
      l.sort((a, b) => a[0] - b[0]);
      const g = l.map(([, r, c]) => [r, c]);
      const [hr, hc] = g[0];
      const k = [[hr - 1, hc], [hr + 1, hc], [hr, hc - 1], [hr, hc + 1]].filter(([i, j]) => icinde(i, j) && bosMeyve(i, j));
      if (!k.length) continue;
      const hedef = k[Math.floor(rnd() * k.length)];
      const yollar = [[g[0], hedef], ...g.slice(1).map((p, i) => [p, g[i]]), [hedef, g[g.length - 1]]];
      const eski = yollar.map(([a]) => [t[a[0]][a[1]], oz[a[0]][a[1]], engel[a[0]][a[1]]]);
      yollar.forEach(([, b], i) => { [t[b[0]][b[1]], oz[b[0]][b[1]], engel[b[0]][b[1]]] = eski[i]; });
      for (const [a, b] of yollar) tasimalar.push({ eski: a, yeni: b });
      const son = g[g.length - 1];
      if (n % YILAN_ARALIK === 0 && g.length < YILAN_UZUN) {
        t[son[0]][son[1]] = YILAN;
        oz[son[0]][son[1]] = null;
        engel[son[0]][son[1]] = 'yl' + id + '_' + g.length;
        olaylar.push({ tip: 'yilanUzadi', n: g.length + 1 });
      } else if (!olaylar.some((o) => o.tip === 'yilan')) olaylar.push({ tip: 'yilan' });
    }
  }
  // Kara delikler her KARADELIK_ARALIK hamlede büyür
  if (n % KARADELIK_ARALIK === 0) {
    let b = 0;
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++)
        if (t[r][c] === KARADELIK && kbDeger(engel[r][c]) < KARADELIK_EN) { engel[r][c] = 'kb' + (kbDeger(engel[r][c]) + 1); b++; }
    if (b) olaylar.push({ tip: 'karadelik', n: b });
  }
  // Yankılar: bir hamle sonra yaklaşır, sonra patlar (artı şeklinde)
  if (zemin && seviye.yanki) {
    let patlayan = 0;
    for (let r = 0; r < SATIR; r++)
      for (let c = 0; c < SUTUN; c++) {
        if (zemin[r][c] === YANKI2) zemin[r][c] = YANKI1;
        else if (zemin[r][c] === YANKI1) {
          zemin[r][c] = 0;
          for (const [i, j] of [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) if (icinde(i, j)) ek.push([i, j]);
          patlayan++;
        }
      }
    if (patlayan) { ekle('yanki', patlayan); olaylar.push({ tip: 'yanki', n: patlayan }); }
  }
  // Hazine haritası: son takasın hazineye uzaklığı
  if (zemin && ctx.sonHamle && zemin.some((s) => s.includes(HAZINE))) {
    const soz = hazineIpucu(zemin, ctx.sonHamle);
    if (soz) olaylar.push({ tip: 'hazineIpucu', soz });
  }
  if (ceza) olaylar.push({ tip: 'ceza', n: ceza });
  return { t, oz, engel, zemin, olaylar, ek, tasimalar, sayac, puan, ceza, kaybet };
}
// Oyun ekranı için: parçada ham olarak tutulan yeni engeller (p.ek)
export const yeniEngelMi = (e) => str(e) && (dvMi(e) || kdMi(e) || krMi(e) || e.startsWith('kz') || e.startsWith('by') || e === 'ayA' || e === 'ayB' || e === 'lav' || e === 'tas' || e === 'hy1' || hy0Mi(e) || e === 'can' || e === 'sly' || e === 'sn' || e === 'vg' || e === 'su' || e === 'pmp' || e === 'bs' || e === 'krn' || e === 'ayi' || e.startsWith('tr') || e.startsWith('mk') || e.startsWith('pt') || e === 'ag' || e === 'kos' || e === 'org' || e === 'bry' || e === 'brd' || e === 'ejd' || e.startsWith('fd') || e.startsWith('fr') || e.startsWith('hk') || e.startsWith('cf') || e === 'fsk' || e === 'lbt' || e === 'top' || e === 'blk' || e === 'ab' || e === 'spk' || e.startsWith('yl') || e.startsWith('kb') || e.startsWith('mt') || e.startsWith('el') || e.startsWith('pz') || e === 'bil' || e === 'tvk' || e === 'kpk' || e.startsWith('rk') || e.startsWith('zn') || e.startsWith('kl') || e.startsWith('ssk') || e.startsWith('ms') || e.startsWith('dd') || e.startsWith('rb') || e === 'ym' || e === 'ip' || e.startsWith('sb') || e.startsWith('yp') || e.startsWith('mm'));
export const yeniTurMi = (v) => (v >= DEV && v <= HAYALET) || (v >= KAVANOZ && v <= MUM && v !== 50 && v !== 51 && v !== 60);

// Başlangıç özel meyveleri (20 Aralık 2026: kazanma serisi + seviye öncesi güçlendiriciler).
// liste: ['satir'|'sutun'|'cizgili'|'bomba'...]; yalnız sade, engelsiz, özelsiz renkli meyveler dönüşür (renk değişmez, eşleşme oluşmaz).
// Döner: [[r, c, ozel], ...] (oz yerinde değişir). Oyun.js aynı seçimi animasyonla uygular, bot da bunu kullanır.
export function baslangicOzelleri(t, oz, engel, liste, rnd = Math.random) {
  const adaylar = [];
  for (let r = 0; r < SATIR; r++) for (let c = 0; c < SUTUN; c++) if (renkli(t[r][c]) && !oz[r][c] && engel[r][c] == null) adaylar.push([r, c]);
  // Ortaya yakın kareler önce (kenardaki çizgili yarısını boşa harcar); aynı uzaklıktakiler karışık
  const puan = ([r, c]) => Math.abs(r - 3.5) + Math.abs(c - 3.5) + rnd() * 3;
  const sirali = adaylar.map((h) => [puan(h), h]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const sonuc = [];
  for (const o of liste) {
    // Aynı satır/sütunda iki özel olmasın (birbirini erken patlatmasın)
    const i = sirali.findIndex(([r, c]) => !sonuc.some(([r2, c2]) => r2 === r || c2 === c));
    if (i < 0) break;
    const [r, c] = sirali.splice(i, 1)[0];
    const ozel = o === 'cizgili' ? (rnd() < 0.5 ? 'satir' : 'sutun') : o;
    oz[r][c] = ozel;
    sonuc.push([r, c, ozel]);
  }
  return sonuc;
}

// Yarım seviye kaydı (21 Aralık 2026): hamleler arasında değişen modül durumu (yerçekimi yönü, gündüz/gece, yasak renk sırası, açık sipariş)
export function oyunDurumuAl() {
  return { yerYonu, gunduz, yasakSira, aktifSiparis };
}
export function oyunDurumuKur(d) {
  if (!d) return;
  yerYonu = d.yerYonu || 'asagi';
  gunduz = d.gunduz !== false;
  yasakSira = d.yasakSira || 0;
  aktifSiparis = d.aktifSiparis || null;
}
