// Arkadaş daveti paneli (20 Aralık 2026): ana ekrandaki hediye düğmesi. Oyuncunun davet kodu, "Davet et" (paylaşma),
// davet sayıları, yeni oyuncu için "Davet kodun var mı?" alanı. DavetBilgiKarti: kod kabulü ve ödül duyuruları.
// Gören oyuncu için: sarılan kristal meyveler, büyük kod, yeşil şeker düğme. VO aynı öğeleri okur.
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Animated, Image, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { GirisKart, st, oy, SekerDugme, ARAYUZ_RESIM, RESIMLI_ARAYUZ, PanoArka } from './gorsel';
import { cal } from './ses';
import { t } from './dil';
import { KurdeleBaslik } from './Paneller';
import { DAVET_SEVIYE, davetBagla, davetDinle, davetHataMetni, davetPaylas, davetYenile, kodAyikla } from './davet';

const duyur = (m) => {
  try {
    AccessibilityInfo.announceForAccessibility(m);
  } catch {}
};

function Suzulen({ kaynak, boy }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const d = Animated.loop(Animated.sequence([
      Animated.timing(a, { toValue: 1, duration: 1400, useNativeDriver: true }),
      Animated.timing(a, { toValue: 0, duration: 1400, useNativeDriver: true }),
    ]));
    d.start();
    return () => d.stop();
  }, []);
  return (
    <Animated.View accessible={false} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden
      style={{ marginTop: 4, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [0, -6] }) }, { scale: a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) }] }}>
      <Image source={kaynak} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />
    </Animated.View>
  );
}

// Ayarlar ve Dil kartlarındaki pembe kurdele başlık (kodla çizimde düz başlık)
function Baslik({ yazi }) {
  return RESIMLI_ARAYUZ ? <KurdeleBaslik yazi={yazi} /> : <Text style={[st.kartBaslik, dst.baslik]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} accessibilityRole="header">{yazi}</Text>;
}

// odulGeldi(oduller): App ödülleri uygular (panel açılırken sunucudan gelen bekleyen ödüller)
export function DavetPaneli({ ilerleme, odulGeldi, kapat }) {
  const [durum, setDurum] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [kodAlani, setKodAlani] = useState(false);
  const [girilen, setGirilen] = useState('');
  const [mesgul, setMesgul] = useState(false);
  const [hata, setHata] = useState('');
  const [bilgi, setBilgi] = useState('');
  useEffect(() => davetDinle(setDurum), []);
  const yenile = async () => {
    setYukleniyor(true);
    setHata('');
    const oduller = await davetYenile();
    if (oduller.length) odulGeldi(oduller);
    setYukleniyor(false);
  };
  useEffect(() => {
    yenile();
  }, []);

  const paylas = async () => {
    cal('dugme');
    await davetPaylas();
  };
  const gonder = async () => {
    const kod = kodAyikla(girilen, true);
    if (!kod) {
      const m = t('Davet kodu 6 harf ve rakamdan oluşur.');
      setHata(m);
      cal('gecersiz');
      duyur(m);
      return;
    }
    setMesgul(true);
    setHata('');
    const r = await davetBagla(kod, ilerleme.acik);
    setMesgul(false);
    if (r.tamam) {
      const m = t('Davet kodu kabul edildi! {n}. seviyeyi geçince sen ve arkadaşın 2 saat sınırsız can kazanacaksınız.', { n: DAVET_SEVIYE });
      setKodAlani(false);
      setBilgi(m);
      cal('yildiz_2');
      duyur(m);
    } else {
      const m = davetHataMetni(r.hata);
      setHata(m);
      cal('gecersiz');
      duyur(m);
    }
  };

  const { height: EY } = useWindowDimensions();
  const sik = EY < 700; // kısa ekran (iPhone SE): küçük resim, sıkı aralık
  const kod = durum && durum.kod;
  const yeni = (ilerleme.acik || 1) <= DAVET_SEVIYE;
  const kodSoz = kod ? kod.split('').join(' ') : '';
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <ScrollView style={{ alignSelf: 'stretch', flex: 1 }} contentContainerStyle={{ flexGrow: 1, flexShrink: 0, justifyContent: 'center', alignItems: 'center', paddingVertical: 12 }} keyboardShouldPersistTaps="handled">
      <View style={{ marginTop: 40 }}>
      <GirisKart>
        <Baslik yazi={t('Arkadaşını Davet Et')} />
        {RESIMLI_ARAYUZ && <Suzulen kaynak={ARAYUZ_RESIM.davetDostlar} boy={sik ? 64 : 112} />}
        <Text style={[dst.metin, sik && { fontSize: 15, lineHeight: 20 }]}>{t('Arkadaşın senin bağlantınla oyunu indirip {n}. seviyeyi geçince ikiniz de 2 saat sınırsız can kazanırsınız.', { n: DAVET_SEVIYE })}</Text>
        {kod ? (
          <>
            <View style={dst.kodKutu} accessible accessibilityLabel={t('Davet kodun: {kod}', { kod: kodSoz })}>
              {RESIMLI_ARAYUZ && <PanoArka tur="altin" kose={18} />}
              <Text style={dst.kodBaslik}>{t('Davet kodun')}</Text>
              <Text style={dst.kod}>{kod}</Text>
            </View>
            <SekerDugme etiket={t('Davet et')} yazi={t('Davet et')} simge="davetZarf" onPress={paylas} />
            {durum.davetEdilen > 0 && (
              <Text style={dst.sayi}>{t('Davet ettiğin: {a} · Ödül kazandıran: {b}', { a: durum.davetEdilen, b: durum.kazanilan })}</Text>
            )}
          </>
        ) : yukleniyor ? (
          <ActivityIndicator color="#8a5a2a" style={{ marginTop: 16 }} accessibilityLabel={t('Bekleniyor')} />
        ) : (
          <>
            <Text style={dst.hata}>{davetHataMetni('ag')}</Text>
            <SekerDugme tur="tahta" kucuk etiket={t('Yeniden dene')} yazi={t('Yeniden dene')} onPress={yenile} />
          </>
        )}
        {durum && durum.bagli === 'bekliyor' && !bilgi && (
          <Text style={dst.bilgi}>{t('Bir arkadaşının davetiyle geldin. {n}. seviyeyi geçince ikiniz de ödül alacaksınız.', { n: DAVET_SEVIYE })}</Text>
        )}
        {kod && !(durum && durum.bagli) && yeni && !bilgi && (
          kodAlani ? (
            <View style={{ alignItems: 'center', marginTop: 10 }}>
              <TextInput
                value={girilen}
                onChangeText={(v) => setGirilen(v.toUpperCase())}
                placeholder={t('Arkadaşının kodu')}
                placeholderTextColor="#b39a7a"
                accessibilityLabel={t('Arkadaşının davet kodu')}
                autoCapitalize="characters"
                autoCorrect={false}
                maxLength={14}
                returnKeyType="done"
                onSubmitEditing={gonder}
                style={dst.giris}
              />
              <SekerDugme tur="tahta" kucuk etiket={t('Kodu gönder')} yazi={t('Gönder')} onPress={gonder} />
            </View>
          ) : (
            <Pressable accessibilityRole="button" accessibilityLabel={t('Davet kodun var mı? Kodu gir')} onPress={() => setKodAlani(true)} hitSlop={8} style={{ marginTop: 12, padding: 4 }}>
              <Text style={dst.bagYazi}>{t('Davet kodun var mı?')}</Text>
            </Pressable>
          )
        )}
        {mesgul && <ActivityIndicator color="#8a5a2a" style={{ marginTop: 10 }} accessibilityLabel={t('Bekleniyor')} />}
        {!!hata && <Text style={dst.hata}>{hata}</Text>}
        {!!bilgi && !hata && <Text style={dst.bilgi}>{bilgi}</Text>}
        <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} />
      </GirisKart>
      </View>
      </ScrollView>
    </View>
  );
}

// Duyuru kartı: { tur: 'bagli' | 'davet' | 'davetli' | 'hata', n?, metin? }
export function DavetBilgiKarti({ bilgi, kapat }) {
  const metin =
    bilgi.tur === 'bagli' ? t('Davet kodu kabul edildi! {n}. seviyeyi geçince sen ve arkadaşın 2 saat sınırsız can kazanacaksınız.', { n: DAVET_SEVIYE })
    : bilgi.tur === 'davet' ? (bilgi.n > 1
      ? t('{k} arkadaşın {n}. seviyeyi geçti! Toplam {s} saat sınırsız can kazandın.', { k: bilgi.n, n: DAVET_SEVIYE, s: bilgi.n * 2 })
      : t('Arkadaşın {n}. seviyeyi geçti! İkiniz de 2 saat sınırsız can kazandınız.', { n: DAVET_SEVIYE }))
    : bilgi.tur === 'davetli' ? t('{n}. seviyeyi geçtin! Davet ödülün geldi: 2 saat sınırsız can. Arkadaşın da aynı ödülü kazandı.', { n: DAVET_SEVIYE })
    : bilgi.metin || '';
  const odul = bilgi.tur === 'davet' || bilgi.tur === 'davetli';
  useEffect(() => {
    cal(odul ? 'yildiz_3' : bilgi.tur === 'hata' ? 'gecersiz' : 'yildiz_2');
  }, []);
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <View style={{ marginTop: 40 }}>
      <GirisKart>
        <Baslik yazi={odul ? t('Davet Ödülü') : t('Arkadaş Daveti')} />
        {RESIMLI_ARAYUZ && <Suzulen kaynak={odul ? ARAYUZ_RESIM.kalpSonsuz : bilgi.tur === 'hata' ? ARAYUZ_RESIM.davetZarf : ARAYUZ_RESIM.davetDostlar} boy={odul ? 120 : 104} />}
        <Text style={dst.metin}>{metin}</Text>
        <SekerDugme etiket={t('Tamam')} yazi={t('Tamam')} onPress={kapat} />
      </GirisKart>
      </View>
    </View>
  );
}

const dst = {
  baslik: { textAlign: 'center', alignSelf: 'stretch' },
  metin: oy({ marginTop: 8, fontSize: 17, color: '#5a2c0c', textAlign: 'center', lineHeight: 24, maxWidth: 300 }),
  kodKutu: { marginTop: 12, paddingHorizontal: 30, paddingVertical: 14, alignItems: 'center', backgroundColor: RESIMLI_ARAYUZ ? 'transparent' : '#fff8e6', borderRadius: 16 },
  kodBaslik: oy({ fontSize: 14, color: '#9a7a5a' }),
  kod: oy({ fontSize: 34, color: '#5a2c0c', letterSpacing: 5 }),
  sayi: oy({ marginTop: 8, fontSize: 15, color: '#7a5a3a', textAlign: 'center' }),
  bagYazi: oy({ fontSize: 16, color: '#8a4a1a', textDecorationLine: 'underline' }),
  giris: {
    width: 220, height: 50, borderRadius: 14, borderWidth: 3, borderColor: '#c88442', backgroundColor: '#fffaf0',
    textAlign: 'center', fontSize: 24, fontWeight: '800', color: '#5a2c0c', letterSpacing: 3,
  },
  hata: oy({ marginTop: 10, fontSize: 15, color: '#c0392b', textAlign: 'center', maxWidth: 290 }),
  bilgi: oy({ marginTop: 10, fontSize: 15, color: '#2f7a1f', textAlign: 'center', maxWidth: 290 }),
};
