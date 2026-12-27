// Ayarlar paneli (ekranın üstünde kart) ve günlük ödül tablosu. Günlük ödül sayfası GunlukEkrani.js'te.
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Image, Linking, PanResponder, Pressable, View, useWindowDimensions } from 'react-native';
import { Text } from './Yazi';
import * as Updates from 'expo-updates';
import UYGULAMA from '../app.json';
import { yetimsiz, GirisKart, st, oy, SekerDugme, RESIMLI_ARAYUZ, ARAYUZ_RESIM, TahtaDaire, Hap3, PanoArka, KurdeleBaslik, kartGenislik } from './gorsel';
export { KurdeleBaslik };
import { yonetimPaneliAc } from './yonetim';
import { cal, muzikDuzeyi, sesDuzeyi } from './ses';
import { GucSimge } from './arayuz';
import { CAN_EN_COK, canDurumu, canSoz, sureSoz, sureYazi } from './can';
import { odulluGoster, odulluHataMetni, odulluOnYukle, odulluVarMi } from './reklam';
import { HESAP_VAR, SAGLAYICI_AD } from './hesap';
import { BASARIM_VAR, SIRALAMA_VAR, basarimlariGoster, siralamalariGoster } from './basarim';
import { gizlilikSecenekleriGerekli, gizlilikSecenekleriAc } from './reklam';
import { BILDIRIM_VAR, izinIste } from './bildirim';
import { t, K, DILLER, dilKodu, cihazDili } from './dil';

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

// Sayılı ödül adları (tekil/çoğul sözlükte)
const AD = { cekic: K('{n} çekiç'), karistir: K('{n} karıştır'), hamle3: K('{n} artı 3 hamle'), can: K('{n} can'), basCizgili: K('{n} başlangıç çizgilisi'), basBomba: K('{n} başlangıç bombası') };

export function odulMetni(odul) {
  return Object.entries(odul)
    .map(([k, n]) => (k === 'sinirsiz' ? t('{sure} sınırsız can', { sure: sureSoz(n * 60000) }) : t(AD[k], { n })))
    .join(', ');
}

// Ekran okuyucu: "Güçlendiricilerin: 2 çekiç, 1 karıştır, 3 artı 3 hamle"
export function gucSoz(g) {
  return t('Güçlendiricilerin: {liste}', {
    liste: [t('{n} çekiç', { n: g.cekic || 0 }), t('{n} karıştır', { n: g.karistir || 0 }), t('{n} artı 3 hamle', { n: g.hamle3 || 0 })].join(', '),
  });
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
  const alt = d.sinirsiz ? sureYazi(d.sinirsiz - Date.now()) : d.n >= CAN_EN_COK ? t('Dolu') : sureYazi(d.sonraki);
  return (
    <View style={[pst.can, RESIMLI_ARAYUZ && pst.canResim, stil]} accessible accessibilityLabel={canSoz(d)}>
      {RESIMLI_ARAYUZ && <PanoArka kose={14} />}
      <View style={{ width: 30, height: 30, alignItems: 'center', justifyContent: 'center' }}>
        <GucSimge ad={d.sinirsiz ? 'sinirsiz' : 'can'} boy={30} />
        {(!d.sinirsiz || !RESIMLI_ARAYUZ) && <Text style={pst.canSayi}>{d.sinirsiz ? '∞' : d.n}</Text>}
      </View>
      <Text style={[pst.canAlt, !d.sinirsiz && d.n >= CAN_EN_COK && { minWidth: 0 }]}>{alt}</Text>
    </View>
  );
}

// Geçiş reklamı yüklenirken (20 Aralık 2026): koyu perde + dönen gösterge (kısa sürer)
export function ReklamBekleme() {
  return (
    <View style={[st.perde, { backgroundColor: 'rgba(20,40,60,0.7)' }]} accessibilityViewIsModal>
      <ActivityIndicator size="large" color="#ffffff" accessibilityLabel={t('Reklam yükleniyor')} />
    </View>
  );
}

// Reklam borcu varken internet yoksa (20 Aralık 2026, Murat): oyun internetsiz oynanır, 20/30/40… seviyelerden sonra reklam için internet gerekir
export function InternetYokPaneli({ dene, kapat }) {
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={t('İnternet gerekli')}>
        {RESIMLI_ARAYUZ && ARAYUZ_RESIM.internetYok && (
          <View style={{ alignItems: 'center', marginTop: 6 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            <Image source={ARAYUZ_RESIM.internetYok} style={{ width: 120, height: 120 }} resizeMode="contain" fadeDuration={0} />
          </View>
        )}
        <Text style={pst.canMetin}>{t('Devam etmek için internete bağlan. Bağlanınca kısa bir reklam açılacak, sonra oyuna kaldığın yerden devam edersin.')}</Text>
        <SekerDugme etiket={t('Yeniden dene')} yazi={t('Yeniden dene')} onPress={dene} />
        <SekerDugme tur="tahta" etiket={t('Ana ekran')} yazi={t('Ana ekran')} simge="ev" onPress={kapat} />
      </GirisKart>
    </View>
  );
}

// Can bitince çıkan kart: sonraki cana kalan süre; can dolunca "Oyna" düğmesi çıkar.
// Canlar tamamen bitince reklam izleyip 1 can kazanılır (20 Aralık 2026, Murat); reklam yapılamayan derlemede düğme yok.
// Yarım kalan seviye (21 Aralık 2026): telefon oyunu kapattıysa açılışta sorulur
export function DevamPaneli({ no, hamle, seri, devam, vazgec }) {
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={t('Yarım kalan seviye')}>
        <View style={{ alignItems: 'center', marginTop: 10 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {RESIMLI_ARAYUZ ? (
            <TahtaDaire boy={96}>
              <Image source={ARAYUZ_RESIM.oynat} style={{ width: 56, height: 56 }} resizeMode="contain" fadeDuration={0} />
            </TahtaDaire>
          ) : null}
        </View>
        <Text style={pst.canMetin} accessible>
          {t('Seviye {n} yarım kaldı.', { n: no }) + '\n' + t('{n} hamle', { n: hamle }) + ' · ' + t('Kaldığın yerden devam edebilirsin.')}
        </Text>
        {seri ? <Text style={[st.kartAlt, { marginTop: 4, textAlign: 'center' }]}>{t('Vazgeçersen kazanma serin sıfırlanır.')}</Text> : null}
        <SekerDugme etiket={t('Devam et')} yazi={t('Devam et')} simge="oynat" onPress={devam} />
        <SekerDugme tur="tahta" etiket={t('Vazgeç')} yazi={t('Vazgeç')} onPress={vazgec} stil={!RESIMLI_ARAYUZ && { backgroundColor: '#8aa0b4', borderBottomColor: '#6a8094' }} />
      </GirisKart>
    </View>
  );
}

export function CanYokPaneli({ can, oyna, kapat, canKazan }) {
  const d = useCan(can);
  const var_ = d.sinirsiz > 0 || d.n > 0;
  const [durum, setDurum] = useState(null); // null | 'yukle' | hata metni
  const reklamli = !var_ && !!canKazan && odulluVarMi();
  useEffect(() => {
    if (reklamli) odulluOnYukle('can');
  }, [reklamli]);
  const reklamIzle = async () => {
    if (durum === 'yukle') return;
    setDurum('yukle');
    const s = await odulluGoster('can');
    // Reklam gelmediyse can yine verilir (27 Aralık 2026)
    if (s === 'kazanildi' || s === 'yok') {
      setDurum(null);
      cal('ozel_olustu');
      canKazan();
      return;
    }
    setDurum(t(odulluHataMetni(s)));
  };
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={var_ ? t('Canın doldu!') : t('Canların bitti')}>
        <View style={{ alignItems: 'center', marginTop: 10 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {RESIMLI_ARAYUZ
            ? <Image source={ARAYUZ_RESIM[var_ ? 'kalp' : 'kalp_sure']} style={{ width: 110, height: 110 }} resizeMode="contain" fadeDuration={0} />
            : <GucSimge ad="can" boy={64} />}
        </View>
        <Text style={pst.canMetin} accessible accessibilityLabel={var_ ? t('{n} canın var, oynayabilirsin.', { n: d.n }) : t('Sonraki can {sure} sonra gelecek.', { sure: sureSoz(d.sonraki) }) + ' ' + t('Canlar her 30 dakikada bir dolar.')}>
          {var_ ? t('{n} canın var, oynayabilirsin.', { n: d.n }) : t('Sonraki can: {sure}', { sure: sureYazi(d.sonraki) }) + '\n' + t('Canlar her 30 dakikada bir dolar.')}
        </Text>
        {var_ && (
          <SekerDugme etiket={t('Oyna')} yazi={t('Oyna')} onPress={oyna} />
        )}
        {reklamli && (durum === 'yukle' ? (
          <View style={{ alignItems: 'center', marginTop: 18 }} accessible accessibilityLabel={t('Reklam yükleniyor')}>
            <ActivityIndicator size="large" color="#5a2c0c" />
            <Text style={[pst.canMetin, { marginTop: 6 }]}>{t('Reklam yükleniyor')}</Text>
          </View>
        ) : (
          <SekerDugme etiket={t('Reklam izle, artı 1 can')} yazi={t('+1 Can')} alt={t('Reklam izle')} simge="kalp" onPress={reklamIzle} />
        ))}
        {reklamli && durum && durum !== 'yukle' ? <Text style={st.kartUyari} accessibilityLiveRegion="polite">{durum}</Text> : null}
        <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} stil={!RESIMLI_ARAYUZ && { backgroundColor: '#8aa0b4', borderBottomColor: '#6a8094' }} />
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

const GIZLILIK_ADRES = 'https://prismorchard.com/gizlilik';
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
  let s = t('Sürüm {v}', { v: UYGULAMA.expo.version });
  const zaman = Updates.createdAt;
  if (zaman && !Updates.isEmbeddedLaunch) {
    const g = new Date(zaman);
    const iki = (n) => String(n).padStart(2, '0');
    s += ` · ${iki(g.getDate())}.${iki(g.getMonth() + 1)}.${g.getFullYear()} ${iki(g.getHours())}:${iki(g.getMinutes())}`;
  }
  return s;
}

// ---------- Ayarlar (17 Aralık 2026, Murat: "gerçek bir oyun tasarımı, müzik için sürgü") ----------
// Sürgü: bal oluğu (puan çubuğunun parçaları) + kristal topuz. Sürüklenir ya da oluğa dokunulur; değer sürerken canlı uygulanır
// (canli), bırakınca kaydedilir (degistir). VO: ayarlanabilir öğe, yukarı/aşağı kaydırma %10 artırır/azaltır.
function Surgu({ ad, deger, canli, degistir, genislik: G0 = 138 }) {
  const { width: EG } = useWindowDimensions();
  const genislik = EG < 372 ? G0 - 26 : G0; // dar telefonda adlar (Musique, Vibración) sığsın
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
      accessibilityValue={{ text: yuzde === 0 ? t('Kapalı') : t('Yüzde {n}', { n: yuzde }) }}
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
function AyarSatiri({ simge, ad, kapali, children, sik }) {
  return (
    <View style={[pst.ayarSatir, sik && { paddingVertical: 2 }]}>
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <TahtaDaire boy={50}>
          <Image source={ARAYUZ_RESIM[simge]} style={{ width: 30, height: 30, opacity: kapali ? 0.45 : 1 }} resizeMode="contain" fadeDuration={0} />
        </TahtaDaire>
      </View>
      <Text style={pst.ayarAd} importantForAccessibility="no" accessibilityElementsHidden numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{ad}</Text>
      {children}
    </View>
  );
}


// Dil seçimi (18 Aralık 2026): "Telefonun dili" + 6 dil; seçilen satırda onay işareti
const dilAdi = (k) => (DILLER.find((d) => d.kod === k) || DILLER[1]).ad;
function DilPaneli({ secili, sec, kapat }) {
  const satirlar = [{ kod: 'oto', ad: t('Telefonun dili'), alt: dilAdi(cihazDili()) }, ...DILLER];
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <View style={{ marginTop: 40 }}>
        <GirisKart>
          {RESIMLI_ARAYUZ ? <KurdeleBaslik yazi={t('Dil')} /> : <Text style={st.kartBaslik} accessibilityRole="header">{t('Dil')}</Text>}
          <View style={[pst.ayarKutu, { marginTop: 19, paddingTop: 10, paddingBottom: 2 }]}>
            {satirlar.map((d, i) => {
              const on = d.kod === secili;
              return (
                <React.Fragment key={d.kod}>
                {i > 0 && <View style={pst.ayarCizgi} />}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={d.alt ? `${d.ad}, ${d.alt}` : d.ad}
                  accessibilityState={{ selected: on }}
                  onPress={() => { cal('dugme'); sec(d.kod); }}
                  style={({ pressed }) => [pst.dilSatir, pressed && { opacity: 0.6 }]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={pst.dilAd} numberOfLines={1}>{d.ad}</Text>
                    {d.alt ? <Text style={pst.dilAlt} numberOfLines={1}>{d.alt}</Text> : null}
                  </View>
                  {on && (RESIMLI_ARAYUZ
                    ? <Image source={ARAYUZ_RESIM.onay} style={{ width: 30, height: 30 }} resizeMode="contain" fadeDuration={0} />
                    : <Text style={pst.dilAd}>✓</Text>)}
                </Pressable>
                </React.Fragment>
              );
            })}
          </View>
          <SekerDugme tur="tahta" etiket={t('Geri')} yazi={t('Geri')} onPress={kapat} />
        </GirisKart>
      </View>
    </View>
  );
}

// Kupalar (21 Aralık 2026): Game Center / Play Games başarımları ve sıralama tabloları
export function KupaPaneli({ kapat }) {
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={t('Kupalar')}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 16 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <Image source={ARAYUZ_RESIM.kupa} style={{ width: 92, height: 92, marginHorizontal: 8 }} resizeMode="contain" fadeDuration={0} />
          <Image source={ARAYUZ_RESIM.siralama} style={{ width: 104, height: 104, marginHorizontal: 8 }} resizeMode="contain" fadeDuration={0} />
        </View>
        <Text style={pst.canMetin}>{yetimsiz(t('Rozetlerini topla, dünyadaki oyuncularla yarış.'))}</Text>
        <SekerDugme etiket={t('Başarımlar')} yazi={t('Başarımlar')} simge="kupa" onPress={() => { cal('dugme'); basarimlariGoster(); }} />
        <SekerDugme etiket={t('Sıralamalar: en yüksek seviye, toplam yıldız, haftalık puan')} yazi={t('Sıralamalar')} simge="siralama" onPress={() => { cal('dugme'); siralamalariGoster(); }} />
        <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} stil={!RESIMLI_ARAYUZ && { backgroundColor: '#8aa0b4', borderBottomColor: '#6a8094' }} />
      </GirisKart>
    </View>
  );
}

export function AyarlarPaneli({ ayar, degistir, kapat, hesap, hesapAc, yonetim }) {
  const [yonetimDurum, setYonetimDurum] = useState(null); // null | 'aciliyor' | hata metni
  const [dilAcik, setDilAcik] = useState(false);
  const [kupaAcik, setKupaAcik] = useState(false);
  // Avrupa gibi yerlerde Google'ın izin formunu yeniden açma düğmesi zorunlu
  const [gizlilikGerekli, setGizlilikGerekli] = useState(false);
  useEffect(() => {
    let canli = true;
    gizlilikSecenekleriGerekli().then((g) => canli && setGizlilikGerekli(!!g));
    return () => { canli = false; };
  }, []);
  const [bildirimUyari, setBildirimUyari] = useState(false);
  // Bildirim anahtarı açılınca izin istenir; telefon ayarında kapalıysa kısa not (dokununca telefon ayarları)
  const bildirimDegistir = (v) => {
    setBildirimUyari(false);
    if (!v) return degistir({ bildirim: false });
    izinIste(true).then((ok) => {
      degistir({ bildirim: ok });
      if (!ok) setBildirimUyari(true);
    });
  };
  // Kısa ekran (iPhone SE vb.): kart sığsın diye aralıklar daralır
  const { width: EG, height: EY } = useWindowDimensions();
  const sik = EY < 760;
  const altG = Math.min(154, Math.floor((kartGenislik(EG) - 66) / 2));
  const surum = surumYazisi();
  const dilSecimi = ayar.dil || 'oto';
  if (kupaAcik) return <KupaPaneli kapat={() => { cal('dugme_geri'); setKupaAcik(false); }} />;
  if (dilAcik) return <DilPaneli secili={dilSecimi} sec={(k) => { degistir({ dil: k }); setDilAcik(false); }} kapat={() => setDilAcik(false)} />;
  const dilDugme = (
    <SekerDugme
      tur="tahta"
      kucuk
      etiket={t('Dil, {ad}. Değiştir', { ad: dilAdi(dilKodu()) })}
      yazi={dilAdi(dilKodu())}
      onPress={() => setDilAcik(true)}
      stil={{ minWidth: 140, marginTop: 0 }}
    />
  );
  // Yalnız Murat'ta (App.js yonetim)
  const yonetimAc = async () => {
    if (yonetimDurum === 'aciliyor') return;
    cal('dugme');
    setYonetimDurum('aciliyor');
    const h = await yonetimPaneliAc();
    setYonetimDurum(h || null);
    if (h) AccessibilityInfo.announceForAccessibility(h);
  };
  // Alttaki tahta düğmeler hep aynı boyda, ikişerli dizilir
  const altDugme = { width: altG, minWidth: altG, height: sik ? 48 : 54, paddingHorizontal: 12, marginHorizontal: 4, marginTop: sik ? 5 : 9 };
  // Sayı tekse ilk düğme satırı tek başına doldurur (altta yalnız kalan düğme olmasın)
  const tekMi = (2 + (HESAP_VAR && hesapAc ? 1 : 0) + (BASARIM_VAR ? 1 : 0) + (gizlilikGerekli ? 1 : 0) + (yonetim ? 1 : 0)) % 2 === 1;
  const genisDugme = { ...altDugme, width: altG * 2 + 8, minWidth: altG * 2 + 8 };
  // Bulut kaydı (17 Aralık 2026): yalnızca Apple/Google girişi olan derlemede görünür
  const bulutDugme = HESAP_VAR && hesapAc ? (
    <SekerDugme
      tur="tahta"
      kucuk
      simge="bulut"
      etiket={hesap ? t('Bulut kaydı, {ad} hesabına bağlı', { ad: SAGLAYICI_AD[hesap.saglayici] }) : t('Bulut kaydı, hesabını bağla')}
      yazi={t('Bulut kaydı')}
      onayli={!!hesap}
      onPress={hesapAc}
      stil={tekMi ? genisDugme : altDugme}
    />
  ) : null;
  // Başarımlar (19 Aralık 2026): telefonun kendi Game Center / Play Games ekranı; yalnızca yerel modülü olan derlemede görünür
  const basarimDugme = BASARIM_VAR ? (
    <SekerDugme
      tur="tahta"
      kucuk
      simge={ARAYUZ_RESIM.kupa ? 'kupa' : undefined}
      etiket={SIRALAMA_VAR ? t('Kupalar: başarımlar ve sıralamalar') : t('Başarımlar')}
      yazi={SIRALAMA_VAR ? t('Kupalar') : t('Başarımlar')}
      onPress={() => { cal('dugme'); if (SIRALAMA_VAR) setKupaAcik(true); else basarimlariGoster(); }}
      stil={tekMi && !bulutDugme ? genisDugme : altDugme}
    />
  ) : null;
  if (!RESIMLI_ARAYUZ)
    return (
      <View style={st.perde} accessibilityViewIsModal>
        <GirisKart baslik={t('Ayarlar')}>
          <View style={{ marginTop: 14, minWidth: 250 }}>
            <Anahtar ad={t('Ses efektleri')} acik={ayar.ses} degistir={(v) => degistir({ ses: v })} />
            <Anahtar ad={t('Titreşim')} acik={ayar.titresim} degistir={(v) => degistir({ titresim: v })} />
            <Anahtar ad={t('Müzik')} acik={ayar.muzik !== false} degistir={(v) => degistir({ muzik: v })} />
          </View>
          {dilDugme}
          {bulutDugme}
          {basarimDugme}
          <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} />
        </GirisKart>
      </View>
    );
  const muzik = ayar.muzikDuzey == null ? 0.6 : ayar.muzikDuzey;
  const efekt = ayar.sesDuzey == null ? 1 : ayar.sesDuzey;
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <View style={{ marginTop: sik ? 46 : 40 }}>
        <GirisKart stil={sik && { paddingVertical: 22 }}>
          <KurdeleBaslik yazi={t('Ayarlar')} />
          <View style={[pst.ayarKutu, sik ? { marginTop: 12, paddingVertical: 0 } : { marginTop: 19 }]}>
            <AyarSatiri sik={sik} simge="muzik" ad={t('Müzik')} kapali={muzik <= 0}>
              <Surgu ad={t('Müzik')} deger={muzik} canli={muzikDuzeyi} degistir={(x) => degistir({ muzikDuzey: x })} />
            </AyarSatiri>
            <View style={pst.ayarCizgi} />
            <AyarSatiri sik={sik} simge="ses" ad={t('Sesler')} kapali={efekt <= 0}>
              <Surgu ad={t('Ses efektleri')} deger={efekt} canli={sesDuzeyi} degistir={(x) => degistir({ sesDuzey: x })} />
            </AyarSatiri>
            <View style={pst.ayarCizgi} />
            <AyarSatiri sik={sik} simge="titresim" ad={t('Titreşim')} kapali={!ayar.titresim}>
              <View style={{ width: 150, alignItems: 'flex-end' }}>
                <ResimliAnahtar ad={t('Titreşim')} acik={!!ayar.titresim} degistir={(v) => degistir({ titresim: v })} />
              </View>
            </AyarSatiri>
            {BILDIRIM_VAR && <View style={pst.ayarCizgi} />}
            {BILDIRIM_VAR && (
              <AyarSatiri sik={sik} simge="zil" ad={t('Bildirimler')} kapali={ayar.bildirim === false}>
                <View style={{ width: 100, alignItems: 'flex-end' }}>
                  <ResimliAnahtar ad={t('Bildirimler')} acik={ayar.bildirim !== false} degistir={bildirimDegistir} />
                </View>
              </AyarSatiri>
            )}
            {bildirimUyari && (
              <Pressable onPress={() => Linking.openSettings().catch(() => {})} accessibilityRole="button">
                <Text style={pst.bildirimNot}>{t('Bildirimler kapalı. Açmak için telefonun ayarlarına git.')}</Text>
              </Pressable>
            )}
            <View style={pst.ayarCizgi} />
            <AyarSatiri sik={sik} simge="kure" ad={t('Dil')}>
              <View style={{ width: 150, alignItems: 'flex-end' }}>{dilDugme}</View>
            </AyarSatiri>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignSelf: 'stretch', marginTop: sik ? 2 : 5 }}>
            {bulutDugme}
            {basarimDugme}
            <SekerDugme tur="tahta" kucuk simge="destek" etiket={t('Destek, e-posta gönder')} yazi={t('Destek')} onPress={() => { cal('dugme'); Linking.openURL(DESTEK_ADRES).catch(() => {}); }} stil={altDugme} />
            <SekerDugme tur="tahta" kucuk simge="gizlilik" etiket={t('Gizlilik politikası')} yazi={t('Gizlilik')} onPress={() => { cal('dugme'); Linking.openURL(GIZLILIK_ADRES).catch(() => {}); }} stil={altDugme} />
            {gizlilikGerekli && (
              <SekerDugme tur="tahta" kucuk simge="gizlilik" etiket={t('Reklam gizlilik seçenekleri')} yazi={t('Reklam izinleri')} onPress={() => { cal('dugme'); gizlilikSecenekleriAc(); }} stil={altDugme} />
            )}
            {yonetim && (
              <SekerDugme tur="tahta" kucuk simge="disli" etiket={t('Yönetim paneli')} yazi={t('Yönetim')} onPress={yonetimAc} stil={altDugme} />
            )}
          </View>
          {!!yonetimDurum && yonetimDurum !== 'aciliyor' && <Text style={st.kartUyari}>{yonetimDurum}</Text>}
          <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} stil={sik && { marginTop: 10 }} />
          <Text style={[pst.surum, sik && { marginTop: 6 }]} accessibilityLabel={surum}>{surum}</Text>
        </GirisKart>
      </View>
    </View>
  );
}

const pst = {
  ayarKutu: { alignSelf: 'stretch', marginTop: 4, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 18, backgroundColor: 'rgba(160,110,60,0.10)', borderWidth: 1.5, borderColor: 'rgba(150,95,40,0.25)' },
  ayarSatir: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  ayarAd: oy({ flex: 1, flexShrink: 1, fontSize: 19, color: '#5a2c0c', marginLeft: 10, marginRight: 4 }),
  ayarCizgi: { height: 1.5, backgroundColor: 'rgba(150,95,40,0.22)', marginHorizontal: 6 },
  can: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.88)', borderRadius: 18, paddingHorizontal: 10, paddingVertical: 3, margin: 4 },
  canResim: { backgroundColor: 'transparent', paddingHorizontal: 14, paddingVertical: 8 },
  canSayi: oy({ position: 'absolute', fontSize: 13, fontWeight: '900', color: '#ffffff', textShadowColor: 'rgba(0,0,0,0.35)', textShadowRadius: 2, textShadowOffset: { width: 0, height: 1 }, padding: 5, margin: -5 }),
  canAlt: oy({ fontSize: 16, fontWeight: '900', color: '#5a2c0c', marginLeft: 5, minWidth: 44 }),
  canMetin: oy({ marginTop: 12, fontSize: 18, fontWeight: '800', color: '#5a2c0c', textAlign: 'center', lineHeight: 26 }),
  satir: { borderWidth: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eef2f6' },
  satirYazi: oy({ fontSize: 18, fontWeight: '800', color: '#5a2c0c', marginRight: 20 }),
  anahtar: { width: 54, height: 32, borderRadius: 16, backgroundColor: '#cfd8e1', padding: 3, justifyContent: 'center' },
  anahtarAcik: { backgroundColor: '#2fae4f' },
  cizgi: { position: 'absolute', width: 7, height: 66, borderRadius: 4, backgroundColor: '#e0402f', borderWidth: 1.5, borderColor: '#ffffff', transform: [{ rotate: '45deg' }] },
  dilSatir: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, paddingHorizontal: 8, minHeight: 44 },
  dilAd: oy({ fontSize: 20, color: '#5a2c0c' }),
  dilAlt: oy({ fontSize: 13, color: '#8f6b48' }),
  bildirimNot: oy({ alignSelf: 'center', fontSize: 14, color: '#c0392b', textAlign: 'center', width: 290, marginBottom: 4 }),
  surum: oy({ marginTop: 14, fontSize: 13, color: '#8f6b48', textAlign: 'center' }),
  top: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#ffffff' },
};
