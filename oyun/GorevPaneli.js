// Günlük görevler kartı (21 Aralık 2026): üç görev (simge, metin, bal çubuğu, ödül ya da Al), altta üçü bitince sandık, yeni görevlere kalan süre.
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, View, useWindowDimensions } from 'react-native';
import { Text } from './Yazi';
import { GirisKart, st, oy, SekerDugme, RESIMLI_ARAYUZ, ARAYUZ_RESIM, Hap3, PanoArka, kartGenislik, MEYVELER, BombaHale, OZEL_RESIM } from './gorsel';
import { GucSimge, Sandik } from './arayuz';
import { odulMetni } from './Paneller';
import { bitti, gorevMetni, gorevOdulu, sandikOdulu } from './gorev';
import { sureSoz } from './can';
import { t } from './dil';

function GorevSimge({ k, boy = 44 }) {
  const r = (src) => <Image source={src} style={{ width: boy, height: boy }} resizeMode="contain" fadeDuration={0} />;
  if (k.startsWith('tur')) return r(MEYVELER[+k.slice(3)].resim);
  if (k === 'meyve') return (
    <View style={{ width: boy, height: boy }}>
      <Image source={MEYVELER[1].resim} style={{ position: 'absolute', left: boy * 0.3, top: 0, width: boy * 0.66, height: boy * 0.66 }} resizeMode="contain" fadeDuration={0} />
      <Image source={MEYVELER[0].resim} style={{ position: 'absolute', left: 0, top: boy * 0.32, width: boy * 0.68, height: boy * 0.68 }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
  if (k === 'cizgili') return r(MEYVELER[2].satir);
  if (k === 'bomba') return (
    <View style={{ width: boy, height: boy }}>
      {RESIMLI_ARAYUZ ? <BombaHale H={boy} renk={MEYVELER[3].renk} /> : null}
      <Image source={MEYVELER[3].resim} style={{ position: 'absolute', left: boy * 0.08, top: boy * 0.08, width: boy * 0.84, height: boy * 0.84 }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
  if (k === 'gokkusagi') return r(OZEL_RESIM.gokkusagi);
  if (k === 'birlesim') return (
    <View style={{ width: boy, height: boy }}>
      <Image source={MEYVELER[4].sutun} style={{ position: 'absolute', left: 0, top: 0, width: boy * 0.66, height: boy * 0.66 }} resizeMode="contain" fadeDuration={0} />
      <Image source={MEYVELER[0].satir} style={{ position: 'absolute', right: 0, bottom: 0, width: boy * 0.66, height: boy * 0.66 }} resizeMode="contain" fadeDuration={0} />
    </View>
  );
  if (k === 'kazan') return r(ARAYUZ_RESIM.kupa);
  if (k === 'ucyildiz') return (
    <View style={{ width: boy, height: boy, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
      {[0, 1, 2].map((i) => <Image key={i} source={ARAYUZ_RESIM.yildizDolu} style={{ width: boy * 0.42, height: boy * 0.42, marginHorizontal: -2, marginTop: i === 1 ? -boy * 0.2 : 0 }} resizeMode="contain" fadeDuration={0} />)}
    </View>
  );
  return r(ARAYUZ_RESIM.yildizDolu);
}

export function OdulSimge({ odul, boy = 30, sar = false }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', ...(sar ? { flexWrap: 'wrap', justifyContent: 'center' } : {}) }}>
      {Object.entries(odul).map(([k, n]) => (
        <View key={k} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: sar ? 9 : 4 }}>
          {k === 'basCizgili' ? <Image source={MEYVELER[0].satir} style={{ width: boy, height: boy, marginHorizontal: -boy * 0.08 }} resizeMode="contain" fadeDuration={0} /> : k === 'basBomba' ? <GorevSimge k="bomba" boy={boy} /> : <View style={k === 'hamle3' && { marginHorizontal: -boy * 0.1 }}><GucSimge ad={k} boy={boy} /></View>}
          <Text style={[gst.odulSayi, sar && { marginLeft: 5 }, k === 'sinirsiz' && { marginLeft: 5 }]}>{k === 'sinirsiz' ? (n >= 60 ? t('{n} sa', { n: n / 60 }) : t('{n} dk', { n })) : `×${n}`}</Text>
        </View>
      ))}
    </View>
  );
}

export function Cubuk({ oran, genislik }) {
  const H = 24, IH = 14, ic = 5;
  const icW = genislik - 2 * ic;
  const dolW = Math.max(oran > 0 ? IH : 0, icW * Math.min(1, oran));
  if (!RESIMLI_ARAYUZ) return (
    <View style={{ width: genislik, height: 10, borderRadius: 5, backgroundColor: '#e8d6b8' }}>
      <View style={{ width: genislik * Math.min(1, oran), height: 10, borderRadius: 5, backgroundColor: '#ffb21f' }} />
    </View>
  );
  return (
    <View style={{ width: genislik, height: H }}>
      <Hap3 parca={ARAYUZ_RESIM.cubukBos} w={genislik} h={H} oranUc={0.56} />
      {dolW > 0 && (
        <View style={{ position: 'absolute', left: ic, top: (H - IH) / 2 }}>
          <Hap3 parca={ARAYUZ_RESIM.cubukDolu} w={Math.min(icW, dolW)} h={IH} oranUc={0.56} />
        </View>
      )}
    </View>
  );
}

function kalanSure() {
  const d = new Date();
  const yarin = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  return yarin - d;
}

export function GorevPaneli({ durum, acik, al, sandikAl, kapat }) {
  const { width: EG, height: EY } = useWindowDimensions();
  const kisa = EY < 720;
  const kartG = kartGenislik(EG);
  const [kalan, setKalan] = useState(kalanSure());
  useEffect(() => {
    const z = setInterval(() => setKalan(kalanSure()), 30000);
    return () => clearInterval(z);
  }, []);
  const hepsiAlindi = durum.alindi.every(Boolean);
  const sOdul = sandikOdulu(acik);
  const satirlar = durum.liste.map((g, i) => {
    const n = Math.min(durum.ilerleme[i], g.n);
    const tamam = bitti(durum, i);
    const odul = gorevOdulu(i, acik);
    const metin = t(gorevMetni(g), { n: g.n });
    const etiket = `${metin}, ${n} / ${g.n}, ${durum.alindi[i] ? t('ödül alındı') : tamam ? t('görev tamamlandı') : t('ödül: {odul}', { odul: odulMetni(odul) })}`;
    return (
      <View key={i} style={[gst.satir, kisa ? { paddingVertical: 7 } : i === 0 && { marginTop: 14 }]}>
        {RESIMLI_ARAYUZ && <PanoArka kose={14} tur={tamam && !durum.alindi[i] ? 'altin' : 'krem'} />}
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }} accessible accessibilityLabel={etiket}>
          <GorevSimge k={g.k} boy={kisa ? 36 : 44} />
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={gst.metin} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.7}>{metin}</Text>
            <View style={{ marginTop: 4, justifyContent: 'center' }}>
              <Cubuk oran={n / g.n} genislik={Math.max(90, kartG - 218)} />
              <Text style={[gst.sayi, { position: 'absolute', left: 0, right: 0, textAlign: 'center' }]}>{n}/{g.n}</Text>
            </View>
          </View>
        </View>
        <View style={{ width: 78, marginLeft: 6, alignItems: 'center', justifyContent: 'center' }}>
          {durum.alindi[i] ? (
            <Image source={ARAYUZ_RESIM.onay} style={{ width: 38, height: 38 }} resizeMode="contain" fadeDuration={0} accessible accessibilityLabel={t('ödül alındı')} />
          ) : tamam ? (
            <SekerDugme kucuk etiket={t('Ödülü al: {odul}', { odul: odulMetni(odul) })} yazi={t('Al')} onPress={() => al(i)} stil={{ marginTop: 0, minWidth: 78, height: 46, paddingHorizontal: 14 }} />
          ) : (
            <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden><OdulSimge odul={odul} /></View>
          )}
        </View>
      </View>
    );
  });
  const sandikEtiket = durum.sandik ? t('Görev sandığı açıldı') : t('Görev sandığı: üç görevi bitirince {odul}', { odul: odulMetni(sOdul) });
  const icerik = (
    <>
      {satirlar}
      <View style={{ alignItems: 'center', marginTop: kisa ? 4 : 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }} accessible accessibilityLabel={sandikEtiket}>
          <Sandik boy={kisa ? 70 : 92} acik={durum.sandik} parlak={hepsiAlindi && !durum.sandik} />
          <View style={{ marginLeft: 8 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            <OdulSimge odul={sOdul} boy={28} />
          </View>
        </View>
        {hepsiAlindi && !durum.sandik && (
          <SekerDugme etiket={t('Sandığı aç: {odul}', { odul: odulMetni(sOdul) })} yazi={t('Sandığı aç')} onPress={sandikAl} stil={{ marginTop: 4 }} />
        )}
      </View>
      <Text style={gst.kalan}>{t('Yeni görevler: {sure}', { sure: sureSoz(kalan) })}</Text>
      <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} stil={!RESIMLI_ARAYUZ && { backgroundColor: '#8aa0b4', borderBottomColor: '#6a8094' }} />
    </>
  );
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={t('Günlük görevler')} >
        {kisa ? <ScrollView style={{ alignSelf: 'stretch', maxHeight: EY - 170 }} contentContainerStyle={{ paddingBottom: 6 }}>{icerik}</ScrollView> : icerik}
      </GirisKart>
    </View>
  );
}

const gst = {
  satir: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingLeft: 12, paddingRight: 6, marginTop: 8 },
  metin: oy({ fontSize: 16, color: '#5a2c0c' }),
  sayi: oy({ fontSize: 13, color: '#ffffff', textShadowColor: '#4a2208', textShadowRadius: 3, textShadowOffset: { width: 0, height: 1 }, padding: 5, margin: -5 }),
  odulSayi: oy({ fontSize: 16, color: '#5a2c0c', marginLeft: 2 }),
  kalan: oy({ fontSize: 14, color: '#8f6b48', textAlign: 'center', marginTop: 8 }),
};
