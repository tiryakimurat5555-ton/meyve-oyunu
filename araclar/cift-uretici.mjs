// ÇİFT ÜRETİCİSİ: iki eski mekanikten 10 seviyelik bir çift bölümü kurar, uymayan çiftleri eler, zorluğu botla ayarlar.
// Seviyeler oyun/cift.js ile iki "bağışçı" seviyeden birleştirilir (A'nın bölümünden bir seviye + B'nin bölümünden bir seviye,
// her birinden yalnız kendi mekaniği kalır). Sonuç küçük tariflerdir: { a, b, hamle, yildiz, tur } — oyun bunlardan seviyeyi kurar.
//
// Kullanım:
//   bun araclar/cift-uretici.mjs tara                 Bütün çiftleri yapıca tarar → araclar/cift/katalog.json
//   BOT=1 bun araclar/cift-uretici.mjs tara           Yapıca uyanları botla da kısaca dener (uzun sürer; ARALIK=0-500 ile parça parça)
//   bun araclar/cift-uretici.mjs uret 23 81           Kurbağa Gölü + Yılan Bahçesi: 10 seviye → araclar/cift/tarifler/23-81.json
//   bun araclar/cift-uretici.mjs dene 23 81           Kaydedilmiş tarifleri yeniden kurar ve botla doğrular
//   PARCA=3/60 SURE_DK=330 bun araclar/cift-uretici.mjs toplu
//                                                     Yapıca uygun çiftlerin 3. parçasını üretir (GitHub Actions: .github/workflows/cift-uret.yml);
//                                                     tarifi ya da uymayan kaydı olan çift atlanır, süre dolmadan durur.
//   CIKIS=/tmp/x.js BASLANGIC=111 bun araclar/cift-uretici.mjs yaz 20
//                                                     ozet.json'daki ilk 20 çifti (kolaydan zora) çift bölümü tarifi olarak yazar
//                                                     (varsayılan oyun/ciftBolumleri.js; bölüm no BASLANGIC'tan art arda)
//   bun araclar/cift-uretici.mjs bolumle 100          Oyuna 100 bölüm ekler (oyun/ciftBolumleri.js; şenlikler 10'un katlarında)
//   bun araclar/cift-uretici.mjs ozet                 tarifler/ ve uymayan/ → araclar/cift/ozet.json (kolaydan zora sıralı çiftler)
// Ayarlar: DENEME (ayar oyun sayısı, 40), SON_DENEME (doğrulama, 80), TOHUM.
import fs from 'node:fs';
import path from 'node:path';
import * as M from '../oyun/mantik.js';
import { SEVIYELER } from '../oyun/seviyeler.js';
import { BOLUMLER } from '../oyun/bolumler.js';
import * as C from '../oyun/cift.js';
import { botOyna, seviyeDenetle, tohumAyarla, yildizEsikleri } from './bot.mjs';

const KLASOR = path.join(path.dirname(new URL(import.meta.url).pathname), 'cift');
const DENEME = Number(process.env.DENEME || 40);
const SON_DENEME = Number(process.env.SON_DENEME || 80);
const TOHUM = Number(process.env.TOHUM || 7);
const EN_AZ_HAMLE = 8;
const EN_COK_HAMLE = 60;
const GECME_ALT = 0.65; // hiçbir seviye bunun altında olmaz
// Bölüm içi zorluk eğrisi (Murat'ın ilkesi: zorluk yavaş artar, arada kolay seviyeler): seviye başına botun en az geçme oranı
const HEDEF_ORAN = [0.92, 0.88, 0.84, 0.8, 0.9, 0.8, 0.76, 0.72, 0.86, 0.7];

const katalog = C.mekanikKatalogu(SEVIYELER, BOLUMLER);
const mekanikler = Object.values(katalog);

// Bir seviyeyi aynı rastgele diziyle (ortak tohum: hamle sayıları adil karşılaştırılsın) oynatır
function oran(sv, deneme) {
  M.turSayisiAyarla(sv.tur);
  tohumAyarla(TOHUM);
  const s = botOyna(sv, deneme);
  return { oran: s.gecen / deneme, puanlar: s.puanlar };
}

// Hamle sayısını ayarlar: hedef oranı tutturan en az hamle. Dönüş: { hamle, oran, yildiz } ya da { neden }
function ayarla(sv, hedefOran) {
  const dene = (h, d = DENEME) => oran({ ...sv, hamle: h }, d).oran;
  // Tavan: bol hamleyle bile ulaşılan oran (saat, su, saatli bomba gibi kendi kaybettiren mekaniklerde hamle artırmak oranı yükseltmez)
  const tavan = dene(EN_COK_HAMLE);
  if (tavan < GECME_ALT) return { neden: `bot ${EN_COK_HAMLE} hamlede bile %${Math.round(tavan * 100)}` };
  hedefOran = Math.max(GECME_ALT, Math.min(hedefOran, tavan - 0.04));
  let alt = EN_AZ_HAMLE;
  let ust = EN_COK_HAMLE;
  while (alt < ust) {
    const orta = Math.floor((alt + ust) / 2);
    if (dene(orta) >= hedefOran) ust = orta;
    else alt = orta + 1;
  }
  // Doğrulama: daha çok oyunla; tutmazsa hamle artırılır
  let hamle = alt;
  for (let i = 0; i < 6; i++) {
    const s = oran({ ...sv, hamle }, SON_DENEME);
    if (s.oran >= Math.max(GECME_ALT, hedefOran - 0.06)) return { hamle, oran: s.oran, yildiz: yildizEsikleri(s.puanlar) };
    hamle += 2;
    if (hamle > EN_COK_HAMLE) break;
  }
  return { neden: 'doğrulamada oran tutmadı' };
}

// Tek birleşimi kurar ve denetler
function kur(a, b, ma, mb) {
  const r = C.birlestir(C.ayikla(SEVIYELER[a - 1], ma), C.ayikla(SEVIYELER[b - 1], mb));
  if (!r.seviye) return r;
  const sv = { no: 0, ...r.seviye };
  try {
    const h = seviyeDenetle(sv);
    if (h.length) return { neden: h[0] };
  } catch (e) {
    return { neden: 'kurulamadı: ' + e.message };
  }
  return { seviye: sv };
}

function ciftUret(na, nb) {
  const ma = katalog[na];
  const mb = katalog[nb];
  if (!ma || !mb) throw new Error(`Mekanik yok: ${!ma ? na : nb}. Mekanikler: ${mekanikler.map((m) => m.no).join(' ')}`);
  const u = C.mekanikUyumsuzlugu(ma, mb);
  if (u) return { uygun: false, neden: u };
  const A = ma.bagiscilar;
  const B = mb.bagiscilar;
  const kullanilan = new Set();
  const sayi = {};
  const seviyeler = [];
  const elenen = [];
  const olmaz = new Set(); // botun bol hamleyle bile geçemediği birleşimler: sonraki seviyelerde yeniden denenmez
  for (let k = 0; k < 10; k++) {
    // k. seviye için bağışçılar: iki bölümde de aşağı yukarı aynı sıradakiler (erken seviyeler kolay)
    const pa = (k * (A.length - 1)) / 9;
    const pb = (k * (B.length - 1)) / 9;
    const adaylar = [];
    for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) adaylar.push({ a: A[i], b: B[j], uzak: Math.abs(i - pa) + Math.abs(j - pb) });
    adaylar.sort((x, y) => x.uzak - y.uzak);
    let bulundu = null;
    let yedek = null; // en az hamlede bile çok kolay çıkan birleşim: daha iyisi bulunmazsa kullanılır
    let denenen = 0;
    for (const x of adaylar) {
      const anahtar = x.a + '-' + x.b;
      if (kullanilan.has(anahtar) || olmaz.has(anahtar) || (sayi[x.a] || 0) >= 3 || (sayi[x.b] || 0) >= 3) continue;
      // Yapıca kurulamayan birleşim ucuzdur, sayılmaz; botla denenen en çok 8 aday
      const r = kur(x.a, x.b, ma, mb);
      if (!r.seviye) {
        elenen.push(`${anahtar}: ${r.neden}`);
        continue;
      }
      if (++denenen > 8) break;
      let s;
      try {
        s = ayarla(r.seviye, HEDEF_ORAN[k]);
      } catch (e) {
        s = { neden: 'oyun hatası: ' + e.message };
      }
      if (!s.hamle) {
        olmaz.add(anahtar);
        elenen.push(`${anahtar}: ${s.neden}`);
        continue;
      }
      const aday = { a: x.a, b: x.b, hamle: s.hamle, yildiz: s.yildiz, tur: r.seviye.tur, oran: Math.round(s.oran * 100), hedef: r.seviye.hedef };
      if (s.hamle === EN_AZ_HAMLE && s.oran > HEDEF_ORAN[k] + 0.06) {
        yedek = yedek || aday;
        elenen.push(`${anahtar}: çok kolay (${EN_AZ_HAMLE} hamlede %${aday.oran})`);
        continue;
      }
      bulundu = aday;
      break;
    }
    bulundu = bulundu || yedek;
    if (bulundu) {
      kullanilan.add(bulundu.a + '-' + bulundu.b);
      sayi[bulundu.a] = (sayi[bulundu.a] || 0) + 1;
      sayi[bulundu.b] = (sayi[bulundu.b] || 0) + 1;
    }
    if (!bulundu) return { uygun: false, neden: `${k + 1}. seviye kurulamadı`, seviyeler, elenen };
    seviyeler.push(bulundu);
    console.log(`  ${k + 1}. seviye: ${bulundu.a} + ${bulundu.b}, ${bulundu.hamle} hamle, bot %${bulundu.oran}, yıldız ${bulundu.yildiz.join('/')}, hedef ${JSON.stringify(bulundu.hedef)}`);
  }
  const ortHamle = seviyeler.reduce((t, s) => t + s.hamle, 0) / 10;
  return { uygun: true, cift: [na, nb], ad: `${ma.ad} + ${mb.ad}`, ortHamle, seviyeler, elenen };
}

function tara() {
  const sonuc = { mekanikler: {}, uygun: [], uygunsuz: [] };
  for (const m of mekanikler) sonuc.mekanikler[m.no] = { ad: m.ad, ozellik: [...m.ozellik], bagisci: m.bagiscilar.length, yardimci: ![...m.ozellik].some((f) => f.startsWith('h:')) };
  const aralik = process.env.ARALIK ? process.env.ARALIK.split('-').map(Number) : [0, Infinity];
  let sira = 0;
  for (let i = 0; i < mekanikler.length; i++)
    for (let j = i + 1; j < mekanikler.length; j++) {
      const ma = mekanikler[i];
      const mb = mekanikler[j];
      const u = C.mekanikUyumsuzlugu(ma, mb);
      if (u) {
        sonuc.uygunsuz.push([ma.no, mb.no, u]);
        continue;
      }
      let say = 0;
      let ilkSv = null;
      let neden = '';
      for (const a of ma.bagiscilar)
        for (const b of mb.bagiscilar) {
          const r = kur(a, b, ma, mb);
          if (r.seviye) {
            say++;
            ilkSv = ilkSv || r.seviye;
          } else neden = neden || r.neden;
        }
      if (say < 10) {
        sonuc.uygunsuz.push([ma.no, mb.no, `yalnız ${say} birleşim (${neden})`]);
        continue;
      }
      if (process.env.BOT) {
        sira++;
        if (sira < aralik[0] || sira > aralik[1]) continue;
        // Kısa bot denemesi: bol hamleyle bile geçilemiyorsa çift uymuyor
        let o;
        try {
          o = oran({ ...ilkSv, hamle: 40 }, 12).oran;
        } catch (e) {
          sonuc.uygunsuz.push([ma.no, mb.no, 'oyun hatası: ' + e.message]);
          continue;
        }
        if (o < 0.5) {
          sonuc.uygunsuz.push([ma.no, mb.no, `bot 40 hamlede %${Math.round(o * 100)}`]);
          continue;
        }
        sonuc.uygun.push([ma.no, mb.no, say, Math.round(o * 100)]);
      } else sonuc.uygun.push([ma.no, mb.no, say]);
    }
  fs.mkdirSync(KLASOR, { recursive: true });
  const dosya = path.join(KLASOR, process.env.BOT ? `katalog-bot-${aralik.join('-')}.json` : 'katalog.json');
  fs.writeFileSync(dosya, JSON.stringify(sonuc, null, 1) + '\n');
  const yardimci = Object.values(sonuc.mekanikler).filter((m) => m.yardimci).length;
  console.log(`${mekanikler.length} mekanik (${yardimci} yardımcı: kendi hedefi yok). ${sonuc.uygun.length} çift uygun, ${sonuc.uygunsuz.length} çift elendi → ${path.relative(process.cwd(), dosya)}`);
  const neden = {};
  for (const [, , n] of sonuc.uygunsuz) {
    const k = n.replace(/\(.*\)/, '').replace(/\d+/g, 'N').trim();
    neden[k] = (neden[k] || 0) + 1;
  }
  for (const [k, n] of Object.entries(neden).sort((a, b) => b[1] - a[1])) console.log(`  ${n} × ${k}`);
}

function dene(na, nb) {
  const dosya = path.join(KLASOR, 'tarifler', `${na}-${nb}.json`);
  const t = JSON.parse(fs.readFileSync(dosya, 'utf8'));
  let hata = 0;
  t.seviyeler.forEach((x, i) => {
    const sv = C.ciftSeviyesi({ no: 2000 + i, ...x }, SEVIYELER, katalog);
    const h = seviyeDenetle(sv);
    if (h.length) {
      hata++;
      console.log(`  HATA ${i + 1}. seviye: ${h.join('; ')}`);
    }
    const o = oran(sv, SON_DENEME);
    console.log(`  ${i + 1}. seviye: ${x.hamle} hamle, bot %${Math.round(o.oran * 100)} (kayıtlı %${x.oran})`);
    if (o.oran < GECME_ALT) hata++;
  });
  console.log(hata ? `${hata} SORUN` : 'ÇİFT TARİFLERİ SAĞLAM');
}

// Sonucu kaydeder: uygunsa tarifler/A-B.json, değilse uymayan/A-B.txt (paralel işler çakışmasın diye çift başına ayrı dosya)
function kaydet(na, nb, s) {
  fs.mkdirSync(path.join(KLASOR, 'tarifler'), { recursive: true });
  fs.mkdirSync(path.join(KLASOR, 'uymayan'), { recursive: true });
  const tf = path.join(KLASOR, 'tarifler', `${na}-${nb}.json`);
  const uf = path.join(KLASOR, 'uymayan', `${na}-${nb}.txt`);
  fs.rmSync(tf, { force: true });
  fs.rmSync(uf, { force: true });
  if (s.uygun) {
    const { elenen, ...kayit } = s;
    kayit.seviyeler = kayit.seviyeler.map(({ hedef, ...r }) => r);
    fs.writeFileSync(path.join(KLASOR, 'tarifler', `${na}-${nb}.json`), JSON.stringify(kayit) + '\n');
  } else fs.writeFileSync(path.join(KLASOR, 'uymayan', `${na}-${nb}.txt`), s.neden + '\n');
}
const yapildi = (na, nb) => fs.existsSync(path.join(KLASOR, 'tarifler', `${na}-${nb}.json`)) || fs.existsSync(path.join(KLASOR, 'uymayan', `${na}-${nb}.txt`));

function toplu() {
  const [parca, toplam] = (process.env.PARCA || '0/1').split('/').map(Number);
  const sureMs = Number(process.env.SURE_DK || 330) * 60000;
  const bas = Date.now();
  const kat = JSON.parse(fs.readFileSync(path.join(KLASOR, 'katalog.json'), 'utf8'));
  const ciftler = kat.uygun.map(([a, b]) => [a, b]).filter((_, i) => i % toplam === parca);
  let yapilan = 0;
  let uygun = 0;
  for (const [na, nb] of ciftler) {
    if (yapildi(na, nb)) continue;
    // Bir çift en çok ~20 dk sürer: süre dolmak üzereyse yenisine başlama
    if (Date.now() - bas > sureMs - 20 * 60000) {
      console.log('Süre doluyor, durdu.');
      break;
    }
    const t0 = Date.now();
    console.log(`Çift ${na}-${nb}: ${katalog[na].ad} + ${katalog[nb].ad}`);
    let s;
    try {
      s = ciftUret(na, nb);
    } catch (e) {
      s = { uygun: false, neden: 'hata: ' + e.message };
    }
    kaydet(na, nb, s);
    yapilan++;
    if (s.uygun) uygun++;
    console.log(`  → ${s.uygun ? 'UYGUN' : 'UYMUYOR: ' + s.neden} (${Math.round((Date.now() - t0) / 1000)} sn)`);
  }
  const kalan = ciftler.filter(([a, b]) => !yapildi(a, b)).length;
  console.log(`Parça ${parca}/${toplam}: ${yapilan} çift yapıldı (${uygun} uygun), ${kalan} çift kaldı.`);
}

// Özet: uygun çiftler kolaydan zora (ortalama geçme oranı yüksek, hamle az olan önce)
function ozet() {
  const td = path.join(KLASOR, 'tarifler');
  const ud = path.join(KLASOR, 'uymayan');
  const tarifler = fs.existsSync(td) ? fs.readdirSync(td).filter((f) => f.endsWith('.json')) : [];
  const uymayan = fs.existsSync(ud) ? fs.readdirSync(ud).filter((f) => f.endsWith('.txt')) : [];
  const liste = tarifler.map((f) => {
    const t = JSON.parse(fs.readFileSync(path.join(td, f), 'utf8'));
    const oran = t.seviyeler.reduce((a, s) => a + s.oran, 0) / 10;
    return { cift: t.cift, ad: t.ad, ortHamle: Math.round(t.ortHamle * 10) / 10, ortOran: Math.round(oran), kolaylik: Math.round(oran - t.ortHamle) };
  });
  liste.sort((a, b) => b.kolaylik - a.kolaylik);
  const kat = JSON.parse(fs.readFileSync(path.join(KLASOR, 'katalog.json'), 'utf8'));
  const neden = {};
  for (const f of uymayan) {
    const n = fs.readFileSync(path.join(ud, f), 'utf8').trim().replace(/\(.*\)/, '').replace(/\d+/g, 'N').trim();
    neden[n] = (neden[n] || 0) + 1;
  }
  const o = { tarih: new Date().toISOString().slice(0, 10), yapica_uygun: kat.uygun.length, uygun: liste.length, uymayan: uymayan.length, kalan: kat.uygun.length - liste.length - uymayan.length, uymama_nedeni: neden, ciftler: liste };
  fs.writeFileSync(path.join(KLASOR, 'ozet.json'), JSON.stringify(o, null, 1) + '\n');
  console.log(`Uygun ${o.uygun}, uymayan ${o.uymayan}, kalan ${o.kalan} (yapıca uygun ${o.yapica_uygun}).`);
}

// Tarifleri oyunun okuduğu biçimde yazar: { bolum, cift, s: [[a, b, hamle, 2★, 3★, tür], ...] }
function yaz(n) {
  const o = JSON.parse(fs.readFileSync(path.join(KLASOR, 'ozet.json'), 'utf8'));
  const bas = Number(process.env.BASLANGIC || 111);
  const secilen = o.ciftler.slice(0, n || o.ciftler.length);
  const satirlar = secilen.map((c, i) => {
    const t = JSON.parse(fs.readFileSync(path.join(KLASOR, 'tarifler', `${c.cift[0]}-${c.cift[1]}.json`), 'utf8'));
    const s = t.seviyeler.map((x) => [x.a, x.b, x.hamle, x.yildiz[0], x.yildiz[1], x.tur]);
    return `  { bolum: ${bas + i}, cift: ${JSON.stringify(t.cift)}, s: ${JSON.stringify(s)} }, // ${t.ad}`;
  });
  const cikis = process.env.CIKIS || path.join(path.dirname(KLASOR), '..', 'oyun', 'ciftBolumleri.js');
  fs.writeFileSync(
    cikis,
    `// ÇİFT BÖLÜMLERİ (tarifler). Bu dosyayı elle düzenleme: \`bun araclar/cift-uretici.mjs yaz\` araclar/cift/tarifler'den yazar.\n` +
      `// Her bölüm: { bolum: bölüm no, cift: [A, B], s: [[a, b, hamle, 2★, 3★, tür], ...] } (a, b bağışçı seviye no; seviyeKaynagi.js kurar).\n` +
      `export const CIFT_BOLUMLERI = [\n${satirlar.join('\n')}${satirlar.length ? '\n' : ''}];\n`
  );
  console.log(`${secilen.length} çift bölümü (${bas}-${bas + secilen.length - 1}. bölümler) → ${cikis}`);
}

// OYUNA BÖLÜM EKLER: oyun/ciftBolumleri.js'teki bölümlerin ardına N bölüm. Çiftler ozet.json sırasıyla (kolaydan zora);
// çok kolay (2+ seviyesi en az hamlede ≥%97, ortalama oran >%90), kısa (ortalama < EN_AZ_ORT=14 hamle) ve uzun (ortalama > 35 ya da bir seviyesi > 45 hamle) çift atlanır; bir mekanik son 2 bölümde geçtiyse seçilmez.
// 10'un katı bölüm ŞENLİK: sıradaki 10 uygun çiftin her birinden bir seviye (k. seviye k. çiftin k. seviyesi; zorluk eğrisi korunur).
// Kullanılan çiftler dosyada kalır (cift / ciftler), sonraki partide atlanır. Bölüm numarası son bölümden devam eder (ilk parti 111).
const SENLIK = [
  { ad: 'Kristal Meyve Şenliği', sahne: 29 },
  { ad: 'Gökkuşağı Bayramı', sahne: 39 },
  { ad: 'Bahar Panayırı', sahne: 49 },
  { ad: 'Yaz Gecesi Şenliği', sahne: 59 },
  { ad: 'Altın Hasat Bayramı', sahne: 69 },
  { ad: 'Fener Alayı', sahne: 79 },
  { ad: 'Kar Tanesi Şenliği', sahne: 89 },
  { ad: 'Yıldız Yağmuru Şenliği', sahne: 99 },
  { ad: 'Bahçe Şöleni', sahne: 29 },
];
// Yüzün katı bölüm "<N> Bin Meyve Şenliği" (o bölüm N.000. seviyeyle biter); ötekiler listeden sırayla, liste dönünce sıra numarası eklenir
// (120 Kristal Meyve Şenliği … 190 Yıldız Yağmuru, 200 İki Bin Meyve, 210 Bahçe Şöleni, 220 Kristal Meyve Şenliği 2 …).
const SAYI = ['', 'Bin', 'İki Bin', 'Üç Bin', 'Dört Bin', 'Beş Bin', 'Altı Bin', 'Yedi Bin', 'Sekiz Bin', 'Dokuz Bin', 'On Bin', 'On Bir Bin', 'On İki Bin', 'On Üç Bin', 'On Dört Bin', 'On Beş Bin', 'On Altı Bin', 'On Yedi Bin', 'On Sekiz Bin', 'On Dokuz Bin', 'Yirmi Bin'];
function senlikAdi(bolum) {
  const k = bolum / 10;
  if (k % 10 === 0) return { ad: `${SAYI[k / 10] || k * 100 + ' Seviye'} Meyve Şenliği`, sahne: 109 };
  let j = 0;
  for (let x = 12; x < k; x++) if (x % 10 !== 0) j++;
  const sl = SENLIK[j % SENLIK.length];
  const tur = Math.floor(j / SENLIK.length) + 1;
  return { ad: tur > 1 ? `${sl.ad} ${tur}` : sl.ad, sahne: sl.sahne };
}
async function bolumle(n) {
  const dosya = path.join(path.dirname(KLASOR), '..', 'oyun', 'ciftBolumleri.js');
  const { CIFT_BOLUMLERI: eski } = await import(dosya + '?' + Date.now());
  const o = JSON.parse(fs.readFileSync(path.join(KLASOR, 'ozet.json'), 'utf8'));
  const kullanilmis = new Set();
  for (const b of eski) for (const c of b.cift ? [b.cift] : b.ciftler || []) kullanilmis.add(c.join('-'));
  const tarif = (c) => JSON.parse(fs.readFileSync(path.join(KLASOR, 'tarifler', `${c[0]}-${c[1]}.json`), 'utf8'));
  const adaylar = [];
  for (const c of o.ciftler) {
    if (kullanilmis.has(c.cift.join('-'))) continue;
    const t = tarif(c.cift);
    const cokKolay = t.seviyeler.filter((x) => x.hamle <= EN_AZ_HAMLE && x.oran >= 97).length;
    // Fazla kolay ya da fazla kısa çiftler atlanır (101-110. bölümler 11-24 hamleydi; 8 hamlelik bölüm üst üste gelince oyun geri gider)
    if (cokKolay > 1 || c.ortOran > 90 || c.ortHamle < Number(process.env.EN_AZ_ORT || 14)) continue;
    // Fazla uzun çiftler de atlanır (15 Aralık): ortalama > EN_COK_ORT=35 hamle ya da bir seviyesi > EN_COK_SEVIYE=45 hamle
    // (yayındaki çift seviyelerinin %95'i ≤28 hamle; 56-60 hamlelik seviyeler botun ancak bütün hamleleri harcayarak geçtiği, yorucu seviyeler)
    if (c.ortHamle > Number(process.env.EN_COK_ORT || 35) || t.seviyeler.some((x) => x.hamle > Number(process.env.EN_COK_SEVIYE || 45))) continue;
    adaylar.push(t);
  }
  const satir = (x) => [x.a, x.b, x.hamle, x.yildiz[0], x.yildiz[1], x.tur];
  const PENCERE = Number(process.env.PENCERE || 40);
  // 100 bölümlük dilimde bir mekanik en çok DILIM_TAVAN (14) kez (çift + şenlik); tavana takılan çiftler kullanılmaz (sona yığılma olmasın)
  const DILIM_TAVAN = Number(process.env.DILIM_TAVAN || 14);
  const dilimSayac = {}; // `${dilim}:${m}` → sayı
  const dilim = (b) => Math.floor((b - 11) / 100); // 111-210, 211-310, ...
  for (const b of eski) for (const c of b.cift ? [b.cift] : b.ciftler || []) for (const m of c) dilimSayac[`${dilim(b.bolum)}:${m}`] = (dilimSayac[`${dilim(b.bolum)}:${m}`] || 0) + 1;
  const dilimdeYer = (t, b, ek = []) => t.cift.every((m) => (dilimSayac[`${dilim(b)}:${m}`] || 0) + ek.filter((x) => x === m).length < DILIM_TAVAN);
  const dilimEkle = (t, b) => t.cift.forEach((m) => (dilimSayac[`${dilim(b)}:${m}`] = (dilimSayac[`${dilim(b)}:${m}`] || 0) + 1));
  const havuzSayisi = {};
  for (const t of adaylar) for (const m of t.cift) havuzSayisi[m] = (havuzSayisi[m] || 0) + 1;
  let bolum = eski.length ? eski[eski.length - 1].bolum + 1 : 111;
  const yeni = [];
  const sayac = {};
  const son = []; // son çift bölümlerinin mekanikleri
  const al = (uygun) => {
    const i = adaylar.findIndex(uygun);
    return i < 0 ? null : adaylar.splice(i, 1)[0];
  };
  let bitti = false;
  for (let k = 0; k < n; k++, bolum++) {
    // Havuz bitti: yarım şenlik ya da boş bölüm kurulmaz
    if (!adaylar.length || (bolum % 10 === 0 && adaylar.length < 10)) {
      bitti = true;
      break;
    }
    if (bolum % 10 === 0) {
      const sl = senlikAdi(bolum);
      const ciftler = [];
      for (let i = 0; i < 10; i++) {
        const ek = ciftler.flatMap((c) => c.cift);
        const t = al((t) => !t.cift.some((m) => ek.includes(m)) && dilimdeYer(t, bolum));
        if (!t) break;
        dilimEkle(t, bolum);
        ciftler.push(t);
        for (const m of t.cift) sayac[m] = (sayac[m] || 0) + 1;
      }
      if (ciftler.length < 10) {
        // Kurallara uyan 10 çift yok: şenlik kurulamaz, seçilenler havuza geri döner ve bölüm ekleme biter
        adaylar.unshift(...ciftler);
        bitti = true;
        break;
      }
      yeni.push({ bolum, senlik: true, ad: sl.ad, sahne: sl.sahne, renk: BOLUMLER[sl.sahne] && BOLUMLER[sl.sahne].renk, ciftler: ciftler.map((t) => t.cift), s: ciftler.map((t, i) => satir(t.seviyeler[i])), _ad: sl.ad });
      continue;
    }
    const yakin = new Set(son.slice(-2).flat());
    // Dengeli seçim: sıradaki PENCERE (40) aday içinde, son 2 bölümde geçmeyen mekaniklerden; mekaniklerinin kullanılma oranı
    // (bu seçimde kullanılan / havuzdaki çifti) en düşük olan. Böylece çok çifti olan mekanikler (Prizma, Şelale) sona yığılmaz,
    // zorluk sırası da pencere kadar korunur.
    const oran = (t) => Math.max(...t.cift.map((m) => (sayac[m] || 0) / (havuzSayisi[m] || 1)));
    let t = null;
    {
      let enIyi = -1;
      for (let i = 0, bakilan = 0; i < adaylar.length && bakilan < PENCERE; i++) {
        const a = adaylar[i];
        if (a.cift.some((m) => yakin.has(m)) || !dilimdeYer(a, bolum)) continue;
        bakilan++;
        if (enIyi < 0 || oran(a) < oran(adaylar[enIyi]) - 1e-9) enIyi = i;
      }
      if (enIyi >= 0) t = adaylar.splice(enIyi, 1)[0];
    }
    if (!t) {
      // Kurallara uyan çift kalmadı (yakın tekrar ya da dilim tavanı): bölüm ekleme biter
      bitti = true;
      break;
    }
    dilimEkle(t, bolum);

    for (const m of t.cift) sayac[m] = (sayac[m] || 0) + 1;
    son.push(t.cift);
    yeni.push({ bolum, cift: t.cift, s: t.seviyeler.map(satir), _ad: t.ad });
  }
  const yaz = (b) => {
    const { _ad, ...r } = b;
    const ad = _ad || (b.cift ? `${BOLUMLER[b.cift[0] - 1].ad} + ${BOLUMLER[b.cift[1] - 1].ad}` : b.ad);
    return `  ${JSON.stringify(r)}, // ${ad}`;
  };
  if (!yeni.length) {
    console.log(`Eklenecek uygun çift kalmadı (son bölüm ${bolum - 1}).`);
    return;
  }
  const hepsi = [...eski, ...yeni];
  fs.writeFileSync(
    dosya,
    `// ÇİFT BÖLÜMLERİ (tarifler). Bu dosyayı elle düzenleme: \`bun araclar/cift-uretici.mjs bolumle N\` sonuna N bölüm ekler.\n` +
      `// Çift bölümü: { bolum, cift: [A, B], s: [[a, b, hamle, 2★, 3★, tür], ...] } (a, b bağışçı seviye no; seviyeKaynagi.js kurar).\n` +
      `// Şenlik bölümü (10'un katları): { bolum, senlik: true, ad, sahne, renk, ciftler: [[A, B]...], s: [...] } (her seviye başka bir çiftten).\n` +
      `export const CIFT_BOLUMLERI = [\n${hepsi.map(yaz).join('\n')}\n];\n`
  );
  const kullanim = Object.entries(sayac).sort((a, b) => b[1] - a[1]);
  console.log(`${yeni.length} bölüm eklendi (${yeni[0].bolum}-${yeni[yeni.length - 1].bolum}), toplam ${hepsi.length} çift/şenlik bölümü → ${path.relative(process.cwd(), dosya)}`);
  console.log(`  ${Object.keys(sayac).length} farklı mekanik; en çok kullanılan: ${kullanim.slice(0, 5).map(([m, s]) => `${BOLUMLER[m - 1].ad} ${s}`).join(', ')}`);
  console.log(`  kullanılmayan uygun çift: ${adaylar.length}${bitti ? ' (kurallara uyan çift kalmadı)' : ''}`);
  if (!process.env.SESSIZ)
    for (const b of yeni) {
      const h = b.s.map((x) => x[2]);
      console.log(`  ${b.bolum}. ${b._ad}: hamle ${Math.min(...h)}-${Math.max(...h)}`);
    }
}

const [komut, x, y] = process.argv.slice(2);
if (komut === 'tara') tara();
else if (komut === 'uret' && x && y) {
  const [na, nb] = [Number(x), Number(y)].sort((p, q) => p - q);
  console.log(`Çift: ${katalog[na]?.ad} + ${katalog[nb]?.ad}`);
  const bas = Date.now();
  const s = ciftUret(na, nb);
  console.log(s.uygun ? `UYGUN: ortalama ${s.ortHamle.toFixed(1)} hamle` : `UYMUYOR: ${s.neden}`);
  if (s.elenen && s.elenen.length) console.log(`  elenen birleşimler: ${s.elenen.length}\n    ${(process.env.AYRINTI ? s.elenen : s.elenen.slice(0, 3)).join("\n    ")}`);
  kaydet(na, nb, s);
  console.log(`Süre ${Math.round((Date.now() - bas) / 1000)} sn`);
} else if (komut === 'dene' && x && y) {
  const [na, nb] = [Number(x), Number(y)].sort((p, q) => p - q);
  dene(na, nb);
} else if (komut === 'toplu') toplu();
else if (komut === 'ozet') ozet();
else if (komut === 'yaz') yaz(Number(x) || 0);
else if (komut === 'bolumle' && Number(x) > 0) await bolumle(Number(x));
else console.log('Kullanım: tara | uret A B | dene A B | toplu | ozet | yaz [N] | bolumle [N] (A, B mekanik = bölüm numarası)');
M.seviyeKur(null);
