// Açılış animasyonu (17 Aralık 2026): sistemin düz açılış resminden (kristal ağaç, açık mavi) sonra oyunun kendi kısa gösterisi.
// Ağaç büyür, dallarından altı kristal meyve parlayarak saçılır ve aşağı düşer, afiş inip "Prism Orchard" belirir, kristal çan çalar.
// Yaklaşık 2,8 sn; ekrana dokunan geçer. Ekran okuyucu açıkken de aynen oynar (tek öğe "Prism Orchard"); yalnız hareketi azalt açıksa animasyonsuz.
import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing, Image, Pressable, useWindowDimensions, View } from 'react-native';
import { Text } from './Yazi';
import { ARAYUZ_RESIM, MEYVELER, oy } from './gorsel';
import { cal } from './ses';
import { t } from './dil';

const SURE = 2800;
const ZEMIN = '#d6e8ff';

export default function Acilis({ bitti, hazir = true }) {
  const { width: EG, height: EY } = useWindowDimensions();
  const agacA = useRef(new Animated.Value(0)).current;
  const meyveA = useRef(MEYVELER.map(() => new Animated.Value(0))).current;
  const afisA = useRef(new Animated.Value(0)).current;
  const isikA = useRef(new Animated.Value(0)).current;
  const cikisA = useRef(new Animated.Value(1)).current;
  const bitirildi = useRef(false);
  const zaman = useRef([]);

  const bitir = () => {
    if (bitirildi.current) return;
    bitirildi.current = true;
    zaman.current.forEach(clearTimeout);
    Animated.timing(cikisA, { toValue: 0, duration: 260, useNativeDriver: true }).start(() => bitti && bitti());
  };

  // Oyun yazısı yüklenmeden başlamaz (yoksa afişteki başlık sistem yazısıyla görünüyordu; 17 Aralık, Murat'ın videosu)
  useEffect(() => {
    if (!hazir) return;
    let iptal = false;
    // Ekran okuyucu açık olsa da animasyon aynen oynar (oyun görenlere göre; Murat 17 Aralık). Yalnız telefonun "hareketi azalt" ayarı açıksa animasyonsuz.
    Promise.resolve(AccessibilityInfo.isReduceMotionEnabled ? AccessibilityInfo.isReduceMotionEnabled().catch(() => false) : false).then((azalt) => {
      if (iptal) return;
      if (azalt) {
        [agacA, afisA, isikA, ...meyveA].forEach((a) => a.setValue(1));
        zaman.current.push(setTimeout(bitir, 1200));
        return;
      }
      Animated.spring(agacA, { toValue: 1, speed: 7, bounciness: 9, useNativeDriver: true }).start();
      meyveA.forEach((a, i) =>
        zaman.current.push(
          setTimeout(() => Animated.timing(a, { toValue: 1, duration: 1100, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(), 110 * i)
        )
      );
      zaman.current.push(setTimeout(() => cal('acilis', 0.8), 150));
      zaman.current.push(
        setTimeout(() => {
          Animated.spring(afisA, { toValue: 1, speed: 9, bounciness: 12, useNativeDriver: true }).start();
          Animated.timing(isikA, { toValue: 1, duration: 900, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
        }, 1250)
      );
      zaman.current.push(setTimeout(bitir, SURE));
    });
    return () => {
      iptal = true;
      zaman.current.forEach(clearTimeout);
    };
  }, [hazir]);

  const agac = Math.max(150, Math.min(280, EY * 0.3));
  const afisG = Math.min(EG * 0.9, 400);
  const afisY = (afisG * 325) / 720;
  const meyveBoy = Math.min(58, EG / 7.5);
  const merkezY = EY * 0.4;
  // Meyvelerin ağaçtan çıkış yerleri (dallar) ve düştükleri yerler (afişin altında bir sıra)
  const cikis = [[-0.32, -0.2], [0.3, -0.24], [-0.12, -0.36], [0.14, -0.38], [-0.38, 0.02], [0.36, 0.0]];
  const aralik = Math.min((EG - 40) / MEYVELER.length, meyveBoy * 1.25);

  return (
    <Animated.View style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundColor: ZEMIN, opacity: cikisA, zIndex: 100 }}>
      <Pressable
        style={{ flex: 1 }}
        onPress={bitir}
        accessible
        accessibilityRole="header"
        accessibilityLabel="Prism Orchard"
        accessibilityActions={[{ name: 'activate', label: t('Geç') }]}
        onAccessibilityAction={bitir}
      >
        <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ flex: 1 }}>
          {/* Arkadaki ışık */}
          <Animated.View
            style={{
              position: 'absolute',
              left: EG / 2 - agac * 1.1,
              top: merkezY - agac * 1.1,
              opacity: isikA.interpolate({ inputRange: [0, 1], outputRange: [0, 0.75] }),
              transform: [{ scale: isikA.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }],
            }}
          >
            <Image source={ARAYUZ_RESIM.parilti} style={{ width: agac * 2.2, height: agac * 2.2 }} fadeDuration={0} />
          </Animated.View>
          {/* Ağaç */}
          <Animated.View
            style={{
              position: 'absolute',
              left: EG / 2 - agac / 2,
              top: merkezY - agac / 2,
              opacity: agacA.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 1] }),
              transform: [{ scale: agacA.interpolate({ inputRange: [0, 1], outputRange: [0.25, 1] }) }],
            }}
          >
            <Image source={ARAYUZ_RESIM.logo_agac} style={{ width: agac, height: agac }} resizeMode="contain" fadeDuration={0} />
          </Animated.View>
          {/* Afiş ve başlık */}
          <Animated.View
            style={{
              position: 'absolute',
              left: EG / 2 - afisG / 2,
              top: merkezY + agac / 2 - agac * 0.16,
              width: afisG,
              height: afisY,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: afisA.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 1] }),
              transform: [
                { translateY: afisA.interpolate({ inputRange: [0, 1], outputRange: [-afisY * 0.8, 0] }) },
                { scale: afisA.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) },
              ],
            }}
          >
            <Image source={ARAYUZ_RESIM.logo_afis} style={{ position: 'absolute', left: 0, top: 0, width: afisG, height: afisY }} resizeMode="stretch" fadeDuration={0} />
            <View style={{ width: afisG * 0.6, marginTop: -afisY * 0.2, alignItems: 'center' }}>
              {/* key: yazı tipi sonradan yüklenince metin yeniden çizilsin (telefonda sistem yazısıyla kalıyordu) */}
              <Text
                key={hazir ? 'oyun' : 'bekle'}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.5}
                style={oy({ opacity: hazir ? 1 : 0, fontSize: Math.round(afisG * 0.092), color: '#7a3a0c', textAlign: 'center', textShadowColor: '#fff4d6', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } })}
              >
                Prism Orchard
              </Text>
            </View>
          </Animated.View>
          {/* Meyveler: daldan fırlar, parlar, afişin altındaki sıraya düşer */}
          {MEYVELER.map((m, i) => {
            const a = meyveA[i];
            const x0 = EG / 2 + cikis[i][0] * agac - meyveBoy / 2;
            const y0 = merkezY + cikis[i][1] * agac - meyveBoy / 2;
            const x1 = EG / 2 - (aralik * MEYVELER.length) / 2 + aralik * i + (aralik - meyveBoy) / 2;
            const y1 = merkezY + agac / 2 - agac * 0.16 + afisY + 14;
            return (
              <Animated.View
                key={m.ad}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  opacity: a.interpolate({ inputRange: [0, 0.08, 1], outputRange: [0, 1, 1] }),
                  transform: [
                    { translateX: a.interpolate({ inputRange: [0, 1], outputRange: [x0, x1] }) },
                    { translateY: a.interpolate({ inputRange: [0, 0.35, 1], outputRange: [y0, y0 - agac * 0.18, y1] }) },
                    { scale: a.interpolate({ inputRange: [0, 0.35, 0.85, 1], outputRange: [0.2, 1.15, 1, 1] }) },
                    { rotate: a.interpolate({ inputRange: [0, 1], outputRange: ['0deg', i % 2 ? '360deg' : '-360deg'] }) },
                  ],
                }}
              >
                <Image source={m.resim} style={{ width: meyveBoy, height: meyveBoy }} resizeMode="contain" fadeDuration={0} />
              </Animated.View>
            );
          })}
        </View>
      </Pressable>
    </Animated.View>
  );
}
