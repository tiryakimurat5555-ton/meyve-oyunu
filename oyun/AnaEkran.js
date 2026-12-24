// Ana ekran: logo, büyük Oyna düğmesi ve altta yuvarlak düğmeler (Harita, Günlük ödül, Arkadaş daveti, Ayarlar).
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Image, Pressable, View, useWindowDimensions } from 'react-native';
import { useSusDongu } from './sakin';
import { Text } from './Yazi';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { seviyeAl, seviyeSayisi, bolumBul, sahneSirasi, bolumAdi } from './seviyeKaynagi';
import { GOREV_SEVIYE } from './gorev';
import { t } from './dil';
import { cal } from './ses';
import { MEYVELER, Yildiz, st, oy, RESIMLI_ARAYUZ, ARAYUZ_RESIM, DugmeArka, PanoArka, YesilArka, Simge } from './gorsel';
import Sahne, { bolumNo, geceMi } from './sahne';
import { GucSimge, HaritaSimge, Sepet, YuvarlakZemin, BolumAdi } from './arayuz';
import { CanGostergesi, gucSoz } from './Paneller';
import { SandikSatiri } from './SandikPaneli';
import { ALBUM_SEVIYE } from './album';
import { SANDIK_SEVIYE, sandikDurumu } from './yildizSandigi';

const GUC_SEVIYE = 5;


// Logonun üstündeki meyveler sırayla hafifçe zıplar
function ZiplayanMeyve({ m, i, boy }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const d = Animated.loop(
      Animated.sequence([
        Animated.delay(i * 180),
        Animated.timing(a, { toValue: 1, duration: 260, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(a, { toValue: 0, duration: 300, easing: Easing.in(Easing.quad), useNativeDriver: true }),
        Animated.delay((5 - i) * 180 + 1400),
      ])
    );
    d.start();
    return () => d.stop();
  }, []);
  return (
    <Animated.View style={{ marginHorizontal: 1, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [0, -boy * 0.3] }) }] }}>
      <Image source={m.resim} style={{ width: boy, height: boy }} resizeMode="contain" />
    </Animated.View>
  );
}

// Resimli logo: kristal meyve ağacı (hafifçe nefes alır) + krem-altın afişin üstünde oyunun adı
function ResimliLogo({ EG, EY }) {
  const a = useRef(new Animated.Value(0)).current;
  useSusDongu(a, () => Animated.loop(Animated.sequence([
      Animated.timing(a, { toValue: 1, duration: 1600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(a, { toValue: 0, duration: 1600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])));
  const agac = Math.max(110, Math.min(230, EY * 0.24));
  const afisG = Math.min(EG * 0.9, 380);
  const afisY = afisG * 325 / 720;
  return (
    <View style={{ alignItems: 'center' }}>
      <Animated.View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden
        style={{ transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) }, { translateY: a.interpolate({ inputRange: [0, 1], outputRange: [0, -4] }) }] }}>
        <Image source={ARAYUZ_RESIM.logo_agac} style={{ width: agac, height: agac }} resizeMode="contain" fadeDuration={0} />
      </Animated.View>
      <View style={{ width: afisG, height: afisY, marginTop: -agac * 0.14, alignItems: 'center', justifyContent: 'center' }}>
        <Image source={ARAYUZ_RESIM.logo_afis} style={{ position: 'absolute', left: 0, top: 0, width: afisG, height: afisY }} resizeMode="stretch" fadeDuration={0} />
        <View style={{ width: afisG * 0.6, marginTop: -afisY * 0.2, alignItems: 'center' }}>
          <Text accessibilityRole="header" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.5} style={oy({ fontSize: Math.round(afisG * 0.092), color: '#7a3a0c', textAlign: 'center', textShadowColor: '#fff4d6', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } })}>
            Prism Orchard
          </Text>
        </View>
      </View>
    </View>
  );
}

export default function AnaEkran({ ilerleme, oyna, haritaAc, gunlukAc, ayarlarAc, davetAc, gunlukVar, gorevAc, gorevVar, sandikAc, albumAc, albumVar, albumOdul }) {
  const ek = useSafeAreaInsets();
  const { width: EG, height: EY } = useWindowDimensions();
  const siradaki = Math.min(ilerleme.acik, seviyeSayisi());
  const sahne = sahneSirasi(seviyeAl(siradaki), bolumNo);
  const toplamYildiz = Object.values(ilerleme.yildiz || {}).reduce((a, b) => a + b, 0);
  const gece = geceMi(sahne);
  const gucAcik = ilerleme.acik >= GUC_SEVIYE;
  const meyveBoy = Math.min(64, (Math.min(EG, 520) - 60) / 6);
  // 5 alt düğme (21 Aralık 2026: Görevler eklendi) dar telefona sığsın
  const dugmeSay = 3 + (davetAc ? 1 : 0) + (gorevAc ? 1 : 0);
  const dugmeBoy = Math.min(84, (Math.min(EG, 520) - 10 * (dugmeSay + 1)) / (dugmeSay + 0.4));
  const gorevAcikMi = ilerleme.acik >= GOREV_SEVIYE;

  // Kilitli düğmeye basınca ne zaman açılacağı yazılır
  const [not, setNot] = useState(null);
  const notZaman = useRef(null);
  useEffect(() => () => clearTimeout(notZaman.current), []);
  const kilitNotu = (n) => {
    const m = t('Seviye {n} ile açılır', { n });
    setNot(m);
    cal('gecersiz', 0.7);
    AccessibilityInfo.announceForAccessibility(m);
    clearTimeout(notZaman.current);
    notZaman.current = setTimeout(() => setNot(null), 2200);
  };

  // Oyna düğmesi nefes alır gibi büyüyüp küçülür
  const nefes = useRef(new Animated.Value(0)).current;
  useSusDongu(nefes, () => Animated.loop(
      Animated.sequence([
        Animated.timing(nefes, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(nefes, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ));

  // Günlük ödül düğmesindeki parlayan nokta
  const nokta = useRef(new Animated.Value(0)).current;
  useSusDongu(nokta, () => Animated.loop(
      Animated.sequence([
        Animated.timing(nokta, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(nokta, { toValue: 0, duration: 500, useNativeDriver: true }),
      ])
    ), !!(gunlukVar || gorevVar || albumVar || albumOdul));

  // Logo + Oyna bloğu kısa ekrana sığmazsa birlikte küçülür (24 Aralık 2026: ağaç rozetlerin, Oyna alt düğmelerin üstüne biniyordu)
  const [yer, setYer] = useState(0);
  const [orta, setOrta] = useState(0);
  const olcek = yer && orta ? Math.max(0.6, Math.min(1, (yer - 12) / orta)) : 1;

  const yaziRengi = gece ? { color: '#ffffff' } : null;

  return (
    <View style={[st.kok, { backgroundColor: 'transparent', justifyContent: 'flex-start' }]}>
      <Sahne bolum={sahne} EG={EG} EY={EY} gunesX={EG - 34} gunesY={ek.top + 20} gunesBoy={50} />

      {/* Üst bilgi: yıldız ve güçlendiriciler */}
      <View style={{ marginTop: ek.top + 14, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
        {ilerleme.acik > 20 && <CanGostergesi can={ilerleme.can} stil={{ marginHorizontal: 3, paddingHorizontal: 11 }} />}
        <View style={[ast.rozet, RESIMLI_ARAYUZ && ast.rozetResim]} accessible accessibilityLabel={t('Toplam {n} yıldız', { n: toplamYildiz })}>
          {RESIMLI_ARAYUZ && <PanoArka kose={14} />}
          <Yildiz dolu boy={22} />
          <Text style={ast.rozetYazi}>
            {toplamYildiz}
          </Text>
        </View>
        {gucAcik && (
          <View
            style={[ast.rozet, RESIMLI_ARAYUZ && ast.rozetResim]}
            accessible
            accessibilityLabel={gucSoz(ilerleme.guc)}
          >
            {RESIMLI_ARAYUZ && <PanoArka kose={14} />}
            {['cekic', 'karistir', 'hamle3'].map((k) => (
              <View key={k} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 4 }}>
                <GucSimge ad={k} boy={22} />
                <Text style={ast.rozetYazi}>{ilerleme.guc[k] || 0}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Meyve albümü (23 Aralık 2026): rozetlerin altında, logonun sağında yan düğme (alt sıra dolu) */}
      {albumAc && ilerleme.acik >= ALBUM_SEVIYE && (
        <View style={{ width: '100%', maxWidth: 560, height: 0, alignItems: 'flex-end', zIndex: 3 }}>
          <Pressable accessibilityRole="button" accessibilityLabel={albumOdul ? t('Meyve albümü, sayfa ödülün hazır') : albumVar ? t('Meyve albümü, yeni kart var') : t('Meyve albümü')} onPress={albumAc} hitSlop={6}
            style={({ pressed }) => [{ marginTop: 10, marginRight: 12 }, pressed && { transform: [{ scale: 0.93 }] }]}>
            <YuvarlakZemin boy={Math.min(66, EG * 0.165)}>
              <Simge ad="album" boy={Math.min(66, EG * 0.165) * 0.74} />
              {(albumVar || albumOdul) && (
                <Animated.View style={[ast.nokta, { transform: [{ scale: nokta.interpolate({ inputRange: [0, 1], outputRange: [1, 1.3] }) }] }]}>
                  <Text style={ast.noktaYazi}>!</Text>
                </Animated.View>
              )}
            </YuvarlakZemin>
          </Pressable>
        </View>
      )}

      {/* Logo (oyunun adı seçilince PNG logo gelecek) */}
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%' }} onLayout={(e) => setYer(e.nativeEvent.layout.height)}>
       <View style={{ alignItems: 'center', transform: [{ scale: olcek }] }} onLayout={(e) => setOrta(e.nativeEvent.layout.height)}>
        {RESIMLI_ARAYUZ ? (
          <ResimliLogo EG={EG} EY={EY} />
        ) : (
          <>
            <View style={{ flexDirection: 'row', marginBottom: 6 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
              {MEYVELER.map((m, i) => (
                <ZiplayanMeyve key={m.ad} m={m} i={i} boy={meyveBoy} />
              ))}
            </View>
            <Text style={[ast.logo, gece && { color: '#ffffff', textShadowColor: '#1c2559' }]} accessibilityRole="header">
              Prism Orchard
            </Text>
          </>
        )}
        {RESIMLI_ARAYUZ ? (
          <View style={{ marginTop: 6 }}>
            <BolumAdi ad={bolumAdi(bolumBul(siradaki))} enCok={EG - 80} />
          </View>
        ) : (
          <Text style={[ast.bolum, yaziRengi]}>{bolumAdi(bolumBul(siradaki))}</Text>
        )}

        {/* Yıldız sandığı (23 Aralık 2026): Oyna'nın hemen üstünde dolan sandık */}
        {sandikAc && ilerleme.acik >= SANDIK_SEVIYE && (
          <View style={{ marginTop: EY < 720 ? 6 : 14 }}>
            <SandikSatiri durum={sandikDurumu(toplamYildiz, ilerleme.yildizSandik)} onPress={sandikAc} />
          </View>
        )}

        <Animated.View style={{ marginTop: EY < 720 ? 10 : 18, transform: [{ scale: nefes.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] }) }] }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('Oyna, seviye {n}', { n: siradaki })}
            onPress={() => oyna(siradaki)}
            style={({ pressed }) => [RESIMLI_ARAYUZ ? ast.oynaResim : [st.dugme, ast.oyna], pressed && { transform: [{ scale: 0.95 }] }]}
          >
            {RESIMLI_ARAYUZ && <YesilArka g={ast.oynaResim.width} y={ast.oynaResim.height} />}
            <Text style={ast.oynaYazi} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{t('Oyna')}</Text>
            <Text style={ast.oynaAlt} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{t('Seviye {n}', { n: siradaki })}</Text>
          </Pressable>
        </Animated.View>
       </View>
      </View>

      {not && (
        <View pointerEvents="none" style={{ position: 'absolute', bottom: ek.bottom + 28 + dugmeBoy * 1.15 + 10, alignSelf: 'center', paddingHorizontal: 22, paddingVertical: 12, zIndex: 5 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <PanoArka tur="altin" kose={14} />
          <Text style={oy({ fontSize: 18, color: '#5a2c0c' })}>{not}</Text>
        </View>
      )}

      {/* Alttaki yuvarlak düğmeler: Harita, Günlük ödül (büyük), Arkadaş daveti, Ayarlar */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', marginBottom: ek.bottom + 28 }}>
        <AltDugme boy={dugmeBoy} yazi={t('Harita')} etiket={t('Harita, bütün seviyeler')} onPress={haritaAc} gece={gece}>
          <HaritaSimge boy={dugmeBoy * 0.62} />
        </AltDugme>
        <AltDugme
          boy={dugmeBoy * 1.15}
          yazi={t('Günlük ödül')}
          etiket={!gucAcik ? t('Günlük ödül, seviye {n} ile açılır', { n: GUC_SEVIYE }) : gunlukVar ? t('Günlük ödül, bugünün ödülü hazır') : t('Günlük ödül, bugünkü alındı')}
          onPress={gucAcik ? gunlukAc : () => kilitNotu(GUC_SEVIYE)}
          kilitli={!gucAcik}
          renk="#fff4cc"
          gece={gece}
        >
          {RESIMLI_ARAYUZ ? <Simge ad="sepet" boy={dugmeBoy * 0.82} /> : <Sepet boy={dugmeBoy * 0.8} />}
          {gunlukVar && (
            <Animated.View style={[ast.nokta, { transform: [{ scale: nokta.interpolate({ inputRange: [0, 1], outputRange: [1, 1.3] }) }] }]}>
              <Text style={ast.noktaYazi}>!</Text>
            </Animated.View>
          )}
        </AltDugme>
        {gorevAc && (
          <AltDugme
            boy={dugmeBoy}
            yazi={t('Görevler')}
            etiket={!gorevAcikMi ? t('Günlük görevler, seviye {n} ile açılır', { n: GOREV_SEVIYE }) : gorevVar ? t('Günlük görevler, alınacak ödül var') : t('Günlük görevler')}
            onPress={gorevAcikMi ? gorevAc : () => kilitNotu(GOREV_SEVIYE)}
            kilitli={!gorevAcikMi}
            gece={gece}
          >
            {RESIMLI_ARAYUZ ? <Simge ad="gorev" boy={dugmeBoy * 0.72} /> : <Text style={{ fontSize: dugmeBoy * 0.42 }}>📜</Text>}
            {gorevVar && (
              <Animated.View style={[ast.nokta, { transform: [{ scale: nokta.interpolate({ inputRange: [0, 1], outputRange: [1, 1.3] }) }] }]}>
                <Text style={ast.noktaYazi}>!</Text>
              </Animated.View>
            )}
          </AltDugme>
        )}
        {davetAc && (
          <AltDugme boy={dugmeBoy} yazi={t('Davet')} etiket={t('Arkadaşını davet et')} onPress={davetAc} gece={gece}>
            {RESIMLI_ARAYUZ ? <Simge ad="davetHediye" boy={dugmeBoy * 0.7} /> : <Text style={{ fontSize: dugmeBoy * 0.42 }}>🎁</Text>}
          </AltDugme>
        )}
        <AltDugme boy={dugmeBoy} yazi={t('Ayarlar')} etiket={t('Ayarlar')} onPress={ayarlarAc} gece={gece}>
          {RESIMLI_ARAYUZ ? <Simge ad="disli" boy={dugmeBoy * 0.62} /> : <Text style={{ fontSize: dugmeBoy * 0.42 }}>⚙️</Text>}
        </AltDugme>
      </View>
    </View>
  );
}

function AltDugme({ boy, yazi, etiket, onPress, kilitli, renk, gece, children }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiket}
      onPress={onPress || undefined}
      style={({ pressed }) => [{ alignItems: 'center', marginHorizontal: 5 }, pressed && !kilitli && { transform: [{ scale: 0.93 }] }, kilitli && { opacity: 0.55 }]}
    >
      <YuvarlakZemin boy={boy} renk={renk}>
        {children}
        {kilitli && (RESIMLI_ARAYUZ ? <Simge ad="kilit" boy={boy * 0.4} stil={{ position: 'absolute', right: -4, bottom: -4 }} /> : <Text style={{ position: 'absolute', right: -2, bottom: -2, fontSize: boy * 0.28 }}>🔒</Text>)}
      </YuvarlakZemin>
      {!RESIMLI_ARAYUZ && (
        <Text style={[ast.altYazi, gece && { color: '#ffffff' }]} importantForAccessibility="no" accessibilityElementsHidden>
          {yazi}
        </Text>
      )}
    </Pressable>
  );
}

const ast = {
  rozet: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.88)', borderRadius: 18, paddingHorizontal: 12, paddingVertical: 5, margin: 4 },
  rozetYazi: oy({ fontSize: 17, fontWeight: '900', color: '#5a2c0c', marginLeft: 5 }),
  logo: oy({ fontSize: 48, fontWeight: '900', color: '#ffffff', textShadowColor: '#7a3a0c', textShadowRadius: 0, textShadowOffset: { width: 0, height: 4 }, textAlign: 'center' }),
  bolum: oy({ marginTop: 4, fontSize: 17, fontWeight: '800', color: '#8f6b48' }),
  oyna: { paddingVertical: 14, paddingHorizontal: 64, borderRadius: 34, alignItems: 'center', borderBottomWidth: 6 },
  rozetResim: { backgroundColor: 'transparent', marginHorizontal: 3, paddingHorizontal: 12, paddingVertical: 9 },
  oynaResim: { width: 236, height: 110, paddingBottom: 10, alignItems: 'center', justifyContent: 'center' },
  oynaYazi: oy({ color: '#ffffff', fontSize: 36, fontWeight: '900', textShadowColor: 'rgba(130,50,0,0.55)', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } }),
  oynaAlt: oy({ color: '#fff4e0', fontSize: 16, fontWeight: '800', marginTop: -2 }),
  altYazi: oy({ marginTop: 6, fontSize: 15, fontWeight: '900', color: '#5a2c0c', textShadowColor: '#ffffff', textShadowRadius: 4, textShadowOffset: { width: 0, height: 0 } }),
  nokta: { position: 'absolute', right: -4, top: -4, width: 26, height: 26, borderRadius: 13, backgroundColor: '#ff3b4e', borderWidth: 3, borderColor: '#ffffff', alignItems: 'center', justifyContent: 'center' },
  noktaYazi: oy({ color: '#ffffff', fontSize: 14, fontWeight: '900', lineHeight: 16 }),
};
