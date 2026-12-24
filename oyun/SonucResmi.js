// Sonucu resimli paylaşma (24 Aralık 2026, Murat): "Sonucu paylaş"a basınca bölümün sahnesi üstünde yıldızlı, puanlı kart
// ekranda belirir, resmi çekilir (1080x1350) ve telefonun paylaşma penceresi resim + yazıyla açılır.
// Davet kodu resimde de yazar: bazı uygulamalar resimle gelen yazıyı atıyor.
// Yerel parçalar (react-native-view-shot; Android'de OyunBasarim.resimPaylas) YALNIZ YENİ MAĞAZA DERLEMESİYLE gelir;
// yoksa RESIM_VAR false, eskisi gibi yalnız yazı paylaşılır.
import React, { useEffect, useRef } from 'react';
import { Animated, Image, NativeModules, PixelRatio, Platform, Share, TurboModuleRegistry, View, useWindowDimensions } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { Text } from './Yazi';
import { ARAYUZ_RESIM, KurdeleBaslik, MEYVELER, PanoArka, TAM, oy, st } from './gorsel';
import { t } from './dil';

let cek = null;
try {
  const yerel = (TurboModuleRegistry && TurboModuleRegistry.get && TurboModuleRegistry.get('RNViewShot')) || (NativeModules && NativeModules.RNViewShot);
  if (yerel) cek = require('react-native-view-shot').captureRef;
} catch (e) {
  cek = null;
}
const oyunModulu = Platform.OS === 'android' ? requireOptionalNativeModule('OyunBasarim') : null;
if (Platform.OS === 'android' && !(oyunModulu && oyunModulu.resimPaylas)) cek = null;
export const RESIM_VAR = !!cek || !!globalThis.__denemeResim;

export async function resimPaylas(uri, yazi) {
  if (Platform.OS === 'android') return oyunModulu.resimPaylas(uri, yazi, 'Prism Orchard');
  return Share.share({ url: uri, message: yazi });
}

// x: { no, yildiz, puan (yazılmış), rekor, kod, sahne }; bitti(uri | null) bir kez çağrılır
export default function SonucResmi({ x, bitti }) {
  const { width: EG, height: EY } = useWindowDimensions();
  const g = Math.round(Math.min(EG - 56, (EY - 160) / 1.25, 340));
  const y = Math.round(g * 1.25);
  const ref = useRef(null);
  const a = useRef(new Animated.Value(0)).current;
  const hazir = useRef(0);
  const bitince = useRef(bitti);
  bitince.current = bitti;
  const cekildi = useRef(false);
  const cekim = async () => {
    if (cekildi.current || globalThis.__denemeResim === 'dur') return;
    cekildi.current = true;
    let uri = null;
    try {
      const k = Platform.OS === 'ios' ? PixelRatio.get() : 1; // iPhone'da ölçü nokta, Android'de piksel
      uri = globalThis.__denemeResim ? 'deneme' : await cek(ref, { format: 'jpg', quality: 0.92, width: 1080 / k, height: 1350 / k, result: 'tmpfile' });
    } catch (e) {}
    bitince.current(uri);
  };
  // Sahne ve çerçeve yüklenince (en geç 1,6 sn) bir an bekleyip çek
  const yuklendi = () => {
    if (++hazir.current === 2) setTimeout(cekim, 450);
  };
  useEffect(() => {
    Animated.spring(a, { toValue: 1, speed: 14, bounciness: 8, useNativeDriver: true }).start();
    const z = setTimeout(cekim, 1600);
    return () => {
      clearTimeout(z);
      cekildi.current = true;
    };
  }, []);
  const o = g / 340;
  return (
    <View style={[st.perde, { zIndex: 90 }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Animated.View style={{ transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }] }}>
        <View ref={ref} collapsable={false} style={{ width: g, height: y, backgroundColor: '#cfe3ff', overflow: 'hidden', alignItems: 'center' }}>
          <Image source={x.sahne} onLoad={yuklendi} style={{ position: 'absolute', left: 0, bottom: 0, width: g, height: (g * 1912) / 1080 }} resizeMode="cover" fadeDuration={0} />
          <View style={{ width: g * 0.62, height: g * 0.28, marginTop: 3 * o, alignItems: 'center', justifyContent: 'center' }}>
            <Image source={ARAYUZ_RESIM.logo_afis} style={{ position: 'absolute', left: 0, top: 0, width: g * 0.62, height: g * 0.28 }} resizeMode="stretch" fadeDuration={0} />
            <Text style={oy({ fontSize: 21 * o, marginTop: -g * 0.056, color: '#7a3a0c', textShadowColor: '#fff4d6', textShadowRadius: 0, textShadowOffset: { width: 0, height: 1.5 } })}>Prism Orchard</Text>
          </View>
          <View style={{ width: g * 0.86, marginTop: 32 * o, paddingBottom: 13 * o, alignItems: 'center' }}>
            <PanoArka kose={26 * o} hazir={yuklendi} />
            <View style={{ height: 40 * o, justifyContent: 'flex-end' }}>
              <View style={{ transform: [{ scale: o }] }}><KurdeleBaslik yazi={t('Seviye {n} tamam!', { n: x.no })} acildi={false} /></View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 4 * o }}>
              {[0, 1, 2].map((i) => (
                <Image key={i} source={i < x.yildiz ? ARAYUZ_RESIM.yildizDolu : ARAYUZ_RESIM.yildizBos} style={{ width: (i === 1 ? 72 : 58) * o, height: (i === 1 ? 72 : 58) * o, marginHorizontal: 2 * o, marginBottom: i === 1 ? 8 * o : 0 }} resizeMode="contain" fadeDuration={0} />
              ))}
            </View>
            <Text style={oy({ fontSize: 40 * o, color: '#5a2c0c', marginTop: 0 })}>{x.puan}</Text>
            {x.rekor ? <Text style={oy({ fontSize: 18 * o, color: '#c2185b' })}>{t('Yeni rekor!')}</Text> : null}
          </View>
          <View style={{ flex: 1 }} />
          <View style={{ flexDirection: 'row', marginBottom: 4 * o }}>
            {MEYVELER.map((m, i) => (
              <Image key={i} source={m.resim} style={{ width: 36 * o, height: 36 * o, marginHorizontal: 1 }} resizeMode="contain" fadeDuration={0} />
            ))}
          </View>
          {x.kod ? (
            <View style={{ height: 34 * o, paddingHorizontal: 18 * o, marginBottom: 8 * o, justifyContent: 'center' }}>
              <PanoArka tur="altin" kose={14 * o} />
              <Text style={oy({ fontSize: 16 * o, color: '#5a2c0c' })}>{`${t('Davet kodu')}: ${x.kod}`}</Text>
            </View>
          ) : <View style={{ height: 12 * o }} />}
        </View>
      </Animated.View>
    </View>
  );
}
