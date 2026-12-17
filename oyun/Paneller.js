// Ayarlar paneli (ekranın üstünde kart) ve günlük ödül tablosu. Günlük ödül sayfası GunlukEkrani.js'te.
import React, { useEffect, useRef, useState } from 'react';
import { Image, Linking, PanResponder, Pressable, Text, View } from 'react-native';
import * as Updates from 'expo-updates';
import UYGULAMA from '../app.json';
import { GirisKart, st, oy, SekerDugme, RESIMLI_ARAYUZ, ARAYUZ_RESIM, TahtaDaire, Hap3 } from './gorsel';
import { cal, muzikDuzeyi, sesDuzeyi } from './ses';
import { GucSimge } from './arayuz';
import { CAN_EN_COK, canDurumu, canSoz, sureSoz, sureYazi } from './can';
import { HESAP_VAR, SAGLAYICI_AD } from './hesap';

// 7 günlük ödül döngüsü (Murat onayladı, 25 Kasım). Bir gün kaçırılırsa 1. günden başlar.
// 27 Kasım: her güne 1 can, 7. güne 1 saat sınırsız can eklendi (can sistemi). sinirsiz = dakika.
export const GUNLUK_ODUL = [
  { cekic: 1, can: 1 },
  { karistir: 1, can: 1 },
  { hamle3: 1, can: 1 },
  { cekic: 1, can: 1 },
  { karistir: 1, can: 1 },
  { hamle3: 1, can: 1 },
  { cekic: 2, karistir: 2, hamle3: 2, sinirsiz: 60 },
];

const AD = { cekic: 'çekiç', karistir: 'karıştır', hamle3: 'artı 3 hamle', can: 'can' };

export function odulMetni(odul) {
  return Object.entries(odul)
    .map(([k, n]) => (k === 'sinirsiz' ? `${sureSoz(n * 60000)} sınırsız can` : `${n} ${AD[k]}`))
    .join(', ');
}

// Saniyede bir yenilenen can durumu
export function useCan(can) {
  const [, setT] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(i);
  }, []);
  return canDurumu(can);
}

// Kalp + can sayısı + sonraki cana kalan süre (ana ekran ve harita üstünde)
export function CanGostergesi({ can, stil }) {
  const d = useCan(can);
  const alt = d.sinirsiz ? sureYazi(d.sinirsiz - Date.now()) : d.n >= CAN_EN_COK ? 'Dolu' : sureYazi(d.sonraki);
  return (
    <View style={[pst.can, stil]} accessible accessibilityLabel={canSoz(d)}>
      <View style={{ width: 30, height: 30, alignItems: 'center', justifyContent: 'center' }}>
        <GucSimge ad="can" boy={30} />
        <Text style={pst.canSayi}>{d.sinirsiz ? '∞' : d.n}</Text>
      </View>
      <Text style={pst.canAlt}>{alt}</Text>
    </View>
  );
}

// Can bitince çıkan kart: sonraki cana kalan süre; can dolunca "Oyna" düğmesi çıkar
export function CanYokPaneli({ can, oyna, kapat }) {
  const d = useCan(can);
  const var_ = d.sinirsiz > 0 || d.n > 0;
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart>
        <Text style={st.kartBaslik} accessibilityRole="header">
          {var_ ? 'Canın doldu!' : 'Canların bitti'}
        </Text>
        <View style={{ alignItems: 'center', marginTop: 10 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {RESIMLI_ARAYUZ
            ? <Image source={ARAYUZ_RESIM[var_ ? 'kalp' : 'kalp_sure']} style={{ width: 110, height: 110 }} resizeMode="contain" fadeDuration={0} />
            : <GucSimge ad="can" boy={64} />}
        </View>
        <Text style={pst.canMetin} accessible accessibilityLabel={var_ ? `${d.n} canın var, oynayabilirsin.` : `Sonraki can ${sureSoz(d.sonraki)} sonra gelecek. Canlar her 30 dakikada bir dolar.`}>
          {var_ ? `${d.n} canın var, oynayabilirsin.` : `Sonraki can: ${sureYazi(d.sonraki)}\nCanlar her 30 dakikada bir dolar.`}
        </Text>
        {var_ && (
          <SekerDugme etiket="Oyna" yazi="Oyna" onPress={oyna} />
        )}
        <SekerDugme tur="tahta" etiket="Kapat" yazi="Kapat" onPress={kapat} stil={!RESIMLI_ARAYUZ && { backgroundColor: '#8aa0b4', borderBottomColor: '#6a8094' }} />
      </GirisKart>
    </View>
  );
}

function Anahtar({ ad, acik, degistir, simge }) {
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel={ad} accessibilityState={{ checked: acik }} onPress={() => degistir(!acik)} style={pst.satir}>
      {simge && RESIMLI_ARAYUZ ? <Image source={ARAYUZ_RESIM[simge]} style={{ width: 34, height: 34, marginRight: 10 }} resizeMode="contain" fadeDuration={0} /> : null}
      <Text style={[pst.satirYazi, { flex: 1 }]}>{ad}</Text>
      <View style={[pst.anahtar, acik && pst.anahtarAcik]}>
        <View style={[pst.top, acik && { alignSelf: 'flex-end' }]} />
      </View>
    </Pressable>
  );
}

const GIZLILIK_ADRES = 'https://tiryakimurat5555-ton.github.io/meyve-oyunu/gizlilik.html';
const DESTEK_ADRES = 'mailto:tiryakimurat5555@gmail.com?subject=' + encodeURIComponent('Prism Orchard');

// Görenlerin oyunlarındaki gibi yuvarlak simge düğmesi: kapalıyken simge soluk ve üstünde kırmızı çizgi.
// Ekran okuyucu için anahtar (switch): "Ses efektleri, açık".
function SimgeAnahtar({ ad, simge, acik, degistir }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={ad}
      accessibilityState={{ checked: acik }}
      onPress={() => degistir(!acik)}
      style={({ pressed }) => [{ marginHorizontal: 8 }, pressed && { transform: [{ scale: 0.92 }] }]}
    >
      <TahtaDaire boy={82}>
        <Image source={ARAYUZ_RESIM[simge]} style={{ width: 48, height: 48, opacity: acik ? 1 : 0.45 }} resizeMode="contain" fadeDuration={0} />
        {!acik && <View style={pst.cizgi} />}
      </TahtaDaire>
    </Pressable>
  );
}

// Sürüm ve telefona gelen son güncellemenin tarihi (hangi sürümün yüklü olduğu görülsün)
function surumYazisi() {
  let s = 'Sürüm ' + UYGULAMA.expo.version;
  const t = Updates.createdAt;
  if (t && !Updates.isEmbeddedLaunch) {
    const g = new Date(t);
    const iki = (n) => String(n).padStart(2, '0');
    s += ` · ${iki(g.getDate())}.${iki(g.getMonth() + 1)}.${g.getFullYear()} ${iki(g.getHours())}:${iki(g.getMinutes())}`;
  }
  return s;
}

// ---------- Ayarlar (17 Aralık 2026, Murat: "gerçek bir oyun tasarımı, müzik için sürgü") ----------
// Sürgü: bal oluğu (puan çubuğunun parçaları) + kristal topuz. Sürüklenir ya da oluğa dokunulur; değer sürerken canlı uygulanır
// (canli), bırakınca kaydedilir (degistir). VO: ayarlanabilir öğe, yukarı/aşağı kaydırma %10 artırır/azaltır.
function Surgu({ ad, deger, canli, degistir, genislik = 138 }) {
  const H = 26, IH = 16, ic = 5, T = 38;
  const [v, setV] = useState(deger);
  const vRef = useRef(deger);
  const sol = useRef(0);
  useEffect(() => { setV(deger); vRef.current = deger; }, [deger]);
  const ayarla = (x) => {
    const yeni = Math.max(0, Math.min(1, x));
    vRef.current = yeni;
    setV(yeni);
    canli && canli(yeni);
  };
  // Oluk içindeki x (sol kenardan) → değer; sürüklemede başlangıç noktası + kayma (dx)
  const xden = (x) => {
    const d = (x - T / 2) / (genislik - T);
    if (Number.isFinite(d)) ayarla(d);
  };
  const pr = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        const lx = e.nativeEvent.locationX;
        sol.current = Number.isFinite(lx) ? lx : T / 2 + (genislik - T) * vRef.current;
        xden(sol.current);
      },
      onPanResponderMove: (e, g) => xden(sol.current + (g && Number.isFinite(g.dx) ? g.dx : 0)),
      onPanResponderRelease: () => degistir(Math.round(vRef.current * 100) / 100),
      onPanResponderTerminate: () => degistir(Math.round(vRef.current * 100) / 100),
    })
  ).current;
  const icW = genislik - 2 * ic;
  const dolW = v > 0 ? Math.max(IH * 1.2, ic + (genislik - T) * v + T / 2 - ic) : 0;
  const yuzde = Math.round(v * 100);
  return (
    <View
      {...pr.panHandlers}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={ad}
      accessibilityValue={{ text: yuzde === 0 ? 'Kapalı' : `Yüzde ${yuzde}` }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => {
        const d = e.nativeEvent.actionName === 'increment' ? 0.1 : -0.1;
        const yeni = Math.round(Math.max(0, Math.min(1, vRef.current + d)) * 10) / 10;
        ayarla(yeni);
        degistir(yeni);
      }}
      style={{ width: genislik, height: T + 6, justifyContent: 'center' }}
    >
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: (T + 6 - H) / 2 }}>
        <Hap3 parca={ARAYUZ_RESIM.cubukBos} w={genislik} h={H} oranUc={0.56} />
      </View>
      {dolW > 0 && (
        <View pointerEvents="none" style={{ position: 'absolute', left: ic, top: (T + 6 - IH) / 2 }}>
          <Hap3 parca={ARAYUZ_RESIM.cubukDolu} w={Math.min(icW, dolW)} h={IH} oranUc={0.56} />
        </View>
      )}
      <View pointerEvents="none" style={{ position: 'absolute', left: (genislik - T) * v, top: 3, width: T, height: T }}>
        <Image source={ARAYUZ_RESIM.surguTopuz} style={{ width: T, height: T }} resizeMode="contain" fadeDuration={0} />
      </View>
    </View>
  );
}

// Aç/kapa anahtarı (yeşil şeker = açık, tahta = kapalı; inci topuz)
function ResimliAnahtar({ ad, acik, degistir }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={ad}
      accessibilityState={{ checked: acik }}
      onPress={() => { cal('dugme'); degistir(!acik); }}
      hitSlop={10}
      style={({ pressed }) => [{ width: 96, height: 53, alignItems: 'center', justifyContent: 'center' }, pressed && { transform: [{ scale: 0.94 }] }]}
    >
      <Image source={acik ? ARAYUZ_RESIM.anahtarAcik : ARAYUZ_RESIM.anahtarKapali} style={{ width: 96, height: 53 }} resizeMode="contain" fadeDuration={0} />
    </Pressable>
  );
}

// Bir ayar satırı: tahta dairede simge, ad, sağda denetim
function AyarSatiri({ simge, ad, kapali, children }) {
  return (
    <View style={pst.ayarSatir}>
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <TahtaDaire boy={50}>
          <Image source={ARAYUZ_RESIM[simge]} style={{ width: 30, height: 30, opacity: kapali ? 0.45 : 1 }} resizeMode="contain" fadeDuration={0} />
        </TahtaDaire>
      </View>
      <Text style={pst.ayarAd} importantForAccessibility="no" accessibilityElementsHidden numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{ad}</Text>
      {children}
    </View>
  );
}

// Kartın tepesinde kurdele + başlık
function KurdeleBaslik({ yazi }) {
  return (
    <View style={{ height: 64, marginTop: -54, marginBottom: 2, width: 300, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={ARAYUZ_RESIM.kurdele} style={{ position: 'absolute', width: 300, height: 100, top: -18 }} resizeMode="contain" fadeDuration={0} />
      <Text accessibilityRole="header" style={oy({ fontSize: 30, color: '#ffffff', marginTop: -10, textShadowColor: '#8a1d3c', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } })}>{yazi}</Text>
    </View>
  );
}

export function AyarlarPaneli({ ayar, degistir, kapat, hesap, hesapAc }) {
  const surum = surumYazisi();
  // Bulut kaydı (17 Aralık 2026): yalnızca Apple/Google girişi olan derlemede görünür
  const bulutDugme = HESAP_VAR && hesapAc ? (
    <SekerDugme
      tur="tahta"
      kucuk
      simge="bulut"
      etiket={hesap ? `Bulut kaydı, ${SAGLAYICI_AD[hesap.saglayici]} hesabına bağlı` : 'Bulut kaydı, hesabını bağla'}
      yazi={hesap ? 'Bulut kaydı ✓' : 'Bulut kaydı'}
      onPress={hesapAc}
      stil={{ minWidth: 270, marginTop: 10 }}
    />
  ) : null;
  if (!RESIMLI_ARAYUZ)
    return (
      <View style={st.perde} accessibilityViewIsModal>
        <GirisKart>
          <Text style={st.kartBaslik} accessibilityRole="header">Ayarlar</Text>
          <View style={{ marginTop: 14, minWidth: 250 }}>
            <Anahtar ad="Ses efektleri" acik={ayar.ses} degistir={(v) => degistir({ ses: v })} />
            <Anahtar ad="Titreşim" acik={ayar.titresim} degistir={(v) => degistir({ titresim: v })} />
            <Anahtar ad="Müzik" acik={ayar.muzik !== false} degistir={(v) => degistir({ muzik: v })} />
          </View>
          {bulutDugme}
          <SekerDugme tur="tahta" etiket="Kapat" yazi="Kapat" onPress={kapat} />
        </GirisKart>
      </View>
    );
  const muzik = ayar.muzikDuzey == null ? 0.6 : ayar.muzikDuzey;
  const efekt = ayar.sesDuzey == null ? 1 : ayar.sesDuzey;
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <View style={{ marginTop: 40 }}>
        <GirisKart>
          <KurdeleBaslik yazi="Ayarlar" />
          <View style={pst.ayarKutu}>
            <AyarSatiri simge="muzik" ad="Müzik" kapali={muzik <= 0}>
              <Surgu ad="Müzik" deger={muzik} canli={muzikDuzeyi} degistir={(x) => degistir({ muzikDuzey: x })} />
            </AyarSatiri>
            <View style={pst.ayarCizgi} />
            <AyarSatiri simge="ses" ad="Sesler" kapali={efekt <= 0}>
              <Surgu ad="Ses efektleri" deger={efekt} canli={sesDuzeyi} degistir={(x) => degistir({ sesDuzey: x })} />
            </AyarSatiri>
            <View style={pst.ayarCizgi} />
            <AyarSatiri simge="titresim" ad="Titreşim" kapali={!ayar.titresim}>
              <View style={{ width: 150, alignItems: 'flex-end' }}>
                <ResimliAnahtar ad="Titreşim" acik={!!ayar.titresim} degistir={(v) => degistir({ titresim: v })} />
              </View>
            </AyarSatiri>
          </View>
          {bulutDugme}
          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 2 }}>
            <SekerDugme tur="tahta" kucuk simge="destek" etiket="Destek, e-posta gönder" yazi="Destek" onPress={() => { cal('dugme'); Linking.openURL(DESTEK_ADRES).catch(() => {}); }} stil={{ marginHorizontal: 5, minWidth: 130 }} />
            <SekerDugme tur="tahta" kucuk simge="gizlilik" etiket="Gizlilik politikası" yazi="Gizlilik" onPress={() => { cal('dugme'); Linking.openURL(GIZLILIK_ADRES).catch(() => {}); }} stil={{ marginHorizontal: 5, minWidth: 130 }} />
          </View>
          <SekerDugme etiket="Kapat" yazi="Kapat" onPress={kapat} />
          <Text style={pst.surum} accessibilityLabel={surum}>{surum}</Text>
        </GirisKart>
      </View>
    </View>
  );
}

const pst = {
  ayarKutu: { marginTop: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 18, backgroundColor: 'rgba(160,110,60,0.10)', borderWidth: 1.5, borderColor: 'rgba(150,95,40,0.25)' },
  ayarSatir: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, width: 300 },
  ayarAd: oy({ flex: 1, flexShrink: 1, fontSize: 19, color: '#5a2c0c', marginLeft: 10, marginRight: 4 }),
  ayarCizgi: { height: 1.5, backgroundColor: 'rgba(150,95,40,0.22)', marginHorizontal: 6 },
  can: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.88)', borderRadius: 18, paddingHorizontal: 10, paddingVertical: 3, margin: 4 },
  canSayi: oy({ position: 'absolute', fontSize: 13, fontWeight: '900', color: '#ffffff', textShadowColor: 'rgba(0,0,0,0.35)', textShadowRadius: 2, textShadowOffset: { width: 0, height: 1 } }),
  canAlt: oy({ fontSize: 16, fontWeight: '900', color: '#5a2c0c', marginLeft: 5, minWidth: 44 }),
  canMetin: oy({ marginTop: 12, fontSize: 18, fontWeight: '800', color: '#5a2c0c', textAlign: 'center', lineHeight: 26 }),
  satir: { borderWidth: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eef2f6' },
  satirYazi: oy({ fontSize: 18, fontWeight: '800', color: '#5a2c0c', marginRight: 20 }),
  anahtar: { width: 54, height: 32, borderRadius: 16, backgroundColor: '#cfd8e1', padding: 3, justifyContent: 'center' },
  anahtarAcik: { backgroundColor: '#2fae4f' },
  cizgi: { position: 'absolute', width: 7, height: 66, borderRadius: 4, backgroundColor: '#e0402f', borderWidth: 1.5, borderColor: '#ffffff', transform: [{ rotate: '45deg' }] },
  surum: oy({ marginTop: 14, fontSize: 13, color: '#9a7a5a', textAlign: 'center' }),
  top: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#ffffff' },
};
