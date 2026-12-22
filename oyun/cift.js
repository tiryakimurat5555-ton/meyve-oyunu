// ÇİFT BÖLÜMLERİ: iki eski mekaniği tek seviyede birleştirir ("Yılan + Bataklık" gibi).
// Saf modül (telefonda da çalışır): mekanik kataloğu var olan seviyelerden çıkarılır, çift seviyesi iki "bağışçı" seviyeden kurulur.
// Bir çift seviyesinin tarifi çok küçüktür: { a: bağışçı seviye no, b: bağışçı seviye no, hamle, yildiz, tur }.
// Tarifler araclar/cift-uretici.mjs ile botla ayarlanır; oyun tarifi ciftSeviyesi() ile seviyeye çevirir.
import * as M from './mantik.js';

// ---------------- Mekanik kataloğu ----------------
// Bir seviyenin özellikleri: 'd:<düzen harfi>', 'a:<seviye alanı>', 'h:<hedef anahtarı>' (topla ve puan dışında).
const TEMEL_ALAN = new Set(['no', 'hamle', 'tur', 'hedef', 'yildiz', 'ozel', 'yeni', 'duzen', 'kivam', 'hazir']);
export function ozellikler(sv) {
  const f = new Set();
  if (sv.duzen) for (const s of sv.duzen) for (const h of s) if (h !== '.') f.add('d:' + h);
  for (const k in sv) if (!TEMEL_ALAN.has(k)) f.add('a:' + k);
  for (const k in sv.hedef) if (k !== 'topla' && k !== 'puan') f.add('h:' + k);
  return f;
}

// Mekanik = bir özelliği ilk kez getiren bölüm (kimliği bölüm numarası). Bölümün mekaniği: ilk kez o bölümde görülen özellikler
// + o bölümün neredeyse her seviyesinde (10'da 9) bulunan eski özellikler (bağımlılık: Karınca Kervanı buz ister, Renkli Kapılar kapalı bölge).
// Yalnız eski bir hedefin yeni düzen harfini getiren bölüm (3. bölüm: iki katlı kasa 'K') o hedefin mekaniğine katılır.
// Karışık (şenlik) bölümleri hiçbir yeni özellik getirmediği için mekanik değildir.
export function mekanikKatalogu(SEVIYELER, BOLUMLER) {
  const ilk = {};
  const sik = [];
  BOLUMLER.forEach((b, i) => {
    const sayi = {};
    for (let n = b.ilk; n <= b.son; n++) {
      const sv = SEVIYELER[n - 1];
      if (!sv) continue;
      for (const f of ozellikler(sv)) {
        sayi[f] = (sayi[f] || 0) + 1;
        if (ilk[f] == null) ilk[f] = i + 1;
      }
    }
    sik[i + 1] = Object.keys(sayi).filter((f) => sayi[f] >= 9 && ilk[f] !== i + 1);
  });
  const duzenHedef = (h) => {
    const s = M.duzenSayilari([h]);
    return Object.keys(s)[0];
  };
  const mek = {};
  BOLUMLER.forEach((b, i) => {
    const no = i + 1;
    const yeni = Object.keys(ilk).filter((f) => ilk[f] === no);
    if (!yeni.length) return;
    // Yalnız eski hedefe yeni düzen harfi: sahibine katılır
    if (yeni.every((f) => f.startsWith('d:') && duzenHedef(f.slice(2)) && ilk['h:' + duzenHedef(f.slice(2))] < no)) {
      for (const f of yeni) {
        const sahip = mek[ilk['h:' + duzenHedef(f.slice(2))]];
        if (sahip) sahip.ozellik.add(f);
      }
      return;
    }
    mek[no] = { no, ad: b.ad, ozellik: new Set([...yeni, ...sik[no]]), kendi: new Set(yeni), ilk: b.ilk, son: b.son };
  });
  // Bağışçı seviyeler: mekaniğin kendi bölümünde, mekaniğin kendi özelliklerinden en az birini taşıyanlar
  for (const m of Object.values(mek)) {
    m.bagiscilar = [];
    for (let n = m.ilk; n <= m.son; n++) {
      const sv = SEVIYELER[n - 1];
      if (sv && [...ozellikler(sv)].some((f) => m.kendi.has(f))) m.bagiscilar.push(n);
    }
  }
  return mek;
}

// ---------------- Seviyeden mekanik parçası ayıklama ----------------
// Bağışçı seviyeden yalnız mekaniğin özellikleri kalır: başka düzen harfleri '.', başka alanlar ve hedefler silinir.
// Dolgu engeller (buz, kasa, kar): bölümlerin zorluğunu çoğu zaman bunlar verir. Mekaniğin parçası değillerse ayrı tutulur ve
// birleştirirken yalnız iki mekaniğin de kullanmadığı karelere konur (çakışırsa o dolgu karesi atılır).
const DOLGU = 'bkKsS';
export function ayikla(sv, mek) {
  const F = mek.ozellik;
  const duzen = sv.duzen ? sv.duzen.map((s) => [...s].map((h) => (F.has('d:' + h) ? h : '.')).join('')) : null;
  const dolgu = sv.duzen ? sv.duzen.map((s) => [...s].map((h) => (!F.has('d:' + h) && DOLGU.includes(h) ? h : '.')).join('')) : null;
  const alanlar = {};
  for (const k in sv) if (!TEMEL_ALAN.has(k) && F.has('a:' + k)) alanlar[k] = sv[k];
  const hedef = {};
  for (const k in sv.hedef) if (k !== 'topla' && k !== 'puan' && F.has('h:' + k)) hedef[k] = sv.hedef[k];
  return { no: sv.no, mek: mek.no, duzen, dolgu, alanlar, hedef, tur: sv.tur, hamle: sv.hamle };
}

// ---------------- Kapladığı yer ----------------
// Hücre listesi alanları ([[r, c, ...]]): ilk iki sayı hücre
const HUCRE_LISTE = ['kristaller', 'boyalar', 'miknatislar', 'yol', 'notalar', 'hazineler', 'gunesler', 'aylar', 'hayvanlar', 'citler', 'renkKapilari', 'harfler', 'dondurmalar', 'oklar', 'robotlar', 'yumaklar', 'bombalar', 'yapbozlar', 'mumlar', 'sandiklar'];
const IKIYE_IKI = ['carklar', 'devler']; // sol üst köşeden 2x2
const ICICE = ['ikizler', 'yilanlar', 'portallar', 'devreler']; // hücre listelerinin listesi
export function kapladigi(p) {
  const hucre = new Set();
  const satir = new Set();
  const sutun = new Set();
  const ekle = (r, c) => hucre.add(r * 8 + c);
  if (p.duzen) for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (p.duzen[r][c] !== '.') ekle(r, c);
  const a = p.alanlar;
  for (const k of HUCRE_LISTE) for (const x of a[k] || []) ekle(x[0], x[1]);
  for (const k of IKIYE_IKI) for (const [r, c] of a[k] || []) for (const [y, z] of [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]]) ekle(y, z);
  for (const k of ICICE) for (const l of a[k] || []) for (const [r, c] of l) ekle(r, c);
  for (const z of a.zincirler || []) {
    ekle(z.kilit[0], z.kilit[1]);
    for (const [r, c] of z.hucreler) ekle(r, c);
  }
  for (const k of a.kapilar || []) {
    ekle(k.giris[0], k.giris[1]);
    ekle(k.cikis[0], k.cikis[1]);
  }
  if (a.mozaik) for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (a.mozaik[r][c] !== '.') ekle(r, c);
  for (const b of a.bant || []) satir.add(b.satir);
  if (a.ray != null) satir.add(a.ray);
  if (a.isik != null) satir.add(a.isik);
  for (const c of a.bulutlar || []) sutun.add(c);
  for (const c of a.oltalar || []) sutun.add(c);
  for (const [c] of a.selale || []) sutun.add(c);
  return { hucre, satir, sutun };
}

// Birlikte anlamsız ya da oyunun desteklemediği özellikler (notlar: uzayda kapı/balon kullanma)
const UYUMSUZ = [
  ['a:yercekimi', 'a:kapilar'],
  ['a:yercekimi', 'd:o'],
  ['a:yercekimi', 'a:su'],
  ['a:yercekimi', 'a:selale'],
  ['a:yercekimi', 'a:yapbozlar'],
  ['a:gunduzGece', 'a:karanlik'],
  ['d:x', 'a:bant'],
  ['d:x', 'a:ray'],
  ['d:x', 'a:yol'],
];
export function mekanikUyumsuzlugu(ma, mb) {
  for (const [x, y] of UYUMSUZ) if ((ma.ozellik.has(x) && mb.ozellik.has(y)) || (ma.ozellik.has(y) && mb.ozellik.has(x))) return `${x} ile ${y} birlikte olmaz`;
  return null;
}

// İki parçayı tek seviyede birleştirir. Dönüş: { seviye } ya da { neden } (çakışma).
export function birlestir(pa, pb) {
  const ka = kapladigi(pa);
  const kb = kapladigi(pb);
  for (const h of kb.hucre) if (ka.hucre.has(h)) return { neden: `hücre çakışması (${Math.floor(h / 8)},${h % 8})` };
  for (const s of kb.satir) if (ka.satir.has(s)) return { neden: `satır çakışması (${s})` };
  for (const s of kb.sutun) if (ka.sutun.has(s)) return { neden: `sütun çakışması (${s})` };
  for (const k in pb.alanlar) if (k in pa.alanlar) return { neden: `aynı alan (${k})` };
  let duzen = null;
  if (pa.duzen || pb.duzen) {
    const da = pa.duzen || Array(8).fill('........');
    const db = pb.duzen || Array(8).fill('........');
    duzen = da.map((s, r) => [...s].map((h, c) => (h !== '.' ? h : db[r][c])).join(''));
  }
  // Dolgu: iki mekaniğin de kaplamadığı karelere (önce A'nınki)
  if (pa.dolgu || pb.dolgu) {
    duzen = duzen || Array(8).fill('........');
    for (const dl of [pa.dolgu, pb.dolgu])
      if (dl)
        duzen = duzen.map((s, r) => [...s].map((h, c) => (h === '.' && dl[r][c] !== '.' && !ka.hucre.has(r * 8 + c) && !kb.hucre.has(r * 8 + c) ? dl[r][c] : h)).join(''));
  }
  if (duzen && duzen.every((s) => s === '........')) duzen = null;
  const hedef = { ...pa.hedef, ...pb.hedef };
  // Düzenden sayılan hedefler birleşik düzenden yeniden sayılır (bağımlılıklar iki yanda da olabilir: buz)
  for (const k of M.DUZEN_HEDEF_ANAHTAR) delete hedef[k];
  if (duzen) Object.assign(hedef, M.duzenSayilari(duzen));
  if (!Object.keys(hedef).length) return { neden: 'hedef yok (iki yardımcı mekanik)' };
  const seviye = {
    hamle: Math.max(pa.hamle, pb.hamle),
    tur: Math.max(pa.tur, pb.tur),
    hedef,
    yildiz: [0, 0],
    ozel: { cizgili: true, bomba: true, gokkusagi: true },
    ...pa.alanlar,
    ...pb.alanlar,
  };
  if (duzen) seviye.duzen = duzen;
  return { seviye };
}

// Tarif → seviye. tarif: { no, a, b, hamle, yildiz, tur? } (a, b bağışçı seviye numaraları)
// Her bölüm 10 seviye: bağışçı seviyenin bölümü = mekaniği
export const bolumu = (n) => Math.floor((n - 1) / 10) + 1;
export function ciftSeviyesi(tarif, SEVIYELER, katalog) {
  const sa = SEVIYELER[tarif.a - 1];
  const sb = SEVIYELER[tarif.b - 1];
  const ma = katalog[bolumu(tarif.a)];
  const mb = katalog[bolumu(tarif.b)];
  const pa = ayikla(sa, ma);
  const pb = ayikla(sb, mb);
  const { seviye, neden } = birlestir(pa, pb);
  if (!seviye) throw new Error(`Çift seviyesi ${tarif.no} kurulamadı: ${neden}`);
  return { ...seviye, no: tarif.no, hamle: tarif.hamle, yildiz: tarif.yildiz, ...(tarif.tur ? { tur: tarif.tur } : {}), cift: [ma.no, mb.no] };
}
