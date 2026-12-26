// 33-49. bölümlerin parça ve tahta çizimleri (kodla; PNG gelince yerlerine geçecek). gorsel.js'teki Parca bunları kullanır.
// Burada gorsel.js içe aktarılmaz (döngü olmasın); meyve resmi gereken çizimlere resim prop olarak verilir.
import React from 'react';
import { Image, View } from 'react-native';
import { Text } from './Yazi';

const OYUN_YAZI = 'PrismBahce'; // gorsel.js ile aynı
const TAM2 = { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 };
// Nesne taşları resimli (16 Aralık 2026; ElevenLabs Seedream, 7 sayfa × 8, assets/nesne 256 px şeffaf). false → eski emoji/kod çizimleri.
export const RESIMLI_NESNE = true;

// ---------- Zemin katmanları resimli (16 Aralık 2026, sayfa p1 + z2) ----------
export const ZEMIN_RESIM = {
  isikKare: require('../assets/zemin/isik_kare.webp'),
  kabartma: require('../assets/zemin/kabartma.webp'),
  notaSimge: require('../assets/zemin/nota_simge.webp'),
  mozaikSimge: require('../assets/zemin/mozaik_simge.webp'),
  citYatay: require('../assets/zemin/cit_yatay.png'),
  citDikey: require('../assets/zemin/cit_dikey.png'),
  su: require('../assets/zemin/su.png'),
  toprak: require('../assets/zemin/toprak.png'),
  ray: require('../assets/zemin/ray.png'),
  yanki: require('../assets/zemin/yanki.png'),
  bal: require('../assets/zemin/bal.png'),
  kum: require('../assets/zemin/kum.png'),
  kuru: require('../assets/zemin/kuru.png'),
  recel: require('../assets/zemin/recel.png'),
  batak: require('../assets/zemin/batak.png'),
  pist: require('../assets/zemin/pist.png'),
  kaya1: require('../assets/zemin/kaya1.png'),
  kaya2: require('../assets/zemin/kaya2.png'),
  toz: require('../assets/zemin/toz.png'),
  mozaik: require('../assets/zemin/mozaik.png'),
  yuva: require('../assets/zemin/yuva.png'),
  nota: require('../assets/zemin/nota.png'),
};
// Hücreyi kaplayan zemin resmi; renk verilirse resmin üstüne o renkte yarı saydam boyama (mozaik)
export function ZeminResim({ H, r, c, ad, opak = 1, renk, children }) {
  const b = H - 1;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 0.5, top: r * H + 0.5, width: b, height: b, opacity: opak }}>
      <Image source={ZEMIN_RESIM[ad]} style={{ position: 'absolute', width: b, height: b }} resizeMode="stretch" fadeDuration={0} />
      {renk ? <View style={{ position: 'absolute', left: b * 0.05, top: b * 0.05, width: b * 0.9, height: b * 0.9, borderRadius: b * 0.14, backgroundColor: renk, opacity: 0.42 }} /> : null}
      {children}
    </View>
  );
}
export const NESNE_RESIM = {
  alOk: require('../assets/nesne/al_ok.png'),
  alDev: require('../assets/nesne/al_dev.png'),
  alIkiz: require('../assets/nesne/al_ikiz.png'),
  alKristal: require('../assets/nesne/al_kristal.png'),
  alKopuk: require('../assets/nesne/al_kopuk.png'),
  alBomba: require('../assets/nesne/al_bomba.png'),
  alZincir: require('../assets/nesne/al_zincir.png'),
  alSelale: require('../assets/nesne/al_selale.png'),
  alYasak: require('../assets/nesne/al_yasak.png'),
  alYanki: require('../assets/nesne/al_yanki.png'),
  alKelime: require('../assets/nesne/al_kelime.png'),
  gunes: require('../assets/nesne/gunes.png'),
  ay: require('../assets/nesne/ay.png'),
  ari: require('../assets/nesne/ari.png'),
  bulut: require('../assets/nesne/bulut.png'),
  isikKulesi: require('../assets/nesne/isik_kulesi.png'),
  istasyon: require('../assets/nesne/istasyon.png'),
  karincaYuvasi: require('../assets/nesne/karinca_yuvasi.png'),
  olta: require('../assets/nesne/olta.png'),
  damla: require('../assets/nesne/damla.png'),
  dondurma0: require('../assets/nesne/dondurma0.png'),
  dondurma1: require('../assets/nesne/dondurma1.png'),
  dondurma2: require('../assets/nesne/dondurma2.png'),
  dondurma3: require('../assets/nesne/dondurma3.png'),
  dondurma4: require('../assets/nesne/dondurma4.png'),
  dondurma5: require('../assets/nesne/dondurma5.png'),
  kkapak0: require('../assets/nesne/kkapak0.png'),
  kkapak1: require('../assets/nesne/kkapak1.png'),
  kkapak2: require('../assets/nesne/kkapak2.png'),
  kkapak3: require('../assets/nesne/kkapak3.png'),
  kkapak4: require('../assets/nesne/kkapak4.png'),
  kkapak5: require('../assets/nesne/kkapak5.png'),
  kulah: require('../assets/nesne/kulah.png'),
  prizma: require('../assets/nesne/prizma.png'),
  bukHalka: require('../assets/nesne/buk_halka.png'),
  bukalemunBas: require('../assets/nesne/bukalemun_bas.png'),
  yun: require('../assets/nesne/yun.png'),
  devCerceve: require('../assets/nesne/dev_cerceve.png'),
  catlak1: require('../assets/nesne/catlak1.png'),
  catlak2: require('../assets/nesne/catlak2.png'),
  catlak3: require('../assets/nesne/catlak3.png'),
  aynaCubuk: require('../assets/nesne/ayna_cubuk.png'),
  ag: require('../assets/nesne/ag.png'),
  ampul0: require('../assets/nesne/ampul0.png'),
  ampul1: require('../assets/nesne/ampul1.png'),
  anahtar: require('../assets/nesne/anahtar.png'),
  asmaKilit: require('../assets/nesne/asma_kilit.png'),
  tnDelik: require('../assets/nesne/tn_delik.png'),
  tnCicek: require('../assets/nesne/tn_cicek.png'),
  tnRuzgar: require('../assets/nesne/tn_ruzgar.png'),
  tnAkinti: require('../assets/nesne/tn_akinti.png'),
  tnUzay: require('../assets/nesne/tn_uzay.png'),
  tnPanayir: require('../assets/nesne/tn_panayir.png'),
  tnTerazi: require('../assets/nesne/tn_terazi.png'),
  tnKuyruklu: require('../assets/nesne/tn_kuyruklu.png'),
  tnPortal: require('../assets/nesne/tn_portal.png'),
  atesb: require('../assets/nesne/atesb.png'),
  ayi: require('../assets/nesne/ayi.png'),
  ayna: require('../assets/nesne/ayna.png'),
  balik: require('../assets/nesne/balik.png'),
  balon: require('../assets/nesne/balon.png'),
  basinc: require('../assets/nesne/basinc.png'),
  bilardo: require('../assets/nesne/bilardo.png'),
  bomba: require('../assets/nesne/bomba.png'),
  boru: require('../assets/nesne/boru.png'),
  camur: require('../assets/nesne/camur.png'),
  can: require('../assets/nesne/can.png'),
  cit: require('../assets/nesne/cit.png'),
  civciv: require('../assets/nesne/civciv.png'),
  domino: require('../assets/nesne/domino.png'),
  ejderha: require('../assets/nesne/ejderha.png'),
  fener0: require('../assets/nesne/fener0.png'),
  fener1: require('../assets/nesne/fener1.png'),
  fidan0: require('../assets/nesne/fidan0.png'),
  fidan1: require('../assets/nesne/fidan1.png'),
  fidan2: require('../assets/nesne/fidan2.png'),
  fidan3: require('../assets/nesne/fidan3.png'),
  findik: require('../assets/nesne/findik.png'),
  firildak: require('../assets/nesne/firildak.png'),
  fisek: require('../assets/nesne/fisek.png'),
  hayalet: require('../assets/nesne/hayalet.png'),
  hy0: require('../assets/nesne/hy0.png'),
  hy1: require('../assets/nesne/hy1.png'),
  hy2: require('../assets/nesne/hy2.png'),
  hy3: require('../assets/nesne/hy3.png'),
  hy4: require('../assets/nesne/hy4.png'),
  hy5: require('../assets/nesne/hy5.png'),
  ist0: require('../assets/nesne/ist0.png'),
  ist1: require('../assets/nesne/ist1.png'),
  halka0: require('../assets/nesne/halka0.png'),
  halka1: require('../assets/nesne/halka1.png'),
  halka2: require('../assets/nesne/halka2.png'),
  halka3: require('../assets/nesne/halka3.png'),
  halka4: require('../assets/nesne/halka4.png'),
  halka5: require('../assets/nesne/halka5.png'),
  kafes: require('../assets/nesne/kafes.png'),
  kafesUst: require('../assets/nesne/kafes_ust.png'),
  saatBos: require('../assets/nesne/saat_bos.png'),
  saatAcil: require('../assets/nesne/saat_acil.png'),
  kapi: require('../assets/nesne/kapi.png'),
  karadelik: require('../assets/nesne/karadelik.png'),
  karinca: require('../assets/nesne/karinca.png'),
  kart: require('../assets/nesne/kart.png'),
  kartopu: require('../assets/nesne/kartopu.png'),
  kavanoz: require('../assets/nesne/kavanoz.png'),
  kazan: require('../assets/nesne/kazan.png'),
  kelebek: require('../assets/nesne/kelebek.png'),
  komur: require('../assets/nesne/komur.png'),
  komur1: require('../assets/nesne/komur1.png'),
  kopuk: require('../assets/nesne/kopuk.png'),
  kostebek: require('../assets/nesne/kostebek.png'),
  kova: require('../assets/nesne/kova.png'),
  kovan: require('../assets/nesne/kovan.png'),
  koza: require('../assets/nesne/koza.png'),
  kristal: require('../assets/nesne/kristal.png'),
  kt0: require('../assets/nesne/kt0.png'),
  kt1: require('../assets/nesne/kt1.png'),
  kt2: require('../assets/nesne/kt2.png'),
  kt3: require('../assets/nesne/kt3.png'),
  kt4: require('../assets/nesne/kt4.png'),
  kt5: require('../assets/nesne/kt5.png'),
  kurbaga: require('../assets/nesne/kurbaga.png'),
  kurdele: require('../assets/nesne/kurdele.png'),
  labut: require('../assets/nesne/labut.png'),
  lavKare: require('../assets/nesne/lav_kare.png'),
  mantar: require('../assets/nesne/mantar.png'),
  matruska: require('../assets/nesne/matruska.png'),
  miknatis: require('../assets/nesne/miknatis.png'),
  misir: require('../assets/nesne/misir.png'),
  mum0: require('../assets/nesne/mum0.png'),
  mum1: require('../assets/nesne/mum1.png'),
  orumcek: require('../assets/nesne/orumcek.png'),
  paratoner: require('../assets/nesne/paratoner.png'),
  pompa: require('../assets/nesne/pompa.png'),
  robot: require('../assets/nesne/robot.png'),
  saat: require('../assets/nesne/saat.png'),
  saksagan: require('../assets/nesne/saksagan.png'),
  salyangoz: require('../assets/nesne/salyangoz.png'),
  sandikAltin: require('../assets/nesne/sandik_altin.png'),
  sapka: require('../assets/nesne/sapka.png'),
  sarmasik: require('../assets/nesne/sarmasik.png'),
  sincap: require('../assets/nesne/sincap.png'),
  tasBlok: require('../assets/nesne/tas_blok.png'),
  tavuk: require('../assets/nesne/tavuk.png'),
  tirtil: require('../assets/nesne/tirtil.png'),
  top: require('../assets/nesne/top.png'),
  un: require('../assets/nesne/un.png'),
  vagon: require('../assets/nesne/vagon.png'),
  yapboz: require('../assets/nesne/yapboz.png'),
  yilan: require('../assets/nesne/yilan.png'),
  yilan2: require('../assets/nesne/yilan2.png'),
  yumak: require('../assets/nesne/yumak.png'),
  yumurta: require('../assets/nesne/yumurta.png'),
  yumurta1: require('../assets/nesne/yumurta1.png'),
  zincir: require('../assets/nesne/zincir.png'),
};
// Tek nesne resmi, hücrenin ortasında (boy hücre oranı)
function Nesne({ H, ad, boy = 0.92, stil }) {
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={NESNE_RESIM[ad]} style={[{ width: H * boy, height: H * boy }, stil]} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
// Sağ altta sayı rozeti (resmin üstünde)
// Kapalı parçada (bulut, damla, olta) sütun başı resmi: tahtanın üst kenarında, meyvelerin önünde (önce meyvenin arkasında kalıyordu)
export function SutunBasi({ sutunlar, H, ad }) {
  return sutunlar.map((c) => <Image key={c} source={NESNE_RESIM[ad]} resizeMode="contain" fadeDuration={0} style={{ position: 'absolute', left: c * H + H * 0.17, top: -H * 0.46, width: H * 0.66, height: H * 0.66 }} />);
}
// Cam halka: nesnenin hangi meyveyi istediğini rengiyle söyler (önceden düz çizgi daireydi)
function RenkHalka({ H, tur, boy = 0.96 }) {
  return <Image source={NESNE_RESIM['halka' + tur] || NESNE_RESIM.halka0} style={{ position: 'absolute', width: H * boy, height: H * boy }} resizeMode="contain" fadeDuration={0} />;
}
function Rozet({ H, yazi, renk = '#5a2c0c', zemin = '#fff6dc' }) {
  return (
    <View style={{ position: 'absolute', right: H * 0.02, bottom: H * 0.02, minWidth: H * 0.34, height: H * 0.34, paddingHorizontal: 3, borderRadius: H, backgroundColor: zemin, borderWidth: 2, borderColor: renk, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: OYUN_YAZI, fontSize: H * 0.22, lineHeight: H * 0.28, color: renk === RENK[1] ? '#8a5a00' : renk }}>{yazi}</Text>
    </View>
  );
}
// mantik.js ile aynı sayılar
export const YENI_TUR = { DEV: 35, CAN: 36, SALYANGOZ: 37, KAZAN: 38, VAGON: 39, BOYA: 41, AYNA_T: 42, SINCAP: 43, FINDIK: 44, HAYALET: 45, KAVANOZ: 46, KAPALI: 47, BASINC: 48, POMPA: 49, TIRTIL: 52, MIKNATIS: 53, KARINCA: 54, KOMUR: 55, PARATONER: 56, AYI: 57, ORUMCEK: 58, BORU: 59, FIDAN: 61, FIRILDAK: 62, EJDERHA: 63, KART: 64, HAYVAN: 65, FISEK: 66, LABUT: 67, TOP: 68, YILAN: 69, KARADELIK: 70, MATRUSKA: 71, AMPUL: 72, SAPKA: 73, PRIZMA: 74, BILARDO: 75, RKAPI: 76, CAMUR: 77, TAVUK: 78, KILIT: 79, SAKSAGAN: 80, MISIR: 81, DONDURMA: 82, ROBOT: 83, YUMAK: 84, SAATBOMBA: 85, YAPBOZ: 86, MUM: 87 };
export const yeniParcaMi = (v) => (v >= 35 && v <= 49) || (v >= 52 && v <= 59) || (v >= 61 && v <= 87);
const KART_E = ['⭐', '❤️', '🌙', '☀️', '🌸', '🍀'];
const HAYVAN_E = ['🦔', '🐒', '🦊', '🐰', '🐴', '🐻'];
export const RENK = ['#e8323c', '#f5c400', '#8b3fc8', '#ff8a1f', '#5cbf2a', '#2d3f9e'];
export const KURU_Z = 50;
export const TOZ_Z = 51;

function Emoji({ H, e, boy = 0.62, zemin, kenar }) {
  return (
    <View style={{ width: H * 0.86, height: H * 0.86, borderRadius: H * 0.24, backgroundColor: zemin || 'transparent', borderWidth: kenar ? 2.5 : 0, borderColor: kenar, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: H * boy, lineHeight: H * (boy + 0.08) }}>{e}</Text>
    </View>
  );
}

// Yeni türdeki parçalar (meyve olmayanlar)
export function YeniParca({ p, H }) {
  const T = YENI_TUR;
  const e = p.ek || '';
  if (p.tur === T.DEV) return null; // dev meyve tahtanın üstünde tek parça çizilir (DevMeyve)
  if (RESIMLI_NESNE) {
    const r = resimliParca(p, H, e);
    if (r) return r;
  }
  if (p.tur === T.CAN) return <Emoji H={H} e="🔔" zemin="#fff3c4" kenar="#d4a017" />;
  if (p.tur === T.SALYANGOZ) return <Emoji H={H} e="🐌" zemin="#e6f6d8" kenar="#7ab04a" />;
  if (p.tur === T.SINCAP) return <Emoji H={H} e="🐿️" zemin="#f6e2cc" kenar="#a8692e" />;
  if (p.tur === T.FINDIK) return <Emoji H={H} e="🌰" boy={0.66} />;
  if (p.tur === T.VAGON) return <Emoji H={H} e="🚃" zemin="#dbe8ff" kenar="#3a63b8" />;
  if (p.tur === T.HAYALET) return <Emoji H={H} e="👻" boy={0.5} zemin="rgba(255,255,255,0.35)" />;
  if (p.tur === T.KAVANOZ) return <Emoji H={H} e="🍯" boy={0.66} />;
  if (p.tur === T.KAPALI)
    return (
      <View style={{ width: H, height: H, backgroundColor: '#3f7a32', borderWidth: 2, borderColor: '#2a5622', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.34, opacity: 0.8 }}>🌿</Text>
      </View>
    );
  if (p.tur === T.YILAN) {
    const bas = Number(e.slice(e.indexOf('_') + 1)) === 0;
    return bas ? (
      <Emoji H={H} e="🐍" zemin="#bfe8a0" kenar="#3a8a2a" />
    ) : (
      <View style={{ width: H * 0.8, height: H * 0.8, borderRadius: H * 0.4, backgroundColor: '#6ac04a', borderWidth: 2.5, borderColor: '#2f7a22', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: H * 0.36, height: H * 0.36, borderRadius: H, backgroundColor: '#f0d84a', borderWidth: 2, borderColor: '#2f7a22' }} />
      </View>
    );
  }
  if (p.tur === T.KARADELIK) {
    const n = Number(e.slice(2)) || 1;
    const b = H * (0.5 + n * 0.08);
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: b, height: b, borderRadius: b, backgroundColor: '#0c0618', borderWidth: 3, borderColor: '#9a5af0', shadowColor: '#b07aff', shadowOpacity: 0.9, shadowRadius: 6 }} />
        <Text style={{ position: 'absolute', right: 2, bottom: 0, fontFamily: OYUN_YAZI, fontSize: H * 0.24, color: '#fff', textShadowColor: '#000', textShadowRadius: 3, padding: 5, margin: -5 }}>{n}</Text>
      </View>
    );
  }
  if (p.tur === T.MATRUSKA) {
    const n = Number(e.slice(2)) || 1;
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * (0.34 + n * 0.12), lineHeight: H * (0.44 + n * 0.12) }}>🪆</Text>
        <Text style={{ position: 'absolute', right: 2, bottom: 0, fontFamily: OYUN_YAZI, fontSize: H * 0.22, color: '#c8282a', textShadowColor: '#fff', textShadowRadius: 3, padding: 5, margin: -5 }}>{n}</Text>
      </View>
    );
  }
  if (p.tur === T.AMPUL) {
    const yandi = e.slice(e.indexOf('_') + 1) === '1';
    return <Emoji H={H} e="💡" zemin={yandi ? '#fff27a' : '#c8ccd4'} kenar={yandi ? '#e0a800' : '#6a7080'} />;
  }
  if (p.tur === T.SAPKA) return <Emoji H={H} e="🎩" zemin="#e8dcff" kenar="#6a3ab8" />;
  if (p.tur === T.PRIZMA) {
    const b = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H * 0.88, height: H * 0.88, borderRadius: H * 0.18, backgroundColor: '#f4fbff', borderWidth: 2.5, borderColor: '#7ab0d8', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.4, lineHeight: H * 0.48, color: '#5a9ad8' }}>◆</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: H * 0.6, justifyContent: 'center' }}>
          {RENK.map((r, i) => (
            <View key={i} style={{ width: H * 0.13, height: H * 0.13, margin: 1, borderRadius: H, backgroundColor: b & (1 << i) ? r : 'transparent', borderWidth: 1.5, borderColor: r }} />
          ))}
        </View>
      </View>
    );
  }
  if (p.tur === T.DONDURMA) {
    const d = e.slice(2);
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'flex-end' }}>
        {d.split('').reverse().map((x, i) => (
          <View key={i} style={{ position: 'absolute', bottom: H * (0.34 + i * 0.17), width: H * 0.44, height: H * 0.3, borderRadius: H, backgroundColor: RENK[Number(x)], borderWidth: 1.5, borderColor: '#fff' }} />
        ))}
        <View style={{ width: 0, height: 0, borderLeftWidth: H * 0.2, borderRightWidth: H * 0.2, borderTopWidth: H * 0.38, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: '#d8a05a', marginBottom: H * 0.02 }} />
      </View>
    );
  }
  if (p.tur === T.ROBOT) {
    const y = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Emoji H={H} e="🤖" zemin="#dde6ee" kenar="#5a6a7a" />
        <Text style={{ position: 'absolute', right: 0, bottom: -2, fontWeight: '900', fontSize: H * 0.3, color: '#2a6ad8' }}>{['↑', '→', '↓', '←'][y]}</Text>
      </View>
    );
  }
  if (p.tur === T.YUMAK) return <Emoji H={H} e="🧶" zemin="#fde4f0" kenar="#c84a8a" />;
  if (p.tur === T.SAATBOMBA) {
    const n = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Emoji H={H} e="💣" zemin={n <= 2 ? '#ffd0c8' : '#e8e8ee'} kenar={n <= 2 ? '#e0402a' : '#3a3a4a'} />
        <Text style={{ position: 'absolute', right: 1, bottom: -1, fontFamily: OYUN_YAZI, fontSize: H * 0.28, color: n <= 2 ? '#e0402a' : '#222', textShadowColor: '#fff', textShadowRadius: 3, padding: 5, margin: -5 }}>{n}</Text>
      </View>
    );
  }
  if (p.tur === T.YAPBOZ) {
    const h = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Emoji H={H} e="🧩" boy={0.56} />
        <Text style={{ position: 'absolute', right: 1, bottom: -1, fontFamily: OYUN_YAZI, fontSize: H * 0.26, color: '#2a8a4a', textShadowColor: '#fff', textShadowRadius: 3, padding: 5, margin: -5 }}>{h + 1}</Text>
      </View>
    );
  }
  if (p.tur === T.MUM) return <Emoji H={H} e={e === 'mm1' ? '🕯️' : '🕯'} zemin={e === 'mm1' ? '#fff0a0' : '#5a5a6a'} kenar={e === 'mm1' ? '#e0a030' : '#2a2a3a'} />;
  if (p.tur === T.BILARDO)
    return (
      <View style={{ width: H * 0.8, height: H * 0.8, borderRadius: H, backgroundColor: '#1a1a1a', borderWidth: 2, borderColor: '#000', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: H * 0.38, height: H * 0.38, borderRadius: H, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: OYUN_YAZI, fontSize: H * 0.24, color: '#111' }}>8</Text>
        </View>
      </View>
    );
  if (p.tur === T.RKAPI) {
    const tur = Number(e.slice(2, e.indexOf('_'))) || 0;
    const n = Number(e.slice(e.indexOf('_') + 1)) || 0;
    return (
      <View style={{ width: H * 0.9, height: H * 0.9, borderRadius: H * 0.12, backgroundColor: RENK[tur], borderWidth: 3, borderColor: '#5a3a1a', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.3 }}>🚪</Text>
        <Text style={{ fontFamily: OYUN_YAZI, fontSize: H * 0.26, color: '#fff', textShadowColor: '#000', textShadowRadius: 3, padding: 5, margin: -5 }}>{n}</Text>
      </View>
    );
  }
  if (p.tur === T.CAMUR)
    return (
      <View style={{ width: H * 0.86, height: H * 0.86, borderRadius: H * 0.3, backgroundColor: '#6a4a2a', borderWidth: 2.5, borderColor: '#3a2410', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', left: H * 0.18, top: H * 0.22, width: H * 0.22, height: H * 0.14, borderRadius: H, backgroundColor: '#8a6a40' }} />
        <View style={{ position: 'absolute', right: H * 0.16, bottom: H * 0.2, width: H * 0.26, height: H * 0.14, borderRadius: H, backgroundColor: '#8a6a40' }} />
      </View>
    );
  if (p.tur === T.TAVUK) return <Emoji H={H} e="🐔" zemin="#fff6dc" kenar="#d88a2a" />;
  if (p.tur === T.KILIT) return <Emoji H={H} e="🔒" zemin="#e6e6ee" kenar="#6a6a7a" />;
  if (p.tur === T.SAKSAGAN) {
    const n = Number(e.slice(3)) || 0;
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Emoji H={H} e="🐦‍⬛" zemin="#e8eef6" kenar="#2a3a5a" />
        {n ? <Text style={{ position: 'absolute', right: 1, bottom: 0, fontFamily: OYUN_YAZI, fontSize: H * 0.24, color: '#e0402a', textShadowColor: '#fff', textShadowRadius: 3, padding: 5, margin: -5 }}>{n}</Text> : null}
      </View>
    );
  }
  if (p.tur === T.MISIR) {
    const n = Number(e.slice(2)) || 0;
    return <Emoji H={H} e="🌽" zemin={['#fff6c8', '#ffd28a', '#ff8a5a'][n]} kenar={['#d8b020', '#e8801a', '#e0402a'][n]} />;
  }
  if (p.tur === T.BASINC) return <Emoji H={H} e="🔘" zemin="#d8d2c4" kenar="#7a7060" />;
  if (p.tur === T.POMPA) return <Emoji H={H} e="🚰" zemin="#d6ecff" kenar="#3a7ac8" />;
  if (p.tur === T.TIRTIL) return e === 'tr1' ? <Emoji H={H} e="🥚" boy={0.5} zemin="#f2ead2" kenar="#b89a5a" /> : <Emoji H={H} e="🐛" zemin="#e2f5d0" kenar="#6aa83a" />;
  if (p.tur === T.KARINCA) return <Emoji H={H} e="🐜" zemin="#f3e4cc" kenar="#8a5a2a" />;
  if (p.tur === T.KOMUR)
    return (
      <View style={{ width: H * 0.86, height: H * 0.86, borderRadius: H * 0.2, backgroundColor: '#2e2e34', borderWidth: 2.5, borderColor: '#111', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', left: H * 0.15, top: H * 0.2, width: H * 0.2, height: H * 0.12, borderRadius: H, backgroundColor: '#55555f' }} />
        {p.kat < 2 ? <View style={{ position: 'absolute', left: H * 0.2, top: H * 0.45, width: H * 0.45, height: 3, backgroundColor: '#ff8a3d', transform: [{ rotate: '-25deg' }] }} /> : null}
        <Text style={{ position: 'absolute', right: 3, bottom: 1, color: '#fff', fontFamily: OYUN_YAZI, fontSize: H * 0.24 }}>{p.kat}</Text>
      </View>
    );
  if (p.tur === T.PARATONER) {
    const n = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H * 0.86, height: H * 0.86, borderRadius: H * 0.2, backgroundColor: n ? '#fff3a8' : '#e2e6ee', borderWidth: 2.5, borderColor: '#7a8aa8', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.48 }}>⚡</Text>
        <Text style={{ position: 'absolute', right: 3, bottom: 1, fontFamily: OYUN_YAZI, fontSize: H * 0.22, color: '#3a4a6a' }}>{n}/3</Text>
      </View>
    );
  }
  if (p.tur === T.AYI) return <Emoji H={H} e="🐻" zemin="#f0dcc0" kenar="#8a5a2a" />;
  if (p.tur === T.KART) {
    const resim = Number(e.slice(2, e.indexOf('_'))) || 0;
    const acik = Number(e.slice(e.indexOf('_') + 1)) || 0;
    return acik ? <Emoji H={H} e={KART_E[resim]} boy={0.52} zemin="#ffffff" kenar="#e0a02e" /> : (
      <View style={{ width: H * 0.82, height: H * 0.86, borderRadius: H * 0.14, backgroundColor: '#4a6ad8', borderWidth: 3, borderColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.36, color: '#ffffff', fontWeight: '900' }}>?</Text>
      </View>
    );
  }
  if (p.tur === T.HAYVAN) {
    const tur = Number(e.slice(2, e.indexOf('_'))) || 0;
    const n = Number(e.slice(e.indexOf('_') + 1)) || 0;
    return (
      <View style={{ width: H * 0.88, height: H * 0.88, borderRadius: H * 0.22, backgroundColor: '#fff6e0', borderWidth: 3, borderColor: RENK[tur], alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.5 }}>{HAYVAN_E[tur]}</Text>
        <View style={{ position: 'absolute', bottom: 1, right: 1, width: H * 0.26, height: H * 0.26, borderRadius: H, backgroundColor: RENK[tur] }} />
        <Text style={{ position: 'absolute', top: 0, left: 3, fontSize: H * 0.2, fontFamily: OYUN_YAZI, color: '#5a3a1a' }}>{n}/2</Text>
      </View>
    );
  }
  if (p.tur === T.FISEK) return <Emoji H={H} e="🎆" zemin="#2a2450" kenar="#ffd84a" />;
  if (p.tur === T.LABUT) return <Emoji H={H} e="🎳" boy={0.56} zemin="#ffffff" kenar="#c8401a" />;
  if (p.tur === T.TOP) return <Emoji H={H} e="🎱" zemin="#e8eef8" kenar="#2a3a6a" />;
  if (p.tur === T.ORUMCEK) return <Emoji H={H} e="🕷️" zemin="#e8e4f0" kenar="#5a4a7a" />;
  if (p.tur === T.EJDERHA) return <Emoji H={H} e="🐉" zemin="#fbe0d0" kenar="#d0502a" />;
  if (p.tur === T.FIDAN) {
    const n = Number(e.slice(2)) || 0;
    return <Emoji H={H} e={['🌱', '🌿', '🪴', '🌳'][n]} boy={0.5 + n * 0.06} zemin="#e4f4d4" kenar="#5a9a3a" />;
  }
  if (p.tur === T.FIRILDAK) {
    const y = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H * 0.88, height: H * 0.88, borderRadius: H, backgroundColor: '#fff4e0', borderWidth: 2.5, borderColor: '#e08a2e', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.4 }}>🌀</Text>
        <Text style={{ position: 'absolute', fontSize: H * 0.34, fontWeight: '900', color: '#c8401a', transform: [{ rotate: `${y * 90}deg` }, { translateY: -H * 0.28 }] }}>▲</Text>
      </View>
    );
  }
  if (p.tur === T.BORU) {
    const yatay = e === 'bry';
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: yatay ? H : H * 0.42, height: yatay ? H * 0.42 : H, backgroundColor: '#8fa4b8', borderColor: '#4a5a6a', borderTopWidth: yatay ? 3 : 0, borderBottomWidth: yatay ? 3 : 0, borderLeftWidth: yatay ? 0 : 3, borderRightWidth: yatay ? 0 : 3 }} />
        <View style={{ position: 'absolute', width: H * 0.5, height: H * 0.5, borderRadius: H * 0.1, backgroundColor: '#6a8296', borderWidth: 2, borderColor: '#3a4a5a' }} />
      </View>
    );
  }
  if (p.tur === T.MIKNATIS) {
    const tur = Number(e.slice(2, e.indexOf('_'))) || 0;
    const n = Number(e.slice(e.indexOf('_') + 1)) || 0;
    return (
      <View style={{ width: H * 0.88, height: H * 0.88, borderRadius: H * 0.22, backgroundColor: '#f4f4f6', borderWidth: 3, borderColor: RENK[tur], alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: H * 0.48 }}>🧲</Text>
        <View style={{ position: 'absolute', bottom: 2, minWidth: H * 0.4, paddingHorizontal: 3, borderRadius: H, backgroundColor: RENK[tur] }}>
          <Text style={{ color: '#fff', fontFamily: OYUN_YAZI, fontSize: H * 0.2, textAlign: 'center' }}>{n}/5</Text>
        </View>
      </View>
    );
  }
  if (p.tur === T.KAZAN) {
    const n = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H * 0.88, height: H * 0.88, alignItems: 'center', justifyContent: 'flex-end' }}>
        <View style={{ width: H * 0.82, height: H * 0.6, borderBottomLeftRadius: H * 0.4, borderBottomRightRadius: H * 0.4, borderTopLeftRadius: H * 0.08, borderTopRightRadius: H * 0.08, backgroundColor: '#6b4fa8', borderWidth: 2.5, borderColor: '#3a2a66', overflow: 'hidden', justifyContent: 'flex-end' }}>
          <View style={{ height: `${(n / 4) * 100}%`, backgroundColor: '#7cf08a' }} />
        </View>
        <Text style={{ position: 'absolute', bottom: H * 0.12, fontSize: H * 0.24, fontFamily: OYUN_YAZI, color: '#ffffff', textShadowColor: '#000', textShadowRadius: 3, padding: 5, margin: -5 }}>{n}/4</Text>
        <Text style={{ position: 'absolute', top: -H * 0.04, fontSize: H * 0.26 }}>✨</Text>
      </View>
    );
  }
  if (p.tur === T.BOYA) {
    const r = RENK[Number(e.slice(2)) || 0];
    return (
      <View style={{ width: H * 0.8, height: H * 0.8, alignItems: 'center', justifyContent: 'flex-end' }}>
        <View style={{ width: H * 0.62, height: H * 0.56, borderBottomLeftRadius: H * 0.12, borderBottomRightRadius: H * 0.12, backgroundColor: '#d9dee6', borderWidth: 2.5, borderColor: '#6b7480', overflow: 'hidden' }}>
          <View style={{ height: '34%', backgroundColor: r }} />
        </View>
        <View style={{ position: 'absolute', top: H * 0.04, width: H * 0.5, height: H * 0.3, borderTopLeftRadius: H * 0.3, borderTopRightRadius: H * 0.3, borderWidth: 2.5, borderBottomWidth: 0, borderColor: '#6b7480' }} />
        <View style={{ position: 'absolute', bottom: H * 0.36, left: H * 0.48, width: H * 0.14, height: H * 0.28, borderRadius: H * 0.07, backgroundColor: r }} />
      </View>
    );
  }
  if (p.tur === T.AYNA_T) {
    const a = e === 'ayA' ? '-45deg' : '45deg';
    return (
      <View style={{ width: H * 0.86, height: H * 0.86, borderRadius: H * 0.2, backgroundColor: '#e9eef6', borderWidth: 2.5, borderColor: '#7a8aa8', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: H * 0.92, height: H * 0.16, borderRadius: H * 0.05, backgroundColor: '#bfe8ff', borderWidth: 2, borderColor: '#4a6a90', transform: [{ rotate: a }] }} />
      </View>
    );
  }
  return null;
}

// Resimli nesne taşları (prizma, dondurma ve ayna dahil); resmi olmayanlar null döner, kodla çizilir
function resimliParca(p, H, e) {
  const T = YENI_TUR;
  const sayi = (k) => Number(e.slice(k)) || 0;
  const ikili = () => [Number(e.slice(2, e.indexOf('_'))) || 0, Number(e.slice(e.indexOf('_') + 1)) || 0];
  const tek = { [T.CAN]: 'can', [T.SALYANGOZ]: 'salyangoz', [T.SINCAP]: 'sincap', [T.FINDIK]: 'findik', [T.VAGON]: 'vagon', [T.KAVANOZ]: 'kavanoz', [T.SAPKA]: 'sapka', [T.YUMAK]: 'yumak', [T.TAVUK]: 'tavuk', [T.KILIT]: 'asmaKilit', [T.BASINC]: 'basinc', [T.POMPA]: 'pompa', [T.KARINCA]: 'karinca', [T.AYI]: 'ayi', [T.FISEK]: 'fisek', [T.LABUT]: 'labut', [T.TOP]: 'top', [T.ORUMCEK]: 'orumcek', [T.EJDERHA]: 'ejderha', [T.BILARDO]: 'bilardo' };
  if (p.tur === T.PRIZMA) {
    const b = Number(e.slice(2)) || 0;
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', left: H * 0.05, top: H * 0.05, width: H * 0.9, height: H * 0.9, borderRadius: H * 0.22, backgroundColor: '#7d6aa6' }} />
        <Image source={ZEMIN_RESIM.kabartma} style={{ position: 'absolute', left: H * 0.05, top: H * 0.05, width: H * 0.9, height: H * 0.9 }} resizeMode="stretch" fadeDuration={0} />
        <Image source={NESNE_RESIM.prizma} style={{ position: 'absolute', top: -H * 0.04, width: H * 0.92, height: H * 0.72 }} resizeMode="contain" fadeDuration={0} />
        <View style={{ position: 'absolute', bottom: H * 0.06, flexDirection: 'row', flexWrap: 'wrap', width: H * 0.66, justifyContent: 'center' }}>
          {RENK.map((r, i) => (
            <View key={i} style={{ width: H * 0.13, height: H * 0.13, margin: 1, borderRadius: H, backgroundColor: b & (1 << i) ? r : 'rgba(255,255,255,0.75)', borderWidth: 1.5, borderColor: r }} />
          ))}
        </View>
      </View>
    );
  }
  if (p.tur === T.DONDURMA) {
    const d = e.slice(2);
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'flex-end' }}>
        <Image source={NESNE_RESIM.kulah} style={{ position: 'absolute', bottom: -H * 0.02, width: H * 0.56, height: H * 0.56 }} resizeMode="contain" fadeDuration={0} />
        {d.split('').reverse().map((x, i) => (
          <Image key={i} source={NESNE_RESIM['dondurma' + (Number(x) || 0)]} style={{ position: 'absolute', bottom: H * (0.3 + i * 0.16), width: H * 0.64, height: H * 0.64 * 0.8 }} resizeMode="contain" fadeDuration={0} />
        ))}
      </View>
    );
  }
  if (p.tur === T.AYNA_T)
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Image source={NESNE_RESIM.aynaCubuk} style={{ width: H * 0.98, height: H * 0.98 * 137 / 320, transform: [{ rotate: e === 'ayA' ? '-45deg' : '45deg' }] }} resizeMode="contain" fadeDuration={0} />
      </View>
    );
  if (tek[p.tur]) return <Nesne H={H} ad={tek[p.tur]} />;
  if (p.tur === T.HAYALET) return <Nesne H={H} ad="hayalet" stil={{ opacity: 0.85 }} />;
  if (p.tur === T.YILAN) return <Nesne H={H} ad={Number(e.slice(e.indexOf('_') + 1)) === 0 ? 'yilan' : 'yilan2'} boy={Number(e.slice(e.indexOf('_') + 1)) === 0 ? 0.92 : 0.8} />;
  if (p.tur === T.KAPALI) return <Nesne H={H} ad="cit" boy={1.04} />;
  if (p.tur === T.CAMUR) return <Nesne H={H} ad="camur" boy={0.86} />;
  if (p.tur === T.KOMUR)
    return (
      <View style={{ width: H, height: H }}>
        <Nesne H={H} ad={p.kat < 2 ? 'komur1' : 'komur'} boy={0.9} />
        <Rozet H={H} yazi={p.kat} renk="#2e2e34" />
      </View>
    );
  if (p.tur === T.BORU) return <Nesne H={H} ad="boru" boy={1.0} stil={e === 'bry' ? null : { transform: [{ rotate: '90deg' }] }} />;
  if (p.tur === T.KAZAN) {
    const n = sayi(2);
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Nesne H={H} ad="kazan" />
        {n ? <View style={{ position: 'absolute', top: H * 0.2, width: H * 0.62, height: H * 0.16, borderRadius: H, backgroundColor: '#7cf08a', opacity: 0.4 + n * 0.15 }} /> : null}
        <Rozet H={H} yazi={`${n}/4`} renk="#6b4fa8" />
      </View>
    );
  }
  if (p.tur === T.BOYA) {
    const r = RENK[sayi(2)];
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Nesne H={H} ad="kova" />
        <View style={{ position: 'absolute', top: H * 0.25 - H * 0.31, width: H * 0.62, height: H * 0.62, borderRadius: H * 0.31, backgroundColor: r, borderWidth: 2, borderColor: 'rgba(0,0,0,0.22)', transform: [{ scaleY: 0.3 }] }}>
          <View style={{ position: 'absolute', left: '16%', top: '22%', width: '34%', height: '30%', borderRadius: H, backgroundColor: 'rgba(255,255,255,0.55)' }} />
        </View>
      </View>
    );
  }
  if (p.tur === T.TIRTIL) return <Nesne H={H} ad={e === 'tr1' ? 'koza' : 'tirtil'} />;
  if (p.tur === T.AMPUL) return <Nesne H={H} ad={e.slice(e.indexOf('_') + 1) === '1' ? 'ampul1' : 'ampul0'} />;
  if (p.tur === T.MUM) return <Nesne H={H} ad={e === 'mm1' ? 'mum1' : 'mum0'} />;
  if (p.tur === T.FIDAN) return <Nesne H={H} ad={'fidan' + Math.min(3, sayi(2))} />;
  if (p.tur === T.KARADELIK) {
    const n = sayi(2) || 1;
    return (
      <View style={{ width: H, height: H }}>
        <Nesne H={H} ad="karadelik" boy={0.62 + n * 0.07} />
        <Rozet H={H} yazi={n} renk="#6a3ab8" />
      </View>
    );
  }
  if (p.tur === T.MATRUSKA) {
    const n = sayi(2) || 1;
    return (
      <View style={{ width: H, height: H }}>
        <Nesne H={H} ad="matruska" boy={0.56 + n * 0.12} />
        <Rozet H={H} yazi={n} renk="#c8282a" />
      </View>
    );
  }
  if (p.tur === T.ROBOT) {
    const y = sayi(2);
    return (
      <View style={{ width: H, height: H }}>
        <Nesne H={H} ad="robot" />
        <OkRozet H={H} y={y} stil={{ position: 'absolute', right: -H * 0.03, bottom: -H * 0.02 }} />
      </View>
    );
  }
  if (p.tur === T.SAATBOMBA) {
    const n = sayi(2);
    return (
      <View style={{ width: H, height: H }}>
        <Nesne H={H} ad="bomba" />
        <Rozet H={H} yazi={n} renk={n <= 2 ? '#e0402a' : '#3a3a4a'} zemin={n <= 2 ? '#ffe0d8' : '#fff6dc'} />
      </View>
    );
  }
  if (p.tur === T.YAPBOZ)
    return (
      <View style={{ width: H, height: H }}>
        <Nesne H={H} ad="yapboz" />
        <Rozet H={H} yazi={sayi(2) + 1} renk="#2a8a4a" />
      </View>
    );
  if (p.tur === T.SAKSAGAN) {
    const n = sayi(3);
    return (
      <View style={{ width: H, height: H }}>
        <Nesne H={H} ad="saksagan" />
        {n ? <Rozet H={H} yazi={n} renk="#e0402a" /> : null}
      </View>
    );
  }
  if (p.tur === T.MISIR) {
    const n = sayi(2);
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        {n ? <View style={{ position: 'absolute', width: H * 0.86, height: H * 0.86, borderRadius: H, backgroundColor: ['transparent', 'rgba(255,170,60,0.45)', 'rgba(255,90,40,0.55)'][n] }} /> : null}
        <Nesne H={H} ad="misir" />
      </View>
    );
  }
  if (p.tur === T.PARATONER) {
    const n = sayi(2);
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        {n ? <View style={{ position: 'absolute', width: H * 0.8, height: H * 0.8, borderRadius: H, backgroundColor: 'rgba(255,236,90,0.5)' }} /> : null}
        <Nesne H={H} ad="paratoner" />
        <Rozet H={H} yazi={`${n}/3`} renk="#3a4a6a" />
      </View>
    );
  }
  if (p.tur === T.RKAPI) {
    const [tur, n] = ikili();
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', width: H * 0.9, height: H * 0.9, borderRadius: H * 0.22, backgroundColor: RENK[tur], opacity: 0.9 }} />
        <Image source={ZEMIN_RESIM.kabartma} style={{ position: 'absolute', left: H * 0.05, top: H * 0.05, width: H * 0.9, height: H * 0.9 }} resizeMode="stretch" fadeDuration={0} />
        <Nesne H={H} ad="kapi" boy={0.78} />
        <Rozet H={H} yazi={n} renk={RENK[tur]} />
      </View>
    );
  }
  if (p.tur === T.MIKNATIS) {
    const [tur, n] = ikili();
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <RenkHalka H={H} tur={tur} />
        <Nesne H={H} ad="miknatis" boy={0.66} />
        <Rozet H={H} yazi={`${n}/5`} renk={RENK[tur]} />
      </View>
    );
  }
  if (p.tur === T.KART) {
    const [resim, acik] = ikili();
    return acik ? (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', width: H * 0.74, height: H * 0.9, borderRadius: H * 0.12, backgroundColor: '#fffdf4', borderWidth: 2.5, borderColor: '#e0a02e' }} />
        <Nesne H={H} ad={'kt' + resim} boy={0.62} />
      </View>
    ) : (
      <Nesne H={H} ad="kart" />
    );
  }
  if (p.tur === T.HAYVAN) {
    const [tur, n] = ikili();
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <RenkHalka H={H} tur={tur} />
        <Nesne H={H} ad={'hy' + tur} boy={0.7} />
        <Rozet H={H} yazi={`${n}/2`} renk={RENK[tur]} />
      </View>
    );
  }
  if (p.tur === T.FIRILDAK) {
    const y = sayi(2);
    return (
      <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
        <Nesne H={H} ad="firildak" />
        <OkRozet H={H} y={y} stil={{ position: 'absolute', left: H * (0.29 + [0, 0.29, 0, -0.29][y]), top: H * (0.29 + [-0.29, 0, 0.29, 0][y]) }} />
      </View>
    );
  }
  return null;
}

// Meyvenin üstündeki yeni örtüler: kristal, kurdele, lav, taş, görünür hayalet
function Ortu({ H, ad, boy = 1, opak = 1, yer }) {
  return (
    <View pointerEvents="none" style={{ ...TAM2, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={NESNE_RESIM[ad]} style={[{ width: H * boy, height: H * boy, opacity: opak }, yer && { position: 'absolute', ...yer }]} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
export function EkKatman({ p, H }) {
  const e = p.ek || '';
  if (RESIMLI_NESNE) {
    if (e === 'kpk') return <Ortu H={H} ad="kopuk" boy={1.02} />;
    // İki zincir, meyvenin yüzü arada açık kalsın (tek zincir gözlerin üstünden geçiyordu)
    if (e.startsWith('zn')) return <>{[-0.3, 0.3].map((y) => <Ortu key={y} H={H} ad="zincir" boy={1.1} yer={{ left: -H * 0.05, top: H * (y - 0.05) }} />)}</>;
    if (e.startsWith('kd')) return <Ortu H={H} ad="kurdele" boy={0.46} yer={{ right: -H * 0.04, top: -H * 0.04 }} />;
    if (e === 'su') return <View pointerEvents="none" style={TAM2}><Image source={ZEMIN_RESIM.su} style={{ width: H, height: H, opacity: 0.45 }} resizeMode="stretch" fadeDuration={0} /></View>;
    if (e === 'lav') return <Ortu H={H} ad="lavKare" boy={0.98} opak={0.8} />;
    if (e === 'tas') return <Ortu H={H} ad="tasBlok" boy={0.98} />;
    if (e === 'ag') return <Ortu H={H} ad="ag" boy={1.04} opak={0.92} />;
    if (e === 'blk') return <Ortu H={H} ad="balik" boy={0.56} yer={{ right: -H * 0.04, bottom: -H * 0.02 }} />;
    if (e === 'ab') return <Ortu H={H} ad="atesb" boy={0.44} yer={{ left: -H * 0.04, top: -H * 0.04 }} />;
    if (e === 'kos') return <Ortu H={H} ad="kostebek" boy={0.72} yer={{ bottom: -H * 0.06 }} />;
    if (e === 'ip') return <Ortu H={H} ad="yun" boy={0.98} opak={0.78} />;
    if (/^kr\d/.test(e)) return <Ortu H={H} ad={'kkapak' + (Number(e.slice(2)) || 0)} boy={1.02} />;
    if (e === 'hy1') return <Ortu H={H} ad="hayalet" boy={0.4} opak={0.85} yer={{ left: -H * 0.02, top: -H * 0.02 }} />;
  }
  if (e === 'ip')
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', width: H * 0.95, height: 4, backgroundColor: '#d84a8a', transform: [{ rotate: '35deg' }] }} />
        <View style={{ position: 'absolute', width: H * 0.95, height: 4, backgroundColor: '#d84a8a', transform: [{ rotate: '-35deg' }] }} />
      </View>
    );
  if (e === 'kpk')
    return (
      <View pointerEvents="none" style={{ ...TAM2 }}>
        {[[0.08, 0.1, 0.3], [0.6, 0.06, 0.26], [0.1, 0.62, 0.24], [0.62, 0.6, 0.3]].map(([x, y, b], i) => (
          <View key={i} style={{ position: 'absolute', left: H * x, top: H * y, width: H * b, height: H * b, borderRadius: H, backgroundColor: 'rgba(255,255,255,0.7)', borderWidth: 1.5, borderColor: 'rgba(120,190,255,0.9)' }} />
        ))}
      </View>
    );
  if (e.startsWith('zn'))
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', width: H * 1.0, height: 5, backgroundColor: '#7a7a88', borderRadius: 2 }} />
        <Text style={{ fontSize: H * 0.34 }}>⛓️</Text>
      </View>
    );
  if (/^kr\d/.test(e)) {
    const r = RENK[Number(e.slice(2)) || 0];
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: H * 0.74, height: H * 0.74, borderRadius: H * 0.12, backgroundColor: r, opacity: 0.42, borderWidth: 3, borderColor: r, transform: [{ rotate: '45deg' }] }} />
        <View style={{ position: 'absolute', width: H * 0.74, height: H * 0.74, borderRadius: H * 0.12, borderWidth: 2, borderColor: 'rgba(255,255,255,0.9)', transform: [{ rotate: '45deg' }] }} />
        <View style={{ position: 'absolute', left: H * 0.3, top: H * 0.18, width: H * 0.12, height: H * 0.12, borderRadius: H, backgroundColor: 'rgba(255,255,255,0.85)' }} />
      </View>
    );
  }
  if (e.startsWith('kd')) {
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'flex-end' }}>
        <Text style={{ fontSize: H * 0.34, lineHeight: H * 0.4, marginRight: H * 0.02 }}>🎀</Text>
      </View>
    );
  }
  if (e === 'lav')
    return (
      <View pointerEvents="none" style={{ ...TAM2, borderRadius: H * 0.22, backgroundColor: 'rgba(255,80,0,0.55)', borderWidth: 3, borderColor: '#ff3d00', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: H * 0.1, top: H * 0.55, width: H * 0.4, height: H * 0.18, borderRadius: H, backgroundColor: 'rgba(255,220,0,0.8)' }} />
        <View style={{ position: 'absolute', right: H * 0.08, top: H * 0.2, width: H * 0.24, height: H * 0.14, borderRadius: H, backgroundColor: 'rgba(255,220,0,0.8)' }} />
      </View>
    );
  if (e === 'tas')
    return (
      <View pointerEvents="none" style={{ ...TAM2, borderRadius: H * 0.22, backgroundColor: 'rgba(90,90,100,0.72)', borderWidth: 3, borderColor: '#3c3c44' }}>
        <View style={{ position: 'absolute', left: H * 0.2, top: H * 0.3, width: H * 0.4, height: 2, backgroundColor: '#222', transform: [{ rotate: '30deg' }] }} />
        <View style={{ position: 'absolute', left: H * 0.4, top: H * 0.55, width: H * 0.3, height: 2, backgroundColor: '#222', transform: [{ rotate: '-20deg' }] }} />
      </View>
    );
  if (e === 'su')
    return (
      <View pointerEvents="none" style={{ ...TAM2, borderRadius: H * 0.12, backgroundColor: 'rgba(60,140,230,0.48)', borderTopWidth: 3, borderColor: 'rgba(200,235,255,0.95)' }}>
      </View>
    );
  if (e === 'ag')
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: H * 0.2 }}>
        <Text style={{ fontSize: H * 0.7, opacity: 0.85 }}>🕸️</Text>
      </View>
    );
  if (e === 'blk')
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'flex-end', justifyContent: 'flex-end' }}>
        <Text style={{ fontSize: H * 0.42, marginRight: -2, marginBottom: -4 }}>🐟</Text>
      </View>
    );
  if (e === 'ab')
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'flex-start' }}>
        <Text style={{ fontSize: H * 0.3, textShadowColor: '#fff36a', textShadowRadius: 8 }}>✨</Text>
      </View>
    );
  if (e === 'kos')
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'center', justifyContent: 'flex-end' }}>
        <View style={{ width: H * 0.62, height: H * 0.44, borderTopLeftRadius: H * 0.3, borderTopRightRadius: H * 0.3, backgroundColor: '#8a5a3a', borderWidth: 2, borderColor: '#4a2a1a', alignItems: 'center' }}>
          <Text style={{ fontSize: H * 0.3, marginTop: H * 0.02 }}>👀</Text>
        </View>
      </View>
    );
  if (e === 'hy1')
    return (
      <View pointerEvents="none" style={{ ...TAM2, alignItems: 'flex-start' }}>
        <Text style={{ fontSize: H * 0.3, lineHeight: H * 0.36, marginLeft: H * 0.02 }}>👻</Text>
      </View>
    );
  return null;
}

// 2x2 dev meyve (sol üst köşe r, c); kat azaldıkça çatlaklar
export function DevMeyve({ r, c, H, resim, kat, enCok = 4 }) {
  const b = H * 2;
  const catlak = enCok - kat;
  if (RESIMLI_NESNE)
    return (
      <View pointerEvents="none" style={{ position: 'absolute', left: c * H, top: r * H, width: b, height: b, alignItems: 'center', justifyContent: 'center' }}>
        <Image source={NESNE_RESIM.devCerceve} style={{ position: 'absolute', width: b * 1.02, height: b * 1.02 }} resizeMode="contain" fadeDuration={0} />
        <Image source={resim} style={{ width: b * 0.8, height: b * 0.8 }} resizeMode="contain" />
        {catlak > 0 && <Image source={NESNE_RESIM['catlak' + Math.min(3, catlak)]} style={{ position: 'absolute', width: b * 0.62, height: b * 0.62, opacity: 0.9 }} resizeMode="contain" fadeDuration={0} />}
        <View style={{ position: 'absolute', right: b * 0.04, bottom: b * 0.04, minWidth: H * 0.42, height: H * 0.42, borderRadius: H, backgroundColor: '#fff6dc', borderWidth: 2, borderColor: '#d4a017', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#5a2c0c', fontFamily: OYUN_YAZI, fontSize: H * 0.26 }}>{kat}</Text>
        </View>
      </View>
    );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H, top: r * H, width: b, height: b, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: b * 0.96, height: b * 0.96, borderRadius: b * 0.2, backgroundColor: 'rgba(255,240,200,0.55)', borderWidth: 3, borderColor: '#d4a017' }} />
      <Image source={resim} style={{ width: b * 0.92, height: b * 0.92 }} resizeMode="contain" />
      {[[0.3, 0.3, 40], [0.55, 0.45, -30], [0.35, 0.62, 15]].slice(0, catlak).map(([x, y, a], i) => (
        <View key={i} style={{ position: 'absolute', left: b * x, top: b * y, width: b * 0.28, height: 3, backgroundColor: '#3a2a1a', transform: [{ rotate: `${a}deg` }] }} />
      ))}
      <View style={{ position: 'absolute', right: 4, bottom: 4, minWidth: H * 0.42, height: H * 0.42, borderRadius: H, backgroundColor: '#d4a017', borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff', fontFamily: OYUN_YAZI, fontSize: H * 0.26 }}>{kat}</Text>
      </View>
    </View>
  );
}

// Kuru toprak (zemin) ve yıldız tozu (zemin)
export function KuruZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="kuru" />;
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, backgroundColor: '#c49a6c', borderWidth: 2, borderColor: '#8a6038', overflow: 'hidden' }}>
      {[[0.15, 0.3, 30], [0.45, 0.6, -25], [0.6, 0.2, 60]].map(([x, y, a], i) => (
        <View key={i} style={{ position: 'absolute', left: b * x, top: b * y, width: b * 0.35, height: 2, backgroundColor: '#6e4a28', transform: [{ rotate: `${a}deg` }] }} />
      ))}
    </View>
  );
}
export function TozZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="toz" opak={0.92} />;
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, backgroundColor: 'rgba(120,100,220,0.35)', borderWidth: 2, borderColor: 'rgba(200,180,255,0.9)' }}>
      <Text style={{ position: 'absolute', right: 2, bottom: 0, fontSize: H * 0.28 }}>✨</Text>
    </View>
  );
}

// Yağmur bulutları: tahtanın üst kenarında, bulutlu sütunların üstünde
export function BulutSerit({ sutunlar, H }) {
  return (
    <>
      {sutunlar.map((c) => (
        <View key={c} pointerEvents="none" style={{ position: 'absolute', left: c * H + 2, top: 0, width: H - 4, height: H * 8, borderRadius: H * 0.2, backgroundColor: 'rgba(90,150,230,0.26)' }}>
        </View>
      ))}
    </>
  );
}

// Işık kulesinin ışın yolu (hücre listesi)
export function IsikHatti({ yol, H }) {
  if (RESIMLI_NESNE) return yol.map(([r, c], i) => <Image key={i} source={ZEMIN_RESIM.isikKare} resizeMode="stretch" fadeDuration={0} style={{ position: 'absolute', left: c * H + 1, top: r * H + 1, width: H - 2, height: H - 2 }} />);
  return yol.map(([r, c], i) => (
    <View key={i} pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: H - 3, height: H - 3, borderRadius: H * 0.22, backgroundColor: 'rgba(255,226,70,0.16)', borderWidth: 3, borderColor: 'rgba(255,196,0,0.85)' }} />
  ));
}
// Tahtanın kenarında duran büyük parça (ışık kulesi, istasyon, karınca yuvası): meyvelerin önünde, çerçeveye taşar
export function KenarNesne({ ad, r, sag, H }) {
  return <Image source={NESNE_RESIM[ad]} resizeMode="contain" fadeDuration={0} style={{ position: 'absolute', left: sag ? H * 7.58 : -H * 0.2, top: r * H - H * 0.12, width: H * 0.62, height: H * 0.62 }} />;
}

// Tren rayı (vagonların gittiği satır) ve istasyon
export function Ray({ satir, H }) {
  if (RESIMLI_NESNE)
    return (
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: satir * H + H * 0.6, width: H * 8, height: H * 0.4, flexDirection: 'row' }}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Image key={i} source={ZEMIN_RESIM.ray} style={{ width: H + 0.5, marginRight: -0.5, height: H * 0.4 }} resizeMode="stretch" fadeDuration={0} />)}
      </View>
    );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: satir * H + H * 0.78, width: H * 8, height: H * 0.16 }}>
      {Array.from({ length: 24 }, (_, i) => <View key={i} style={{ position: 'absolute', left: (i + 0.5) * (H / 3) - 2.5, top: -2, width: 5, height: H * 0.16 + 4, borderRadius: 2, backgroundColor: '#9a6a3a' }} />)}
      <View style={{ ...TAM2, borderTopWidth: 3, borderBottomWidth: 3, borderColor: '#7f8893' }} />
    </View>
  );
}

// Terazi: tahtanın ortasında çizgi
export function TeraziCizgi({ H }) {
  return <View pointerEvents="none" style={{ position: 'absolute', left: H * 4 - 3, top: 2, width: 6, height: H * 8 - 4, backgroundColor: '#ffe08a', borderRadius: 3, borderWidth: 1.5, borderColor: '#c08a1e' }} />;
}

// Şelale taşı (zemin, 1-2 kat) ve mozaik karo (zemin, renkli)
export function KayaZemin({ H, r, c, kat }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad={kat >= 2 ? 'kaya2' : 'kaya1'} />;
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.18, backgroundColor: kat >= 2 ? '#7c7f88' : '#a3a7b0', borderWidth: 2, borderColor: '#4c4f58' }}>
      <View style={{ position: 'absolute', left: b * 0.15, top: b * 0.55, width: b * 0.4, height: 2, backgroundColor: '#3a3c44', transform: [{ rotate: '20deg' }] }} />
      {kat >= 2 ? <View style={{ position: 'absolute', left: b * 0.5, top: b * 0.25, width: b * 0.35, height: 2, backgroundColor: '#3a3c44', transform: [{ rotate: '-30deg' }] }} /> : null}
    </View>
  );
}
export function MozaikZemin({ H, r, c, tur }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="mozaik" renk={RENK[tur]} />;
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.1, backgroundColor: '#f4efe4', borderWidth: 4, borderColor: RENK[tur] }}>
      <View style={{ position: 'absolute', left: b * 0.38, top: b * 0.38, width: b * 0.16, height: b * 0.16, backgroundColor: RENK[tur], transform: [{ rotate: '45deg' }] }} />
    </View>
  );
}
// Karınca yolu (hücre listesi; son hücre yuva) ve şelale sütunları
export function KarincaYolu({ yol, H }) {
  if (RESIMLI_NESNE) return <>{yol.map(([r, c], i) => <ZeminResim key={i} H={H} r={r} c={c} ad="toprak" opak={0.8} />)}</>;
  return (
    <>
      {yol.map(([r, c], i) => (
        <View key={i} pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: H - 3, height: H - 3, borderRadius: H * 0.2, backgroundColor: 'rgba(170,120,60,0.42)', borderWidth: 2, borderColor: 'rgba(120,80,30,0.6)' }} />
      ))}
    </>
  );
}
export function SelaleSerit({ selale, H }) {
  return (
    <>
      {selale.map(([c, tur]) => (
        <View key={c} pointerEvents="none" style={{ position: 'absolute', left: c * H + 3, top: 0, width: H - 6, height: H * 8, borderRadius: H * 0.2, backgroundColor: 'rgba(120,200,255,0.32)', borderLeftWidth: 3, borderRightWidth: 3, borderColor: RENK[tur], overflow: 'hidden' }}>
          {RESIMLI_NESNE && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Image key={i} source={ZEMIN_RESIM.su} style={{ position: 'absolute', left: -H * 0.12, top: i * H - H * 0.1, width: H * 1.2, height: H * 1.2, opacity: 0.5 }} resizeMode="stretch" fadeDuration={0} />)}
        </View>
      ))}
    </>
  );
}

// Nota karosu (1-4), köstebek yuvası, güneş / ay çiçeği (açıkken parlak)
export function NotaZemin({ H, r, c, k }) {
  if (RESIMLI_NESNE)
    return (
      <ZeminResim H={H} r={r} c={c} ad="nota">
        <Text style={{ position: 'absolute', left: H * 0.08, top: H * 0.02, fontSize: H * 0.28, fontFamily: OYUN_YAZI, color: '#5a3ab8' }}>{k}</Text>
      </ZeminResim>
    );
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.18, backgroundColor: '#e6dcff', borderWidth: 3, borderColor: '#7a5ad8' }}>
      <Text style={{ position: 'absolute', left: 3, top: 0, fontSize: H * 0.26, fontFamily: OYUN_YAZI, color: '#5a3ab8' }}>{k}</Text>
      <Text style={{ position: 'absolute', right: 3, bottom: 0, fontSize: H * 0.26, color: '#5a3ab8' }}>♪</Text>
    </View>
  );
}
export function YuvaZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="yuva" />;
  return <View pointerEvents="none" style={{ position: 'absolute', left: c * H + H * 0.1, top: r * H + H * 0.55, width: H * 0.8, height: H * 0.38, borderRadius: H, backgroundColor: '#6a4a2a', borderWidth: 2, borderColor: '#3a2410' }} />;
}
export function GunAyZemin({ H, r, c, gunes, acik }) {
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, backgroundColor: gunes ? 'rgba(255,214,60,0.45)' : 'rgba(90,100,200,0.45)', borderWidth: 3, borderColor: gunes ? '#f0a000' : '#4a4ab0', opacity: acik ? 1 : 0.4 }}>
      <Image source={gunes ? NESNE_RESIM.gunes : NESNE_RESIM.ay} resizeMode="contain" fadeDuration={0} style={{ position: 'absolute', right: 1, top: 1, width: H * 0.34, height: H * 0.34 }} />
    </View>
  );
}

// Meyvenin üstünde köşe rozetleri: nota numarası, güneş / ay
// resim: yazı yerine küçük resim (kuyruklu yıldız, kum saati, güneş, ay); ok: yön (0 yukarı, saat yönünde)
export function ZeminRozet({ H, r, c, yazi, renk, soluk, resim, ok }) {
  if (ok != null) return <OkRozet H={H} y={ok} stil={{ position: 'absolute', left: c * H - H * 0.02, top: r * H - H * 0.02 }} />;
  if (resim) return <Image source={NESNE_RESIM[resim] || resim} resizeMode="contain" fadeDuration={0} style={{ position: 'absolute', left: c * H, top: r * H, width: H * 0.42, height: H * 0.42, opacity: soluk ? 0.45 : 1 }} />;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1, top: r * H + 1, minWidth: H * 0.34, height: H * 0.34, paddingHorizontal: 2, borderRadius: H, backgroundColor: renk, opacity: soluk ? 0.45 : 1, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#fff' }}>
      <Text style={{ color: '#fff', fontFamily: OYUN_YAZI, fontSize: H * 0.2 }}>{yazi}</Text>
    </View>
  );
}
function OkRozet({ H, y, stil }) {
  return <Image source={OK_RESIM} resizeMode="contain" fadeDuration={0} style={[{ width: H * 0.42, height: H * 0.42 }, stil, { transform: [{ rotate: `${90 + y * 90}deg` }] }]} />;
}

// Reçel ve yankı (zemin), buz pisti, olta sütunu, karanlık örtü
export function RecelZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="recel" opak={0.9} />;
  const b = H - 3;
  return <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.24, backgroundColor: 'rgba(214,40,90,0.5)', borderWidth: 2, borderColor: '#b01850' }} />;
}
export function YankiZemin({ H, r, c, n }) {
  if (RESIMLI_NESNE)
    return (
      <ZeminResim H={H} r={r} c={c} ad="yanki" opak={n >= 2 ? 0.75 : 1}>
        <Text style={{ position: 'absolute', right: H * 0.04, top: 0, fontSize: H * 0.24, fontFamily: OYUN_YAZI, color: '#2a78b8' }}>{n}</Text>
      </ZeminResim>
    );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + H * 0.06, top: r * H + H * 0.06, width: H * 0.88, height: H * 0.88, borderRadius: H, borderWidth: n >= 2 ? 2 : 4, borderColor: 'rgba(120,80,220,0.85)', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ position: 'absolute', right: 0, top: -2, fontSize: H * 0.2, fontFamily: OYUN_YAZI, color: '#5a3ab8' }}>{n}</Text>
    </View>
  );
}
export function PistZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="pist" opak={0.85} />;
  const b = H - 1;
  return <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 0.5, top: r * H + 0.5, width: b, height: b, backgroundColor: 'rgba(190,235,255,0.7)', borderWidth: 1, borderColor: 'rgba(120,190,230,0.9)' }} />;
}
export function OltaSerit({ sutunlar, H }) {
  return (
    <>
      {sutunlar.map((c) => (
        <View key={c} pointerEvents="none" style={{ position: 'absolute', left: c * H + H * 0.45, top: 0, width: 2, height: H * 8, backgroundColor: 'rgba(60,60,60,0.35)' }}>
        </View>
      ))}
    </>
  );
}
const GECE_RENK = '20,24,62';
export function KaranlikKatman({ H, r, c }) {
  return <View pointerEvents="none" style={{ position: 'absolute', left: c * H, top: r * H, width: H, height: H, backgroundColor: `rgba(${GECE_RENK},0.95)` }} />;
}
// Aydınlık karenin karanlığa bakan kenarı: gölge yumuşakça solar (karanlık bıçakla kesilmiş gibi bitiyordu)
const GECE_SOLMA = [0.78, 0.58, 0.4, 0.25, 0.14, 0.06];
export function KaranlikKenar({ H, r, c, ust, alt, sol, sag, kose = [] }) {
  const e = H * 0.045;
  // Yalnız çaprazı karanlık olan köşe: iki komşunun solan kenarı arasında parlak bir çentik kalıyordu
  const k = ([y, x], i, o) => [
    <View key={`k${y}${x}${i}a`} style={{ position: 'absolute', [y]: i * e, [x]: 0, width: (i + 1) * e, height: e, backgroundColor: `rgba(${GECE_RENK},${o})` }} />,
    i ? <View key={`k${y}${x}${i}b`} style={{ position: 'absolute', [y]: 0, [x]: i * e, width: e, height: i * e, backgroundColor: `rgba(${GECE_RENK},${o})` }} /> : null,
  ];
  const s = (yon, i, o) => {
    const boy = yon === 'top' || yon === 'bottom' ? { left: 0, right: 0, height: e } : { top: 0, bottom: 0, width: e };
    return <View key={yon + i} style={{ position: 'absolute', ...boy, [yon]: i * e, backgroundColor: `rgba(${GECE_RENK},${o})` }} />;
  };
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H, top: r * H, width: H, height: H }}>
      {GECE_SOLMA.map((o, i) => [ust && s('top', i, o), alt && s('bottom', i, o), sol && s('left', i, o), sag && s('right', i, o), kose.map((q) => k(q, i, o))])}
    </View>
  );
}

// Kum saati karesi, çitler, ışınlanma kapıları, elektrik kabloları
export function KumSaatZemin({ H, r, c }) {
  const b = H - 3;
  return <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, backgroundColor: 'rgba(240,200,110,0.55)', borderWidth: 2, borderColor: '#c8962a' }} />;
}
export function CitCizgi({ zemin, H }) {
  const l = [];
  zemin.forEach((s, r) =>
    s.forEach((z, c) => {
      if (!(z > 90 && z <= 93)) return;
      const bit = z - 90;
      if (bit & 1) l.push(<Image key={`s${r}-${c}`} source={ZEMIN_RESIM.citDikey} style={{ position: 'absolute', left: (c + 1) * H - 4.5, top: r * H + 1, width: 9, height: H - 2 }} resizeMode="stretch" fadeDuration={0} />);
      if (bit & 2) l.push(<Image key={`a${r}-${c}`} source={ZEMIN_RESIM.citYatay} style={{ position: 'absolute', left: c * H + 1, top: (r + 1) * H - 4.5, width: H - 2, height: 9 }} resizeMode="stretch" fadeDuration={0} />);
    })
  );
  return <>{l}</>;
}
const PORTAL_RENK = ['#7a4ad8', '#e0409a', '#e08a10'];
const ISIN_KAPI = [require('../assets/nesne/isin_kapi0.png'), require('../assets/nesne/isin_kapi1.png'), require('../assets/nesne/isin_kapi2.png')];
export function PortalIsareti({ portallar, H }) {
  return (
    <>
      {portallar.map((pp, i) =>
        pp.map(([r, c], j) => (
          <View key={`${i}-${j}`} pointerEvents="none" style={{ position: 'absolute', left: c * H + H * 0.04, top: r * H + H * 0.04, width: H * 0.92, height: H * 0.92 }}>
            <Image source={ISIN_KAPI[i % 3]} resizeMode="contain" fadeDuration={0} style={{ position: 'absolute', left: -H * 0.04, top: -H * 0.04, width: H, height: H }} />
            {portallar.length > 1 ? <View style={{ position: 'absolute', left: -2, top: -2, minWidth: H * 0.32, height: H * 0.32, borderRadius: H, backgroundColor: PORTAL_RENK[i % 3], borderWidth: 1.5, borderColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: H * 0.2, fontFamily: OYUN_YAZI, color: '#ffffff' }}>{i + 1}</Text></View> : null}
          </View>
        ))
      )}
    </>
  );
}
export function DevreKablo({ devreler, H, var: varMi }) {
  const l = [];
  devreler.forEach((d, i) => {
    for (let k = 0; k + 1 < d.length; k++) {
      const [r1, c1] = d[k];
      const [r2, c2] = d[k + 1];
      if (!varMi(r1, c1) || !varMi(r2, c2)) continue;
      const x1 = (c1 + 0.5) * H;
      const y1 = (r1 + 0.5) * H;
      const x2 = (c2 + 0.5) * H;
      const y2 = (r2 + 0.5) * H;
      const u = Math.hypot(x2 - x1, y2 - y1);
      const a = Math.atan2(y2 - y1, x2 - x1);
      l.push(<View key={`${i}-${k}`} pointerEvents="none" style={{ position: 'absolute', left: (x1 + x2) / 2 - u / 2, top: (y1 + y2) / 2 - 2, width: u, height: 4, borderRadius: 2, backgroundColor: 'rgba(230,160,0,0.75)', transform: [{ rotate: `${a}rad` }] }} />);
    }
  });
  return <>{l}</>;
}

export function YapbozHedef({ sutunlar, H }) {
  return (
    <>
      {sutunlar.map((c, i) => (
        <Image key={i} source={NESNE_RESIM.yapboz} resizeMode="contain" fadeDuration={0} style={{ position: 'absolute', left: c * H + H * 0.6, top: 7 * H + H * 0.6, width: H * 0.38, height: H * 0.38 }} />
      ))}
    </>
  );
}
export function BatakZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="batak" opak={0.92} />;
  const b = H - 3;
  return <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.24, backgroundColor: 'rgba(80,110,50,0.55)', borderWidth: 2, borderColor: '#4a6a2a' }} />;
}

// Hedef simgeleri
const OK_RESIM = require('../assets/arayuz/geri.png');
const CILEK_RESIM = require('../assets/meyve/cilek.png');
// ad: NESNE_RESIM anahtarı, 'z:<ad>' ZEMIN_RESIM, ya da { kaynak, donus } (ok resmi döndürülmüş)
const ik = (e, ad) =>
  function Ikon({ boy = 26 }) {
    if (ad && RESIMLI_NESNE) {
      const kaynak = typeof ad === 'object' ? ad.kaynak : ad.startsWith('z:') ? ZEMIN_RESIM[ad.slice(2)] : NESNE_RESIM[ad];
      const donus = typeof ad === 'object' && ad.donus ? [{ rotate: ad.donus }] : undefined;
      return <Image source={kaynak} style={{ width: boy, height: boy, transform: donus }} resizeMode="contain" fadeDuration={0} />;
    }
    return <Text style={{ fontSize: boy * 0.8, lineHeight: boy, width: boy, textAlign: 'center' }}>{e}</Text>;
  };
// Beyaz / saydam resimler krem kutuda görünmüyordu (24 Aralık 2026): koyu yuvarlak köşeli kare üstünde
function koyuZemin(I, renk = '#7d6aa6') {
  return function KoyuIkon({ boy = 26 }) {
    return (
      <View style={{ width: boy, height: boy, borderRadius: boy * 0.24, backgroundColor: renk, alignItems: 'center', justifyContent: 'center' }}>
        <Image source={ZEMIN_RESIM.kabartma} style={{ position: 'absolute', left: 0, top: 0, width: boy, height: boy }} resizeMode="stretch" fadeDuration={0} />
        <I boy={boy * 0.9} />
      </View>
    );
  };
}
export function DevIkon({ boy = 26, meyve }) {
  if (!RESIMLI_NESNE) return <Text style={{ fontSize: boy * 0.8, lineHeight: boy, width: boy, textAlign: 'center' }}>🍉</Text>;
  return (
    <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={NESNE_RESIM.devCerceve} style={{ position: 'absolute', width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />
      <Image source={meyve || CILEK_RESIM} style={{ width: boy * 0.66, height: boy * 0.66 }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
export const KurdeleIkon = ik('🎀', 'kurdele');
export const KristalIkon = ik('💎', 'kristal');
export const CanIkon = ik('🔔', 'can');
export const ToprakIkon = ik('🌱', 'z:kuru');
export const SalyangozIkon = ik('🐌', 'salyangoz');
export const KazanIkon = ik('⚗️', 'kazan');
export const VagonIkon = ik('🚃', 'vagon');
export const LavIkon = ik('🌋', 'lavKare');
export const HayaletIkon = ik('👻', 'hayalet');
export const BoyaIkon = ik('🎨', 'kova');
export const FindikIkon = ik('🌰', 'findik');
export const TozIkon = ik('✨', 'z:toz');
export const SolIkon = ik('⬅️', { kaynak: OK_RESIM });
export const SagIkon = ik('➡️', { kaynak: OK_RESIM, donus: '180deg' });
export const PompaIkon = ik('🚰', 'pompa');
export const KelebekIkon = ik('🦋', 'kelebek');
export const KapiIkon = ik('🚪', 'kapi');
export const MozaikIkon = ik('🟥', 'z:mozaikSimge');
export const MiknatisIkon = ik('🧲', 'miknatis');
export const KayaIkon = ik('🪨', 'tasBlok');
export const KarincaIkon = ik('🐜', 'karinca');
export const KomurIkon = ik('⚫', 'komur');
export const KavanozIkon = ik('🍯', 'kavanoz');
export const AgIkon = koyuZemin(ik('🕸️', 'ag'));
export const OrumcekIkon = ik('🕷️', 'orumcek');
export const NotaIkon = ik('🎵', 'z:notaSimge');
export const HazineIkon = ik('💰', 'sandikAltin');
export const KostebekIkon = ik('🐹', 'kostebek');
export const BoruIkon = ik('🚿', 'boru');
export const AgacIkon = ik('🌳', 'fidan3');
export const FirildakIkon = ik('🌀', 'firildak');
export const GunesIkon = ik('☀️', 'gunes');
export const AyIkon = koyuZemin(ik('🌙', 'ay'), '#4b4f9c');
export const KartIkon = ik('🃏', 'kart');
// Hedef simgesi tahtadaki ilk hayvanın resmi olsun (hep tavşan görünüyordu)
const HAYVAN_IK = [0, 1, 2, 3, 4, 5].map((i) => ik(HAYVAN_E[i], 'hy' + i));
export function HayvanIkon({ boy, seviye }) {
  const tur = seviye && seviye.hayvanlar && seviye.hayvanlar[0] ? seviye.hayvanlar[0][2] : 3;
  const I = HAYVAN_IK[tur] || HAYVAN_IK[3];
  return <I boy={boy} />;
}
export const RecelIkon = ik('🍓', 'z:recel');
export const FisekIkon = ik('🎆', 'fisek');
export const BalikIkon = ik('🐟', 'balik');
export const LabutIkon = ik('🎳', 'labut');
export const YilanIkon = ik('🐍', 'yilan');
export const KaraDelikIkon = ik('🕳️', 'karadelik');
export const MatruskaIkon = ik('🪆', 'matruska');
export const DevreIkon = ik('💡', 'ampul1');
export const SihirIkon = ik('🎩', 'sapka');
export const CitIkon = ik('🚧', 'cit');
export const PrizmaIkon = koyuZemin(ik('🔷', 'prizma'));
export const BilardoIkon = ik('🎱', 'bilardo');
export const KopukIkon = koyuZemin(ik('🫧', 'kopuk'), '#7fb2dc');
export const RenkKapiIkon = ik('🚪', 'kapi');
export const BataklikIkon = ik('🐸', 'camur');
export const TavukIkon = ik('🐔', 'tavuk');
export const ZincirIkon = ik('🔒', 'asmaKilit');
export const SaksaganIkon = ik('🐦‍⬛', 'saksagan');
export const MisirIkon = ik('🌽', 'misir');
export function KelimeIkon({ boy = 26 }) {
  if (!RESIMLI_NESNE) return <Text style={{ fontSize: boy * 0.8, lineHeight: boy, width: boy, textAlign: 'center' }}>🔤</Text>;
  return <Image source={NESNE_RESIM.alKelime} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />;
}
export const DondurmaIkon = ik('🍦', 'dondurma0');
export const OkIkon = ik('➡️', { kaynak: OK_RESIM, donus: '180deg' });
export const YumakIkon = ik('🧶', 'yumak');
export const SaatBombaIkon = ik('💣', 'bomba');
export const YapbozIkon = ik('🧩', 'yapboz');
export const GoktasiIkon = ik('☄️', 'tasBlok');
export const MumIkon = ik('🕯️', 'mum1');
