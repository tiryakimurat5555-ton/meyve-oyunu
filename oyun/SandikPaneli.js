// Yıldız sandığının görünen parçaları (23 Aralık 2026): ana ekrandaki satır, sonuç kartındaki dolan çubuk ve açılış kartı.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Pressable, View } from 'react-native';
import { Text } from './Yazi';
import { GirisKart, st, oy, SekerDugme, ARAYUZ_RESIM, PanoArka } from './gorsel';
import { Sandik } from './arayuz';
import { Cubuk, OdulSimge } from './GorevPaneli';
import { odulMetni } from './Paneller';
import { SANDIK_YILDIZ, buyukSandikMi, sandikDurumu, yildizSandikOdulu } from './yildizSandigi';
import { cal } from './ses';
import { t } from './dil';

const etiketi = (d) => (d.hazir ? t('Yıldız sandığı hazır, aç') : t('Yıldız sandığı, {m} yıldızdan {n} tanesi toplandı', { n: d.n, m: SANDIK_YILDIZ }));

function DoluCubuk({ n, genislik }) {
  return (
    <View style={{ justifyContent: 'center' }}>
      <Cubuk oran={n / SANDIK_YILDIZ} genislik={genislik} />
      <View style={{ position: 'absolute', left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={sst.sayi}>{n}/{SANDIK_YILDIZ}</Text>
      </View>
    </View>
  );
}

// Ana ekranda Oyna'nın üstünde; hazırken sandık zıplar ve pano altın olur
export function SandikSatiri({ durum, onPress }) {
  const a = useRef(new Animated.Value(0)).current;
  const hazir = durum.hazir > 0;
  useEffect(() => {
    a.setValue(0);
    if (!hazir) return undefined;
    const d = Animated.loop(Animated.sequence([
      Animated.timing(a, { toValue: 1, duration: 220, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(a, { toValue: 0, duration: 260, easing: Easing.in(Easing.quad), useNativeDriver: true }),
      Animated.delay(700),
    ]));
    d.start();
    return () => d.stop();
  }, [hazir]);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={etiketi(durum)} onPress={onPress}
      style={({ pressed }) => [sst.satir, pressed && { transform: [{ scale: 0.96 }] }]}>
      <PanoArka tur={hazir ? 'altin' : 'krem'} kose={14} />
      <Animated.View style={{ marginVertical: -8, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [0, -9] }) }] }}>
        <Sandik boy={56} parlak={hazir} />
      </Animated.View>
      <View style={{ width: 142, marginLeft: 8, alignItems: 'center', justifyContent: 'center' }}>
        {hazir ? (
          <Text style={sst.ac} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{t('Sandığı aç')}</Text>
        ) : (
          <DoluCubuk n={durum.n} genislik={142} />
        )}
      </View>
      {!hazir && <Image source={ARAYUZ_RESIM.yildizDolu} style={{ width: 24, height: 24, marginLeft: 6 }} resizeMode="contain" fadeDuration={0} />}
    </Pressable>
  );
}

// Sonuç kartı: yeni kazanılan yıldızlar tek tek sandığa uçar, çubuk dolar
export function SandikDolus({ onceki, yeni, alinan }) {
  const fark = Math.max(0, yeni - onceki);
  const [uctu, setUctu] = useState(0);
  const ucus = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;
  const zipla = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const z = [];
    for (let i = 0; i < Math.min(3, fark); i++)
      z.push(setTimeout(() => {
        Animated.timing(ucus[i], { toValue: 1, duration: 420, easing: Easing.in(Easing.quad), useNativeDriver: true }).start();
        z.push(setTimeout(() => {
          setUctu(i + 1);
          cal('pling', 0.6);
          zipla.setValue(1.18);
          Animated.spring(zipla, { toValue: 1, friction: 4, useNativeDriver: true }).start();
        }, 430));
      }, 1700 + i * 330));
    return () => z.forEach(clearTimeout);
  }, []);
  const d = sandikDurumu(onceki + Math.min(uctu, fark), alinan);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 6 }} accessible accessibilityLabel={sandikDurumu(yeni, alinan).hazir ? t('Yıldız sandığı hazır') : etiketi(sandikDurumu(yeni, alinan))}>
      <Animated.View style={{ transform: [{ scale: zipla }] }}>
        <Sandik boy={48} parlak={d.hazir > 0} />
      </Animated.View>
      <View style={{ marginLeft: 8 }}>
        <DoluCubuk n={d.n} genislik={150} />
      </View>
      {ucus.slice(0, Math.min(3, fark)).map((u, i) => (
        <Animated.View key={i} pointerEvents="none" style={{ position: 'absolute', left: 8, top: 6, opacity: u.interpolate({ inputRange: [0, 0.05, 0.9, 1], outputRange: [0, 1, 1, 0] }), transform: [
          { translateX: u.interpolate({ inputRange: [0, 1], outputRange: [34 + i * 62, 0] }) },
          { translateY: u.interpolate({ inputRange: [0, 1], outputRange: [-110, 0] }) },
          { scale: u.interpolate({ inputRange: [0, 1], outputRange: [1.3, 0.7] }) },
        ] }}>
          <Image source={ARAYUZ_RESIM.yildizDolu} style={{ width: 34, height: 34 }} resizeMode="contain" fadeDuration={0} />
        </Animated.View>
      ))}
    </View>
  );
}

// Açılış kartı. ac(): sandığı açar, ödülü döndürür
export function SandikPaneli({ durum, acik, ac, kapat }) {
  const [cikan, setCikan] = useState(null); // { odul, no }
  const a = useRef(new Animated.Value(1)).current;
  const sira = cikan ? cikan.sira : durum.sira;
  const odul = cikan ? cikan.odul : yildizSandikOdulu(durum.sira, acik);
  const hazir = durum.hazir > 0;
  const acBas = () => {
    const s = durum.sira;
    const o = ac();
    if (!o) return;
    setCikan({ odul: o, sira: s });
    a.setValue(0);
    Animated.spring(a, { toValue: 1, friction: 4, tension: 60, useNativeDriver: true }).start();
  };
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={buyukSandikMi(sira) ? t('Büyük yıldız sandığı') : t('Yıldız sandığı')}>
        <Animated.View style={{ marginTop: 6, transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }] }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <Sandik boy={buyukSandikMi(sira) ? 150 : 124} acik={!!cikan} parlak={!!cikan || hazir} />
        </Animated.View>
        {/* Çubuk açılınca da durur (sıradaki sandığın doluluğu): kartın boyu değişip zıplamasın */}
        <View style={{ marginTop: 8 }} accessible accessibilityLabel={hazir ? t('Yıldız sandığı hazır') : etiketi(durum)}>
          <DoluCubuk n={durum.n} genislik={210} />
        </View>
        <View style={sst.odul} accessible accessibilityLabel={cikan ? t('Kazandın: {odul}', { odul: odulMetni(odul) }) : t('İçinde: {odul}', { odul: odulMetni(odul) })}>
          <PanoArka tur="altin" kose={18} />
          <Text style={sst.odulBaslik}>{cikan ? t('Kazandın!') : t('İçinde')}</Text>
          <Animated.View style={{ transform: [{ scale: a }] }}>
            <OdulSimge odul={odul} boy={34} sar />
          </Animated.View>
        </View>
        {/* Yeşil düğmenin yeri (76 + 16) sandık bitince de aynı kalır */}
        {!hazir && (
          <View style={{ height: 76, marginTop: 16, justifyContent: 'center' }}>
            <Text style={[st.kartAlt, { textAlign: 'center' }]}>{t('Yeni kazandığın her yıldız sandığı doldurur.')}</Text>
          </View>
        )}
        {hazir && <SekerDugme etiket={cikan ? t('Sıradaki sandık') : t('Sandığı aç: {odul}', { odul: odulMetni(odul) })} yazi={cikan ? t('Sıradaki sandık') : t('Sandığı aç')} onPress={cikan ? () => { cal('dugme'); setCikan(null); } : acBas} />}
        <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} />
      </GirisKart>
    </View>
  );
}

const sst = {
  satir: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  sayi: oy({ fontSize: 14, color: '#ffffff', textShadowColor: '#4a2208', textShadowRadius: 3, textShadowOffset: { width: 0, height: 1 } }),
  ac: oy({ fontSize: 21, color: '#5a2c0c' }),
  odul: { alignItems: 'center', paddingHorizontal: 18, paddingVertical: 12, marginTop: 12, alignSelf: 'stretch' },
  odulBaslik: oy({ fontSize: 17, color: '#5a2c0c', marginBottom: 6 }),
};
