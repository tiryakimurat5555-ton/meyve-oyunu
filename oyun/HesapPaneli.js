// Bulut kaydı paneli (17 Aralık 2026): Ayarlar > Bulut kaydı. Apple ya da Google hesabını bağla, bağlantıyı kes, hesabı sil.
// Gören oyuncu için: büyük bulut resmi, kısa açıklama, Apple'ın kendi düğmesi ve Google'ın beyaz "G" düğmesi. VO aynı öğeleri okur.
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Animated, Image, Pressable, View } from 'react-native';
import { useDonusSayisi } from './sakin';
import { Text } from './Yazi';
import { yetimsiz, GirisKart, st, oy, SekerDugme, ARAYUZ_RESIM } from './gorsel';
import { cal } from './ses';
import { t } from './dil';
import {
  APPLE_VAR, GOOGLE_VAR, AppleModulu, SAGLAYICI_AD, appleJetonu, useGoogleJetonu, hesapBagla, hesapCik, hesapSil, hesapDinle, hesapDurumu,
} from './hesap';

const duyur = (m) => {
  try {
    AccessibilityInfo.announceForAccessibility(m);
  } catch {}
};

function sonKayitYazi(son) {
  if (!son) return '';
  const dk = Math.floor((Date.now() - son) / 60000);
  if (dk < 1) return t('Son kayıt: az önce');
  if (dk < 60) return t('Son kayıt: {n} dakika önce', { n: dk });
  const sa = Math.floor(dk / 60);
  if (sa < 24) return t('Son kayıt: {n} saat önce', { n: sa });
  return t('Son kayıt: {n} gün önce', { n: Math.floor(sa / 24) });
}

// Google'ın beyaz düğmesi (marka kuralı: beyaz zemin, renkli G, "Google ile devam et")
function GoogleDugme({ jetonGeldi, hataOldu, mesgul }) {
  const g = useGoogleJetonu(jetonGeldi, hataOldu);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('Google ile devam et')}
      accessibilityState={{ disabled: !g.hazir || mesgul }}
      disabled={!g.hazir || mesgul}
      onPress={() => g.baslat()}
      style={({ pressed }) => [hst.google, pressed && { transform: [{ scale: 0.96 }] }, (!g.hazir || mesgul) && { opacity: 0.6 }]}
    >
      <Image source={ARAYUZ_RESIM.googleG} style={{ width: 22, height: 22, marginRight: 12 }} resizeMode="contain" fadeDuration={0} />
      <Text style={hst.googleYazi} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>{t('Google ile devam et')}</Text>
    </Pressable>
  );
}

function AppleDugme({ onPress, mesgul }) {
  const A = AppleModulu;
  return (
    <View style={{ marginTop: 14, opacity: mesgul ? 0.6 : 1 }} pointerEvents={mesgul ? 'none' : 'auto'}>
      <A.AppleAuthenticationButton
        buttonType={A.AppleAuthenticationButtonType.CONTINUE}
        buttonStyle={A.AppleAuthenticationButtonStyle.BLACK}
        cornerRadius={14}
        style={{ width: 270, height: 52 }}
        onPress={onPress}
      />
    </View>
  );
}

// Bulutun hafif süzülmesi
function SuzulenBulut() {
  const t = useRef(new Animated.Value(0)).current;
  const donus = useDonusSayisi(); // arka plandan dönünce döngü yeniden kurulur (iPhone)
  useEffect(() => {
    const d = Animated.loop(
      Animated.sequence([
        Animated.timing(t, { toValue: 1, duration: 1600, useNativeDriver: true }),
        Animated.timing(t, { toValue: 0, duration: 1600, useNativeDriver: true }),
      ])
    );
    d.start();
    return () => d.stop();
  }, [donus]);
  return (
    <Animated.View accessible={false} style={{ marginTop: 6, transform: [{ translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, -6] }) }] }}>
      <Image source={ARAYUZ_RESIM.bulut} style={{ width: 120, height: 84 }} resizeMode="contain" fadeDuration={0} />
    </Animated.View>
  );
}

// birlesikGeldi(kayit, bilgi): App birleşik kaydı telefona yazar. bilgi = { yeni, bulut }
export function HesapPaneli({ ilerleme, birlesikGeldi, kapat }) {
  const [durum, setDurum] = useState(hesapDurumu());
  const [mesgul, setMesgul] = useState(false);
  const [hata, setHata] = useState('');
  const [bilgi, setBilgi] = useState('');
  const [silOnay, setSilOnay] = useState(false);
  useEffect(() => hesapDinle(setDurum), []);
  // "Son kayıt" yazısı dakikada bir yenilensin
  const [, yenile] = useState(0);
  useEffect(() => {
    const z = setInterval(() => yenile((n) => n + 1), 30000);
    return () => clearInterval(z);
  }, []);

  const hataGoster = (m) => {
    setMesgul(false);
    setHata(m);
    cal('gecersiz');
    duyur(m);
  };

  const bagla = async (saglayici, jeton) => {
    setMesgul(true);
    setHata('');
    try {
      const s = await hesapBagla(saglayici, jeton, ilerleme);
      birlesikGeldi(s.kayit, s);
      const m = s.bulut && s.bulut.acik > (ilerleme.acik || 1)
        ? t('Hesap bağlandı. Buluttaki ilerlemen yüklendi: Seviye {n}.', { n: s.kayit.acik })
        : t('Hesap bağlandı. İlerlemen artık bulutta saklanıyor.');
      setBilgi(m);
      cal('yildiz_3');
      duyur(m);
    } catch (e) {
      hataGoster((e && e.message) || t('Bağlanılamadı.'));
      return;
    }
    setMesgul(false);
  };

  const appleIle = async () => {
    setHata('');
    try {
      const a = await appleJetonu();
      if (a) await bagla('apple', a.jeton);
    } catch (e) {
      hataGoster((e && e.message) || t('Apple ile bağlanılamadı.'));
    }
  };

  const sil = async () => {
    setMesgul(true);
    setHata('');
    try {
      const tamam = await hesapSil();
      setMesgul(false);
      setSilOnay(false);
      if (tamam) {
        const m = t('Hesabın ve buluttaki kaydın silindi. Bu telefondaki ilerlemen duruyor.');
        setBilgi(m);
        duyur(m);
      }
    } catch (e) {
      hataGoster((e && e.message) || t('Silinemedi.'));
    }
  };

  const cik = async () => {
    await hesapCik();
    const m = t('Bağlantı kesildi. Buluttaki kaydın duruyor; aynı hesapla yeniden bağlanabilirsin.');
    setBilgi(m);
    duyur(m);
  };

  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={t('Bulut kaydı')}>
        <SuzulenBulut />
        {!durum ? (
          <>
            <Text style={hst.metin}>{yetimsiz(t('Hesabını bağla, ilerlemen kaybolmasın. Telefonun değişse de kaldığın yerden devam et.'))}</Text>
            {APPLE_VAR && <AppleDugme onPress={appleIle} mesgul={mesgul} />}
            {GOOGLE_VAR && <GoogleDugme jetonGeldi={(j) => bagla('google', j)} hataOldu={hataGoster} mesgul={mesgul} />}
          </>
        ) : silOnay ? (
          <>
            <Text style={hst.metin}>{t('Hesabın ve buluttaki kaydın silinsin mi? Bu telefondaki ilerlemen silinmez.')}</Text>
            <SekerDugme etiket={t('Vazgeç (silme)')} yazi={t('Vazgeç (silme)')} onPress={() => setSilOnay(false)} />
            <SekerDugme tur="tahta" etiket={t('Evet, sil')} yazi={t('Evet, sil')} onPress={sil} />
          </>
        ) : (
          <>
            <View style={hst.bagliSatir} accessible accessibilityLabel={`${t('{ad} hesabına bağlı', { ad: SAGLAYICI_AD[durum.saglayici] })}. ${sonKayitYazi(durum.son)}`}>
              <Image source={ARAYUZ_RESIM.onay} style={{ width: 30, height: 30, marginRight: 8 }} resizeMode="contain" fadeDuration={0} />
              <Text style={hst.bagli}>{t('{ad} hesabına bağlı', { ad: SAGLAYICI_AD[durum.saglayici] })}</Text>
            </View>
            {!!durum.son && <Text style={hst.son} importantForAccessibility="no" accessibilityElementsHidden>{sonKayitYazi(durum.son)}</Text>}
            <SekerDugme tur="tahta" kucuk etiket={t('Bağlantıyı kes')} yazi={t('Bağlantıyı kes')} onPress={cik} stil={{ minWidth: 200 }} />
            <Pressable accessibilityRole="button" accessibilityLabel={t('Hesabımı sil')} onPress={() => setSilOnay(true)} hitSlop={8} style={{ marginTop: 12, padding: 4 }}>
              <Text style={hst.silYazi}>{t('Hesabımı sil')}</Text>
            </Pressable>
          </>
        )}
        {mesgul && <ActivityIndicator color="#8a5a2a" style={{ marginTop: 12 }} accessibilityLabel={t('Bekleniyor')} />}
        {!!hata && <Text style={st.kartUyari}>{hata}</Text>}
        {!!bilgi && !hata && <Text style={hst.bilgi}>{bilgi}</Text>}
        {durum && silOnay ? null : <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} />}
      </GirisKart>
    </View>
  );
}

const hst = {
  metin: oy({ marginTop: 8, fontSize: 17, color: '#5a2c0c', textAlign: 'center', lineHeight: 24, maxWidth: 290 }),
  google: {
    marginTop: 12, width: 270, height: 52, borderRadius: 14, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#dadce0',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  googleYazi: { fontSize: 19, fontWeight: '600', color: '#1f1f1f' },
  bagliSatir: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  bagli: oy({ fontSize: 20, color: '#2f7a1f' }),
  son: oy({ marginTop: 4, fontSize: 14, color: '#8f6b48' }),
  silYazi: oy({ fontSize: 15, color: '#c0392b', textDecorationLine: 'underline' }),
  bilgi: oy({ marginTop: 10, fontSize: 15, color: '#2f7a1f', textAlign: 'center', maxWidth: 290 }),
};
