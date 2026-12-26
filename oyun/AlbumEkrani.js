// Meyve albümü sayfası (23 Aralık 2026): üstte doluluk, altında beş bölüm düğmesi, krem albüm sayfasında kartlar.
// Karta dokununca büyük resmi ve açıklaması açılır; bulunmamış kart gölge gibi soluk durur, hangi seviyede açılacağı yazar.
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Image, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useDonusSayisi } from './sakin';
import { Text } from './Yazi';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SolmaKenar, yetimsiz, st, oy, UnlemRozet, TAM, MEYVELER, ARAYUZ_RESIM, GirisKart, GucDaire, KurdeleBaslik, PanoArka, SekerDugme, Simge, TahtaDaire, okuyucuOdak, siraliDuyur } from './gorsel';
import Sahne, { bolumNo } from './sahne';
import { Cubuk, OdulSimge } from './GorevPaneli';
import { odulMetni } from './Paneller';
import { tanitimResmi } from './tanitimResmi';
import { ALBUM, KART_SAYISI, bulundu, bulunanSayisi, kartYazisi, odulHazir, sayfaOdulu, yeniMi } from './album';
import { meyveSayilari } from './basarim';
import { seviyeAl, sahneSirasi } from './seviyeKaynagi';
import { cal } from './ses';
import { t } from './dil';

const kartResmi = (x) => (x.meyve != null ? MEYVELER[x.meyve].resim : tanitimResmi(x.k));
const SAYFA_KART = { meyve: 'm0', engel: 'kasa', hayvan: 'kurbaga', yardimci: 'can', surpriz: 'uzay' };
const sayfaResmi = (k) => (SAYFA_KART[k] === 'm0' ? MEYVELER[0].resim : tanitimResmi(SAYFA_KART[k]));

// Yeni bulunan kartın köşesindeki kırmızı nokta (ana ekrandaki ile aynı)
const Nokta = ({ stil }) => (
  <UnlemRozet boy={24} stil={[{ right: undefined, top: undefined }, stil]} />
);

function Kart({ x, acik, yeni, boy, en, ac, odakRef, ara }) {
  const var_ = bulundu(x, acik);
  const { ad } = kartYazisi(x);
  const kaynak = kartResmi(x);
  const zipla = useRef(new Animated.Value(0)).current;
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    if (!yeni) return;
    const d = Animated.loop(Animated.sequence([
      Animated.timing(zipla, { toValue: 1, duration: 280, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(zipla, { toValue: 0, duration: 320, easing: Easing.bounce, useNativeDriver: true }),
      Animated.delay(900),
    ]));
    d.start();
    return () => d.stop();
  }, [yeni, donus]);
  return (
    <Pressable
      ref={odakRef}
      accessibilityRole="button"
      accessibilityLabel={var_ ? ad + (yeni ? ', ' + t('yeni kart') : '') : t('Kilitli kart, seviye {n} geçilince açılır', { n: x.seviye })}
      onPress={() => ac(x)}
      style={({ pressed }) => [{ width: en, alignItems: 'center', marginBottom: ara }, pressed && { transform: [{ scale: 0.94 }] }]}
    >
      <View style={[ast.tabak, { width: boy, height: boy, borderRadius: boy * 0.24 }, !var_ && ast.tabakKilitli]}>
        <Animated.View style={{ transform: [{ translateY: zipla.interpolate({ inputRange: [0, 1], outputRange: [0, -7] }) }] }}>
          <Image source={kaynak} style={{ width: boy * 0.76, height: boy * 0.76, opacity: var_ ? 1 : 0.13 }} resizeMode="contain" fadeDuration={0} />
        </Animated.View>
        {!var_ && <Simge ad="kilit" boy={boy * 0.36} stil={{ position: 'absolute' }} />}
        {yeni && <Nokta stil={{ right: -7, top: -7 }} />}
      </View>
      <Text style={[ast.ad, !var_ && { color: '#a08360' }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.75}>
        {var_ ? ad : t('Seviye {n}', { n: x.seviye })}
      </Text>
    </Pressable>
  );
}

function KartPaneli({ x, sayi, kapat }) {
  const { height: EY } = useWindowDimensions();
  const { ad, metin } = kartYazisi(x);
  const boy = EY < 700 ? 112 : 150;
  const a = useRef(new Animated.Value(0)).current;
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    const d = Animated.loop(Animated.sequence([
      Animated.timing(a, { toValue: 1, duration: 800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(a, { toValue: 0, duration: 800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    d.start();
    return () => d.stop();
  }, [donus]);
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={ad}>
        <View style={{ width: boy * 1.5, height: boy * 1.12, alignItems: 'center', justifyContent: 'center' }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <Image source={ARAYUZ_RESIM.parilti} style={{ position: 'absolute', width: boy * 1.5, height: boy * 1.5, top: -boy * 0.19 }} resizeMode="contain" fadeDuration={0} />
          <Animated.View style={{ transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [3, -5] }) }, { scale: a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] }) }] }}>
            <Image source={kartResmi(x)} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />
          </Animated.View>
        </View>
        <View style={ast.kutu} accessible accessibilityLabel={metin}>
          <PanoArka tur="altin" kose={18} />
          <Text style={ast.metin}>{yetimsiz(metin)}</Text>
        </View>
        {sayi > 0 && <Text style={[st.kartAlt, { marginTop: 8 }]}>{t('{n} tane patlattın', { n: sayi })}</Text>}
        {x.seviye > 3 && <Text style={[st.kartAlt, { marginTop: 8 }]}>{t('İlk görünüş: seviye {n}', { n: x.seviye })}</Text>}
        <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} />
      </GirisKart>
    </View>
  );
}

// Sayfanın altındaki ödül şeridi: tamamlanmadan ödülü gösterir, tamamlanınca altın olur ve "Al" çıkar, alınınca onay işareti
function SayfaOdulu({ sayfa, acik, alinan, al }) {
  const alindi = !!(alinan && alinan[sayfa.k]);
  const hazir = odulHazir(sayfa, acik, alinan);
  const odul = sayfaOdulu(acik);
  // "Al" düğmesi kaybolunca imleç şeride geçer
  const serit = useRef(null);
  const onceki = useRef({ k: sayfa.k, alindi });
  useEffect(() => {
    const o = onceki.current;
    onceki.current = { k: sayfa.k, alindi };
    if (o.k === sayfa.k && !o.alindi && alindi) return okuyucuOdak(() => serit.current, 400);
    return undefined;
  }, [sayfa.k, alindi]);
  const etiket = alindi ? t('Sayfa ödülü alındı: {odul}', { odul: odulMetni(odul) }) : hazir ? t('Sayfa tamamlandı, ödül: {odul}', { odul: odulMetni(odul) }) : t('Sayfayı tamamlayınca ödül: {odul}', { odul: odulMetni(odul) });
  return (
    <View style={ast.odul}>
      <PanoArka tur={hazir ? 'altin' : 'krem'} kose={14} />
      <View ref={serit} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: hazir ? 'center' : 'flex-start' }} accessible accessibilityLabel={etiket}>
        {!hazir && <Text style={ast.odulYazi} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{t('Sayfa ödülü')}</Text>}
        {!alindi && <OdulSimge odul={odul} boy={28} />}
        {alindi && <Simge ad="onay" boy={32} />}
      </View>
      {hazir && <SekerDugme kucuk etiket={t('Ödülü al: {odul}', { odul: odulMetni(odul) })} yazi={t('Al')} onPress={() => al(sayfa.k)} stil={{ marginTop: 0, marginLeft: 6, minWidth: 78, height: 44, paddingHorizontal: 14 }} />}
    </View>
  );
}

export default function AlbumEkrani({ acik, son, alinan, odulAl, siradaki, geri, geriTusu }) {
  const ek = useSafeAreaInsets();
  const { width: EG, height: EY } = useWindowDimensions();
  const sahne = sahneSirasi(seviyeAl(siradaki), bolumNo); // ana ekranla aynı sahne
  // Ödülü bekleyen ya da yeni kartı olan ilk sayfa açılır; yoksa meyveler
  // Bakılan kartın "!" işareti hemen kalkar (26 Aralık videosu: kart açılıp kapandıktan sonra da duruyordu)
  const [gorulen, setGorulen] = useState({});
  const yeniKart = (x) => yeniMi(x, acik, son) && !gorulen[x.k];
  const isaretli = (s) => odulHazir(s, acik, alinan) || s.kartlar.some(yeniKart);
  const [sira, setSira] = useState(() => Math.max(0, ALBUM.findIndex(isaretli)));
  const [bakilan, setBakilan] = useState(null);
  const [sayilar, setSayilar] = useState([]);
  const kaydirma = useRef(null);
  // Ekran okuyucu: kart kapanınca imleç, açılan karta döner (23 Aralık videosu: boşta kalıyordu)
  const kartRef = useRef({});
  const acilan = useRef(null);
  useEffect(() => {
    if (bakilan) { acilan.current = bakilan.k; return undefined; }
    if (!acilan.current) return undefined;
    const k = acilan.current;
    acilan.current = null;
    return okuyucuOdak(() => kartRef.current[k], 450);
  }, [bakilan]);
  useEffect(() => { let c = true; meyveSayilari().then((s) => c && setSayilar(s)); return () => { c = false; }; }, []);
  if (geriTusu) geriTusu.current = () => { if (!bakilan) return false; setBakilan(null); return true; };
  useEffect(() => () => { if (geriTusu) geriTusu.current = null; }, []);

  // Kilitli karta basınca ne zaman açılacağı yazılır (ana ekrandaki kilitli düğme gibi)
  const [not, setNot] = useState(null);
  const notZ = useRef(null);
  useEffect(() => () => clearTimeout(notZ.current), []);
  const kartAc = (x) => {
    if (bulundu(x, acik)) { cal('dugme'); setBakilan(x); setGorulen((g) => (g[x.k] ? g : { ...g, [x.k]: true })); return; }
    const m = t('Seviye {n} geçilince açılır', { n: x.seviye });
    setNot(m);
    cal('gecersiz', 0.7);
    AccessibilityInfo.announceForAccessibility(m);
    clearTimeout(notZ.current);
    notZ.current = setTimeout(() => setNot(null), 2200);
  };

  const genislik = Math.min(EG - 24, 620);
  const sutun = genislik > 520 ? 5 : 3;
  const en = Math.floor((genislik - 40) / sutun);
  const sayfa = ALBUM[sira];
  // Üç sıralık sayfa (Meyveler) kaydırmadan sığsın: az taşıyorsa kartlar biraz küçülür (telefonda son sıranın adı şeridin altında kesiliyordu).
  // Uzun sayfalarda yarım görünen sıra kalır, kaydırılacağını gösterir.
  const [listeB, setListeB] = useState(0);
  const [icerikB, setIcerikB] = useState(0);
  const [kayma, setKayma] = useState({ ust: false, alt: true }); // yukarıda / aşağıda gizli kart var mı
  const kaydi = (y) => setKayma((k) => { const ust = y > 3, alt = y + listeB < icerikB - 3; return k.ust === ust && k.alt === alt ? k : { ust, alt }; });
  useEffect(() => { kaydi(0); }, [sira, listeB, icerikB]);
  const tamBoy = Math.min(92, en - 18);
  const sigan = Math.floor((listeB - 14) / 3) - 38 - 6;
  const kucult = listeB > 0 && Math.ceil(sayfa.kartlar.length / sutun) === 3 && sigan < tamBoy + 6 && sigan >= 72;
  const boy = kucult ? Math.min(tamBoy, sigan) : tamBoy;
  const toplam = bulunanSayisi(acik);
  const sekmeBoy = Math.min(62, (genislik - 30) / 5);

  return (
    <View style={[st.kok, TAM, { backgroundColor: 'transparent', justifyContent: 'flex-start' }]}>
      <Sahne bolum={sahne} EG={EG} EY={EY} gunesX={EG - 34} gunesY={ek.top + 20} gunesBoy={50} />
      <View style={{ flex: 1, minHeight: 0, width: '100%', alignItems: 'center' }} importantForAccessibility={bakilan ? 'no-hide-descendants' : 'auto'} accessibilityElementsHidden={!!bakilan}>
        <View style={{ width: '100%', height: 84, marginTop: ek.top + 4, alignItems: 'center', justifyContent: 'center' }}>
          <Pressable accessibilityRole="button" accessibilityLabel={t('Geri, ana ekran')} onPress={geri} hitSlop={10} style={({ pressed }) => [{ position: 'absolute', left: 12, zIndex: 2 }, pressed && { transform: [{ scale: 0.92 }] }]}>
            <TahtaDaire boy={48}>
              <Simge ad="geri" boy={28} />
            </TahtaDaire>
          </Pressable>
          <KurdeleBaslik sayfa yazi={t('Meyve albümü')} />
        </View>

        <View style={ast.doluluk} accessible accessibilityLabel={t('Albümde {n} kart var, {k} tanesi bulundu', { n: KART_SAYISI, k: toplam })}>
          <PanoArka kose={14} />
          <Simge ad="album" boy={34} stil={{ marginVertical: -4, marginRight: 8 }} />
          <View style={{ justifyContent: 'center' }}>
            <Cubuk oran={toplam / KART_SAYISI} genislik={170} />
            <View style={{ position: 'absolute', left: 0, right: 0, alignItems: 'center' }}>
              <Text style={ast.sayi}>{toplam}/{KART_SAYISI}</Text>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', width: genislik, marginTop: 10, marginBottom: 8 }}>
          {ALBUM.map((s, i) => {
            const k = s.kartlar.filter((x) => bulundu(x, acik)).length;
            const secili = i === sira;
            const Daire = secili ? GucDaire : TahtaDaire;
            return (
              <Pressable
                key={s.k}
                accessibilityRole="tab"
                accessibilityState={{ selected: secili }}
                accessibilityLabel={t('{ad}, {n} karttan {k} tanesi', { ad: t(s.ad), n: s.kartlar.length, k }) + (odulHazir(s, acik, alinan) ? ', ' + t('ödül hazır') : isaretli(s) ? ', ' + t('yeni kart') : '')}
                onPress={() => { if (secili) return; cal('dugme'); setSira(i); if (kaydirma.current) kaydirma.current.scrollTo({ y: 0, animated: false }); }}
                style={({ pressed }) => [{ marginHorizontal: 3 }, secili && { transform: [{ scale: 1.12 }] }, pressed && { transform: [{ scale: 0.93 }] }]}
              >
                <Daire boy={sekmeBoy}>
                  <Image source={sayfaResmi(s.k)} style={{ width: sekmeBoy * 0.56, height: sekmeBoy * 0.56 }} resizeMode="contain" fadeDuration={0} />
                </Daire>
                {isaretli(s) && <Nokta stil={{ right: -3, top: -3 }} />}
              </Pressable>
            );
          })}
        </View>

        <View style={{ flex: 1, minHeight: 0, width: genislik, marginBottom: ek.bottom + 12, paddingTop: 16, paddingBottom: 18, paddingHorizontal: 18 }}>
          <PanoArka kose={36} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 10, marginBottom: 8 }} accessible accessibilityRole="header" accessibilityLabel={t(sayfa.ad)}>
            <Text style={ast.sayfaAd}>{t(sayfa.ad)}</Text>
            <Text style={ast.sayfaSayi}>{sayfa.kartlar.filter((x) => bulundu(x, acik)).length}/{sayfa.kartlar.length}</Text>
          </View>
          <View style={{ flex: 1, minHeight: 0 }}>
          <ScrollView ref={kaydirma} onScroll={(e) => kaydi(e.nativeEvent.contentOffset.y)} scrollEventThrottle={32} onContentSizeChange={(w, h) => setIcerikB(h)} onLayout={(e) => setListeB(e.nativeEvent.layout.height)} style={{ flex: 1, minHeight: 0 }} contentContainerStyle={{ paddingTop: 8, paddingBottom: 6 }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: en * sutun, alignSelf: 'center' }}>
              {sayfa.kartlar.map((x) => (
                <Kart key={x.k} x={x} acik={acik} yeni={yeniKart(x)} boy={boy} en={en} ara={kucult ? 6 : 12} ac={kartAc} odakRef={(o) => { kartRef.current[x.k] = o; }} />
              ))}
            </View>
          </ScrollView>
          {kayma.ust && <SolmaKenar yer="ust" />}
          {kayma.alt && icerikB > listeB + 3 && <SolmaKenar />}
          </View>
          <SayfaOdulu sayfa={sayfa} acik={acik} alinan={alinan} al={odulAl} />
        </View>
      </View>

      {not && (
        <View pointerEvents="none" style={{ position: 'absolute', bottom: ek.bottom + 96, alignSelf: 'center', paddingHorizontal: 22, paddingVertical: 12, zIndex: 5 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <PanoArka tur="altin" kose={14} />
          <Text style={oy({ fontSize: 18, color: '#5a2c0c' })}>{not}</Text>
        </View>
      )}
      {bakilan && <KartPaneli key={bakilan.k} x={bakilan} sayi={bakilan.meyve != null ? sayilar[bakilan.meyve] || 0 : 0} kapat={() => { cal('dugme_geri'); setBakilan(null); }} />}
    </View>
  );
}

// Kazanma kartının üstünden inen kısa haber: "Albüme eklendi!" (dokunmayı engellemez, kendiliğinden gider)
export function AlbumHaberi({ x }) {
  const ek = useSafeAreaInsets();
  const { ad } = kartYazisi(x);
  const a = useRef(new Animated.Value(0)).current;
  const [bitti, setBitti] = useState(false);
  useEffect(() => {
    const z1 = setTimeout(() => {
      cal('yildiz_1', 0.7);
      Animated.spring(a, { toValue: 1, friction: 6, tension: 60, useNativeDriver: true }).start();
    }, 900);
    const z3 = setTimeout(() => Animated.timing(a, { toValue: 0, duration: 320, useNativeDriver: true }).start(), 4300);
    const z4 = setTimeout(() => setBitti(true), 5400);
    const z2 = setTimeout(() => siraliDuyur(t('Albüme eklendi: {ad}', { ad })), 5200);
    return () => [z1, z2, z3, z4].forEach(clearTimeout);
  }, []);
  if (bitti) return null;
  return (
    <Animated.View pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden
      style={{ position: 'absolute', top: ek.top + 8, alignSelf: 'center', zIndex: 70, flexDirection: 'row', alignItems: 'center', paddingLeft: 14, paddingRight: 22, paddingVertical: 9, opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [-120, 0] }) }] }}>
      <PanoArka tur="altin" kose={18} />
      <Image source={kartResmi(x)} style={{ width: 52, height: 52, marginRight: 10 }} resizeMode="contain" fadeDuration={0} />
      <View>
        <Text style={oy({ fontSize: 15, color: '#8f6b48' })}>{t('Albüme eklendi!')}</Text>
        <Text style={oy({ fontSize: 20, color: '#5a2c0c', maxWidth: 220 })} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{ad}</Text>
      </View>
    </Animated.View>
  );
}

const ast = {
  doluluk: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 9 },
  sayi: oy({ fontSize: 14, color: '#ffffff', textShadowColor: '#4a2208', textShadowRadius: 3, textShadowOffset: { width: 0, height: 1 }, padding: 5, margin: -5 }),
  sayfaAd: oy({ fontSize: 22, color: '#5a2c0c' }),
  sayfaSayi: oy({ fontSize: 18, color: '#8f6b48' }),
  odul: { flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingHorizontal: 14, paddingVertical: 6, marginTop: 6 },
  odulYazi: oy({ flex: 1, fontSize: 17, color: '#5a2c0c' }),
  tabak: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff6df', borderWidth: 3, borderColor: '#e0b070' },
  tabakKilitli: { backgroundColor: '#efdcb8', borderColor: '#dcc196' },
  ad: oy({ fontSize: 14, lineHeight: 17, minHeight: 34, color: '#5a2c0c', textAlign: 'center', marginTop: 4, paddingHorizontal: 2 }),
  kutu: { alignSelf: 'stretch', paddingHorizontal: 18, paddingVertical: 14, marginTop: 10 },
  metin: oy({ fontSize: 16, lineHeight: 21, color: '#5a2c0c', textAlign: 'center' }),
};
