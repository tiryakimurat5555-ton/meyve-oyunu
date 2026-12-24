// Sözlük denetleyicisi (18 Aralık 2026): `bun araclar/dil-denetle.mjs [--yaz]`
// Koddaki t('...') / K('...') / ce('...') anahtarlarını ve veri tablolarındaki metinleri (meyve adları, bölüm adları,
// tanıtımlar, yön/renk adları) toplar; her dilin sözlüğünde eksik/fazla anahtarı ve {değişken} uyuşmazlığını yazar.
// Sarılmamış (çevrilmeyecek) Türkçe yazıları da listeler. --yaz: anahtar listesini araclar/dil-anahtarlar.txt'ye yazar.
import fs from 'fs';
import path from 'path';

const KOK = path.resolve(import.meta.dir, '..');
const DOSYALAR = ['App.js', ...fs.readdirSync(path.join(KOK, 'oyun')).filter((f) => f.endsWith('.js')).map((f) => 'oyun/' + f)];
const anahtarlar = new Map(); // anahtar → ilk görüldüğü yer
const ekle = (k, yer) => { if (k && !anahtarlar.has(k)) anahtarlar.set(k, yer); };
const sarilmamis = [];
const VERI = ['oyun/bolumler.js', 'oyun/seviyeler.js', 'oyun/ciftBolumleri.js', 'oyun/cift.js', 'oyun/mantik.js', 'oyun/sesListesi.js', 'oyun/tanitimKisa.js'];

// Bir JS kaynağında t( / K( / ce( çağrılarının ilk argümanındaki dize sabitlerini bulur
function tara(kaynak, dosya) {
  // Satır yorumlarını boşlukla değiştir (konum korunur)
  kaynak = kaynak.replace(/(^|\s)\/\/[^\n]*/g, (m) => m.replace(/[^\n]/g, ' '));
  const icinde = new Array(kaynak.length).fill(false);
  const re = /(^|[^\w.$])(t|K|ce)\(/g;
  let m;
  while ((m = re.exec(kaynak))) {
    let i = m.index + m[0].length;
    let derin = 0;
    const bas = i;
    while (i < kaynak.length) {
      const c = kaynak[i];
      if (c === "'" || c === '"' || c === '`') {
        const q = c;
        let j = i + 1;
        let s = '';
        while (j < kaynak.length && kaynak[j] !== q) {
          if (kaynak[j] === '\\') { s += kaynak[j + 1] === 'n' ? '\n' : kaynak[j + 1]; j += 2; continue; }
          s += kaynak[j];
          j++;
        }
        if (q === '`' && s.includes('${')) console.log(`UYARI ${dosya}: şablonlu anahtar: ${s.slice(0, 60)}`);
        else ekle(s, dosya);
        for (let k = i; k <= j; k++) icinde[k] = true;
        i = j + 1;
        continue;
      }
      if (c === '(' || c === '[' || c === '{') derin++;
      else if (c === ')' || c === ']' || c === '}') { if (derin === 0) break; derin--; }
      else if (c === ',' && derin === 0) break;
      i++;
    }
    void bas;
  }
  // Sarılmamış Türkçe harfli dize sabitleri (yorumlar hariç)
  const satirlar = kaynak.split('\n');
  let ofs = 0;
  for (const [no, satir] of satirlar.entries()) {
    const yorum = satir.indexOf('//');
    const sre = /'([^'\\]*(?:\\.[^'\\]*)*)'|"([^"\\]*(?:\\.[^"\\]*)*)"|`([^`]*)`/g;
    let x;
    while ((x = sre.exec(satir))) {
      if (yorum >= 0 && x.index > yorum) break;
      const s = x[1] ?? x[2] ?? x[3];
      if (!/[çğıöşüÇĞİÖŞÜ]/.test(s)) continue;
      if (icinde[ofs + x.index]) continue;
      sarilmamis.push(`${dosya}:${no + 1}: ${s.slice(0, 70)}`);
    }
    ofs += satir.length + 1;
  }
}
for (const d of DOSYALAR) {
  if (d.startsWith('oyun/diller')) continue;
  // Veri dosyaları (metinleri aşağıda ayrıca toplanır) ve iç hata iletileri
  if (VERI.includes(d)) continue;
  tara(fs.readFileSync(path.join(KOK, d), 'utf8'), d);
}

// Veri tabloları
const M = await import(path.join(KOK, 'oyun/mantik.js'));
for (const tablo of [M.YON_AD, M.FR_AD, M.KART_RESIM, M.HAYVAN_AD, M.RENK_SIFAT]) for (const v of Object.values(tablo)) ekle(v, 'mantik.js');
for (const v of ['çok sıcak', 'sıcak', 'ılık', 'soğuk']) ekle(v, 'mantik.js hazine');
const gorsel = fs.readFileSync(path.join(KOK, 'oyun/gorsel.js'), 'utf8');
for (const x of gorsel.matchAll(/isim: '([^']+)'/g)) { ekle(x[1], 'MEYVELER'); }
const { TANITIM } = await import(path.join(KOK, 'oyun/seviyeler.js'));
for (const v of Object.values(TANITIM)) { ekle(v.baslik.replace(/^Yeni:\s*/, ''), 'TANITIM'); ekle(v.metin, 'TANITIM'); }
ekle('Yeni: {ad}', 'TANITIM');
const { KISA } = await import(path.join(KOK, 'oyun/tanitimKisa.js'));
for (const k of Object.keys(KISA)) { if (!TANITIM[k]) console.log('KISA fazla:', k); ekle(KISA[k], 'KISA'); }
const { BOLUMLER } = await import(path.join(KOK, 'oyun/bolumler.js'));
for (const b of BOLUMLER) if (b.ad !== 'Bin Meyve Şenliği') ekle(b.ad, 'bolumler.js');
const { CIFT_BOLUMLERI } = await import(path.join(KOK, 'oyun/ciftBolumleri.js'));
for (const b of CIFT_BOLUMLERI) if (b.ad && !/Bin Meyve Şenliği$/.test(b.ad)) ekle(b.ad.replace(/ \d+$/, ''), 'ciftBolumleri.js');

const tumu = [...anahtarlar.keys()];
const deg = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((x) => x[1]).sort().join(',');
let sorun = 0;
for (const dil of ['en', 'es', 'pt', 'de', 'fr', 'tr']) {
  const S = dil === 'tr' ? (await import(path.join(KOK, 'oyun/diller/tr.js'))).default : (await import(path.join(KOK, 'oyun/diller/index.js'))).default[dil];
  const eksik = dil === 'tr' ? [] : tumu.filter((k) => S[k] == null);
  const fazla = Object.keys(S).filter((k) => !anahtarlar.has(k));
  const uyumsuz = [];
  for (const k of tumu) {
    const v = S[k];
    if (v == null) continue;
    for (const u of Array.isArray(v) ? v : [v]) if (deg(u) !== deg(k) && !(Array.isArray(v) && deg(u) === deg(k).replace(/(^|,)n(,|$)/, '$1$2').replace(/^,|,$/g, ''))) uyumsuz.push(`${k} → ${u}`);
    if (Array.isArray(v) && (v.length !== 2 || !k.includes('{n}'))) uyumsuz.push(`dizi yalnız {n}'li anahtarda iki öğe olur: ${k}`);
  }
  console.log(`${dil}: ${tumu.length - eksik.length}/${tumu.length} anahtar, eksik ${eksik.length}, fazla ${fazla.length}, değişken uyuşmazlığı ${uyumsuz.length}`);
  for (const k of eksik.slice(0, 15)) console.log('   eksik:', k.slice(0, 90), ` (${anahtarlar.get(k)})`);
  for (const k of fazla.slice(0, 15)) console.log('   fazla:', k.slice(0, 90));
  for (const k of uyumsuz.slice(0, 15)) console.log('   değişken:', k.slice(0, 140));
  sorun += eksik.length + uyumsuz.length + (dil === 'tr' ? 0 : fazla.length);
}
console.log(`sarılmamış Türkçe dize: ${sarilmamis.length}`);
for (const s of sarilmamis.slice(0, 60)) console.log('   ', s);
if (process.argv.includes('--yaz')) {
  fs.writeFileSync(path.join(KOK, 'araclar/dil-anahtarlar.txt'), tumu.map((k) => `${anahtarlar.get(k)}\t${JSON.stringify(k)}`).join('\n') + '\n');
  console.log('araclar/dil-anahtarlar.txt yazıldı');
}
process.exit(sorun ? 1 : 0);
