// Ayarlar paneli (ekranın üstünde kart) ve günlük ödül tablosu. Günlük ödül sayfası GunlukEkrani.js'te.
import React, { useEffect, useState } from 'react';
import { Image, Linking, Pressable, Text, View } from 'react-native';
import * as Updates from 'expo-updates';
import UYGULAMA from '../app.json';
import { GirisKart, st, oy, SekerDugme, RESIMLI_ARAYUZ, ARAYUZ_RESIM, TahtaDaire } from './gorsel';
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
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart>
        <Text style={st.kartBaslik} accessibilityRole="header">
          Ayarlar
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 16 }}>
          <SimgeAnahtar simge="ses" ad="Ses efektleri" acik={ayar.ses} degistir={(v) => degistir({ ses: v })} />
          <SimgeAnahtar simge="titresim" ad="Titreşim" acik={ayar.titresim} degistir={(v) => degistir({ titresim: v })} />
          <SimgeAnahtar simge="muzik" ad="Müzik" acik={ayar.muzik !== false} degistir={(v) => degistir({ muzik: v })} />
        </View>
        {bulutDugme}
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8 }}>
          <SekerDugme tur="tahta" kucuk simge="destek" etiket="Destek, e-posta gönder" yazi="Destek" onPress={() => Linking.openURL(DESTEK_ADRES).catch(() => {})} stil={{ marginHorizontal: 5, minWidth: 130 }} />
          <SekerDugme tur="tahta" kucuk simge="gizlilik" etiket="Gizlilik politikası" yazi="Gizlilik" onPress={() => Linking.openURL(GIZLILIK_ADRES).catch(() => {})} stil={{ marginHorizontal: 5, minWidth: 130 }} />
        </View>
        <SekerDugme etiket="Kapat" yazi="Kapat" onPress={kapat} />
        <Text style={pst.surum} accessibilityLabel={surum}>{surum}</Text>
      </GirisKart>
    </View>
  );
}

const pst = {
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
