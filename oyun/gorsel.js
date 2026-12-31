// Görsel parçalar: meyveler, özel parça görünümleri, efektler, kutular, kartlar.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AccessibilityInfo, Animated, Easing, Image, Platform, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useDonus, useSusDongu, useDonusSayisi } from './sakin';
import { StatusBar } from 'expo-status-bar';
import { Text } from './Yazi';

// Oyunun yazı tipi (16 Aralık 2026, Murat: yazılar oyun temasına uygun olsun).
// assets/font/PrismBahce.ttf: Lilita One'dan türetildi, Türkçe ş ğ İ eklendi (App.js useFonts ile yüklenir).
export const OYUN_YAZI = 'PrismBahce';
export const oy = (o) => ({ ...o, fontFamily: OYUN_YAZI, fontWeight: 'normal' });
// Tema renkleri: koyu bal kahvesi sayılar, açık kahve başlıklar
export const YAZI_RENK = { koyu: '#5a2c0c', orta: '#9a5820', soluk: '#8f6b48' };
import { EkKatman, YeniParca, yeniParcaMi, RESIMLI_NESNE, NESNE_RESIM, ZeminResim } from './gorsel2';

export const TOHUM_TUR = 21; // mantik.js TOHUM ile aynı
export const YUMURTA_TUR = 24; // mantik.js YUMURTA
export const CIVCIV_TUR = 25; // mantik.js CIVCIV
export const ANAHTAR_TUR = 26; // mantik.js ANAHTAR
export const BALON_TUR = 27; // mantik.js BALON
export const KURBAGA_TUR = 28; // mantik.js KURBAGA
export const FENER_TUR = 29; // mantik.js FENER
export const KOVAN_TUR = 31; // mantik.js KOVAN
export const DOMINO_TUR = 32; // mantik.js DOMINO
export const KARTOPU_TUR = 33; // mantik.js KARTOPU
export const ISTIRIDYE_TUR = 34; // mantik.js ISTIRIDYE
const KURBAGA_DOY = 5;
export const FICI_TUR = 22; // mantik.js FICI
export const FICI_ODUL_TUR = 23; // mantik.js FICI_ODUL

export const MEYVELER = [
  { ad: 'cilek', koyu: '#a3122a', isim: 'Çilek', renk: '#ff3b4e', resim: require('../assets/meyve/cilek.png'), satir: require('../assets/meyve/cilek_satir.png'), sutun: require('../assets/meyve/cilek_sutun.png') },
  { ad: 'limon', koyu: '#b98a00', isim: 'Limon', renk: '#ffd21f', resim: require('../assets/meyve/limon.png'), satir: require('../assets/meyve/limon_satir.png'), sutun: require('../assets/meyve/limon_sutun.png') },
  { ad: 'uzum', koyu: '#5a1fa8', isim: 'Üzüm', renk: '#a24dff', resim: require('../assets/meyve/uzum.png'), satir: require('../assets/meyve/uzum_satir.png'), sutun: require('../assets/meyve/uzum_sutun.png') },
  { ad: 'portakal', koyu: '#b8540a', isim: 'Portakal', renk: '#ff8a1f', resim: require('../assets/meyve/portakal.png'), satir: require('../assets/meyve/portakal_satir.png'), sutun: require('../assets/meyve/portakal_sutun.png') },
  { ad: 'elma', koyu: '#3f7d0f', isim: 'Elma', renk: '#7ed321', resim: require('../assets/meyve/elma.png'), satir: require('../assets/meyve/elma_satir.png'), sutun: require('../assets/meyve/elma_sutun.png') },
  { ad: 'erik', koyu: '#1c2f8a', isim: 'Erik', renk: '#4263eb', resim: require('../assets/meyve/erik.png'), satir: require('../assets/meyve/erik_satir.png'), sutun: require('../assets/meyve/erik_sutun.png') },
];

// Tüm alanı kaplayan katman. StyleSheet.absoluteFillObject bu React Native sürümünde yok (telefonda boş geliyordu).
export const TAM = { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 };

const DONGU = (deger, sure) =>
  Animated.loop(
    Animated.sequence([
      Animated.timing(deger, { toValue: 1, duration: sure, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(deger, { toValue: 0, duration: sure, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ])
  );

// ---------- Özel parça görünümleri (kodla; ileride resimle değişebilir) ----------
// Çizgili: meyvenin üstünde parlayan üç çizgi ve iki uçta ok
function CizgilerKod({ H, yon, renk }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const d = DONGU(a, 500);
    d.start();
    return () => d.stop();
  }, []);
  const yatay = yon === 'satir';
  const uz = H * 0.78;
  const ka = H * 0.07;
  return (
    <Animated.View
      pointerEvents="none"
      style={{ ...TAM, alignItems: 'center', justifyContent: 'center', opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.75, 1] }), transform: [{ rotate: yatay ? '0deg' : '90deg' }] }}
    >
      {[-1, 0, 1].map((k) => (
        <View
          key={k}
          style={{
            position: 'absolute',
            width: uz,
            height: ka,
            borderRadius: ka,
            backgroundColor: '#ffffff',
            borderWidth: 1,
            borderColor: renk,
            transform: [{ translateY: k * H * 0.16 }],
          }}
        />
      ))}
      {[-1, 1].map((k) => (
        <View
          key={'o' + k}
          style={{
            position: 'absolute',
            width: 0,
            height: 0,
            borderTopWidth: H * 0.09,
            borderBottomWidth: H * 0.09,
            borderTopColor: 'transparent',
            borderBottomColor: 'transparent',
            [k < 0 ? 'borderRightWidth' : 'borderLeftWidth']: H * 0.12,
            [k < 0 ? 'borderRightColor' : 'borderLeftColor']: '#ffffff',
            transform: [{ translateX: k * H * 0.44 }],
          }}
        />
      ))}
    </Animated.View>
  );
}

// Bomba: meyvenin arkasında nabız gibi atan renkli hale ve dönen kesikli halka
function BombaHaleKod({ H, renk }) {
  const a = useRef(new Animated.Value(0)).current;
  const d = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const n = DONGU(a, 380);
    const r = Animated.loop(Animated.timing(d, { toValue: 1, duration: 2400, easing: Easing.linear, useNativeDriver: true }));
    n.start();
    r.start();
    return () => {
      n.stop();
      r.stop();
    };
  }, []);
  const b = H * 0.98;
  return (
    <>
      <Animated.View
        style={{
          position: 'absolute',
          width: b,
          height: b,
          borderRadius: b / 2,
          backgroundColor: renk,
          opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0.9] }),
          transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1.06] }) }],
        }}
      />
      <Animated.View
        style={{
          position: 'absolute',
          width: b,
          height: b,
          borderRadius: b / 2,
          borderWidth: 3.5,
          borderStyle: 'dashed',
          borderColor: '#ffffff',
          transform: [{ rotate: d.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }],
        }}
      />
      <Animated.View
        style={{
          position: 'absolute',
          top: H * 0.02,
          right: H * 0.08,
          width: H * 0.24,
          height: H * 0.24,
          borderRadius: H,
          backgroundColor: '#fff3a0',
          borderWidth: 2,
          borderColor: '#ff9d00',
          opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }),
          transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1.15] }) }],
          zIndex: 2,
        }}
      />
    </>
  );
}

// Gökkuşağı: beyaz parlak çekirdeğin çevresinde dönen altı renkli boncuk
function GokkusagiKureKod({ H }) {
  const d = useRef(new Animated.Value(0)).current;
  const n = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const r = Animated.loop(Animated.timing(d, { toValue: 1, duration: 2600, easing: Easing.linear, useNativeDriver: true }));
    const p = DONGU(n, 450);
    r.start();
    p.start();
    return () => {
      r.stop();
      p.stop();
    };
  }, []);
  const b = H * 0.86;
  const bon = H * 0.24;
  return (
    <View style={{ width: b, height: b, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: b * 0.62,
          height: b * 0.62,
          borderRadius: b,
          backgroundColor: '#fffdf0',
          borderWidth: 3,
          borderColor: '#ffe066',
          transform: [{ scale: n.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1.08] }) }],
        }}
      />
      <Animated.View style={{ position: 'absolute', width: b, height: b, transform: [{ rotate: d.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
        {MEYVELER.map((m, i) => {
          const aci = (i / 6) * Math.PI * 2;
          return (
            <View
              key={m.ad}
              style={{
                position: 'absolute',
                left: b / 2 - bon / 2 + Math.cos(aci) * (b / 2 - bon / 2),
                top: b / 2 - bon / 2 + Math.sin(aci) * (b / 2 - bon / 2),
                width: bon,
                height: bon,
                borderRadius: bon,
                backgroundColor: m.renk,
                borderWidth: 1.5,
                borderColor: '#ffffff',
              }}
            >
              <View style={{ position: 'absolute', left: bon * 0.2, top: bon * 0.15, width: bon * 0.32, height: bon * 0.32, borderRadius: bon, backgroundColor: 'rgba(255,255,255,0.85)' }} />
            </View>
          );
        })}
      </Animated.View>
    </View>
  );
}

// Efekt resimleri (araclar/efekt-resimleri.py): renk başına ışın, halka ve damla. Efektin rengi (hex) en yakın takıma bağlanır.
const EFEKT = [
  { rgb: [255, 59, 78], koyu: '#8f0f24', isin: require('../assets/efekt/isin_cilek.webp'), halka: require('../assets/efekt/halka_cilek.webp'), damla: require('../assets/efekt/damla_cilek.webp') },
  { rgb: [255, 210, 31], koyu: '#8a5a00', isin: require('../assets/efekt/isin_limon.webp'), halka: require('../assets/efekt/halka_limon.webp'), damla: require('../assets/efekt/damla_limon.webp') },
  { rgb: [162, 77, 255], koyu: '#4a1590', isin: require('../assets/efekt/isin_uzum.webp'), halka: require('../assets/efekt/halka_uzum.webp'), damla: require('../assets/efekt/damla_uzum.webp') },
  { rgb: [255, 138, 31], koyu: '#93400a', isin: require('../assets/efekt/isin_portakal.webp'), halka: require('../assets/efekt/halka_portakal.webp'), damla: require('../assets/efekt/damla_portakal.webp') },
  { rgb: [126, 211, 33], koyu: '#2f6409', isin: require('../assets/efekt/isin_elma.webp'), halka: require('../assets/efekt/halka_elma.webp'), damla: require('../assets/efekt/damla_elma.webp') },
  { rgb: [66, 99, 235], koyu: '#16256f', isin: require('../assets/efekt/isin_erik.webp'), halka: require('../assets/efekt/halka_erik.webp'), damla: require('../assets/efekt/damla_erik.webp') },
  { rgb: [90, 176, 255], koyu: '#0f4f8f', isin: require('../assets/efekt/isin_mavi.webp'), halka: require('../assets/efekt/halka_mavi.webp'), damla: require('../assets/efekt/damla_mavi.webp') },
  { rgb: [255, 138, 216], koyu: '#9c1f76', isin: require('../assets/efekt/isin_pembe.webp'), halka: require('../assets/efekt/halka_pembe.webp'), damla: require('../assets/efekt/damla_pembe.webp') },
  { rgb: [168, 105, 46], koyu: '#5a3210', isin: require('../assets/efekt/isin_kahve.webp'), halka: require('../assets/efekt/halka_kahve.webp'), damla: require('../assets/efekt/damla_kahve.webp') },
];
const PARLAMA = require('../assets/efekt/parlama.webp');
const YILDIZ_ISIK = require('../assets/efekt/yildiz.webp');
// İlk patlamada resim gecikmesin: tahta kurulurken görünmeden yüklenir
export function EfektOnYukle() {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width: 1, height: 1, opacity: 0, overflow: 'hidden' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {[SECIM, PARLAMA, YILDIZ_ISIK, ...EFEKT.flatMap((e) => [e.isin, e.halka, e.damla])].map((r, i) => <Image key={i} source={r} fadeDuration={0} style={{ position: 'absolute', width: 1, height: 1 }} />)}
    </View>
  );
}
const efektBellek = {};
function efektTakimi(renk) {
  if (efektBellek[renk]) return efektBellek[renk];
  const m = /^#([0-9a-f]{6})$/i.exec(renk || '');
  if (!m) return EFEKT[1];
  const n = parseInt(m[1], 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255];
  let en = EFEKT[1];
  let d = 1e9;
  for (const e of EFEKT) {
    const u = (e.rgb[0] - c[0]) ** 2 + (e.rgb[1] - c[1]) ** 2 + (e.rgb[2] - c[2]) ** 2;
    if (u < d) { d = u; en = e; }
  }
  return (efektBellek[renk] = en);
}

// ---------- Özel parça efektleri ----------
// Işın: satır ya da sütun boyunca parlayan çizgi (ortadan iki yana açılır)
export function Isin({ e, H, N, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 480, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const yatay = e.yon === 'satir';
  const boy = H * N;
  const kalin = H * 1.15;
  // Işın patlayan meyveden iki yana açılır (tahtanın ortasından değil)
  const kay = ((yatay ? e.c : e.r) + 0.5) * H - boy / 2;
  const ac = t.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0.05, 1, 1] });
  const kayma = t.interpolate({ inputRange: [0, 0.3, 1], outputRange: [kay * 0.95, 0, 0] });
  const ince = t.interpolate({ inputRange: [0, 0.35, 1], outputRange: [0.7, 1.1, 0.55] });
  return (
    <Animated.Image
      source={efektTakimi(e.renk).isin}
      resizeMode="stretch"
      fadeDuration={0}
      style={{
        position: 'absolute',
        left: yatay ? 0 : (e.c + 0.5) * H - boy / 2,
        top: yatay ? (e.r + 0.5) * H - kalin / 2 : (boy - kalin) / 2,
        width: boy,
        height: kalin,
        opacity: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1, 0] }),
        transform: yatay ? [{ translateX: kayma }, { scaleX: ac }, { scaleY: ince }] : [{ translateY: kayma }, { rotate: '90deg' }, { scaleX: ac }, { scaleY: ince }],
      }}
    />
  );
}

// Dalga: bomba patlamasında genişleyen dolu ışık ve halka (yaricap: hücre cinsinden)
export function Dalga({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const b = H * (e.yaricap * 2 + 1) * 1.12;
  const kutu = { position: 'absolute', left: (e.c + 0.5) * H - b / 2, top: (e.r + 0.5) * H - b / 2, width: b, height: b };
  return (
    <>
      <Animated.Image source={PARLAMA} fadeDuration={0} style={[kutu, { opacity: t.interpolate({ inputRange: [0, 0.35, 0.8], outputRange: [1, 0.9, 0], extrapolate: 'clamp' }), transform: [{ scale: t.interpolate({ inputRange: [0, 0.5], outputRange: [0.35, 1.25], extrapolate: 'clamp' }) }] }]} />
      <Animated.Image source={efektTakimi(e.renk || '#ff8a1f').halka} fadeDuration={0} style={[kutu, { opacity: t.interpolate({ inputRange: [0, 0.55, 1], outputRange: [1, 1, 0] }), transform: [{ scale: t.interpolate({ inputRange: [0, 1], outputRange: [0.25, 1.2] }) }] }]} />
    </>
  );
}

// Gökkuşağı ışınları: merkezden hedef hücrelere uzanan renkli ışık çizgileri
export function GokkusagiIsinlari({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 650, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const x0 = e.c * H + H / 2;
  const y0 = e.r * H + H / 2;
  return (
    <>
      {e.hedefler.map(([r, c], i) => {
        const x1 = c * H + H / 2;
        const y1 = r * H + H / 2;
        const uz = Math.hypot(x1 - x0, y1 - y0);
        if (uz < 1) return null;
        const aci = Math.atan2(y1 - y0, x1 - x0);
        const kalin = H * 0.5;
        return (
          <Animated.Image
            key={i}
            source={EFEKT[i % 6].isin}
            resizeMode="stretch"
            fadeDuration={0}
            style={{
              position: 'absolute',
              left: (x0 + x1) / 2 - uz / 2,
              top: (y0 + y1) / 2 - kalin / 2,
              width: uz,
              height: kalin,
              opacity: t.interpolate({ inputRange: [0, 0.2, 0.7, 1], outputRange: [0, 1, 1, 0] }),
              transform: [{ rotate: aci + 'rad' }, { scaleX: t.interpolate({ inputRange: [0, 0.35], outputRange: [0, 1], extrapolate: 'clamp' }) }],
            }}
          />
        );
      })}
    </>
  );
}

// Dönüşüm parıltısı: bir meyve özel parçaya dönüşürken çıkan yıldız
export function Donusum({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 500, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const b = H * 1.3;
  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: e.c * H + H / 2 - b / 2,
        top: e.r * H + H / 2 - b / 2,
        width: b,
        height: b,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: t.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }),
        transform: [{ rotate: t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '90deg'] }) }, { scale: t.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0.3, 1.1, 0.8] }) }],
      }}
    >
      <Image source={YILDIZ_ISIK} fadeDuration={0} style={{ width: b * 1.25, height: b * 1.25 }} />
    </Animated.View>
  );
}

// ---------- Engeller (kodla; ileride resimle değişebilir) ----------
// Buz: meyvenin üstünde yarı saydam mavi kristal katman ve parlama çizgileri
function BuzKatmanKod({ H }) {
  const b = H * 0.94;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b, borderRadius: H * 0.2, overflow: 'hidden' }}>
      <View style={{ ...TAM, backgroundColor: 'rgba(175,222,255,0.38)', borderRadius: H * 0.2, borderWidth: 2.5, borderColor: 'rgba(255,255,255,0.95)' }} />
      <View style={{ position: 'absolute', left: b * 0.12, top: -b * 0.1, width: b * 0.14, height: b * 0.8, backgroundColor: 'rgba(255,255,255,0.75)', transform: [{ rotate: '35deg' }] }} />
      <View style={{ position: 'absolute', left: b * 0.38, top: -b * 0.05, width: b * 0.06, height: b * 0.7, backgroundColor: 'rgba(255,255,255,0.55)', transform: [{ rotate: '35deg' }] }} />
      <View style={{ position: 'absolute', right: b * 0.1, bottom: b * 0.1, width: b * 0.16, height: b * 0.16, borderRadius: b, backgroundColor: 'rgba(255,255,255,0.8)' }} />
    </View>
  );
}

// Sarmaşık: meyvenin üstünden çapraz geçen iki yeşil dal, üzerinde yapraklar (meyvenin yüzü görünür kalır)
function Yaprakci({ x, y, boy, aci, renk }) {
  return (
    <View
      style={{
        position: 'absolute',
        left: x - boy / 2,
        top: y - boy * 0.3,
        width: boy,
        height: boy * 0.6,
        backgroundColor: renk,
        borderTopLeftRadius: boy * 0.6,
        borderBottomRightRadius: boy * 0.6,
        borderTopRightRadius: 2,
        borderBottomLeftRadius: 2,
        borderWidth: 1,
        borderColor: '#1f6b1a',
        transform: [{ rotate: `${aci}deg` }],
      }}
    />
  );
}
// Sis (Gece Bahçesi): altındaki meyveyi tamamen örten yumuşak, mor-gri bulut; ortada hafif sarmal ve iki küçük yıldız parıltısı
function SisKatmanKod({ H }) {
  const b = H * 0.96;
  const puf = (x, y, r, renk) => <View style={{ position: 'absolute', left: b * x - r, top: b * y - r, width: r * 2, height: r * 2, borderRadius: r, backgroundColor: renk }} />;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b, borderRadius: H * 0.22, overflow: 'hidden', backgroundColor: '#b9bfdc', borderWidth: 2, borderColor: '#e6e9f8' }}>
      {puf(0.2, 0.3, b * 0.28, '#c9cee7')}
      {puf(0.75, 0.25, b * 0.3, '#d3d7ee')}
      {puf(0.3, 0.8, b * 0.32, '#d0d4ec')}
      {puf(0.82, 0.78, b * 0.26, '#c5cae5')}
      {puf(0.52, 0.52, b * 0.3, '#dde0f3')}
      <View style={{ position: 'absolute', left: b * 0.3, top: b * 0.36, width: b * 0.4, height: b * 0.28, borderRadius: b, borderWidth: 2.5, borderColor: 'rgba(150,158,200,0.7)', borderBottomColor: 'transparent' }} />
      <Text style={{ position: 'absolute', left: b * 0.12, top: b * 0.06, fontSize: b * 0.2, lineHeight: b * 0.26, color: '#ffffff' }}>✦</Text>
      <Text style={{ position: 'absolute', left: b * 0.7, top: b * 0.62, fontSize: b * 0.15, lineHeight: b * 0.2, color: '#ffffff' }}>✦</Text>
    </View>
  );
}
export function SisIkon({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy }}>
      <SisKatman H={boy / 0.96} />
    </View>
  );
}

// Mantar (Mantar Ormanı): meyvenin köşelerinden çıkan kırmızı benekli sevimli mantarlar ve yosun çerçeve
function MantarTek({ x, y, boy }) {
  return (
    <View style={{ position: 'absolute', left: x - boy / 2, top: y - boy / 2, width: boy, height: boy }}>
      <View style={{ position: 'absolute', left: boy * 0.36, top: boy * 0.42, width: boy * 0.28, height: boy * 0.5, borderRadius: boy * 0.1, backgroundColor: '#fff4dc', borderWidth: 1, borderColor: '#c9a77a' }} />
      <View style={{ position: 'absolute', left: 0, top: 0, width: boy, height: boy * 0.6, borderTopLeftRadius: boy, borderTopRightRadius: boy, borderBottomLeftRadius: boy * 0.15, borderBottomRightRadius: boy * 0.15, backgroundColor: '#e8402e', borderWidth: 1.5, borderColor: '#9c1f12' }} />
      <View style={{ position: 'absolute', left: boy * 0.2, top: boy * 0.14, width: boy * 0.18, height: boy * 0.18, borderRadius: boy, backgroundColor: '#ffffff' }} />
      <View style={{ position: 'absolute', left: boy * 0.58, top: boy * 0.22, width: boy * 0.14, height: boy * 0.14, borderRadius: boy, backgroundColor: '#ffffff' }} />
    </View>
  );
}
function MantarKatmanKod({ H }) {
  const b = H * 0.96;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b, borderRadius: H * 0.2, borderWidth: 3, borderColor: 'rgba(110,150,60,0.85)' }}>
      <MantarTek x={b * 0.2} y={b * 0.8} boy={H * 0.38} />
      <MantarTek x={b * 0.82} y={b * 0.78} boy={H * 0.3} />
      <MantarTek x={b * 0.8} y={b * 0.18} boy={H * 0.24} />
    </View>
  );
}
function MantarIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy }}>
      <MantarTek x={boy / 2} y={boy / 2} boy={boy} />
    </View>
  );
}

// ---------- Kuş Yuvası ----------
// Yumurta: saman yuvada benekli krem yumurta; çatlayınca zikzak çatlak
function YumurtaKod({ H, kat }) {
  const b = H * 0.9;
  return (
    <View style={{ width: b, height: b, alignItems: 'center', justifyContent: 'flex-end' }}>
      <View style={{ position: 'absolute', bottom: b * 0.02, width: b * 0.96, height: b * 0.34, borderRadius: b, backgroundColor: '#c9984f', borderWidth: 2, borderColor: '#8a5f25' }}>
        {[0.15, 0.4, 0.65].map((x) => (
          <View key={x} style={{ position: 'absolute', left: b * x, top: b * 0.08, width: b * 0.2, height: 2, backgroundColor: '#8a5f25', transform: [{ rotate: '-20deg' }] }} />
        ))}
      </View>
      <View style={{ position: 'absolute', bottom: b * 0.16, width: b * 0.6, height: b * 0.76, borderRadius: b * 0.32, backgroundColor: '#fff7e6', borderWidth: 2, borderColor: '#d9c39a', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: b * 0.1, top: b * 0.12, width: b * 0.1, height: b * 0.18, borderRadius: b, backgroundColor: 'rgba(255,255,255,0.9)' }} />
        {[[0.32, 0.3], [0.18, 0.5], [0.4, 0.58]].map(([x, y], i) => (
          <View key={i} style={{ position: 'absolute', left: b * x, top: b * y, width: b * 0.07, height: b * 0.07, borderRadius: b, backgroundColor: '#e3b6d8' }} />
        ))}
        {kat <= 1 &&
          [[0.02, 0.36, 30], [0.14, 0.36, -30], [0.26, 0.36, 30], [0.38, 0.36, -30], [0.5, 0.36, 30]].map(([x, y, a], i) => (
            <View key={'c' + i} style={{ position: 'absolute', left: b * x, top: b * y, width: b * 0.14, height: 2.5, backgroundColor: '#6b4a1a', transform: [{ rotate: a + 'deg' }] }} />
          ))}
      </View>
    </View>
  );
}
// Civciv: tombul sarı civciv, gözler, turuncu gaga, küçük kanat
function CivcivKod({ H }) {
  const b = H * 0.78;
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: b, height: b * 0.92, borderRadius: b * 0.46, backgroundColor: '#ffd93a', borderWidth: 2, borderColor: '#d9a400' }}>
        <View style={{ position: 'absolute', left: b * 0.12, top: b * 0.08, width: b * 0.22, height: b * 0.14, borderRadius: b, backgroundColor: 'rgba(255,255,255,0.7)' }} />
        <View style={{ position: 'absolute', left: b * 0.28, top: b * 0.34, width: b * 0.1, height: b * 0.13, borderRadius: b, backgroundColor: '#2a1a08' }} />
        <View style={{ position: 'absolute', left: b * 0.6, top: b * 0.34, width: b * 0.1, height: b * 0.13, borderRadius: b, backgroundColor: '#2a1a08' }} />
        <View style={{ position: 'absolute', left: b * 0.4, top: b * 0.5, width: 0, height: 0, borderLeftWidth: b * 0.1, borderRightWidth: b * 0.1, borderTopWidth: b * 0.14, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: '#ff8a1f' }} />
        <View style={{ position: 'absolute', left: b * 0.14, top: b * 0.52, width: b * 0.12, height: b * 0.07, borderRadius: b, backgroundColor: 'rgba(255,130,130,0.55)' }} />
        <View style={{ position: 'absolute', left: b * 0.74, top: b * 0.52, width: b * 0.12, height: b * 0.07, borderRadius: b, backgroundColor: 'rgba(255,130,130,0.55)' }} />
        <View style={{ position: 'absolute', left: -b * 0.04, top: b * 0.56, width: b * 0.24, height: b * 0.18, borderRadius: b, backgroundColor: '#ffc61a', borderWidth: 1.5, borderColor: '#d9a400', transform: [{ rotate: '-25deg' }] }} />
      </View>
      <View style={{ position: 'absolute', top: H * 0.04, left: H * 0.46, width: H * 0.08, height: H * 0.12, borderRadius: H, backgroundColor: '#ffd93a', borderWidth: 1, borderColor: '#d9a400', transform: [{ rotate: '15deg' }] }} />
    </View>
  );
}
function CivcivIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center' }}>
      <Civciv H={boy * 1.15} />
    </View>
  );
}

// ---------- Kafes ve anahtar ----------
function KafesKatmanKod({ H }) {
  const b = H * 0.96;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b, borderRadius: H * 0.16, borderWidth: 3.5, borderColor: '#6b7a88', overflow: 'hidden' }}>
      {[0.22, 0.42, 0.62, 0.82].map((x) => (
        <View key={x} style={{ position: 'absolute', top: 0, bottom: 0, left: b * x - 2, width: 3.5, backgroundColor: '#7f8e9c', borderLeftWidth: 1, borderColor: '#c4ced8' }} />
      ))}
      <View style={{ position: 'absolute', left: 0, right: 0, top: b * 0.48, height: 3.5, backgroundColor: '#7f8e9c' }} />
      <View style={{ position: 'absolute', left: b * 0.36, top: b * 0.6, width: b * 0.28, height: b * 0.24, borderRadius: 4, backgroundColor: '#ffc61a', borderWidth: 1.5, borderColor: '#a87a00', alignItems: 'center' }}>
        <View style={{ marginTop: b * 0.06, width: b * 0.06, height: b * 0.08, borderRadius: b, backgroundColor: '#6b4a00' }} />
      </View>
      <View style={{ position: 'absolute', left: b * 0.4, top: b * 0.5, width: b * 0.2, height: b * 0.16, borderTopLeftRadius: b, borderTopRightRadius: b, borderWidth: 2.5, borderBottomWidth: 0, borderColor: '#a87a00' }} />
    </View>
  );
}
function KafesIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy }}>
      <KafesKatman H={boy / 0.96} />
    </View>
  );
}
// Anahtar: parlak altın anahtar, halkası ve dişleri
function AnahtarKod({ H }) {
  const b = H * 0.8;
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-35deg' }] }}>
      <View style={{ position: 'absolute', left: H * 0.12, top: H * 0.3, width: b * 0.46, height: b * 0.46, borderRadius: b, backgroundColor: '#ffd23f', borderWidth: 3, borderColor: '#b07800', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: b * 0.16, height: b * 0.16, borderRadius: b, backgroundColor: '#fff8d6', borderWidth: 2, borderColor: '#b07800' }} />
      </View>
      <View style={{ position: 'absolute', left: H * 0.46, top: H * 0.45, width: b * 0.56, height: b * 0.14, borderRadius: 3, backgroundColor: '#ffd23f', borderWidth: 2, borderColor: '#b07800' }} />
      <View style={{ position: 'absolute', left: H * 0.74, top: H * 0.52, width: b * 0.1, height: b * 0.16, backgroundColor: '#ffd23f', borderWidth: 2, borderColor: '#b07800' }} />
      <View style={{ position: 'absolute', left: H * 0.86, top: H * 0.52, width: b * 0.1, height: b * 0.12, backgroundColor: '#ffd23f', borderWidth: 2, borderColor: '#b07800' }} />
      <View style={{ position: 'absolute', left: H * 0.18, top: H * 0.34, width: b * 0.12, height: b * 0.08, borderRadius: b, backgroundColor: 'rgba(255,255,255,0.8)' }} />
    </View>
  );
}

// ---------- Bukalemun ----------
// Meyvenin çevresinde gökkuşağı renkli halka ve köşede sevimli bukalemun gözü (renk değiştireceğini gösterir)
export function BukalemunHale({ H }) {
  const b = H * 0.94;
  if (RESIMLI_NESNE)
    return (
      <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b }}>
        <Image source={NESNE_RESIM.bukHalka} style={{ position: 'absolute', left: -b * 0.04, top: -b * 0.04, width: b * 1.08, height: b * 1.08, opacity: 0.78 }} resizeMode="contain" fadeDuration={0} />
        <Image source={NESNE_RESIM.bukalemunBas} style={{ position: 'absolute', right: -b * 0.1, top: -b * 0.1, width: b * 0.42, height: b * 0.42 }} resizeMode="contain" fadeDuration={0} />
      </View>
    );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b }}>
      <View style={{ position: 'absolute', left: 0, top: 0, width: b, height: b, borderRadius: b, borderWidth: 3.5, borderTopColor: '#ff3b4e', borderRightColor: '#ffd21f', borderBottomColor: '#7ed321', borderLeftColor: '#4263eb', opacity: 0.9 }} />
      <View style={{ position: 'absolute', right: -b * 0.02, top: -b * 0.02, width: b * 0.3, height: b * 0.3, borderRadius: b, backgroundColor: '#7ed321', borderWidth: 1.5, borderColor: '#3f7d0f', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: b * 0.16, height: b * 0.16, borderRadius: b, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: b * 0.08, height: b * 0.08, borderRadius: b, backgroundColor: '#1a1a1a' }} />
        </View>
      </View>
    </View>
  );
}
export function BukalemunIkon({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy }}>
      <BukalemunHale H={boy / 0.94} />
    </View>
  );
}

// ---------- Domino ----------
function DominoKod({ H, dikey = false }) {
  const uzun = H * 0.88;
  const kisa = H * 0.48;
  const w = dikey ? kisa : uzun;
  const h = dikey ? uzun : kisa;
  const d = H * 0.085;
  // Yatay için (x, y) oranları; dikeyde eksenler yer değiştirir. Sol yarıda 2, sağ yarıda 3 nokta.
  const noktalar = [[0.2, 0.3], [0.34, 0.7], [0.68, 0.27], [0.79, 0.5], [0.9, 0.73]];
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: w, height: h, borderRadius: H * 0.1, backgroundColor: '#fffdf6', borderWidth: 2.5, borderColor: '#24384a' }}>
        <View style={dikey ? { position: 'absolute', left: w * 0.12, right: w * 0.12, top: h / 2 - 1.5, height: 2.5, backgroundColor: '#24384a' } : { position: 'absolute', top: h * 0.12, bottom: h * 0.12, left: w / 2 - 1.5, width: 2.5, backgroundColor: '#24384a' }} />
        {noktalar.map(([a, b], i) => {
          const x = dikey ? b * w : a * w;
          const y = dikey ? a * h : b * h;
          return <View key={i} style={{ position: 'absolute', left: x - d / 2 - 2.5, top: y - d / 2 - 2.5, width: d, height: d, borderRadius: d, backgroundColor: '#24384a' }} />;
        })}
      </View>
    </View>
  );
}
function DominoIkonKod({ boy = 26 }) {
  return <Domino H={boy * 1.1} />;
}

// ---------- Kartopu ----------
function KartopuKod({ H, boy = 1 }) {
  const b = H * [0.5, 0.66, 0.84][Math.max(0, Math.min(2, boy - 1))];
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: b, height: b, borderRadius: b, backgroundColor: '#ffffff', borderWidth: 2.5, borderColor: '#8fb8dc', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', right: -b * 0.1, bottom: -b * 0.1, width: b * 0.7, height: b * 0.7, borderRadius: b, backgroundColor: '#e2eef8' }} />
        <View style={{ position: 'absolute', left: b * 0.18, top: b * 0.14, width: b * 0.26, height: b * 0.2, borderRadius: b, backgroundColor: 'rgba(255,255,255,0.95)' }} />
        <View style={{ position: 'absolute', left: b * 0.3, top: b * 0.42, width: b * 0.1, height: b * 0.12, borderRadius: b, backgroundColor: '#2c3e50' }} />
        <View style={{ position: 'absolute', left: b * 0.6, top: b * 0.42, width: b * 0.1, height: b * 0.12, borderRadius: b, backgroundColor: '#2c3e50' }} />
        <View style={{ position: 'absolute', left: b * 0.38, top: b * 0.6, width: b * 0.24, height: b * 0.1, borderBottomLeftRadius: b, borderBottomRightRadius: b, borderWidth: 2, borderTopWidth: 0, borderColor: '#2c3e50' }} />
        <View style={{ position: 'absolute', left: b * 0.14, top: b * 0.56, width: b * 0.14, height: b * 0.08, borderRadius: b, backgroundColor: 'rgba(255,140,170,0.6)' }} />
        <View style={{ position: 'absolute', right: b * 0.14, top: b * 0.56, width: b * 0.14, height: b * 0.08, borderRadius: b, backgroundColor: 'rgba(255,140,170,0.6)' }} />
      </View>
      {boy >= 2 && (
        <View style={{ position: 'absolute', right: H * 0.02, top: H * 0.02, minWidth: H * 0.28, height: H * 0.26, borderRadius: H, backgroundColor: '#3a7bd5', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: H * 0.17, lineHeight: H * 0.22, fontFamily: OYUN_YAZI, color: '#ffffff' }}>{boy}</Text>
        </View>
      )}
    </View>
  );
}
function KartopuIkonKod({ boy = 26 }) {
  return <Kartopu H={boy * 1.2} boy={2} />;
}

// ---------- İstiridye ----------
function IstiridyeKod({ H, acik = false }) {
  const b = H * 0.86;
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      {acik && (
        <View style={{ position: 'absolute', top: H * 0.08, width: b * 0.9, height: b * 0.48, borderTopLeftRadius: b, borderTopRightRadius: b, backgroundColor: '#c9a9d8', borderWidth: 2.5, borderColor: '#7a5a8a', transform: [{ rotate: '-8deg' }] }} />
      )}
      <View style={{ position: 'absolute', top: acik ? H * 0.5 : H * 0.36, width: b * 0.92, height: b * (acik ? 0.4 : 0.44), borderBottomLeftRadius: b, borderBottomRightRadius: b, borderTopLeftRadius: acik ? b * 0.08 : b, borderTopRightRadius: acik ? b * 0.08 : b, backgroundColor: '#b48cc8', borderWidth: 2.5, borderColor: '#7a5a8a', alignItems: 'center', justifyContent: 'center' }}>
        {acik ? (
          <View style={{ width: b * 0.28, height: b * 0.28, borderRadius: b, backgroundColor: '#fffaf2', borderWidth: 1.5, borderColor: '#d8c8b0', marginTop: -b * 0.16 }}>
            <View style={{ position: 'absolute', left: b * 0.05, top: b * 0.04, width: b * 0.08, height: b * 0.06, borderRadius: b, backgroundColor: '#ffffff' }} />
          </View>
        ) : (
          <View style={{ flexDirection: 'row', gap: b * 0.16 }}>
            <View style={{ width: b * 0.12, height: b * 0.05, borderRadius: b, backgroundColor: '#4a2a5a' }} />
            <View style={{ width: b * 0.12, height: b * 0.05, borderRadius: b, backgroundColor: '#4a2a5a' }} />
          </View>
        )}
      </View>
    </View>
  );
}
function IstiridyeIkonKod({ boy = 26 }) {
  return <Istiridye H={boy * 1.15} acik />;
}

// ---------- Arı kovanı ----------
function KovanKod({ H }) {
  const b = H * 0.86;
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      {[0.12, 0.3, 0.5, 0.7].map((y, i) => {
        const g = b * [0.5, 0.78, 0.9, 0.72][i];
        return <View key={i} style={{ position: 'absolute', top: H * 0.05 + b * y, width: g, height: b * 0.24, borderRadius: b, backgroundColor: i % 2 ? '#f0b02a' : '#ffc94a', borderWidth: 2, borderColor: '#b07800' }} />;
      })}
      <View style={{ position: 'absolute', top: H * 0.58, width: b * 0.22, height: b * 0.2, borderTopLeftRadius: b, borderTopRightRadius: b, backgroundColor: '#5b3a17' }} />
      <Text style={{ position: 'absolute', right: H * 0.02, top: H * 0.02, fontSize: H * 0.26, lineHeight: H * 0.32 }}>🐝</Text>
    </View>
  );
}

// ---------- Fener ----------
function FenerKod({ H, yanik = false }) {
  const b = H * 0.8;
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      {yanik && <View style={{ position: 'absolute', width: H * 1.1, height: H * 1.1, borderRadius: H, backgroundColor: 'rgba(255,220,90,0.45)' }} />}
      <View style={{ position: 'absolute', top: H * 0.06, width: b * 0.34, height: b * 0.14, borderTopLeftRadius: b, borderTopRightRadius: b, borderWidth: 2.5, borderBottomWidth: 0, borderColor: '#5b3a17' }} />
      <View style={{ position: 'absolute', top: H * 0.16, width: b * 0.62, height: b * 0.1, borderRadius: 3, backgroundColor: '#7a4a1c' }} />
      <View style={{ position: 'absolute', top: H * 0.24, width: b * 0.52, height: b * 0.6, borderRadius: b * 0.12, backgroundColor: yanik ? '#ffe66b' : '#5c6b8a', borderWidth: 2.5, borderColor: '#7a4a1c', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: b * 0.16, height: b * 0.24, borderRadius: b, backgroundColor: yanik ? '#ff9a1f' : '#8a96b0' }} />
        <View style={{ position: 'absolute', left: b * 0.24, top: 0, bottom: 0, width: 2, backgroundColor: '#7a4a1c' }} />
      </View>
      <View style={{ position: 'absolute', top: H * 0.82, width: b * 0.62, height: b * 0.1, borderRadius: 3, backgroundColor: '#7a4a1c' }} />
    </View>
  );
}
function FenerIkonKod({ boy = 26 }) {
  return <Fener H={boy * 1.15} yanik />;
}
export function FenerYanma({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 900, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: e.c * H,
        top: e.r * H,
        opacity: t.interpolate({ inputRange: [0, 0.6, 1], outputRange: [1, 1, 0] }),
        transform: [{ translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, -H * 1.4] }) }, { scale: t.interpolate({ inputRange: [0, 0.3, 1], outputRange: [1, 1.25, 0.8] }) }],
      }}
    >
      <Fener H={H} yanik />
    </Animated.View>
  );
}

// ---------- Kurbağa ----------
function KurbagaKod({ H, n = 0 }) {
  const b = H * 0.82;
  const goz = (x) => (
    <View style={{ position: 'absolute', left: b * x, top: -b * 0.08, width: b * 0.3, height: b * 0.3, borderRadius: b, backgroundColor: '#5ccf4f', borderWidth: 2, borderColor: '#2f8a28', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: b * 0.18, height: b * 0.18, borderRadius: b, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: b * 0.09, height: b * 0.11, borderRadius: b, backgroundColor: '#1a1a1a' }} />
      </View>
    </View>
  );
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: b, height: b * 0.78, marginTop: b * 0.12, borderRadius: b * 0.4, backgroundColor: '#5ccf4f', borderWidth: 2, borderColor: '#2f8a28' }}>
        {goz(0.08)}
        {goz(0.62)}
        <View style={{ position: 'absolute', left: b * 0.22, top: b * 0.38, width: b * 0.56, height: b * 0.18, borderBottomLeftRadius: b, borderBottomRightRadius: b, borderWidth: 2.5, borderTopWidth: 0, borderColor: '#1f5f19' }} />
        <View style={{ position: 'absolute', left: b * 0.12, top: b * 0.34, width: b * 0.12, height: b * 0.07, borderRadius: b, backgroundColor: 'rgba(255,130,150,0.6)' }} />
        <View style={{ position: 'absolute', right: b * 0.12, top: b * 0.34, width: b * 0.12, height: b * 0.07, borderRadius: b, backgroundColor: 'rgba(255,130,150,0.6)' }} />
      </View>
      <View style={{ position: 'absolute', right: H * 0.05, bottom: H * 0.05, minWidth: H * 0.36, height: H * 0.26, borderRadius: H, backgroundColor: '#ffffff', borderWidth: 1.5, borderColor: '#2f8a28', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 }}>
        <Text style={{ fontSize: H * 0.17, lineHeight: H * 0.22, fontFamily: OYUN_YAZI, color: '#2f8a28' }}>{n}/{KURBAGA_DOY}</Text>
      </View>
    </View>
  );
}
function KurbagaIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <View style={{ width: boy * 0.9, height: boy * 0.7, marginTop: boy * 0.15, borderRadius: boy * 0.35, backgroundColor: '#5ccf4f', borderWidth: 2, borderColor: '#2f8a28' }} />
      <View style={{ position: 'absolute', left: boy * 0.1, top: boy * 0.06, width: boy * 0.3, height: boy * 0.3, borderRadius: boy, backgroundColor: '#ffffff', borderWidth: 2, borderColor: '#2f8a28' }} />
      <View style={{ position: 'absolute', right: boy * 0.1, top: boy * 0.06, width: boy * 0.3, height: boy * 0.3, borderRadius: boy, backgroundColor: '#ffffff', borderWidth: 2, borderColor: '#2f8a28' }} />
    </View>
  );
}

// ---------- Balon ----------
function BalonKod({ H, renk = '#ff5c8a' }) {
  const b = H * 0.66;
  return (
    <View style={{ width: H, height: H, alignItems: 'center' }}>
      <View style={{ position: 'absolute', top: H * 0.66, left: H * 0.49, width: 1.5, height: H * 0.3, backgroundColor: '#8a7a6a' }} />
      <View style={{ position: 'absolute', top: H * 0.62, left: H * 0.45, width: 0, height: 0, borderLeftWidth: H * 0.05, borderRightWidth: H * 0.05, borderBottomWidth: H * 0.06, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: renk }} />
      <View style={{ marginTop: H * 0.03, width: b, height: b * 1.12, borderRadius: b * 0.56, backgroundColor: renk, borderWidth: 2, borderColor: 'rgba(0,0,0,0.18)' }}>
        <View style={{ position: 'absolute', left: b * 0.18, top: b * 0.14, width: b * 0.22, height: b * 0.32, borderRadius: b, backgroundColor: 'rgba(255,255,255,0.65)', transform: [{ rotate: '20deg' }] }} />
        <View style={{ position: 'absolute', left: b * 0.3, top: b * 0.5, width: b * 0.09, height: b * 0.12, borderRadius: b, backgroundColor: '#3a1020' }} />
        <View style={{ position: 'absolute', left: b * 0.6, top: b * 0.5, width: b * 0.09, height: b * 0.12, borderRadius: b, backgroundColor: '#3a1020' }} />
        <View style={{ position: 'absolute', left: b * 0.4, top: b * 0.66, width: b * 0.2, height: b * 0.08, borderBottomLeftRadius: b, borderBottomRightRadius: b, borderWidth: 1.5, borderTopWidth: 0, borderColor: '#3a1020' }} />
      </View>
    </View>
  );
}
function BalonIkonKod({ boy = 26 }) {
  return <Balon H={boy * 1.1} />;
}
// Balon uçar: yükselir, küçülür, kaybolur
export function BalonUcus({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 900, easing: Easing.in(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: e.c * H,
        top: e.r * H,
        opacity: t.interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] }),
        transform: [{ translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, -H * 3] }) }, { translateX: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, H * 0.2, -H * 0.1] }) }, { scale: t.interpolate({ inputRange: [0, 1], outputRange: [1, 0.6] }) }],
      }}
    >
      <Balon H={H} />
    </Animated.View>
  );
}

function SarmasikKatmanKod({ H }) {
  const b = H * 0.96;
  const dal = (aci, ust) => (
    <View style={{ position: 'absolute', left: -b * 0.1, top: ust, width: b * 1.2, height: H * 0.075, borderRadius: H, backgroundColor: '#2f8a28', borderWidth: 1, borderColor: '#1f5f19', transform: [{ rotate: `${aci}deg` }] }} />
  );
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b, borderRadius: H * 0.2, overflow: 'hidden', borderWidth: 2.5, borderColor: 'rgba(47,138,40,0.85)' }}>
      {dal(40, b * 0.46)}
      {dal(-40, b * 0.46)}
      <Yaprakci x={b * 0.2} y={b * 0.2} boy={H * 0.26} aci={-30} renk="#4fbf3a" />
      <Yaprakci x={b * 0.8} y={b * 0.22} boy={H * 0.24} aci={200} renk="#5fd14a" />
      <Yaprakci x={b * 0.2} y={b * 0.8} boy={H * 0.24} aci={30} renk="#5fd14a" />
      <Yaprakci x={b * 0.8} y={b * 0.8} boy={H * 0.26} aci={150} renk="#4fbf3a" />
      <Yaprakci x={b * 0.5} y={b * 0.92} boy={H * 0.2} aci={90} renk="#6ad957" />
    </View>
  );
}

// Tahta kasa: tahta kutu, iki yatay tahta çizgisi, köşe çivileri; iki katlıda iki metal kuşak
function KasaKod({ H, kat }) {
  const b = H * 0.9;
  const civi = H * 0.08;
  return (
    <View style={{ width: b, height: b, borderRadius: H * 0.12, backgroundColor: '#cf8f48', borderWidth: 3, borderColor: '#7a4a1c', overflow: 'hidden' }}>
      <View style={{ position: 'absolute', left: 0, right: 0, top: b * 0.31, height: 2.5, backgroundColor: '#8f5a24' }} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: b * 0.62, height: 2.5, backgroundColor: '#8f5a24' }} />
      <View style={{ position: 'absolute', left: b * 0.06, right: b * 0.06, top: b * 0.08, height: b * 0.1, borderRadius: 4, backgroundColor: 'rgba(255,230,180,0.45)' }} />
      {[
        [0.1, 0.1],
        [0.1, 0.78],
        [0.78, 0.1],
        [0.78, 0.78],
      ].map(([x, y], i) => (
        <View key={i} style={{ position: 'absolute', left: b * x, top: b * y, width: civi, height: civi, borderRadius: civi, backgroundColor: '#5b3a17' }} />
      ))}
      {kat >= 2 &&
        [0.22, 0.66].map((x) => (
          <View key={x} style={{ position: 'absolute', top: 0, bottom: 0, left: b * x, width: b * 0.12, backgroundColor: '#a9b4bd', borderLeftWidth: 1.5, borderRightWidth: 1.5, borderColor: '#5f6b75' }}>
            <View style={{ position: 'absolute', top: b * 0.42, left: b * 0.025, width: b * 0.07, height: b * 0.07, borderRadius: b, backgroundColor: '#5f6b75' }} />
          </View>
        ))}
    </View>
  );
}

// Fıçı (Bağ Bozumu): yanları yuvarlak ahşap fıçı, dikey tahta çıtalar, iki metal çember.
// Kat azaldıkça çatlaklar belirir; ödüllü fıçının önünde altın yıldızlı bir mühür var.
function FiciKod({ H, kat = 3, odul = false }) {
  const b = H * 0.9;
  const catlak = (x, y, a, u) => <View style={{ position: 'absolute', left: b * x, top: b * y, width: b * u, height: 2.5, borderRadius: 2, backgroundColor: '#3d2208', transform: [{ rotate: a + 'deg' }] }} />;
  return (
    <View style={{ width: b, height: b, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: b * 0.86, height: b, borderRadius: b * 0.3, backgroundColor: '#b06a2c', borderWidth: 2.5, borderColor: '#5e3212', overflow: 'hidden' }}>
        {[0.2, 0.4, 0.6, 0.8].map((x) => (
          <View key={x} style={{ position: 'absolute', top: 0, bottom: 0, left: b * 0.86 * x - 1, width: 2, backgroundColor: '#7c4518' }} />
        ))}
        <View style={{ position: 'absolute', left: b * 0.08, top: b * 0.06, width: b * 0.14, bottom: b * 0.06, borderRadius: b, backgroundColor: 'rgba(255,215,160,0.35)' }} />
        {[0.17, 0.75].map((y) => (
          <View key={y} style={{ position: 'absolute', left: 0, right: 0, top: b * y, height: b * 0.09, backgroundColor: '#8a96a0', borderTopWidth: 1.5, borderBottomWidth: 1.5, borderColor: '#4b555e' }} />
        ))}
        {kat <= 2 && catlak(0.18, 0.4, 35, 0.32)}
        {kat <= 2 && catlak(0.32, 0.5, -25, 0.22)}
        {kat <= 1 && catlak(0.45, 0.32, -40, 0.3)}
        {kat <= 1 && catlak(0.5, 0.58, 30, 0.26)}
      </View>
      {odul && (
        <View style={{ position: 'absolute', width: b * 0.4, height: b * 0.4, borderRadius: b, backgroundColor: '#ffd23f', borderWidth: 2, borderColor: '#b07800', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: b * 0.26, lineHeight: b * 0.32, color: '#b4570a', fontWeight: 'bold' }}>★</Text>
        </View>
      )}
    </View>
  );
}

// Kırılma efekti: buz için mavi kristal parçaları, kasa için tahta kıymıkları (az = sadece çatlama)
export function Kirilma({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 620, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const cx = e.c * H + H / 2;
  const cy = e.r * H + H / 2;
  const sis = e.tur === 'sis';
  const kar = e.tur === 'kar' || sis;
  const mantar = e.tur === 'mantar';
  const bal = e.tur === 'bal';
  const civciv = e.tur === 'civciv' || e.tur === 'yumurta' || e.tur === 'kafes';
  const yaprak = e.tur === 'yaprak' || mantar;
  const buz = e.tur === 'buz' || kar;
  const adet = e.az ? 3 : 7;
  const renkler = e.tur === 'domino' ? ['#fffdf6', '#24384a', '#e8e2d0'] : bal ? ['#ffb726', '#ffd36b', '#e89a00'] : civciv ? (e.tur === 'kafes' ? ['#7f8e9c', '#c4ced8', '#ffd23f'] : e.tur === 'yumurta' ? ['#fff7e6', '#e3d2a8', '#ffffff'] : ['#ffd93a', '#ffe680', '#ffc61a']) : mantar ? ['#e8402e', '#ffffff', '#c9a77a'] : yaprak ? ['#4fbf3a', '#2f8a28', '#6ad957'] : sis ? ['#d3d7ee', '#ffffff', '#b9bfdc'] : kar ? ['#ffffff', '#e4f3ff', '#ffffff'] : buz ? ['#e9f7ff', '#a7dcff', '#ffffff'] : ['#cf8f48', '#8f5a24', '#e0aa66'];
  return (
    <>
      {!e.az && (
        <Animated.View
          style={{
            position: 'absolute',
            left: cx - H * 0.55,
            top: cy - H * 0.55,
            width: H * 1.1,
            height: H * 1.1,
            borderRadius: H,
            backgroundColor: yaprak ? '#e4f8dc' : buz ? '#e8f8ff' : '#fff0d0',
            opacity: t.interpolate({ inputRange: [0, 0.35], outputRange: [0.85, 0], extrapolate: 'clamp' }),
            transform: [{ scale: t.interpolate({ inputRange: [0, 0.35], outputRange: [0.5, 1.2], extrapolate: 'clamp' }) }],
          }}
        />
      )}
      {Array.from({ length: adet }, (_, i) => {
        const aci = ((i * 360) / adet + 20) * (Math.PI / 180);
        const uz = H * (0.6 + (i % 3) * 0.2);
        const gen = H * (yaprak ? 0.24 : buz ? 0.2 : 0.3);
        const yuk = H * (yaprak ? 0.14 : buz ? 0.2 : 0.1);
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              left: cx - gen / 2,
              top: cy - yuk / 2,
              width: gen,
              height: yuk,
              borderRadius: kar ? H : yaprak ? H * 0.1 : buz ? 2 : 3,
              backgroundColor: renkler[i % 3],
              borderWidth: 1,
              borderColor: yaprak ? '#1f5f19' : kar ? 'rgba(140,200,240,0.7)' : buz ? 'rgba(90,160,210,0.8)' : '#6b4019',
              opacity: t.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }),
              transform: [
                { translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, Math.cos(aci) * uz] }) },
                { translateY: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, Math.sin(aci) * uz * 0.8, Math.sin(aci) * uz * 0.8 + (sis ? -H * 0.5 : H * 0.7)] }) },
                { rotate: t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${(i % 2 ? 1 : -1) * (200 + i * 40)}deg`] }) },
                ...(buz ? [{ rotate: '45deg' }] : []),
              ],
            }}
          />
        );
      })}
    </>
  );
}

// Kar (zemin katmanı): hücrenin içinde beyaz kar yığını; iki katlıda daha kalın, mavimsi kenarlı ve tepeli.
// Parçaların ALTINDA çizilir; meyvenin kenarlarından görünür.
function KarZeminKod({ H, kat, r, c }) {
  const b = H - 3;
  const iki = kat >= 2;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, overflow: 'hidden' }}>
      <View style={{ ...TAM, backgroundColor: iki ? '#e4f3ff' : '#f7fcff', borderRadius: H * 0.22, borderWidth: iki ? 3.5 : 2, borderColor: iki ? '#9fd0f5' : '#cfe9fb' }} />
      {/* alttaki kar tepecikleri */}
      <View style={{ position: 'absolute', left: -b * 0.1, bottom: -b * 0.25, width: b * 0.65, height: b * 0.55, borderRadius: b, backgroundColor: '#ffffff' }} />
      <View style={{ position: 'absolute', right: -b * 0.12, bottom: -b * 0.3, width: b * 0.7, height: b * 0.6, borderRadius: b, backgroundColor: iki ? '#f3faff' : '#ffffff' }} />
      {iki && <View style={{ position: 'absolute', left: b * 0.2, top: -b * 0.18, width: b * 0.6, height: b * 0.36, borderRadius: b, backgroundColor: '#ffffff' }} />}
      {/* parıltılar */}
      {[
        [0.14, 0.18],
        [0.8, 0.22],
        [0.5, 0.82],
      ].map(([x, y], i) => (
        <View key={i} style={{ position: 'absolute', left: b * x, top: b * y, width: b * 0.07, height: b * 0.07, borderRadius: b, backgroundColor: '#8fcaf3' }} />
      ))}
    </View>
  );
}

// Karın meyvenin ÜSTÜNDE görünen kısmı: hücrenin alt kenarında kar yığını ve kenarda buzlu çerçeve.
// Meyvenin yüzünü kapatmaz (yalnız alt %30); iki katlıda yığın daha yüksek ve mavimsi.
export const KarUst = React.memo(function KarUst({ H, kat, r, c }) {
  if (RESIMLI_TAS) return <OrtuResmi kaynak={TAS_RESIM.karUst} H={H} r={r} c={c} kenar={kat >= 2 ? 'rgba(92,168,230,0.95)' : 'rgba(170,215,245,0.95)'} kalin={kat >= 2 ? 3.5 : 2} />;
  const b = H - 3;
  const iki = kat >= 2;
  const y = b * (iki ? 0.34 : 0.26);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, overflow: 'hidden', borderWidth: iki ? 3 : 2, borderColor: iki ? 'rgba(120,190,240,0.95)' : 'rgba(170,215,245,0.95)' }}>
      <View style={{ position: 'absolute', left: -b * 0.08, bottom: -y * 0.55, width: b * 0.62, height: y * 1.6, borderRadius: b, backgroundColor: '#ffffff', borderWidth: 1.5, borderColor: '#cfe6f7' }} />
      <View style={{ position: 'absolute', right: -b * 0.1, bottom: -y * 0.6, width: b * 0.66, height: y * 1.5, borderRadius: b, backgroundColor: iki ? '#f1f8fe' : '#ffffff', borderWidth: 1.5, borderColor: '#cfe6f7' }} />
      <View style={{ position: 'absolute', left: b * 0.2, bottom: -y * 0.3, width: b * 0.5, height: y * 1.1, borderRadius: b, backgroundColor: '#ffffff' }} />
      <View style={{ position: 'absolute', left: b * 0.22, bottom: y * 0.35, width: b * 0.06, height: b * 0.06, borderRadius: b, backgroundColor: '#8fcaf3' }} />
      <View style={{ position: 'absolute', right: b * 0.24, bottom: y * 0.25, width: b * 0.05, height: b * 0.05, borderRadius: b, backgroundColor: '#8fcaf3' }} />
      {iki && <View style={{ position: 'absolute', left: b * 0.06, top: b * 0.06, width: b * 0.16, height: b * 0.16, borderRadius: b, backgroundColor: 'rgba(255,255,255,0.85)', borderWidth: 1, borderColor: '#cfe6f7' }} />}
    </View>
  );
});

// Tohum: tombul kahverengi tohum, tepesinde iki yapraklı filiz, sevimli yüz
function TohumKod({ H }) {
  const b = H * 0.72;
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'flex-end' }}>
      {/* filiz */}
      <View style={{ position: 'absolute', top: H * 0.06, left: H * 0.485, width: H * 0.04, height: H * 0.2, borderRadius: 2, backgroundColor: '#3f9a2b' }} />
      <View style={{ position: 'absolute', top: H * 0.05, left: H * 0.28, width: H * 0.22, height: H * 0.12, backgroundColor: '#5fcf3c', borderTopLeftRadius: H * 0.12, borderBottomRightRadius: H * 0.12, borderTopRightRadius: 2, borderBottomLeftRadius: 2, transform: [{ rotate: '-20deg' }] }} />
      <View style={{ position: 'absolute', top: H * 0.05, left: H * 0.5, width: H * 0.22, height: H * 0.12, backgroundColor: '#4dbb2e', borderTopRightRadius: H * 0.12, borderBottomLeftRadius: H * 0.12, borderTopLeftRadius: 2, borderBottomRightRadius: 2, transform: [{ rotate: '20deg' }] }} />
      {/* tohum gövdesi */}
      <View style={{ width: b, height: b * 0.95, marginBottom: H * 0.06, borderRadius: b * 0.5, borderTopLeftRadius: b * 0.62, borderTopRightRadius: b * 0.62, backgroundColor: '#b9773a', borderWidth: 2.5, borderColor: '#6e3f17', alignItems: 'center', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: b * 0.14, top: b * 0.1, width: b * 0.28, height: b * 0.2, borderRadius: b, backgroundColor: 'rgba(255,225,170,0.6)' }} />
        <View style={{ position: 'absolute', left: b * 0.5 - 1, top: b * 0.04, width: 2, height: b * 0.3, backgroundColor: 'rgba(110,63,23,0.45)' }} />
        <View style={{ flexDirection: 'row', marginTop: b * 0.42 }}>
          <View style={{ width: b * 0.1, height: b * 0.13, borderRadius: b, backgroundColor: '#3b2210', marginHorizontal: b * 0.09 }} />
          <View style={{ width: b * 0.1, height: b * 0.13, borderRadius: b, backgroundColor: '#3b2210', marginHorizontal: b * 0.09 }} />
        </View>
        <View style={{ width: b * 0.22, height: b * 0.1, borderBottomLeftRadius: b * 0.12, borderBottomRightRadius: b * 0.12, borderWidth: 2, borderTopWidth: 0, borderColor: '#3b2210', marginTop: b * 0.03 }} />
      </View>
    </View>
  );
}

// Tohum en alt sıraya inince açan çiçek (büyüyüp yukarı süzülür ve kaybolur)
// ---------- Bal (Bal Kovanı) ----------
// Zeminde parlak kehribar bal birikintisi; meyvenin üstünde üst kenardan sarkan damlalar
export function BalZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="bal" />;
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, overflow: 'hidden', backgroundColor: '#ffb726', borderWidth: 2, borderColor: '#d98a00' }}>
      <View style={{ position: 'absolute', left: b * 0.1, top: b * 0.08, width: b * 0.35, height: b * 0.14, borderRadius: b, backgroundColor: 'rgba(255,240,180,0.8)' }} />
      <View style={{ position: 'absolute', right: b * 0.1, bottom: b * 0.1, width: b * 0.18, height: b * 0.18, borderRadius: b, backgroundColor: 'rgba(255,240,180,0.6)' }} />
    </View>
  );
}
export function BalUst({ H, r, c }) {
  return <OrtuResmi kaynak={TAS_RESIM.balUst} H={H} r={r} c={c} kenar="rgba(217,138,0,0.9)" kalin={2} />;
}
export function BalIkon({ boy = 26 }) {
  return <Image source={BAL_RESIM} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />;
}

const BAL_RESIM = require('../assets/zemin/bal.png');
const CICEK_PEMBE = require('../assets/arayuz/kose_cicek.png');
const CICEK_RESIM = [require('../assets/nesne/cicek0.png'), require('../assets/nesne/cicek1.png'), require('../assets/nesne/cicek2.png'), require('../assets/nesne/cicek3.png'), require('../assets/nesne/cicek4.png'), require('../assets/nesne/cicek5.png')];
const OK_RESMI = require('../assets/arayuz/geri.png');
const KUYU_RESIM = require('../assets/nesne/tn_akinti.png');
// ---------- Çiçek (Arı Bahçesi) ----------
// Zemindeki çiçek: meyvenin arkasında, taç yaprakları meyvenin kenarlarından taşar (renk = tozlanması için gereken meyve)
export function CicekZemin({ H, tur, r, c }) {
  const b = H - 1;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 0.5, top: r * H + 0.5, width: b, height: b, borderRadius: H * 0.22, overflow: 'hidden', backgroundColor: '#fff6d6', alignItems: 'center', justifyContent: 'center' }}>
      <Image source={CICEK_RESIM[tur] || CICEK_RESIM[0]} style={{ width: b * 0.99, height: b * 0.99 }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
// Meyvenin üstünde sağ alt köşede küçük çiçek rozeti: hangi rengin gerektiği meyve üstündeyken de görünsün
export function CicekUst({ H, tur, r, c }) {
  const b = H * 0.42;
  return <Image source={CICEK_RESIM[tur] || CICEK_RESIM[0]} style={{ position: 'absolute', left: c * H + H - b, top: r * H + H - b, width: b, height: b }} resizeMode="contain" fadeDuration={0} />;
}
export function CicekIkon({ boy = 26, tur = null }) {
  return <Image source={tur == null ? CICEK_PEMBE : CICEK_RESIM[tur] || CICEK_RESIM[0]} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />;
}
// ---------- Taşıyıcı bant / rüzgâr (Rüzgârlı Tepe) ----------
// Satırın arkasında açık mavi şerit ve her karede yön okları (meyvelerin altında kalır, kenarlarda görünür)
export function BantSerit({ r, yon, H }) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: r * H + 1, width: H * 8, height: H - 2, borderRadius: H * 0.2, backgroundColor: 'rgba(120,180,230,0.35)', borderTopWidth: 2, borderBottomWidth: 2, borderColor: 'rgba(90,150,210,0.55)' }}>
    </View>
  );
}

// Yön okları meyvelerin ve buzun ÜSTÜNDE, karelerin arasında (24 Aralık 2026: altta kaldıkları için buzlu satırda hiç görünmüyordu)
export function BantOk({ r, yon, H }) {
  const b = H * 0.4;
  return (
    <>
      {[1, 3, 5, 7].map((c) => (
        <Image key={c} source={OK_RESMI} style={{ position: 'absolute', left: c * H - b / 2, top: r * H + H / 2 - b / 2, width: b, height: b, transform: [{ rotate: yon > 0 ? '180deg' : '0deg' }] }} resizeMode="contain" fadeDuration={0} />
      ))}
    </>
  );
}

// ---------- Değirmen çarkı (Değirmen Tepesi) ----------
// 2x2 karenin altında ahşap çerçeve + ortada dört kanatlı küçük çark göbeği (meyvelerin arasında görünür)
export function CarkCerceve({ r, c, H }) {
  const g = H * 0.5;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H, top: r * H, width: H * 2, height: H * 2 }}>
      <View style={{ position: 'absolute', left: 1, top: 1, right: 1, bottom: 1, borderRadius: H * 0.3, backgroundColor: 'rgba(240,200,120,0.45)', borderWidth: 3, borderColor: '#b07a3a' }} />
      <View style={{ position: 'absolute', left: H - g / 2, top: H - g / 2, width: g, height: g, alignItems: 'center', justifyContent: 'center' }}>
<Image source={ARAYUZ_RESIM.karistir} style={{ width: g, height: g }} resizeMode="contain" fadeDuration={0} />
      </View>
    </View>
  );
}

// Un çuvalı simgesi
function UnIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'flex-end' }}>
      <View style={{ width: boy * 0.42, height: boy * 0.16, borderTopLeftRadius: boy * 0.1, borderTopRightRadius: boy * 0.1, backgroundColor: '#e8d6b0', borderWidth: 1.5, borderColor: '#9a7a4a', marginBottom: -2 }} />
      <View style={{ width: boy * 0.32, height: boy * 0.07, backgroundColor: '#b07a3a' }} />
      <View style={{ width: boy * 0.84, height: boy * 0.62, borderRadius: boy * 0.24, backgroundColor: '#f4e6c8', borderWidth: 1.5, borderColor: '#9a7a4a', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: boy * 0.26, lineHeight: boy * 0.3, color: '#b07a3a', fontWeight: '900' }}>✿</Text>
      </View>
    </View>
  );
}

// ---------- Kum ve gömülü sandık (Define Adası) ----------
export function KumZemin({ H, r, c }) {
  if (RESIMLI_NESNE) return <ZeminResim H={H} r={r} c={c} ad="kum" />;
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, overflow: 'hidden', backgroundColor: '#f2d79a', borderWidth: 2, borderColor: '#d9b46a' }}>
      <View style={{ position: 'absolute', left: -b * 0.1, bottom: -b * 0.3, width: b * 0.7, height: b * 0.6, borderRadius: b, backgroundColor: '#e8c47c' }} />
      {[[0.18, 0.2], [0.7, 0.16], [0.42, 0.5], [0.82, 0.62], [0.24, 0.74]].map(([x, y], i) => (
        <View key={i} style={{ position: 'absolute', left: b * x, top: b * y, width: b * 0.06, height: b * 0.06, borderRadius: b, backgroundColor: '#c49a52' }} />
      ))}
    </View>
  );
}
// Kumun meyvenin üstündeki kısmı: alt kenarda kum yığını
export function KumUst({ H, r, c }) {
  if (RESIMLI_TAS) return <OrtuResmi kaynak={TAS_RESIM.kumUst} H={H} r={r} c={c} kenar="rgba(205,160,80,0.95)" kalin={2} />;
  const b = H - 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1.5, top: r * H + 1.5, width: b, height: b, borderRadius: H * 0.22, overflow: 'hidden', borderWidth: 2, borderColor: 'rgba(205,160,80,0.95)' }}>
      <View style={{ position: 'absolute', left: -b * 0.08, bottom: -b * 0.14, width: b * 0.62, height: b * 0.38, borderRadius: b, backgroundColor: '#f0cf8a', borderWidth: 1.5, borderColor: '#d2a85c' }} />
      <View style={{ position: 'absolute', right: -b * 0.1, bottom: -b * 0.18, width: b * 0.6, height: b * 0.4, borderRadius: b, backgroundColor: '#ecc67c', borderWidth: 1.5, borderColor: '#d2a85c' }} />
    </View>
  );
}
// Gömülü sandık: 2 kare boyunca ahşap sandık (kumun altında çizilir; kum kalkınca görünür). bulundu: kapağı açık, altın parlar
export function GomuluSandik({ s, H, bulundu }) {
  const [r, c, y] = s;
  const w = y === 'd' ? H : H * 2;
  const h = y === 'd' ? H * 2 : H;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 3, top: r * H + 3, width: w - 6, height: h - 6, borderRadius: H * 0.18, backgroundColor: bulundu ? '#ffd54a' : '#a8692e', borderWidth: 3, borderColor: '#6e3f17', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', left: y === 'd' ? 0 : '46%', top: y === 'd' ? '46%' : 0, width: y === 'd' ? '100%' : '8%', height: y === 'd' ? '8%' : '100%', backgroundColor: '#e0b040' }} />
      {[0.25, 0.75].map((k) => (
        <View key={k} style={{ position: 'absolute', left: y === 'd' ? '8%' : `${k * 100 - 2}%`, top: y === 'd' ? `${k * 100 - 2}%` : '8%', width: y === 'd' ? '84%' : '4%', height: y === 'd' ? '4%' : '84%', backgroundColor: '#7a4a1e' }} />
      ))}
      {bulundu && <Image source={ARAYUZ_RESIM.parilti} style={{ width: H * 0.8, height: H * 0.8 }} resizeMode="contain" fadeDuration={0} />}
    </View>
  );
}
function SandikIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: boy * 0.9, height: boy * 0.62, borderRadius: boy * 0.12, backgroundColor: '#a8692e', borderWidth: 2, borderColor: '#6e3f17', alignItems: 'center' }}>
        <View style={{ width: '100%', height: '18%', marginTop: '22%', backgroundColor: '#e0b040' }} />
        <View style={{ position: 'absolute', top: '30%', width: boy * 0.14, height: boy * 0.16, borderRadius: 2, backgroundColor: '#ffd54a', borderWidth: 1, borderColor: '#6e3f17' }} />
      </View>
    </View>
  );
}

// ---------- Akıntı kapıları (Göl Kıyısı) ----------
// Giriş: hücrenin alt kenarında su girdabı; çıkış: hücrenin üst kenarında aynı renkte dalga. Her kapı çiftinin kendi rengi ve numarası var.
const KB = (H) => H * 0.62; // kuyu resminin boyu
const KAPI_RENK = ['#2f9fe0', '#22b39a', '#8a6be0', '#e07a2f'];
export function KapiIsareti({ k, i, H }) {
  const renk = KAPI_RENK[i % KAPI_RENK.length];
  const isaret = (r, c, giris) => (
    <View key={giris ? 'g' : 'c'} pointerEvents="none" style={{ position: 'absolute', left: c * H + H * 0.5 - KB(H) / 2, top: giris ? (r + 1) * H - KB(H) * 0.8 : r * H - KB(H) * 0.06, width: KB(H), height: KB(H) * 0.82, alignItems: 'center' }}>
      <Image source={KUYU_RESIM} style={{ width: KB(H), height: KB(H) * 0.82 }} resizeMode="contain" fadeDuration={0} />
      <View style={{ position: 'absolute', right: -H * 0.1, top: giris ? -H * 0.06 : H * 0.12, minWidth: H * 0.32, height: H * 0.32, borderRadius: H, backgroundColor: renk, borderWidth: 1.5, borderColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={oy({ fontSize: H * 0.22, color: '#ffffff' })}>{i + 1}</Text>
      </View>
    </View>
  );
  return (
    <>
      {isaret(k.giris[0], k.giris[1], true)}
      {isaret(k.cikis[0], k.cikis[1], false)}
    </>
  );
}

// ---------- Saat (Saat Kulesi) ----------
// Meyvenin sağ üst köşesinde kalan hamleyi gösteren saat rozeti; 3 ve altında kırmızı
export function SaatRozet({ H, n }) {
  // Resimli çalar saat, sayı kadranın tam ortasında (kadran resmin %47,2 / %60,2'sinde)
  const b = H * 0.56;
  const acil = n <= 3;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', right: -H * 0.05, top: -H * 0.05, width: b, height: b }}>
      <Image source={acil ? NESNE_RESIM.saatAcil : NESNE_RESIM.saatBos} style={{ width: b, height: b }} resizeMode="contain" fadeDuration={0} />
      <View style={{ position: 'absolute', left: b * 0.222, top: b * 0.385, width: b * 0.5, height: b * 0.5, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: b * 0.36, lineHeight: b * 0.42, textAlign: 'center', fontFamily: OYUN_YAZI, color: acil ? '#ffffff' : '#5a2c0c' }}>{n}</Text>
      </View>
    </View>
  );
}
function SaatIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy, borderRadius: boy, backgroundColor: '#ffffff', borderWidth: 2.5, borderColor: '#5b6b7a', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: 2.5, height: boy * 0.34, top: boy * 0.16, backgroundColor: '#24384a', borderRadius: 2 }} />
      <View style={{ position: 'absolute', width: boy * 0.28, height: 2.5, left: boy * 0.47, top: boy * 0.47, backgroundColor: '#ff4d4d', borderRadius: 2 }} />
    </View>
  );
}

// Arı: yukarıdan uçup çiçeğe konar, tozlar ve uçup gider
export function AriEfekt({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 1000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const cx = e.c * H + H / 2;
  const cy = e.r * H + H / 2;
  return (
    <>
      <Animated.View
        style={{
          position: 'absolute',
          left: cx - H * 0.28,
          top: cy - H * 0.32,
          width: H * 0.62,
          height: H * 0.62,
          opacity: t.interpolate({ inputRange: [0, 0.1, 0.85, 1], outputRange: [0, 1, 1, 0] }),
          transform: [
            { translateX: t.interpolate({ inputRange: [0, 0.4, 0.6, 1], outputRange: [-H * 1.2, 0, 0, H * 1.4] }) },
            { translateY: t.interpolate({ inputRange: [0, 0.4, 0.5, 0.6, 1], outputRange: [-H * 1.4, 0, -H * 0.08, 0, -H * 1.6] }) },
          ],
        }}
      >
        <Image source={NESNE_RESIM.ari} style={{ width: H * 0.62, height: H * 0.62 }} resizeMode="contain" fadeDuration={0} />
      </Animated.View>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              left: cx - 3,
              top: cy - 3,
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: '#ffd23f',
              opacity: t.interpolate({ inputRange: [0, 0.45, 0.55, 1], outputRange: [0, 0, 1, 0] }),
              transform: [
                { translateX: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0, Math.cos(a) * H * 0.6] }) },
                { translateY: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0, Math.sin(a) * H * 0.6] }) },
              ],
            }}
          />
        );
      })}
    </>
  );
}

export function CicekAcma({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 900, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const b = H * 1.2;
  const yaprak = b * 0.34;
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: e.c * H + H / 2 - b / 2,
        top: e.r * H + H / 2 - b / 2,
        width: b,
        height: b,
        opacity: t.interpolate({ inputRange: [0, 0.15, 0.75, 1], outputRange: [0, 1, 1, 0] }),
        transform: [
          { translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, -H * 0.9] }) },
          { scale: t.interpolate({ inputRange: [0, 0.35, 1], outputRange: [0.2, 1.15, 1] }) },
          { rotate: t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '40deg'] }) },
        ],
      }}
    >
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const rad = (a * Math.PI) / 180;
        return (
          <View
            key={a}
            style={{ position: 'absolute', left: b / 2 + Math.cos(rad) * b * 0.24 - yaprak / 2, top: b / 2 + Math.sin(rad) * b * 0.24 - yaprak / 2, width: yaprak, height: yaprak, borderRadius: yaprak, backgroundColor: a % 120 ? '#ff9cc6' : '#ff7ab2', borderWidth: 1.5, borderColor: '#ffffff' }}
          />
        );
      })}
      <View style={{ position: 'absolute', left: b / 2 - b * 0.14, top: b / 2 - b * 0.14, width: b * 0.28, height: b * 0.28, borderRadius: b, backgroundColor: '#ffd23f', borderWidth: 2, borderColor: '#fff6c4' }} />
    </Animated.View>
  );
}

// Hedef kutusundaki küçük simgeler
function SarmasikIkonKod({ boy = 26 }) {
  return (
    <View style={{ width: boy, height: boy, borderRadius: boy * 0.22, backgroundColor: '#eaf8e4', borderWidth: 2, borderColor: '#2f8a28', overflow: 'hidden' }}>
      <SarmasikKatman H={boy} />
    </View>
  );
}
export function KarIkon({ boy = 26 }) {
  if (RESIMLI_TAS) return <Image source={TAS_RESIM.kar} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />;
  return (
    <View style={{ width: boy, height: boy, borderRadius: boy * 0.22, backgroundColor: '#f7fcff', borderWidth: 2, borderColor: '#9fd0f5', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: boy * 0.62, color: '#5aaee8', lineHeight: boy * 0.8 }}>❄</Text>
    </View>
  );
}
// Hedef simgeleri aynı boyda kutuda durur (resim biraz taşabilir): yan yana iki hedefin sayıları aynı hizada kalsın
const IkonKutu = ({ boy, children }) => <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center' }}>{children}</View>;
export function TohumIkon({ boy = 26 }) {
  return <IkonKutu boy={boy}><Tohum H={boy * 1.05} /></IkonKutu>;
}
export function BuzIkon({ boy = 26 }) {
  return <IkonKutu boy={boy}><TasResmi kaynak={TAS_RESIM.buz} boy={boy * 1.1} /></IkonKutu>;
}
export function KasaIkon({ boy = 26 }) {
  return <IkonKutu boy={boy}><Kasa H={boy / 0.9} kat={1} /></IkonKutu>;
}
export function FiciIkon({ boy = 26 }) {
  return <IkonKutu boy={boy}><Fici H={boy / 0.9} kat={3} /></IkonKutu>;
}

// ---------- Yıldızlar ----------
export function Yildiz({ dolu, boy = 22, renk = '#ffc21a' }) {
  if (RESIMLI_ARAYUZ) return <Image source={dolu ? ARAYUZ_RESIM.yildizDolu : ARAYUZ_RESIM.yildizBos} style={{ width: boy * 1.15, height: boy * 1.15 }} resizeMode="contain" fadeDuration={0} />;
  return <Text style={{ fontSize: boy, color: dolu ? renk : '#d3dbe3', lineHeight: boy * 1.15, textShadowColor: dolu ? '#c26a00' : 'transparent', textShadowRadius: 1, textShadowOffset: { width: 1, height: 1 } }}>★</Text>;
}

// Kaydırılan listenin kenarı bıçakla kesilmiş gibi durmasın: krem kart rengine doğru solar (yer: 'alt' | 'ust')
const SOLMA = Array.from({ length: 12 }, (_, i) => Math.round(((i + 1) / 12) ** 1.3 * 100) / 100);
export const SolmaKenar = ({ yer = 'alt', adim = 2 }) => (
  <View pointerEvents="none" style={[{ position: 'absolute', left: 0, right: 0 }, yer === 'alt' ? { bottom: 0 } : { top: 0, transform: [{ rotate: '180deg' }] }]}>
    {SOLMA.map((o, i) => <View key={i} style={{ height: adim, backgroundColor: `rgba(252,234,206,${o})` }} />)}
  </View>
);
// Yeni ekran kısa bir solmayla gelir: resimler hazır olmadan yalnız yazılar görünmesin (altında aynı sahne durur: App SahneAlti)
export function Beliren({ children, bekle = 130 }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([Animated.delay(bekle), Animated.timing(a, { toValue: 1, duration: 200, useNativeDriver: true })]).start();
    // Yedek: animasyon bir sebeple yarıda kalırsa ekran görünmez kalmasın
    const z = setTimeout(() => a.setValue(1), bekle + 900);
    return () => clearTimeout(z);
  }, []);
  return <Animated.View style={[TAM, { opacity: a }]}>{children}</Animated.View>;
}

// baslik: kartın başlığı. Resimli arayüzde BÜTÜN kartlar aynı pembe saten kurdeleyle başlar (KurdeleBaslik, kartın üstüne taşar);
// yeni kart eklerken başlığı GirisKart'a baslik olarak ver, kart içine düz Text başlık yazma (20 Aralık 2026, Murat).
// sayfa: tam ekran sayfanın başlığı (Günlük ödül); kartın üstüne taşma payı olmadan, biraz küçük
// Ekran okuyucu açıksa imleci `bekle` ms sonra verilen öğeye götürür (kart açılınca başlığa, kapanınca açan öğeye). Dönen işlev iptal eder.
// Sıraya giren duyuru: o an okunan sözü (ör. kart başlığını) kesmez, bitince okunur
export function siraliDuyur(metin) {
  if (AccessibilityInfo.announceForAccessibilityWithOptions) AccessibilityInfo.announceForAccessibilityWithOptions(metin, { queue: true });
  else AccessibilityInfo.announceForAccessibility(metin);
}
// yeniden: iOS imleci bizden sonra kendisi bir düğmeye taşıyabiliyor (seviye sonu, 23 Aralık 2026 21:17 videosu); bu süre sonra bir kez daha
export function okuyucuOdak(oge, bekle, yeniden) {
  let canli = true;
  let z = null;
  let z2 = null;
  AccessibilityInfo.isScreenReaderEnabled().then((a) => {
    if (!a || !canli) return;
    const git = () => {
      try {
        const o = oge();
        if (o && AccessibilityInfo.sendAccessibilityEvent) AccessibilityInfo.sendAccessibilityEvent(o, 'focus');
      } catch (e) {}
    };
    z = setTimeout(git, bekle);
    if (yeniden) z2 = setTimeout(git, bekle + yeniden);
  }).catch(() => {});
  return () => { canli = false; clearTimeout(z); clearTimeout(z2); };
}
// okuma: ekran okuyucunun başlıkta okuyacağı uzun metin (sonuç kartı: yıldız ve puan da)
// acildi: GirisKart kart gerçekten görünür olunca true verir (resimler geç gelirse imleç henüz görünmeyen başlığa gidemiyor, Geri düğmesinde kalıyordu)
export function KurdeleBaslik({ yazi, zor, sayfa, okuma, acildi }) {
  const baslikRef = useRef(null);
  // Ekran okuyucu: kart açılınca imleç başlığa gelir (önce arkadaki tahtada / düğmede kalıyordu)
  useEffect(() => {
    if (sayfa || acildi === false) return;
    return okuyucuOdak(() => baslikRef.current, acildi ? 600 : 900, okuma ? 900 : 0);
  }, [acildi]);
  return (
    <View style={[{ height: 64, marginTop: -54, marginBottom: 2, width: 300, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }, sayfa && { marginTop: 0, marginBottom: 0, transform: [{ scale: 0.8 }] }]}>
      {/* Kart açıkken arka plan kararır: saat ve pil beyaz olsun (27 Aralık 2026; siyah kalınca okunmuyordu) */}
      {!sayfa && acildi !== false && <StatusBar style="light" />}
      <Image source={zor ? ARAYUZ_RESIM.kurdeleZor : ARAYUZ_RESIM.kurdele} style={{ position: 'absolute', width: 300, height: 100, top: -18 }} resizeMode="contain" fadeDuration={0} />
      <Text ref={baslikRef} accessibilityRole="header" accessibilityLabel={okuma || undefined} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.55} style={oy({ fontSize: yazi.length > 16 ? 21 : yazi.length > 11 ? 23 : 30, maxWidth: 200, textAlign: 'center', color: '#ffffff', marginTop: -28, textShadowColor: zor ? '#3d1470' : '#8a1d3c', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } })}>{yazi}</Text>
    </View>
  );
}
// Bütün kartlar aynı genişlikte (22 Aralık 2026: 350-392 arası değişiyordu, Ayarlar ekran kenarına yapışıyordu)
export const KART_BOSLUK = 25;
export const kartGenislik = (EG) => Math.min(EG - 18, 376);
export function GirisKart({ children, stil, baslik, zor, okuma }) {
  const { width: EG, height: EY } = useWindowDimensions();
  // Uzun kart kısa ekrana sığmazsa bütünüyle küçülür (24 Aralık 2026: küçük Android ve iPhone SE'de başlık üstten, kart alttan taşıyordu)
  const kenar = useSafeAreaInsets();
  const [boy, setBoy] = useState(0);
  const sig = boy ? Math.max(0.6, Math.min(1, (EY - kenar.top - kenar.bottom - 12) / (boy + (baslik != null ? 56 : 0)))) : 1;
  const resimli = typeof RESIMLI_ARAYUZ !== 'undefined' && RESIMLI_ARAYUZ;
  const t = useRef(new Animated.Value(0)).current;
  const basladi = useRef(false);
  const [acildi, setAcildi] = useState(false);
  const basla = () => {
    if (basladi.current) return;
    basladi.current = true;
    setAcildi(true);
    Animated.spring(t, { toValue: 1, speed: 12, bounciness: 12, useNativeDriver: true }).start();
  };
  useEffect(() => {
    if (!resimli) basla();
    // Resimler yüklenmeden kart açılmasın; Murat'ın iPhone'unda çerçeve ~600 ms'de geliyordu, 350 ms'de açılınca yarım saniye yalnız yazılar görünüyordu
    const z = setTimeout(basla, 1200);
    return () => clearTimeout(z);
  }, []);
  return (
    <Animated.View
      style={[st.kart, resimli && st.kartResim, resimli && { width: kartGenislik(EG) }, baslik != null && resimli && { marginTop: 40 }, stil, { opacity: t.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 1] }), transform: [{ scale: t.interpolate({ inputRange: [0, 1], outputRange: [0.6 * sig, sig] }) }] }]}
      onLayout={(e) => setBoy(Math.round(e.nativeEvent.layout.height))}
    >
      {resimli && <PanoArka tur="krem" kose={40} hazir={() => setTimeout(basla, 140)} />}
      {baslik != null && (resimli ? <KurdeleBaslik yazi={baslik} zor={zor} okuma={okuma} acildi={acildi} /> : <Text style={st.kartBaslik} accessibilityRole="header">{baslik}</Text>)}
      {children}
    </Animated.View>
  );
}

// ---------- parçalar ----------
// Pil (23 Aralık 2026): parça değişmediyse (parcaImza aynı) yeniden çizilmez; önceden her puan/hamle değişiminde 64 parçanın hepsi yeniden kuruluyordu.
// Hareketler p.poz, p.olcek… Animated değerleriyle yürür, yeniden çizim gerektirmez. p yerinde değiştirildiği için imza prop olarak verilir.
export function parcaImza(p) {
  let s = '';
  for (const k in p) {
    const v = p[k];
    if (v !== null && typeof v !== 'object' && typeof v !== 'function') s += k + v + ',';
  }
  return s;
}
export const Parca = React.memo(ParcaCizim, (a, b) => a.p === b.p && a.H === b.H && a.imza === b.imza);
function ParcaCizim({ p, H }) {
  if (p.H !== H) {
    p.H = H;
    p.tx = Animated.multiply(p.poz.x, H);
    // Ezilince alt kenar yerinde kalsın diye hafifçe aşağı kayar
    p.ty = Animated.add(Animated.multiply(Animated.add(p.poz.y, p.zip), H), Animated.multiply(p.ez, H * 0.06));
    p.sx = p.ez.interpolate({ inputRange: [-1, 0, 1], outputRange: [0.86, 1, 1.16] });
    p.sy = p.ez.interpolate({ inputRange: [-1, 0, 1], outputRange: [1.14, 1, 0.82] });
    p.rot = p.don.interpolate({ inputRange: [-1, 1], outputRange: ['-16deg', '16deg'] });
  }
  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: H,
        height: H,
        alignItems: 'center',
        justifyContent: 'center',
        transform: [{ translateX: p.tx }, { translateY: p.ty }, { scale: p.olcek }, { scaleX: p.sx }, { scaleY: p.sy }, { rotate: p.rot }],
      }}
    >
      {p.kat ? (
        p.tur === KOVAN_TUR ? (
          <Kovan H={H} />
        ) : p.tur === YUMURTA_TUR ? (
          <Yumurta H={H} kat={p.kat} />
        ) : p.tur === FICI_TUR || p.tur === FICI_ODUL_TUR ? (
          <Fici H={H} kat={p.kat} odul={p.tur === FICI_ODUL_TUR} />
        ) : p.tur >= 35 ? (
          <YeniParca p={p} H={H} />
        ) : (
          <Kasa H={H} kat={p.kat} />
        )
      ) : null}
      {p.ozel === 'bomba' && <BombaHale key="b" H={H} renk={MEYVELER[p.tur].renk} />}
      {p.tur === TOHUM_TUR ? (
        <Tohum H={H} />
      ) : p.tur === CIVCIV_TUR ? (
        <Civciv H={H} />
      ) : p.tur === ANAHTAR_TUR ? (
        <Anahtar H={H} />
      ) : p.tur === BALON_TUR ? (
        <Balon H={H} />
      ) : p.tur === DOMINO_TUR ? (
        <Domino H={H} dikey={p.dom === 'domd'} />
      ) : p.tur === FENER_TUR ? (
        <Fener H={H} />
      ) : p.tur === KURBAGA_TUR ? (
        <Kurbaga H={H} n={p.kurb || 0} />
      ) : p.tur === KARTOPU_TUR ? (
        <Kartopu H={H} boy={p.kt || 1} />
      ) : p.tur === ISTIRIDYE_TUR ? (
        <Istiridye H={H} acik={!!p.ist} />
      ) : yeniParcaMi(p.tur) && !p.kat ? (
        <YeniParca p={p} H={H} />
      ) : p.kat ? null : p.ozel === 'gokkusagi' || !MEYVELER[p.tur] ? (
        <GokkusagiKure H={H} />
      ) : (
        <Image
          // Çizgili özel meyve: çizgiler meyvenin kendi resminde (16 Aralık 2026, Candy Crush gibi)
          source={(RESIMLI_ARAYUZ && (p.ozel === 'satir' || p.ozel === 'sutun') && MEYVELER[p.tur][p.ozel]) || MEYVELER[p.tur].resim}
          // Mutlak konum: bomba halesinin üstünde çizilsin (sıra her ortamda aynı olsun)
          style={{ position: 'absolute', width: H * (p.ozel === 'bomba' ? 0.84 : 0.9), height: H * (p.ozel === 'bomba' ? 0.84 : 0.9), left: H * (p.ozel === 'bomba' ? 0.08 : 0.05), top: H * (p.ozel === 'bomba' ? 0.08 : 0.05) }}
          resizeMode="contain"
        />
      )}
      {(p.ozel === 'satir' || p.ozel === 'sutun') && (RESIMLI_ARAYUZ ? <CizgiParilti key={p.ozel} H={H} /> : <Cizgiler key={p.ozel} H={H} yon={p.ozel} renk={MEYVELER[p.tur].koyu} />)}
      {p.buz && <BuzKatman H={H} />}
      {p.sarmasik && <SarmasikKatman H={H} />}
      {p.mantar && <MantarKatman H={H} />}
      {p.kafes && <KafesKatman H={H} />}
      {p.buk && <BukalemunHale H={H} />}
      {p.sis && <SisKatman H={H} />}
      {p.saat ? <SaatRozet H={H} n={p.saat} /> : null}
      {p.ek && !yeniParcaMi(p.tur) ? <EkKatman p={p} H={H} /> : null}
    </Animated.View>
  );
}

// Seçilen / gösterilen meyvenin altın çerçevesi: ortası tam saydam resim. (Yarı saydam zeminli View'e gölge verince iPhone gölgeyi
// çerçevenin İÇİNE de çiziyordu: gösterilen meyve buzlu gibi soluyordu, 26 Aralık seviye 51.)
const SECIM = require('../assets/efekt/secim.webp');
export function AltinCerceve({ r, c, H, opacity = 1 }) {
  const b = (H - 1) / 0.797; // çerçevenin dış kenarı resmin %79,7'si, gerisi parıltı
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', left: c * H + H / 2 - b / 2, top: r * H + H / 2 - b / 2, width: b, height: b, opacity }}>
      <Image source={SECIM} style={{ width: b, height: b }} resizeMode="stretch" fadeDuration={0} />
    </Animated.View>
  );
}
export function SeciliHalka({ r, c, H }) {
  const a = useRef(new Animated.Value(0)).current;
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    const d = Animated.loop(
      Animated.sequence([
        Animated.timing(a, { toValue: 1, duration: 450, useNativeDriver: true }),
        Animated.timing(a, { toValue: 0, duration: 450, useNativeDriver: true }),
      ])
    );
    d.start();
    return () => d.stop();
  }, [donus]);
  return <AltinCerceve r={r} c={c} H={H} opacity={a.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] })} />;
}

// Patlama: beyaz ışık patlaması, genişleyen halka, koyu kenarlı meyve suyu damlaları (önce fırlar, sonra düşer), yıldız pırıltıları
const DAMLALAR = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((aci, i) => ({
  aci: aci + ((i * 17) % 20),
  uzak: 0.85 + ((i * 37) % 10) / 16,
  boy: 0.17 + ((i * 53) % 7) / 34,
}));
const PIRILTILAR = [15, 105, 195, 285].map((aci, i) => ({ aci, uzak: 0.5 + (i % 2) * 0.25 }));
export function Patlama({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 650, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  const cx = e.x * H + H / 2;
  const cy = e.y * H + H / 2;
  const takim = efektTakimi(e.renk);
  const sondur = t.interpolate({ inputRange: [0, 0.6, 1], outputRange: [1, 1, 0] });
  const kutu = (boy) => ({ position: 'absolute', left: cx - boy / 2, top: cy - boy / 2, width: boy, height: boy });
  return (
    <>
      {/* Sıcak ışık patlaması */}
      <Animated.Image source={PARLAMA} fadeDuration={0} style={[kutu(H * 1.7), { opacity: t.interpolate({ inputRange: [0, 0.12, 0.5], outputRange: [1, 1, 0], extrapolate: 'clamp' }), transform: [{ scale: t.interpolate({ inputRange: [0, 0.35], outputRange: [0.5, 1.2], extrapolate: 'clamp' }) }] }]} />
      {/* Meyvenin renginde halka */}
      <Animated.Image source={takim.halka} fadeDuration={0} style={[kutu(H * 1.2), { opacity: t.interpolate({ inputRange: [0, 0.3, 0.75], outputRange: [1, 0.85, 0], extrapolate: 'clamp' }), transform: [{ scale: t.interpolate({ inputRange: [0, 0.75], outputRange: [0.35, 1.6], extrapolate: 'clamp' }) }] }]} />
      {/* Meyve suyu damlaları: önce dışarı fırlar, sonra yerçekimiyle düşer */}
      {DAMLALAR.map((d) => {
        const rad = (d.aci * Math.PI) / 180;
        const uy = Math.sin(rad) * H * d.uzak;
        return (
          <Animated.Image
            key={d.aci}
            source={takim.damla}
            fadeDuration={0}
            style={[
              kutu(H * d.boy),
              {
                opacity: sondur,
                transform: [
                  { translateX: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, Math.cos(rad) * H * d.uzak * 0.85, Math.cos(rad) * H * d.uzak] }) },
                  { translateY: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, uy, uy + H * 0.55] }) },
                  { scale: t.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0.5, 1.15, 0.55] }) },
                ],
              },
            ]}
          />
        );
      })}
      {PIRILTILAR.map((p) => {
        const rad = (p.aci * Math.PI) / 180;
        return (
          <Animated.Image
            key={'p' + p.aci}
            source={YILDIZ_ISIK}
            fadeDuration={0}
            style={[
              kutu(H * 0.62),
              {
                opacity: t.interpolate({ inputRange: [0, 0.1, 0.55, 1], outputRange: [0, 1, 1, 0] }),
                transform: [
                  { translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, Math.cos(rad) * H * p.uzak] }) },
                  { translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, Math.sin(rad) * H * p.uzak] }) },
                  { rotate: t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '120deg'] }) },
                  { scale: t.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0.3, 1, 0.2] }) },
                ],
              },
            ]}
          />
        );
      })}
    </>
  );
}

const PUAN_KONTUR = [[0, 3], [2, 1], [-2, 1], [0, -1.8], [1.6, -1.2], [-1.6, -1.2]];
export function PuanYazisi({ e, H, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(() => bitti(e.id));
  }, []);
  // Kenar sütunda yazının ucu tahtanın dışında kesiliyordu (24 Aralık 2026, telefon videosu): içeri çekilir
  const tasma = Math.max(0, e.metin.length * 0.17 - 0.45);
  const x = Math.min(7 - tasma, Math.max(tasma, e.x));
  const boy = Math.max(17, H * (e.buyuk ? 0.6 : 0.46));
  const koyu = efektTakimi(e.renk).koyu;
  const yazi = [st.puanYazi, { width: H * 2.6, fontSize: boy }];
  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: x * H - H * 0.8,
        top: e.y * H + H * 0.1,
        width: H * 2.6,
        opacity: t.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }),
        transform: [{ translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, -H * 0.9] }) }, { scale: t.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0.5, 1.15, 1] }) }],
      }}
    >
      {/* Beyaz sayı + meyvenin koyu renginde kontur: meyvelerin üstünde de okunur */}
      {PUAN_KONTUR.map(([kx, ky], i) => <Text key={i} style={[yazi, { position: 'absolute', left: 0, top: 0, color: koyu, transform: [{ translateX: kx }, { translateY: ky }] }]}>{e.metin}</Text>)}
      <Text style={[yazi, { color: '#ffffff' }]}>{e.metin}</Text>
    </Animated.View>
  );
}

const KONTUR = [[0, 5], [3, 0], [-3, 0], [0, -3], [2.2, 2.2], [-2.2, 2.2], [2.2, -2.2], [-2.2, -2.2]];
export function Ovgu({ metin, bitti }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.spring(t, { toValue: 1, speed: 16, bounciness: 12, useNativeDriver: true }),
      Animated.delay(550),
      Animated.timing(t, { toValue: 2, duration: 250, useNativeDriver: true }),
    ]).start(() => bitti());
  }, []);
  return (
    <View style={st.ovguKap} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <Animated.View
        style={[
          {
            opacity: t.interpolate({ inputRange: [0, 0.3, 1, 2], outputRange: [0, 1, 1, 0] }),
            transform: [{ scale: t.interpolate({ inputRange: [0, 1, 2], outputRange: [0.3, 1, 1.3] }) }, { rotate: '-6deg' }],
          },
        ]}
      >
        {/* Koyu kontur: sarı yazı limon ve portakalların üstünde kayboluyordu (sekiz yöne kaydırılmış kopyalar) */}
        {KONTUR.map(([x, y], i) => <Text key={i} numberOfLines={1} style={[st.ovgu, metin.length > 10 && { fontSize: 38 }, st.ovguKontur, i > 0 && { position: 'absolute', left: 0, right: 0, top: 0 }, { transform: [{ translateX: x }, { translateY: y }] }]}>{metin}</Text>)}
        <Text numberOfLines={1} style={[st.ovgu, metin.length > 10 && { fontSize: 38 }, { position: 'absolute', left: 0, right: 0, top: 0, textShadowRadius: 0, textShadowOffset: { width: 0, height: 0 }, textShadowColor: 'transparent' }]}>{metin}</Text>
      </Animated.View>
    </View>
  );
}

// Değer değişince sayaç gibi yükselir ve kutu hafifçe zıplar; vurgu açıkken kalp gibi atar
export function Kutu({ baslik, deger, etiket, vurgu, buyuk, children }) {
  const [gosterilen, setGosterilen] = useState(deger);
  const onceki = useRef(deger);
  const olcek = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const bas = onceki.current;
    onceki.current = deger;
    if (bas === deger) return;
    Animated.sequence([
      Animated.timing(olcek, { toValue: 1.06, duration: 90, useNativeDriver: true }),
      Animated.spring(olcek, { toValue: 1, speed: 20, bounciness: 12, useNativeDriver: true }),
    ]).start();
    if (deger < bas) {
      setGosterilen(deger);
      return;
    }
    const t0 = Date.now();
    const sure = 450;
    const id = setInterval(() => {
      const k = Math.min(1, (Date.now() - t0) / sure);
      setGosterilen(Math.round(bas + (deger - bas) * (1 - Math.pow(1 - k, 3))));
      if (k >= 1) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [deger]);
  const atis = useRef(new Animated.Value(0)).current;
  const boy = useMemo(() => Animated.add(olcek, Animated.multiply(atis, 0.05)), []);
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    if (!vurgu) return;
    const d = Animated.loop(
      Animated.sequence([
        Animated.timing(atis, { toValue: 1, duration: 140, useNativeDriver: true }),
        Animated.timing(atis, { toValue: 0, duration: 140, useNativeDriver: true }),
        Animated.timing(atis, { toValue: 0.6, duration: 120, useNativeDriver: true }),
        Animated.timing(atis, { toValue: 0, duration: 400, useNativeDriver: true }),
      ])
    );
    d.start();
    return () => {
      d.stop();
      atis.setValue(0);
    };
  }, [vurgu, donus]);
  return (
    <Animated.View
      style={[st.kutu, buyuk && st.kutuBuyuk, RESIMLI_ARAYUZ && st.kutuResim, RESIMLI_ARAYUZ && buyuk && st.kutuBuyukResim, { transform: [{ scale: boy }] }]}
      accessible
      accessibilityLabel={etiket}
    >
      {RESIMLI_ARAYUZ && <PanoArka tur={buyuk ? 'altin' : 'krem'} kose={buyuk ? 22 : 18} />}
      {baslik ? <Text style={st.kutuBaslik}>{baslik}</Text> : null}
      <Text style={[st.kutuDeger, buyuk && { fontSize: 34 }, vurgu && { color: '#e8364a' }]}>{gosterilen}</Text>
      {children}
    </Animated.View>
  );
}


export const st = StyleSheet.create({
  kok: { flex: 1, backgroundColor: '#bfe7ff', alignItems: 'center', justifyContent: 'center' },
  tepe: { ...TAM, overflow: 'hidden' },
  tepe2: { position: 'absolute', backgroundColor: '#c9eeb0' },
  ust: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', marginTop: 8, marginBottom: 14 },
  kutu: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginHorizontal: 6,
    minWidth: 92,
    alignItems: 'center',
    shadowColor: '#3a6a8a',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  kutuBuyuk: { paddingVertical: 10, minWidth: 104, borderWidth: 3, borderColor: '#ffcf3a' },
  kutuResim: { minHeight: 92, minWidth: 106, justifyContent: 'center', backgroundColor: 'transparent', borderRadius: 0, shadowOpacity: 0, elevation: 0, paddingVertical: 10, paddingHorizontal: 11 },
  kutuBuyukResim: { minWidth: 106, borderWidth: 0, paddingVertical: 13 },
  kutuBaslik: oy({ fontSize: 14, fontWeight: '800', color: '#9a5820', letterSpacing: 0.5 }),
  kutuDeger: oy({ fontSize: 26, fontWeight: '900', color: '#5a2c0c' }),
  cerceve: {
    padding: 6,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
    shadowColor: '#2c5d7c',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  alt: { marginTop: 18, alignItems: 'center' },
  dugme: {
    backgroundColor: '#ff7a3d',
    borderRadius: 26,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderBottomWidth: 4,
    borderBottomColor: '#d4561c',
  },
  dugmeBuyuk: { marginTop: 18, paddingVertical: 16, paddingHorizontal: 40 },
  dugmeYazi: oy({ color: '#ffffff', fontSize: 18, fontWeight: '900', textShadowColor: 'rgba(120,50,0,0.55)', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } }),
  puanYazi: {
    textAlign: 'center',
    fontFamily: OYUN_YAZI,
    fontWeight: 'normal',
  },
  ovguKap: { ...TAM, alignItems: 'center', justifyContent: 'center' },
  ovguKontur: { color: '#8a3207', textShadowRadius: 0, textShadowOffset: { width: 0, height: 0 }, textShadowColor: 'transparent' },
  ovgu: {
    fontSize: 50,
    fontFamily: OYUN_YAZI,
    fontWeight: 'normal',
    textAlign: 'center',
    color: '#ffcf1f',
    textShadowColor: '#c2410c',
    textShadowRadius: 2,
    textShadowOffset: { width: 3, height: 3 },
  },
  perde: { ...TAM, zIndex: 60, backgroundColor: 'rgba(20,40,60,0.55)', alignItems: 'center', justifyContent: 'center' },
  kartResim: { backgroundColor: 'transparent', borderWidth: 0, shadowOpacity: 0, elevation: 0, paddingVertical: 34, paddingHorizontal: KART_BOSLUK },
  kart: {
    backgroundColor: '#ffffff',
    borderRadius: 26,
    paddingVertical: 28,
    paddingHorizontal: 34,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#ffcf3a',
    minWidth: 260,
  },
  kartBaslik: oy({ fontSize: 28, fontWeight: '900', color: '#5a2c0c' }),
  kartPuan: oy({ fontSize: 58, fontWeight: '900', color: '#ff8a1e', marginTop: 6, textShadowColor: '#a44a08', textShadowRadius: 0, textShadowOffset: { width: 0, height: 3 } }),
  kartAlt: oy({ fontSize: 17, fontWeight: '700', color: '#8f6b48' }), // ikincil bilgi (soluk kahve)
  kartUyari: oy({ marginTop: 10, fontSize: 16, color: '#c0392b', textAlign: 'center', maxWidth: 300 }), // hata / uyarı: her kartta aynı
});

// ---------- Resimli taşlar (16 Aralık 2026, deneme seti; ElevenLabs Seedream 5.5, şeffaf PNG, sanat kitabı) ----------
// Kodla çizilen eski hâlleri (…Kod) yedek olarak duruyor; RESIMLI_TAS false yapılırsa onlara döner.
export const RESIMLI_TAS = true;
export const TAS_RESIM = {
  buz: require('../assets/tas/buz.png'),
  kasa: require('../assets/tas/kasa.png'),
  kasa2: require('../assets/tas/kasa2.png'),
  kar: require('../assets/tas/kar.png'),
  kar2: require('../assets/tas/kar2.png'),
  karUst: require('../assets/tas/kar_ust.png'),
  kumUst: require('../assets/tas/kum_ust.png'),
  fici: require('../assets/tas/fici.png'),
  sis: require('../assets/tas/sis.png'),
  tohum: require('../assets/tas/tohum.png'),
  balUst: require('../assets/tas/bal_ust.png'),
  haritaTas: require('../assets/tas/harita_tas.png'),
  haritaTasZor: require('../assets/tas/harita_tas_zor.png'), // zor seviye taşı (mor, 20 Aralık 2026)
};
// Meyvenin alt kenarını örten yığın (kar, kum): resim + kare kenarı (24 Aralık 2026; önce kodla düz beyaz + mavi noktaydı, yüzün ağzını kapatıyordu)
function OrtuResmi({ kaynak, H, r, c, kenar, kalin }) {
  const b = H - 2;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1, top: r * H + 1, width: b, height: b }}>
      <Image source={kaynak} style={{ position: 'absolute', left: 0, top: 0, width: b, height: b }} resizeMode="stretch" fadeDuration={0} />
      <View style={{ ...TAM, borderRadius: H * 0.24, borderWidth: kalin, borderColor: kenar }} />
    </View>
  );
}
function TasResmi({ kaynak, boy, stil }) {
  return <Image source={kaynak} style={[{ width: boy, height: boy }, stil]} resizeMode="contain" fadeDuration={0} />;
}
// Buz: kenarı buzlu, ortası yarı saydam (meyve altından görünür)
export function BuzKatman({ H }) {
  if (!RESIMLI_TAS) return <BuzKatmanKod H={H} />;
  const b = H * 1.02;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2 }}>
      <TasResmi kaynak={TAS_RESIM.buz} boy={b} />
    </View>
  );
}
// Sis: meyveyi tamamen örten bulut
export function SisKatman({ H }) {
  if (!RESIMLI_TAS) return <SisKatmanKod H={H} />;
  const b = H * 1.04;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2 }}>
      <TasResmi kaynak={TAS_RESIM.sis} boy={b} />
    </View>
  );
}
// Kasa: tek katlı açık ahşap, iki katlı koyu ceviz
export function Kasa({ H, kat }) {
  if (!RESIMLI_TAS) return <KasaKod H={H} kat={kat} />;
  const b = H * 0.9;
  return (
    <View style={{ width: b, height: b, alignItems: 'center', justifyContent: 'center' }}>
      <TasResmi kaynak={kat >= 2 ? TAS_RESIM.kasa2 : TAS_RESIM.kasa} boy={H * 1.0} />
    </View>
  );
}
// Fıçı: resim + kat azaldıkça çatlaklar; ödüllüde altın yıldızlı mühür (kodla)
export function Fici({ H, kat = 3, odul = false }) {
  if (!RESIMLI_TAS) return <FiciKod H={H} kat={kat} odul={odul} />;
  const b = H * 0.9;
  const catlak = (x, y, a, u) => <View style={{ position: 'absolute', left: b * x, top: b * y, width: b * u, height: 3, borderRadius: 2, backgroundColor: 'rgba(61,34,8,0.85)', transform: [{ rotate: a + 'deg' }] }} />;
  return (
    <View style={{ width: b, height: b, alignItems: 'center', justifyContent: 'center' }}>
      <TasResmi kaynak={TAS_RESIM.fici} boy={H * 1.0} />
      {kat <= 2 && catlak(0.22, 0.42, 35, 0.3)}
      {kat <= 2 && catlak(0.36, 0.52, -25, 0.2)}
      {kat <= 1 && catlak(0.5, 0.3, -40, 0.28)}
      {kat <= 1 && catlak(0.52, 0.62, 30, 0.24)}
      {odul && (
        <View style={{ position: 'absolute', width: b * 0.4, height: b * 0.4, borderRadius: b, backgroundColor: '#ffd23f', borderWidth: 2, borderColor: '#b07800', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: b * 0.26, lineHeight: b * 0.32, color: '#b4570a', fontWeight: 'bold' }}>★</Text>
        </View>
      )}
    </View>
  );
}
// Kar (zemin): kare kar yastığı; iki katlıda mavimsi kalın kenar
export const KarZemin = React.memo(function KarZemin({ H, kat, r, c }) {
  if (!RESIMLI_TAS) return <KarZeminKod H={H} kat={kat} r={r} c={c} />;
  const b = H - 2;
  const iki = kat >= 2;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: c * H + 1, top: r * H + 1, width: b, height: b, borderRadius: H * 0.24, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
      <TasResmi kaynak={TAS_RESIM.kar} boy={b * 1.12} />
      {iki && <View style={{ ...TAM, borderRadius: H * 0.24, borderWidth: 3.5, borderColor: 'rgba(110,180,235,0.9)' }} />}
    </View>
  );
});
// Tohum: filizlenmiş parlak tohum
export function Tohum({ H }) {
  if (!RESIMLI_TAS) return <TohumKod H={H} />;
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      <TasResmi kaynak={TAS_RESIM.tohum} boy={H * 0.92} />
    </View>
  );
}

// ---------- Resimli arayüz (16 Aralık 2026): pano çerçeveleri 9 parça, tahta düğme 3 parça, güçlendirici simgeleri ----------
export const RESIMLI_ARAYUZ = true;
const PANO = {
  krem: { tl: require('../assets/arayuz/pano_krem_tl.png'), t: require('../assets/arayuz/pano_krem_t.png'), tr: require('../assets/arayuz/pano_krem_tr.png'), l: require('../assets/arayuz/pano_krem_l.png'), c: require('../assets/arayuz/pano_krem_c.png'), r: require('../assets/arayuz/pano_krem_r.png'), bl: require('../assets/arayuz/pano_krem_bl.png'), b: require('../assets/arayuz/pano_krem_b.png'), br: require('../assets/arayuz/pano_krem_br.png') },
  altin: { tl: require('../assets/arayuz/pano_altin_tl.png'), t: require('../assets/arayuz/pano_altin_t.png'), tr: require('../assets/arayuz/pano_altin_tr.png'), l: require('../assets/arayuz/pano_altin_l.png'), c: require('../assets/arayuz/pano_altin_c.png'), r: require('../assets/arayuz/pano_altin_r.png'), bl: require('../assets/arayuz/pano_altin_bl.png'), b: require('../assets/arayuz/pano_altin_b.png'), br: require('../assets/arayuz/pano_altin_br.png') },
};
export const ARAYUZ_RESIM = {
  dugmeSol: require('../assets/arayuz/dugme_sol.png'),
  dugmeOrta: require('../assets/arayuz/dugme_orta.png'),
  dugmeSag: require('../assets/arayuz/dugme_sag.png'),
  yuvarlak: require('../assets/arayuz/yuvarlak.png'),
  ipucu: require('../assets/arayuz/ipucu.png'),
  cekic: require('../assets/arayuz/cekic.png'),
  karistir: require('../assets/arayuz/karistir.png'),
  hamle3: require('../assets/arayuz/kum_saati.png'),
  yildizDolu: require('../assets/arayuz/yildiz_dolu.png'),
  yildizBos: require('../assets/arayuz/yildiz_bos.png'),
  tahtaDaire: require('../assets/arayuz/tahta_daire.png'),
  duraklat: require('../assets/arayuz/duraklat.png'),
  oynat: require('../assets/arayuz/oynat.png'),
  ev: require('../assets/arayuz/ev.png'),
  tekrar: require('../assets/arayuz/tekrar.png'),
  cubukBos: [require('../assets/arayuz/cubuk_bos_sol.png'), require('../assets/arayuz/cubuk_bos_orta.png'), require('../assets/arayuz/cubuk_bos_sag.png')],
  cubukDolu: [require('../assets/arayuz/cubuk_dolu_sol.png'), require('../assets/arayuz/cubuk_dolu_orta.png'), require('../assets/arayuz/cubuk_dolu_sag.png')],
  // 16 Aralık 2026 (ana_4 sayfası): ana ekran ve harita
  kilit: require('../assets/arayuz/kilit.png'),
  kalp: require('../assets/arayuz/kalp.png'),
  kalp_kirik: require('../assets/arayuz/kalp_kirik.png'),
  kalp_sure: require('../assets/arayuz/kalp_sure.png'),
  logo_agac: require('../assets/arayuz/logo_agac.png'),
  logo_afis: require('../assets/arayuz/logo_afis.png'),
  harita: require('../assets/arayuz/harita.png'),
  sepet: require('../assets/arayuz/sepet.png'),
  disli: require('../assets/arayuz/disli.png'),
  geri: require('../assets/arayuz/geri.png'),
  onay: require('../assets/arayuz/onay.png'),
  googleG: require('../assets/arayuz/google_g.png'),
  kupa: require('../assets/arayuz/kupa.png'),
  davetHediye: require('../assets/arayuz/davet_hediye.png'),
  gorev: require('../assets/arayuz/gorev.png'),
  album: require('../assets/arayuz/album.png'),
  koseCicek: require('../assets/arayuz/kose_cicek.png'),
  koseYaprak: require('../assets/arayuz/kose_yaprak.png'),
  siralama: require('../assets/arayuz/siralama.png'),
  el: require('../assets/arayuz/el.png'),
  davetDostlar: require('../assets/arayuz/davet_dostlar.png'),
  davetZarf: require('../assets/arayuz/davet_zarf.png'),
  kalpSonsuz: require('../assets/arayuz/kalp_sonsuz.png'),
  internetYok: require('../assets/arayuz/internet_yok.png'),
  bulut: require('../assets/arayuz/bulut_kayit.png'), // damlasız (bulut kaydı; yağmur bulutu nesne/bulut)
  kure: require('../assets/arayuz/kure.png'),
  kurdele: require('../assets/arayuz/baslik_kurdele.png'),
  kurdeleZor: require('../assets/arayuz/baslik_kurdele_zor.png'), // zor seviye kartı (mor kurdele)
  surguTopuz: require('../assets/arayuz/surgu_topuz.png'),
  anahtarAcik: require('../assets/arayuz/anahtar_acik.png'),
  anahtarKapali: require('../assets/arayuz/anahtar_kapali.png'),
  yesilHap: require('../assets/arayuz/yesil_hap.png'),
  // 16 Aralık 2026 (gunluk_2 sayfası): günlük ödül ve ayarlar
  sepetKapali: require('../assets/arayuz/sepet_kapali.png'),
  sepetAcik: require('../assets/arayuz/sepet_acik.png'),
  sandikKapali: require('../assets/arayuz/sandik_kapali.png'),
  sandikAcik: require('../assets/arayuz/sandik_acik.png'),
  parilti: require('../assets/arayuz/parilti.png'),
  ses: require('../assets/arayuz/ses.png'),
  zil: require('../assets/arayuz/zil.png'),
  titresim: require('../assets/arayuz/titresim.png'),
  destek: require('../assets/arayuz/destek.png'),
  gizlilik: require('../assets/arayuz/gizlilik.png'),
  muzik: require('../assets/arayuz/muzik.png'),
  raf: [require('../assets/arayuz/raf_sol.png'), require('../assets/arayuz/raf_orta.png'), require('../assets/arayuz/raf_sag.png')],
  cayir: require('../assets/sahne/harita_cayir.jpg'),
};
// Harita bandı zeminleri (16 Aralık 2026): tema adı → resim + ortalama renk (resim yüklenene kadar ve şeritlerde)
export const HARITA_ORAN = 1292 / 1080; // zemin resimleri dikişsiz döşenir (araclar/harita-dose.py)
export const HARITA_ZEMIN = {
  cayir: [require('../assets/sahne/harita_cayir.jpg'), '#9ab24b', require('../assets/sahne/kenar_cayir.webp')],
  sonbahar: [require('../assets/sahne/harita_sonbahar.jpg'), '#b2963c', require('../assets/sahne/kenar_sonbahar.webp')],
  hasat: [require('../assets/sahne/harita_hasat.jpg'), '#deae55', require('../assets/sahne/kenar_hasat.webp')],
  kis: [require('../assets/sahne/harita_kis.jpg'), '#cdd2dc', require('../assets/sahne/kenar_kis.webp')],
  tropik: [require('../assets/sahne/harita_tropik.jpg'), '#809b3b', require('../assets/sahne/kenar_tropik.webp')],
  kiraz: [require('../assets/sahne/harita_kiraz.jpg'), '#a1a761', require('../assets/sahne/kenar_kiraz.webp')],
  aksam: [require('../assets/sahne/harita_aksam.jpg'), '#a28d3e', require('../assets/sahne/kenar_aksam.webp')],
  gece: [require('../assets/sahne/harita_gece.jpg'), '#234957', require('../assets/sahne/kenar_gece.webp')],
  kristal: [require('../assets/sahne/harita_kristal.jpg'), '#afccb3', require('../assets/sahne/kenar_kristal.webp')],
  orman: [require('../assets/sahne/harita_orman.jpg'), '#73863e', require('../assets/sahne/kenar_orman.webp')],
  gol: [require('../assets/sahne/harita_gol.jpg'), '#99af63', require('../assets/sahne/kenar_gol.webp')],
  kumsal: [require('../assets/sahne/harita_kumsal.jpg'), '#ceba85', require('../assets/sahne/kenar_kumsal.webp')],
  uzay: [require('../assets/sahne/harita_uzay.jpg'), '#4d487b', require('../assets/sahne/kenar_uzay.webp')],
  senlik: [require('../assets/sahne/harita_senlik.jpg'), '#a8ad5c', require('../assets/sahne/kenar_senlik.webp')],
};
// Tek simge resmi (kare)
export function Simge({ ad, boy = 24, stil }) {
  return <Image source={ARAYUZ_RESIM[ad]} style={[{ width: boy, height: boy }, stil]} resizeMode="contain" fadeDuration={0} />;
}
// Yeşil şeker düğmenin arkası (uçlar sabit oranlı, orta uzar)
export function YesilArka({ g, y }) {
  // Tek parça resim (parçalı uzatma telefonda dikiş gösteriyordu); düğme oranı resme yakın tutulur.
  // Ölçü verilirse sayıyla çizilir: Android tablette '%100' ekran genişliğine taşıyordu (18 Aralık, emülatör).
  if (g && y) return <Image source={ARAYUZ_RESIM.yesilHap} resizeMode="stretch" fadeDuration={0} style={{ position: 'absolute', left: 0, top: 0, width: g, height: y }} />;
  return <Image source={ARAYUZ_RESIM.yesilHap} resizeMode="stretch" fadeDuration={0} style={[TAM, { width: '100%', height: '100%' }]} />;
}
// Kartlardaki düğme: 'yesil' asıl iş (Başla, Sonraki, Oyna), 'tahta' ikincil (Kapat, Vazgeç, Tekrar, geri). Yazı kodda.
export function SekerDugme({ etiket, onPress, yazi, alt, simge, tur = 'yesil', kucuk, stil, onayli, rozet }) {
  const yesil = tur === 'yesil';
  const [olcu, setOlcu] = useState(null);
  const H = kucuk ? 54 : yesil ? 76 : 60;
  if (!RESIMLI_ARAYUZ)
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={etiket} onPress={onPress} style={({ pressed }) => [st.dugme, st.dugmeBuyuk, stil, pressed && { transform: [{ scale: 0.96 }] }]}>
        <Text style={[st.dugmeYazi, { fontSize: 20 }]}>{yazi}</Text>
      </Pressable>
    );
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiket}
      onPress={onPress}
      onLayout={yesil ? (e) => { const { width, height } = e.nativeEvent.layout; if (!olcu || olcu.g !== width || olcu.y !== height) setOlcu({ g: width, y: height }); } : undefined}
      style={({ pressed }) => [{ minWidth: kucuk ? 120 : yesil ? 250 : 170, maxWidth: '100%', alignSelf: 'center', height: H, marginTop: 16, paddingHorizontal: H * 0.42, paddingBottom: yesil ? H * 0.08 : 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }, stil, pressed && { transform: [{ scale: 0.95 }] }]}
    >
      {yesil ? (olcu ? <YesilArka g={olcu.g} y={olcu.y} /> : null) : <DugmeArka uc={(H * 66) / 120} />}
      {simge && <Image source={ARAYUZ_RESIM[simge]} style={{ width: H * 0.42, height: H * 0.42, marginRight: 8 }} resizeMode="contain" fadeDuration={0} />}
      <View style={{ alignItems: 'center', flexShrink: 1 }}>
        <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={kucuk ? 0.5 : 0.6} style={oy({ color: '#ffffff', fontSize: kucuk ? 17 : yesil ? 24 : 19, textShadowColor: yesil ? 'rgba(20,90,10,0.7)' : '#6a3208', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } })}>{yazi}</Text>
        {alt ? <Text style={oy({ color: '#f2ffe0', fontSize: 13, marginTop: -2 })}>{alt}</Text> : null}
      </View>
      {onayli ? <Image source={ARAYUZ_RESIM.onay} style={{ position: 'absolute', right: -3, top: -5, width: 24, height: 24 }} resizeMode="contain" fadeDuration={0} /> : null}
      {rozet && <UnlemRozet boy={24} stil={{ right: 0, top: -5 }} />}
    </Pressable>
  );
}
// Kırmızı "!" rozeti: iç içe iki düz daire (kenarlıklı tek daire büyüyüp küçülürken iPhone'da tırtıklı görünüyordu)
export function UnlemRozet({ boy = 26, olcek, stil }) {
  const ic = boy - 6;
  return (
    <Animated.View style={[{ position: 'absolute', right: -4, top: -4, width: boy, height: boy, borderRadius: boy / 2, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center' }, olcek && { transform: [{ scale: olcek }] }, stil]}>
      <View style={{ width: ic, height: ic, borderRadius: ic / 2, backgroundColor: '#ff3b4e', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={oy({ color: '#ffffff', fontSize: Math.round(boy * 0.54), lineHeight: Math.round(boy * 0.62) })}>!</Text>
      </View>
    </Animated.View>
  );
}
// Tahta daire düğme (ana ekran ve harita): içine simge
export function TahtaDaire({ boy = 52, children }) {
  return (
    <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={ARAYUZ_RESIM.tahtaDaire} style={{ position: 'absolute', left: 0, top: 0, width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />
      <View style={[TAM, { alignItems: 'center', justifyContent: 'center' }]}>{children}</View>
    </View>
  );
}
// Güçlendirici dairesi (altın kenarlı, açık zemin): oyundaki raf ve seviye öncesi seçim aynı; tahta daire yalnız menü düğmesi
export function GucDaire({ boy = 62, children }) {
  return (
    <View style={{ width: boy, height: boy, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={ARAYUZ_RESIM.yuvarlak} style={{ position: 'absolute', left: 0, top: 0, width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />
      {children}
    </View>
  );
}
// Sayı rozeti (kaç tane var): her yerde aynı krem tahta kutu
export function SayiRozet({ yazi, tur = 'krem' }) {
  return (
    <View style={{ position: 'absolute', right: -9, bottom: -6, minWidth: 30, height: 24, paddingHorizontal: 7, alignItems: 'center', justifyContent: 'center' }}>
      <PanoArka tur={tur} kose={10} />
      <Text style={oy({ fontSize: 13, color: '#5a2c0c' })}>{yazi}</Text>
    </View>
  );
}
const P9 = (k) => ({ source: k, resizeMode: 'stretch', fadeDuration: 0 });
// Kutunun arkasını dolduran çerçeve (köşeler sabit, kenarlar ve orta uzar)
// Komşu parçaların bindirmesi TEK ekran pikseli: 1 nokta (3 piksel) bindirince yarı saydam dış kenar iki kat koyulaşıp çerçevede minik koyu noktalar bırakıyordu
const BINDIR = StyleSheet.hairlineWidth;
export const PanoArka = React.memo(function PanoArka({ tur = 'krem', kose = 18, hazir }) {
  const say = useRef(0);
  const p = PANO[tur] || PANO.krem;
  // Parçalar 1 px üst üste biner: büyütme animasyonundan sonra aralarında ince koyu çizgi (dikiş) görünüyordu
  const yukle = () => { if (++say.current === 9 && hazir) hazir(); };
  const satir = (a, b, c, boy) => (
    <View style={boy == null ? { flexDirection: 'row', flex: 1, minHeight: 0, marginVertical: -BINDIR } : { flexDirection: 'row', height: boy }}>
      <Image {...P9(a)} onLoad={yukle} style={{ width: kose, height: '100%' }} />
      <Image {...P9(b)} onLoad={yukle} style={{ flex: 1, height: '100%', marginHorizontal: -BINDIR }} />
      <Image {...P9(c)} onLoad={yukle} style={{ width: kose, height: '100%' }} />
    </View>
  );
  return (
    <View pointerEvents="none" style={[TAM, { flexDirection: 'column' }]}>
      {/* Astar: kutu büyüyüp küçülürken (zıplama, basma, küçülen kart) dokuz parçanın arasından arka plan ince çizgi çizgi görünüyordu */}
      <View style={{ position: 'absolute', left: kose * 0.17, right: kose * 0.17, top: kose * 0.17, bottom: kose * 0.17, borderRadius: kose * 0.45, backgroundColor: tur === 'altin' ? '#fbcf55' : '#da9350' }} />
      <View style={{ position: 'absolute', left: kose * 0.48, right: kose * 0.48, top: kose * 0.48, bottom: kose * 0.48, borderRadius: kose * 0.2, backgroundColor: '#fcecd2' }} />
      {satir(p.tl, p.t, p.tr, kose)}
      {satir(p.l, p.c, p.r, undefined)}
      {satir(p.bl, p.b, p.br, kose)}
    </View>
  );
});
// Tahta düğmenin arkası (yuvarlak uçlar sabit, orta uzar)
export function DugmeArka({ uc = 20 }) {
  return (
    <View pointerEvents="none" style={[TAM, { flexDirection: 'row' }]}>
      <View style={{ position: 'absolute', left: uc * 0.6, right: uc * 0.6, top: '9%', bottom: '14%', backgroundColor: '#c9813f' }} />
      <Image {...P9(ARAYUZ_RESIM.dugmeSol)} style={{ width: uc, height: '100%' }} />
      <Image {...P9(ARAYUZ_RESIM.dugmeOrta)} style={{ flex: 1, height: '100%', marginHorizontal: -BINDIR }} />
      <Image {...P9(ARAYUZ_RESIM.dugmeSag)} style={{ width: uc, height: '100%' }} />
    </View>
  );
}

// 3 parçalı yatay hap (uçlar yüksekliğe oranlı)
export function Hap3({ parca, w, h, oranUc }) {
  const uc = Math.min(w / 2, h * oranUc);
  return (
    <View pointerEvents="none" style={{ flexDirection: 'row', width: w, height: h }}>
      <Image {...P9(parca[0])} style={{ width: uc, height: h }} />
      <Image {...P9(parca[1])} style={{ width: Math.max(0, w - 2 * uc) + 2 * BINDIR, height: h, marginHorizontal: -BINDIR }} />
      <Image {...P9(parca[2])} style={{ width: uc, height: h }} />
    </View>
  );
}
// Puan çubuğu: bal dolan oluk + 3 yıldız. 1. yıldız hedef tamamlanınca, 2. ve 3. yıldız eşiklerinde yanar.
export function PuanCubugu({ puan, esikler, hedefTamam, genislik = 84 }) {
  // Yıldızlar sabit yerlerde (çubuğun %30, %62 ve sonu); dolgu parça parça ölçeklenir:
  // 2. yıldız eşiğine gelince dolgu 2. yıldıza, 3. eşiğe gelince sona ulaşır.
  const [e2, e3] = [Math.max(1, esikler[0]), Math.max(esikler[0] + 1, esikler[1])];
  const Y2 = 0.62;
  const oran = puan <= e2 ? (puan / e2) * Y2 : Math.min(puan >= e3 ? 1 : 0.9, Y2 + ((puan - e2) / (e3 - e2)) * (1 - Y2));
  const H = 20, IH = 12, ic = 4, Y = 18;
  const icW = genislik - 2 * ic;
  const dolW = oran > 0 ? Math.max(IH * 1.2, icW * oran) : 0;
  const yer = [0.3 * genislik, Y2 * genislik, genislik - Y / 2];
  const yanik = [hedefTamam, hedefTamam && puan >= esikler[0], hedefTamam && puan >= esikler[1]];
  return (
    <View pointerEvents="none" style={{ width: genislik, height: H + 8, marginTop: 4 }}>
      <View style={{ position: 'absolute', left: 0, top: 6 }}>
        <Hap3 parca={ARAYUZ_RESIM.cubukBos} w={genislik} h={H} oranUc={0.56} />
      </View>
      {dolW > 0 && (
        <View style={{ position: 'absolute', left: ic, top: 6 + (H - IH) / 2 }}>
          <Hap3 parca={ARAYUZ_RESIM.cubukDolu} w={Math.min(icW, dolW)} h={IH} oranUc={0.56} />
        </View>
      )}
      {yer.map((y, i) => (
        <Image key={i} source={yanik[i] ? ARAYUZ_RESIM.yildizDolu : ARAYUZ_RESIM.yildizBos} fadeDuration={0} resizeMode="contain"
          style={{ position: 'absolute', top: 7 - Y / 2, left: y - Y / 2, width: Y, height: Y }} />
      ))}
    </View>
  );
}

// ---------- Resimli engel ve nesneler (16 Aralık 2026, assets/nesne); RESIMLI_NESNE false → …Kod çizimleri ----------
function NR({ H, ad, boy = 0.92, stil }) {
  return (
    <View style={{ width: H, height: H, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={NESNE_RESIM[ad]} style={[{ width: H * boy, height: H * boy }, stil]} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
function NRortu({ H, ad, boy = 1.02, opak = 1 }) {
  return (
    <View pointerEvents="none" style={{ ...TAM, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={NESNE_RESIM[ad]} style={{ width: H * boy, height: H * boy, opacity: opak }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
}
function NRikon(ad) {
  return ({ boy = 26 }) => <Image source={NESNE_RESIM[ad]} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />;
}
function SayiRozeti({ H, yazi, renk }) {
  return (
    <View style={{ position: 'absolute', right: H * 0.05, bottom: H * 0.05, minWidth: H * 0.36, height: Math.max(H * 0.3, H * 0.25 + 5), paddingHorizontal: 3, borderRadius: H, backgroundColor: '#fff6dc', borderWidth: 2, borderColor: renk, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ flexShrink: 0, fontFamily: OYUN_YAZI, fontSize: H * 0.19, lineHeight: H * 0.25, color: renk }}>{yazi}</Text>
    </View>
  );
}
const ikonSec = (ad, kod) => (RESIMLI_NESNE ? NRikon(ad) : kod);
export const MantarIkon = ikonSec('mantar', MantarIkonKod);
export const CivcivIkon = ikonSec('civciv', CivcivIkonKod);
export const KafesIkon = ikonSec('kafes', KafesIkonKod);
export const DominoIkon = ikonSec('domino', DominoIkonKod);
export const KartopuIkon = ikonSec('kartopu', KartopuIkonKod);
export const IstiridyeIkon = ikonSec('ist1', IstiridyeIkonKod);
export const FenerIkon = ikonSec('fener1', FenerIkonKod);
export const KurbagaIkon = ikonSec('kurbaga', KurbagaIkonKod);
export const BalonIkon = ikonSec('balon', BalonIkonKod);
export const SarmasikIkon = ikonSec('sarmasik', SarmasikIkonKod);
export const UnIkon = ikonSec('un', UnIkonKod);
export const SandikIkon = ikonSec('sandikAltin', SandikIkonKod);
export const SaatIkon = ikonSec('saat', SaatIkonKod);
export function MantarKatman({ H }) {
  return RESIMLI_NESNE ? (
    <View pointerEvents="none" style={TAM}>
      <Image source={NESNE_RESIM.mantar} style={{ position: 'absolute', left: H * 0.03, bottom: H * 0.02, width: H * 0.46, height: H * 0.46 }} resizeMode="contain" fadeDuration={0} />
      <Image source={NESNE_RESIM.mantar} style={{ position: 'absolute', right: H * 0.03, top: H * 0.03, width: H * 0.36, height: H * 0.36 }} resizeMode="contain" fadeDuration={0} />
    </View>
  ) : (
    <MantarKatmanKod H={H} />
  );
}
export function KafesKatman({ H }) {
  return RESIMLI_NESNE ? <NRortu H={H} ad="kafesUst" boy={1.04} /> : <KafesKatmanKod H={H} />;
}
export function SarmasikKatman({ H }) {
  return RESIMLI_NESNE ? <NRortu H={H} ad="sarmasik" boy={1.06} /> : <SarmasikKatmanKod H={H} />;
}
export function Yumurta({ H, kat }) {
  return RESIMLI_NESNE ? <NR H={H} ad={kat <= 1 ? 'yumurta1' : 'yumurta'} /> : <YumurtaKod H={H} kat={kat} />;
}
export function Civciv({ H }) {
  return RESIMLI_NESNE ? <NR H={H} ad="civciv" /> : <CivcivKod H={H} />;
}
export function Anahtar({ H }) {
  return RESIMLI_NESNE ? <NR H={H} ad="anahtar" stil={{ transform: [{ rotate: '-30deg' }] }} /> : <AnahtarKod H={H} />;
}
export function Domino({ H, dikey = false }) {
  return RESIMLI_NESNE ? <NR H={H} ad="domino" boy={0.9} stil={dikey ? null : { transform: [{ rotate: '90deg' }] }} /> : <DominoKod H={H} dikey={dikey} />;
}
export function Kartopu({ H, boy = 1 }) {
  if (!RESIMLI_NESNE) return <KartopuKod H={H} boy={boy} />;
  const k = Math.max(1, Math.min(3, boy));
  return (
    <View style={{ width: H, height: H }}>
      <NR H={H} ad="kartopu" boy={[0.6, 0.76, 0.94][k - 1]} />
      {k >= 2 && <SayiRozeti H={H} yazi={k} renk="#3a7bd5" />}
    </View>
  );
}
export function Istiridye({ H, acik = false }) {
  return RESIMLI_NESNE ? <NR H={H} ad={acik ? 'ist1' : 'ist0'} /> : <IstiridyeKod H={H} acik={acik} />;
}
export function Kovan({ H }) {
  return RESIMLI_NESNE ? <NR H={H} ad="kovan" /> : <KovanKod H={H} />;
}
export function Fener({ H, yanik = false }) {
  return RESIMLI_NESNE ? <NR H={H} ad={yanik ? 'fener1' : 'fener0'} /> : <FenerKod H={H} yanik={yanik} />;
}
export function Kurbaga({ H, n = 0 }) {
  if (!RESIMLI_NESNE) return <KurbagaKod H={H} n={n} />;
  return (
    <View style={{ width: H, height: H }}>
      <NR H={H} ad="kurbaga" />
      <SayiRozeti H={H} yazi={`${n}/${KURBAGA_DOY}`} renk="#2f8a28" />
    </View>
  );
}
export function Balon({ H, renk }) {
  return RESIMLI_NESNE ? <NR H={H} ad="balon" /> : <BalonKod H={H} renk={renk} />;
}

// ---------- Özel parçalar resimli (16 Aralık 2026, sayfa p1): çizgili şerit, bomba halkası + kıvılcım, gökkuşağı küresi ----------
export const OZEL_RESIM = {
  cizgili: require('../assets/zemin/cizgili.png'),
  halka: require('../assets/zemin/halka.png'),
  kivilcim: require('../assets/zemin/kivilcim.png'),
  gokkusagi: require('../assets/zemin/gokkusagi.png'),
};
export function Cizgiler({ H, yon, renk }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const d = DONGU(a, 500);
    d.start();
    return () => d.stop();
  }, []);
  if (!RESIMLI_NESNE) return <CizgilerKod H={H} yon={yon} renk={renk} />;
  const w = H * 1.04;
  const h = H * 0.6;
  return (
    <Animated.View
      pointerEvents="none"
      style={{ ...TAM, alignItems: 'center', justifyContent: 'center', opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }), transform: [{ rotate: yon === 'satir' ? '0deg' : '90deg' }, { scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1.04] }) }] }}
    >
      <Image source={OZEL_RESIM.cizgili} style={{ width: w, height: h }} resizeMode="stretch" fadeDuration={0} />
    </Animated.View>
  );
}
// Çizgili meyvenin üstünde hafif, yanıp sönen parıltı (meyveyi örtmez)
export function CizgiParilti({ H }) {
  const a = useRef(new Animated.Value(0)).current;
  useSusDongu(a, () => DONGU(a, 700));
  return (
    <Animated.View
      pointerEvents="none"
      style={{ position: 'absolute', width: H * 0.3, height: H * 0.3, right: H * 0.02, top: H * 0.02, opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.15, 0.9] }), transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1.05] }) }] }}
    >
      <Image source={OZEL_RESIM.kivilcim} fadeDuration={0} resizeMode="contain" style={{ width: H * 0.3, height: H * 0.3 }} />
    </Animated.View>
  );
}
export function BombaHale({ H, renk }) {
  const a = useRef(new Animated.Value(0)).current;
  const d = useRef(new Animated.Value(0)).current;
  useSusDongu(a, () => DONGU(a, 380));
  useDonus(d, 3200, Easing.linear);
  if (!RESIMLI_NESNE) return <BombaHaleKod H={H} renk={renk} />;
  const b = H * 1.02;
  return (
    <>
      <Animated.View
        style={{
          position: 'absolute',
          left: (H - b * 0.86) / 2,
          top: (H - b * 0.86) / 2,
          width: b * 0.86,
          height: b * 0.86,
          borderRadius: b,
          backgroundColor: renk,
          opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0.75] }),
          transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1.06] }) }],
        }}
      />
      <Animated.View style={{ position: 'absolute', left: (H - b) / 2, top: (H - b) / 2, width: b, height: b, zIndex: 2, transform: [{ rotate: d.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: ['0deg', '9deg', '0deg', '-9deg', '0deg'] }) }] }}>
        <Image source={OZEL_RESIM.halka} fadeDuration={0} resizeMode="contain" style={{ width: b, height: b }} />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute',
          top: -H * 0.04,
          right: -H * 0.02,
          width: H * 0.36,
          height: H * 0.36,
          zIndex: 3,
          opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }),
          transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.75, 1.15] }) }],
        }}
      >
        <Image source={OZEL_RESIM.kivilcim} fadeDuration={0} resizeMode="contain" style={{ width: H * 0.36, height: H * 0.36 }} />
      </Animated.View>
    </>
  );
}
export function GokkusagiKure({ H }) {
  const d = useRef(new Animated.Value(0)).current;
  const n = useRef(new Animated.Value(0)).current;
  useSusDongu(n, () => DONGU(n, 450));
  useDonus(d, 5200, Easing.linear);
  if (!RESIMLI_NESNE) return <GokkusagiKureKod H={H} />;
  const b = H * 0.92;
  return (
    <Animated.View
      style={{
        width: b,
        height: b,
        transform: [{ rotate: d.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }, { scale: n.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1.04] }) }],
      }}
    >
      <Image source={OZEL_RESIM.gokkusagi} fadeDuration={0} resizeMode="contain" style={{ width: b, height: b }} />
    </Animated.View>
  );
}

// Son satırda tek kısa sözcük kalmasın ("... dünyadaki oyuncularla / yarış."): son iki sözcük bölünmez boşlukla bağlanır
// Sayı ile birimi de ayrılmaz: "2 saat" satır sonunda "2 / saat" diye bölünüyordu
export function yetimsiz(metin) {
  return typeof metin === 'string' && metin.length > 24 ? metin.replace(/(^|\s)(\d+) (?=\S)/g, '$1$2\u00a0').replace(/ (\S{1,10}) (\S{1,4})$/, '\u00a0$1\u00a0$2').replace(/ (\S{1,10})$/, '\u00a0$1') : metin;
}
