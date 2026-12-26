// Günlük ödül sayfası: rafta 7 hasır sepet (7. gün hazine sandığı). Bugünün sepeti parlar; "Aç" ile ödül fırlar.
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useDonusSayisi } from './sakin';
import { Text } from './Yazi';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'react-native';
import { st, oy, SekerDugme, RESIMLI_ARAYUZ, ARAYUZ_RESIM, TahtaDaire, Simge, PanoArka, KurdeleBaslik } from './gorsel';
import Sahne, { bolumNo, geceMi } from './sahne';
import { GUNLUK_ODUL, odulMetni, gucSoz } from './Paneller';
import { GucSimge, Raf, Sandik, Sepet } from './arayuz';
import { seviyeAl, sahneSirasi } from './seviyeKaynagi';
import { t, K } from './dil';

const AD = { cekic: K('{n} çekiç'), karistir: K('{n} karıştır'), hamle3: K('{n} artı 3 hamle'), can: K('{n} can') };

// durum: { gun: bugünün (ya da bugün alınan) günü 1-7, alinabilir: bugün henüz alınmadıysa true }
export default function GunlukEkrani({ durum, guc, siradaki, al, geri }) {
  const ek = useSafeAreaInsets();
  const { width: EG, height: EY } = useWindowDimensions();
  const sahne = sahneSirasi(seviyeAl(siradaki), bolumNo); // ana ekranla aynı sahne
  const gece = geceMi(sahne);
  const [acildi, setAcildi] = useState(!durum.alinabilir);
  const [ucanlar, setUcanlar] = useState([]);
  const genislik = Math.min(EG - 24, 460);
  // Başlık: kartlardaki pembe kurdelenin aynısı (22 Aralık 2026; önce logo afişiydi)
  const ustY = RESIMLI_ARAYUZ ? 84 : 56;
  // Sayfa kaydırmasız tek ekrana sığsın (görenlerin oyunlarındaki gibi): sepet boyu hem genişliğe hem kalan yüksekliğe göre.
  // Sabit parçalar: üst satır (geri + başlık) 56, sayaç 56, alttaki Aç düğmesi / not ~104; dolap = 3,12 × sepet + 244.
  const kalanY = EY - ek.top - ek.bottom - 4 - ustY - 56 - 104 - 10;
  const tahmin = Math.max(52, Math.min(96, (genislik - 30) / 3 - 14, (kalanY - 244) / 3.12));
  // Tahmin telefonda tutmazsa gerçek ölçüyle düzelt: içerik kaydırma alanından uzunsa sepetler küçülür
  const [olcek, setOlcek] = useState(1);
  const alanY = useRef(0);
  const icerikY = useRef(0);
  const olcekDenetle = () => {
    const a = alanY.current, i = icerikY.current;
    if (!a || !i) return;
    if (i > a + 1) setOlcek((o) => Math.max(0.55, o * (a - 4) / i));
  };
  const sepetBoy = tahmin * olcek;
  const kisa = EY < 660; // 640'lık Android: en alttaki raf kesiliyordu, aralar sıkışır
  const gunIdx = durum.gun - 1;

  // Bugünün sepeti zıplar
  const zipla = useRef(new Animated.Value(0)).current;
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    if (acildi) return;
    const d = Animated.loop(
      Animated.sequence([
        Animated.timing(zipla, { toValue: 1, duration: 280, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(zipla, { toValue: 0, duration: 320, easing: Easing.bounce, useNativeDriver: true }),
        Animated.delay(700),
      ])
    );
    d.start();
    return () => d.stop();
  }, [acildi, donus]);

  const yarin = GUNLUK_ODUL[durum.gun % 7];
  const yarinMetni = durum.gun === 7 ? t('Tebrikler! Yarın yeni hafta 1. günle başlıyor.') : t('Yarın gel: {n}. gün, {odul}', { n: durum.gun + 1, odul: odulMetni(yarin) });
  // Ekranda "+3 Hamle" yazar; "artı 3 hamle" yalnız ekran okuyucu içindir
  const yarinYazi = durum.gun === 7 || !yarin.hamle3 ? yarinMetni : yarinMetni.replace(t('{n} artı 3 hamle', { n: yarin.hamle3 }), t('+{n} Hamle', { n: 3 }) + (yarin.hamle3 > 1 ? ` ×${yarin.hamle3}` : ''));

  const ac = () => {
    if (acildi) return;
    const odul = GUNLUK_ODUL[gunIdx];
    setAcildi(true);
    // Ödül simgeleri sepetten fırlayıp üstteki sayaca uçar
    const l = [];
    let k = 0;
    for (const [ad, n] of Object.entries(odul))
      for (let i = 0; i < (ad === 'sinirsiz' ? 1 : n); i++) l.push({ id: `${ad}${i}`, ad, a: new Animated.Value(0), gecikme: k++ * 120, x: (k % 3) - 1 });
    setUcanlar(l);
    Animated.parallel(l.map((u) => Animated.sequence([Animated.delay(u.gecikme), Animated.timing(u.a, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true })]))).start(() =>
      setUcanlar([])
    );
    al();
    const sonra = Object.entries(odul)
      .filter(([ad]) => ad !== 'can' && ad !== 'sinirsiz')
      .map(([ad, n]) => t(AD[ad], { n: (guc[ad] || 0) + n }))
      .join(', ');
    setTimeout(() => AccessibilityInfo.announceForAccessibility(t('Sepet açıldı, {odul} kazandın. Artık {sonra} var.', { odul: odulMetni(odul), sonra }) + ' ' + yarinMetni), 400);
  };

  const gunDurumu = (i) => {
    if (i < gunIdx) return 'alindi';
    if (i === gunIdx) return acildi ? 'alindi' : 'bugun';
    return 'gelecek';
  };

  const GunKutusu = ({ i, sandik }) => {
    const d = gunDurumu(i);
    const o = GUNLUK_ODUL[i];
    const etiket = `${t('{n}. gün', { n: i + 1 })}, ${d === 'bugun' ? t('bugün, açılmadı') : d === 'alindi' ? t('alındı') : t('henüz gelmedi')}, ${odulMetni(o)}`;
    const Ciz = sandik ? Sandik : Sepet;
    const boy = sandik ? sepetBoy * 1.3 : sepetBoy;
    // Onay rozeti sepete bağlı: kısa ekranda sepet küçülünce rozet sepetten uzakta kalıyordu
    const ic = (
      <View>
        <Ciz boy={boy} acik={d === 'alindi'} parlak={d === 'bugun'} />
        {d === 'alindi' && RESIMLI_ARAYUZ && (
          <Image source={ARAYUZ_RESIM.onay} style={{ position: 'absolute', width: boy * 0.48, height: boy * 0.48, right: -boy * 0.06, bottom: 0 }} resizeMode="contain" fadeDuration={0} />
        )}
      </View>
    );
    return (
      <View style={{ alignItems: 'center', marginHorizontal: 7 }} accessible accessibilityLabel={etiket}>
        <Text style={[gst.gunNo, d === 'bugun' && gst.gunBugun, gece && { color: '#ffffff' }, { marginBottom: boy * 0.1 }]} numberOfLines={1}>{t('{n}. gün', { n: i + 1 })}</Text>
        {d === 'bugun' ? <Animated.View style={{ transform: [{ translateY: zipla.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) }] }}>{ic}</Animated.View> : ic}
        <View style={[gst.odul, kisa && { marginBottom: 1 }, d === 'alindi' && { opacity: 0.5 }]}>
          {Object.entries(o).map(([ad, n]) => (
            <View key={ad} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 3 }}>
              <GucSimge ad={ad} boy={18} />
              {ad === 'sinirsiz' ? <Text style={gst.carpi}>{n >= 60 ? t('{n} sa', { n: n / 60 }) : t('{n} dk', { n })}</Text> : <Text style={gst.carpi}>×{n}</Text>}
            </View>
          ))}
          {d === 'alindi' && !RESIMLI_ARAYUZ && <Text style={gst.tik}>✓</Text>}
        </View>
      </View>
    );
  };

  return (
    <View style={[st.kok, { backgroundColor: 'transparent', justifyContent: 'flex-start' }]}>
      <Sahne bolum={sahne} EG={EG} EY={EY} gunesX={EG - 34} gunesY={ek.top + 20} gunesBoy={50} />
      <View style={{ width: '100%', height: ustY, marginTop: ek.top + 4, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Geri, ana ekran')} onPress={geri} hitSlop={10} style={({ pressed }) => [{ position: 'absolute', left: 12 }, RESIMLI_ARAYUZ ? null : gst.geri, pressed && (RESIMLI_ARAYUZ ? { transform: [{ scale: 0.92 }] } : { opacity: 0.6 })]}>
          {RESIMLI_ARAYUZ ? (
            <TahtaDaire boy={48}>
              <Simge ad="geri" boy={28} />
            </TahtaDaire>
          ) : (
            <Text style={gst.geriYazi}>‹ {t('Geri')}</Text>
          )}
        </Pressable>
        {RESIMLI_ARAYUZ ? (
          <KurdeleBaslik sayfa yazi={t('Günlük ödül')} />
        ) : (
          <Text style={[gst.baslik, gece && { color: '#ffffff', textShadowColor: '#1c2559' }]} accessibilityRole="header">
            {t('Günlük ödül')}
          </Text>
        )}
      </View>
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 12 }} style={{ width: '100%', flex: 1 }} onLayout={(e) => { alanY.current = e.nativeEvent.layout.height; olcekDenetle(); }} onContentSizeChange={(w, h) => { icerikY.current = h; olcekDenetle(); }}>
        {/* Güçlendirici sayacı: uçan ödüller buraya gider */}
        <View style={[gst.sayac, RESIMLI_ARAYUZ && gst.resimliKutu]} accessible accessibilityLabel={gucSoz(guc)}>
          {RESIMLI_ARAYUZ && <PanoArka kose={14} />}
          {['cekic', 'karistir', 'hamle3'].map((k) => (
            <View key={k} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 7 }}>
              <GucSimge ad={k} boy={24} />
              <Text style={gst.sayacYazi}>{guc[k] || 0}</Text>
            </View>
          ))}
        </View>

        <View style={[gst.dolap, RESIMLI_ARAYUZ && gst.resimliKutu, { width: genislik, paddingTop: EY >= 740 ? 20 : kisa ? 10 : 12 }]}>
          {RESIMLI_ARAYUZ && <PanoArka kose={36} />}
          {[[0, 1, 2], [3, 4, 5]].map((sira, s) => (
            <View key={s} style={{ alignItems: 'center', marginBottom: kisa ? -2 : 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                {sira.map((i) => (
                  <GunKutusu key={i} i={i} />
                ))}
              </View>
              <Raf genislik={genislik - 28} />
            </View>
          ))}
          <View style={{ alignItems: 'center' }}>
            <GunKutusu i={6} sandik />
            <Raf genislik={genislik - 28} />
          </View>
        </View>

      </ScrollView>
      <View style={{ width: '100%', alignItems: 'center', paddingBottom: ek.bottom + 10 }}>
        {acildi ? (
          <View style={[gst.not, RESIMLI_ARAYUZ && gst.resimliKutu]} accessible accessibilityLabel={(durum.alinabilir ? '' : t('Bugünün ödülü alındı.') + ' ') + yarinMetni}>
            {RESIMLI_ARAYUZ && <PanoArka kose={18} />}
            {!durum.alinabilir && <Text style={gst.notYazi}>{t('Bugünün ödülü alındı.')}</Text>}
            <Text style={gst.notYazi}>{yarinYazi}</Text>
          </View>
        ) : (
          <SekerDugme etiket={t('Aç, {n}. günün sepeti', { n: durum.gun })} yazi={t('Aç')} onPress={ac} stil={[{ marginTop: 8 }, RESIMLI_ARAYUZ ? { width: 260 } : gst.ac]} />
        )}
      </View>

      {/* Uçan ödüller (ekranın ortasından üstteki sayaca) */}
      {ucanlar.map((u) => (
        <Animated.View
          key={u.id}
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: EG / 2 - 22 + u.x * 40,
            top: EY * 0.5,
            opacity: u.a.interpolate({ inputRange: [0, 0.1, 0.85, 1], outputRange: [0, 1, 1, 0] }),
            transform: [
              { translateY: u.a.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, -EY * 0.12, -EY * 0.5 + ek.top + ustY + 30] }) },
              { scale: u.a.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0.4, 1.8, 0.8] }) },
              { rotate: u.a.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) },
            ],
          }}
        >
          <View style={RESIMLI_ARAYUZ ? { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' } : gst.ucan}>
            <GucSimge ad={u.ad} boy={RESIMLI_ARAYUZ ? 38 : 30} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

const gst = {
  geri: { backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 18, paddingVertical: 7, paddingHorizontal: 14 },
  geriYazi: oy({ fontSize: 17, fontWeight: '900', color: '#5a2c0c' }),
  baslik: oy({ fontSize: 32, fontWeight: '900', color: '#5a2c0c', textShadowColor: '#ffffff', textShadowRadius: 6, textShadowOffset: { width: 0, height: 0 } }),
  sayac: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 20, paddingVertical: 6, paddingHorizontal: 10, marginTop: 0, marginBottom: 10 },
  sayacYazi: oy({ fontSize: 19, fontWeight: '900', color: '#5a2c0c', marginLeft: 4 }),
  dolap: { backgroundColor: 'rgba(255,248,232,0.82)', borderRadius: 24, borderWidth: 3, borderColor: '#e0b070', paddingTop: 12, paddingBottom: 8, alignItems: 'center' },
  gunNo: oy({ fontSize: 14, lineHeight: 20, paddingBottom: 2, fontWeight: '900', color: '#8f6b48' }),
  gunBugun: oy({ color: '#e67e00', fontSize: 16 }),
  odul: { flexDirection: 'row', alignItems: 'center', marginTop: 0, marginBottom: 6, minHeight: 22 },
  carpi: oy({ fontSize: 13, fontWeight: '900', color: '#5a2c0c', marginLeft: 2 }),
  tik: oy({ marginLeft: 3, fontSize: 15, fontWeight: '900', color: '#2fae4f' }),
  geriResim: { alignSelf: 'flex-start' },
  resimliKutu: { backgroundColor: 'transparent', borderWidth: 0 },
  ac: { backgroundColor: '#2fae4f', borderBottomColor: '#1f8a3a', paddingHorizontal: 70 },
  not: { marginTop: 8, backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 18, paddingVertical: 10, paddingHorizontal: 18, maxWidth: 360 },
  notYazi: oy({ fontSize: 17, fontWeight: '800', color: '#5a2c0c', textAlign: 'center' }),
  ucan: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#ffffff', borderWidth: 3, borderColor: '#ffcf3a', alignItems: 'center', justifyContent: 'center' },
};
