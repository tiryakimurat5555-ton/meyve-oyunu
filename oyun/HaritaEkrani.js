// Harita: seviyeler kıvrılan bir patikanın üstünde taşlar halinde. Her bölüm kendi renginde bir bant; bölüm başında tabela.
// AŞAĞIDAN YUKARI (15 Aralık 2026, Murat): yol alttan başlar, oyuncu yukarı tırmanır.
// DİYARLAR (15 Aralık 2026): 10 bölüm = 1 diyar (100 seviye). Harita bir seferde yalnız bir diyarı çizer (binlerce seviyede de hafif kalsın).
// OYUN ÖNCELİKLE GÖRENLER İÇİN (Murat): kilitli bölümler de taşlarıyla tam yol olarak çizilir (oyuncu önündeki yolu görür);
// VoiceOver için kilitli bölüm tek öğedir (taşlar ekran okuyucudan gizli). Üst çubukta diyar adı + "Diyar seç"; listenin altında
// önceki / sonraki diyar düğmeleri. Açılınca sıradaki seviyenin diyarı gösterilir ve sıradaki seviyeye kayar.
// VoiceOver: diyar adı ve bölüm adları başlık, seviyeler sırayla ("Seviye 47, sıradaki").
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Image, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSusDongu } from './sakin';
import { Text } from './Yazi';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { seviyeSayisi, bolumListesi, seviyeNolari, bolumAdi } from './seviyeKaynagi';
import { t } from './dil';
import { Yildiz, GirisKart, st, TAS_RESIM, RESIMLI_TAS, oy, RESIMLI_ARAYUZ, ARAYUZ_RESIM, PanoArka, DugmeArka, TahtaDaire, Simge , SekerDugme, HARITA_ZEMIN, HARITA_ORAN } from './gorsel';
import { geceMi, gokRenk, haritaTemasi, sahneKucuk } from './sahne';
import { Tabela } from './arayuz';
import { CanGostergesi } from './Paneller';
import { zorMu } from './zorluk';

const SATIR = 108; // iki taş arası dikey mesafe
const UST_BOSLUK = 96; // bant başında tabelaya ayrılan yer
export const DIYAR_BOLUM = 10; // bir diyardaki bölüm sayısı

// İki renk arasında karışım (bant renk geçişi)
function renkKaristir(a, b, t) {
  const c = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [c(a), c(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// Seviyesi olan bölümler 10'arlı diyarlara ayrılır. bi: sahne/gök sırası (elle bölümde sırası, çift bölümünde ilk mekaniğin bölümü)
export function diyarlariKur() {
  const bolumler = bolumListesi()
    .map((b, i) => ({ b, bi: b.sahne != null ? b.sahne : i, nolar: seviyeNolari(b) }))
    .filter((x) => x.nolar.length);
  const diyarlar = [];
  for (let i = 0; i < bolumler.length; i += DIYAR_BOLUM) {
    const parca = bolumler.slice(i, i + DIYAR_BOLUM);
    diyarlar.push({ no: diyarlar.length + 1, bolumler: parca, ilk: parca[0].nolar[0], son: parca[parca.length - 1].nolar[parca[parca.length - 1].nolar.length - 1] });
  }
  return diyarlar;
}

const diyarYildizi = (d, yildiz) => {
  let n = 0;
  for (const x of d.bolumler) for (const no of x.nolar) n += (yildiz || {})[no] || 0;
  return n;
};
const diyarSeviye = (d) => d.bolumler.reduce((a, x) => a + x.nolar.length, 0);
function diyarDurumu(d, acik) {
  if (d.ilk > acik) return 'kilitli';
  if (d.son < acik) return 'tamam';
  return 'burada';
}

export default function HaritaEkrani({ ilerleme, sec, geri }) {
  const ek = useSafeAreaInsets();
  const { width: EG, height: EY } = useWindowDimensions();
  const siradaki = Math.min(ilerleme.acik, seviyeSayisi());
  const toplamYildiz = Object.values(ilerleme.yildiz || {}).reduce((a, b) => a + b, 0);
  const diyarlar = useMemo(() => diyarlariKur(), []);
  const siradakiDiyar = Math.max(0, diyarlar.findIndex((d) => siradaki >= d.ilk && siradaki <= d.son));
  const [di, setDi] = useState(siradakiDiyar);
  const [secici, setSecici] = useState(false);
  const d = diyarlar[di];
  // Üst çubuğun gerçek yüksekliği ölçülür (yazı boyutu büyütülmüşse de içerik altında kalmasın)
  const [ustBaslik, setUstBaslik] = useState(ek.top + 120);

  return (
    <View style={[st.kok, { justifyContent: 'flex-start', position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }]}>
      {d && (
        <DiyarGorunumu
          key={di}
          d={d}
          onceki={di > 0 ? diyarlar[di - 1] : null}
          sonraki={di < diyarlar.length - 1 ? diyarlar[di + 1] : null}
          git={(i) => setDi(di + i)}
          ilerleme={ilerleme}
          siradaki={siradaki}
          sec={sec}
          EG={EG}
          ustBaslik={ustBaslik}
          altBosluk={ek.bottom + 40 + Math.round(EY * 0.06)}
        />
      )}

      {/* Üst çubuk: geri, başlık, can, yıldız; altında diyar adı ve Diyar seç */}
      <View style={[hst.ust, RESIMLI_ARAYUZ && hst.ustResim, { paddingTop: ek.top + 8, paddingBottom: 6 }]} onLayout={(e) => setUstBaslik(Math.round(e.nativeEvent.layout.height))}>
        <View style={hst.ustSatir}>
          {RESIMLI_ARAYUZ ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('Geri, ana ekran')} onPress={geri} hitSlop={10} style={({ pressed }) => [pressed && { transform: [{ scale: 0.92 }] }]}>
              <TahtaDaire boy={48}>
                <Simge ad="geri" boy={28} />
              </TahtaDaire>
            </Pressable>
          ) : (
            <Pressable accessibilityRole="button" accessibilityLabel={t('Geri, ana ekran')} onPress={geri} hitSlop={10} style={({ pressed }) => [hst.geri, pressed && { opacity: 0.6 }]}>
              <Text style={hst.geriYazi}>‹ {t('Geri')}</Text>
            </Pressable>
          )}
          {RESIMLI_ARAYUZ ? (
            <View style={{ flex: 1 }} accessible accessibilityRole="header" accessibilityLabel={t('Harita')} />
          ) : (
            <Text style={hst.baslik} accessibilityRole="header">
              {t('Harita')}
            </Text>
          )}
          {ilerleme.acik > 20 && <CanGostergesi can={ilerleme.can} stil={{ paddingHorizontal: 12, marginRight: 4 }} />}
          <View style={[hst.yildiz, RESIMLI_ARAYUZ && { backgroundColor: 'transparent', borderWidth: 0, paddingHorizontal: 12, paddingVertical: 7, minHeight: 46 }]} accessible accessibilityLabel={t('Toplam {n} yıldız', { n: toplamYildiz })}>
            {RESIMLI_ARAYUZ && <PanoArka kose={14} />}
            <Yildiz dolu boy={18} />
            <Text style={hst.yildizYazi}>{toplamYildiz}</Text>
          </View>
        </View>
        {d && (
          <View style={hst.ustSatir}>
            <View accessible accessibilityRole="header" accessibilityLabel={`${t('{n}. Diyar', { n: d.no })}, ${t('seviye {a} ile {b} arası', { a: d.ilk, b: d.son })}, ${t('{t} diyardan {n}.', { t: diyarlar.length, n: d.no })}`} style={[{ flexShrink: 1 }, RESIMLI_ARAYUZ && { paddingHorizontal: 16, paddingVertical: 8 }]}>
              {RESIMLI_ARAYUZ && <PanoArka kose={14} />}
              <Text style={hst.diyarAd}>{t('{n}. Diyar', { n: d.no })}</Text>
              <Text style={hst.diyarAlt}>
                {t('Seviye {a}–{b}', { a: d.ilk, b: d.son })}
              </Text>
            </View>
            {diyarlar.length > 1 && (
              RESIMLI_ARAYUZ ? (
                <Pressable accessibilityRole="button" accessibilityLabel={t('Diyar seç')} onPress={() => setSecici(true)} hitSlop={8} style={({ pressed }) => [pressed && { transform: [{ scale: 0.92 }] }]}>
                  <TahtaDaire boy={52}>
                    <Simge ad="harita" boy={34} />
                  </TahtaDaire>
                </Pressable>
              ) : (
                <Pressable accessibilityRole="button" accessibilityLabel={t('Diyar seç')} onPress={() => setSecici(true)} hitSlop={8} style={({ pressed }) => [hst.sec, pressed && { opacity: 0.6 }]}>
                  <Text style={hst.secYazi}>🗺 {t('Diyar seç')}</Text>
                </Pressable>
              )
            )}
          </View>
        )}
      </View>

      {secici && (
        <DiyarSecici
          diyarlar={diyarlar}
          di={di}
          ilerleme={ilerleme}
          sec={(i) => {
            setDi(i);
            setSecici(false);
          }}
          kapat={() => setSecici(false)}
        />
      )}
    </View>
  );
}

// Bir diyar: aşağıdan yukarı tırmanılır (gören oyuncu için alışılmış harita): diyarın ilk bölümü en altta, her bölümde ilk seviye
// altta ve tabela yolun başında (bandın altında); tepede "Sonraki diyar", en altta "Önceki diyar". Açılınca sıradaki seviye bu diyardaysa
// ona, değilse en alta (diyarın başı) kayar.
function DiyarGorunumu({ d, onceki, sonraki, git, ilerleme, siradaki, sec, EG, ustBaslik, altBosluk }) {
  const { height: EY } = useWindowDimensions();
  const genislik = Math.min(EG, 520);
  const tas = Math.min(68, genislik / 6);
  const genlik = genislik * 0.3;
  const kayma = useRef(null);
  // Görünüş sırası (yukarıdan aşağı): son bölüm en üstte
  const bantlar = useMemo(
    () =>
      d.bolumler
        .map((x) => {
          const kilitli = x.b.ilk > ilerleme.acik;
          const yukseklik = UST_BOSLUK + x.nolar.length * SATIR;
          const yerler = x.nolar.map((no, i) => ({ no, x: genislik / 2 + genlik * Math.sin(((no - 1) * Math.PI) / 3), y: yukseklik - UST_BOSLUK - SATIR / 2 - i * SATIR }));
          return { ...x, kilitli, yerler, yukseklik };
        })
        .reverse(),
    [d, genislik, ilerleme.acik]
  );
  const DUGME_Y = 64;

  // Sıradaki seviyeye kay (içerik ölçülünce bir kez); bu diyarda değilse en alta (diyarın başı)
  const kaydi = useRef(false);
  const siradakineKay = () => {
    if (kaydi.current || !kayma.current) return;
    kaydi.current = true;
    let y = DUGME_Y;
    for (const bt of bantlar) {
      const yer = bt.yerler.find((p) => p.no === siradaki);
      if (yer) return kayma.current.scrollTo({ y: Math.max(0, y + yer.y - (EY - ustBaslik) / 2), animated: false });
      y += bt.yukseklik;
    }
    if (kayma.current.scrollToEnd) kayma.current.scrollToEnd({ animated: false });
    else kayma.current.scrollTo({ y: 1e7, animated: false });
  };
  useEffect(() => {
    const t = setTimeout(siradakineKay, 300);
    return () => clearTimeout(t);
  }, []);

  const ustTema = haritaTemasi(bantlar[0].bi);
  const altTema = haritaTemasi(bantlar[bantlar.length - 1].bi);
  const ustRenk = RESIMLI_ARAYUZ ? HARITA_ZEMIN[ustTema][1] : gokRenk(bantlar[0].bi)[0];
  const altRenk = RESIMLI_ARAYUZ ? HARITA_ZEMIN[altTema][1] : gokRenk(bantlar[bantlar.length - 1].bi)[1];
  return (
    <ScrollView ref={kayma} onContentSizeChange={() => setTimeout(siradakineKay, 30)} style={{ width: '100%', flex: 1, backgroundColor: ustRenk }} contentContainerStyle={{ alignItems: 'center' }}>
      {/* Üst çubuğun altında kalan pay da harita zemini (önce düz açık mavi şerit görünüyordu) */}
      <View style={{ width: EG, height: ustBaslik, backgroundColor: ustRenk, overflow: 'hidden' }}>{RESIMLI_ARAYUZ && <CayirZemin EG={EG} yukseklik={ustBaslik} tema={ustTema} renk={gokRenk(bantlar[0].bi)[0]} faz={bantlar[0].yukseklik + DUGME_Y} />}</View>
      {sonraki ? (
        <DiyarDugmesi d={sonraki} yon="sonraki" acik={sonraki.ilk <= ilerleme.acik} onPress={() => git(1)} EG={EG} renk={ustRenk} tema={ustTema} bantRenk={gokRenk(bantlar[0].bi)[0]} faz={bantlar[0].yukseklik} />
      ) : (
        <View style={{ width: EG, height: DUGME_Y, alignItems: 'center', justifyContent: 'center', backgroundColor: ustRenk }}>
          <Text style={hst.yakinda}>{t('Yeni seviyeler yakında')}</Text>
        </View>
      )}
      {bantlar.map((bt, i) => (
        <Bant
          key={bt.b.ilk}
          bt={bt}
          genislik={genislik}
          EG={EG}
          tas={tas}
          ilerleme={ilerleme}
          siradaki={siradaki}
          sec={sec}
          ustRenk={RESIMLI_ARAYUZ && i > 0 ? haritaTemasi(bantlar[i - 1].bi) : null}
        />
      ))}
      {onceki && <DiyarDugmesi d={onceki} yon="onceki" acik onPress={() => git(-1)} EG={EG} renk={altRenk} tema={altTema} bantRenk={gokRenk(bantlar[bantlar.length - 1].bi)[0]} />}
      <View style={{ width: EG, height: altBosluk, backgroundColor: altRenk, overflow: 'hidden' }}>{RESIMLI_ARAYUZ && <CayirZemin EG={EG} yukseklik={altBosluk} tema={altTema} renk={gokRenk(bantlar[bantlar.length - 1].bi)[0]} ustten faz={onceki ? DUGME_Y : 0} />}</View>
    </ScrollView>
  );
}

function DiyarDugmesi({ d, yon, acik, onPress, EG, renk, tema, bantRenk, faz = 0 }) {
  const yazi = RESIMLI_ARAYUZ
    ? `${yon === 'onceki' ? '▼' : '▲'} ${t('{n}. Diyar', { n: d.no })}`
    : `${yon === 'onceki' ? '▼' : acik ? '▲' : '🔒'} ${yon === 'onceki' ? t('Önceki diyar: {ad}', { ad: t('{n}. Diyar', { n: d.no }) }) : t('Sonraki diyar: {ad}', { ad: t('{n}. Diyar', { n: d.no }) })}`;
  const etiket = `${yon === 'onceki' ? t('Önceki diyar') : t('Sonraki diyar')}, ${t('{n}. Diyar', { n: d.no })}, ${t('seviye {a} ile {b} arası', { a: d.ilk, b: d.son })}${acik ? '' : ', ' + t('kilitli')}`;
  return (
    <View style={{ width: EG, height: 64, alignItems: 'center', justifyContent: 'center', backgroundColor: renk, overflow: 'hidden' }}>
      {RESIMLI_ARAYUZ && <CayirZemin EG={EG} yukseklik={64} tema={tema} renk={bantRenk} ustten={yon === 'onceki'} faz={faz} />}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={etiket}
        accessibilityState={{ disabled: !acik }}
        disabled={!acik}
        onPress={onPress}
        style={({ pressed }) => [RESIMLI_ARAYUZ ? hst.diyarDugmeResim : [hst.diyarDugme, !acik && hst.diyarDugmeKilitli], RESIMLI_ARAYUZ && !acik && { opacity: 0.7 }, pressed && { transform: [{ scale: 0.97 }] }]}
      >
        {RESIMLI_ARAYUZ && <DugmeArka uc={25} />}
        {RESIMLI_ARAYUZ && !acik && <Simge ad="kilit" boy={26} stil={{ marginRight: 6 }} />}
        <Text style={[RESIMLI_ARAYUZ ? hst.diyarDugmeYaziResim : hst.diyarDugmeYazi, !RESIMLI_ARAYUZ && !acik && { color: '#7a8a98' }]}>{yazi}</Text>
      </Pressable>
    </View>
  );
}

// Bütün diyarların listesi: durum (tamamlandı / sıradaki burada / kilitli) ve yıldızlar. Kilitli diyar seçilemez.
const TAM_K = { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 };
function DiyarSecici({ diyarlar, di, ilerleme, sec, kapat }) {
  const kayma = useRef(null);
  // Liste ekranın boyuna göre uzar: başlık, Kapat düğmesi ve kart kenarları dışında kalan yer
  const { height: EY } = useWindowDimensions();
  const ek = useSafeAreaInsets();
  const SATIR_Y = 74;
  const enCokY = Math.max(280, EY - ek.top - ek.bottom - 318); // kurdele başlık kartı 40 px aşağı iter
  const listeY = Math.floor((enCokY - 42) / SATIR_Y) * SATIR_Y + 42; // son satır yarım görünür: liste sürüyor, incecik çizgi kalmaz
  useEffect(() => {
    const t = setTimeout(() => kayma.current && kayma.current.scrollTo({ y: Math.max(0, (di - 2) * SATIR_Y), animated: false }), 50);
    return () => clearTimeout(t);
  }, []);
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <GirisKart baslik={t('Diyar seç')}>
        <View style={{ alignSelf: 'stretch', marginTop: 28 }}>
        <ScrollView ref={kayma} style={{ maxHeight: listeY, alignSelf: 'stretch' }}>
          {diyarlar.map((d, i) => {
            const durum = diyarDurumu(d, ilerleme.acik);
            const yildiz = diyarYildizi(d, ilerleme.yildiz);
            const enCok = diyarSeviye(d) * 3;
            const durumYazi = durum === 'tamam' ? t('tamamlandı') : durum === 'burada' ? t('sıradaki seviye burada') : t('kilitli');
            const etiket = `${t('{n}. Diyar', { n: d.no })}, ${t('seviye {a} ile {b} arası', { a: d.ilk, b: d.son })}, ${durumYazi}${durum !== 'kilitli' ? ', ' + t('{n} yıldız', { n: yildiz }) : ''}${i === di ? ', ' + t('şu an gösterilen') : ''}`;
            return (
              <Pressable
                key={d.no}
                accessibilityRole="button"
                accessibilityLabel={etiket}
                accessibilityState={{ disabled: durum === 'kilitli', selected: i === di }}
                disabled={durum === 'kilitli'}
                onPress={() => sec(i)}
                style={({ pressed }) => [hst.satir, { height: SATIR_Y - 6 }, RESIMLI_ARAYUZ && hst.satirResim, i === di && hst.satirSecili, durum === 'kilitli' && { opacity: 0.55 }, pressed && { opacity: 0.6 }]}
              >
                {RESIMLI_ARAYUZ && (
                  <View style={{ width: 54, height: 54, borderRadius: 12, overflow: 'hidden', marginRight: 10, borderWidth: 3, borderColor: i === di ? '#e8a317' : '#c88442' }}>
                    <Image source={sahneKucuk(d.bolumler[0].bi)} style={{ width: 54, height: 96, marginTop: -26 }} resizeMode="cover" fadeDuration={0} />
                    {durum === 'kilitli' && <View style={[TAM_K, { backgroundColor: 'rgba(40,30,20,0.35)' }]} />}
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  {RESIMLI_ARAYUZ ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      {durum === 'burada' ? <Yildiz dolu boy={20} /> : <Simge ad={durum === 'kilitli' ? 'kilit' : 'onay'} boy={22} />}
                      <Text style={[hst.satirAd, { marginLeft: 6 }]}>{t('{n}. Diyar', { n: d.no })}</Text>
                    </View>
                  ) : (
                    <Text style={hst.satirAd}>
                      {durum === 'kilitli' ? '🔒 ' : durum === 'tamam' ? '✅ ' : '⭐ '}
                      {t('{n}. Diyar', { n: d.no })}
                    </Text>
                  )}
                  <Text style={hst.satirAlt}>
                    {t('Seviye {a}–{b}', { a: d.ilk, b: d.son })}
                  </Text>
                </View>
                {durum !== 'kilitli' && (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Yildiz dolu boy={16} />
                    <Text style={hst.satirYildiz}>
                      {yildiz}/{enCok}
                    </Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
        {/* Listenin altı bıçakla kesilmiş gibi duruyordu: kart rengine doğru solar */}
        {RESIMLI_ARAYUZ && diyarlar.length * SATIR_Y > listeY && (
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
            {SOLMA.map((o, i) => <View key={i} style={{ height: 3, backgroundColor: `rgba(252,236,210,${o})` }} />)}
          </View>
        )}
        </View>
        <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} />
      </GirisKart>
    </View>
  );
}

const SOLMA = Array.from({ length: 12 }, (_, i) => Math.round(((i + 1) / 12) ** 1.3 * 100) / 100);
function Bant({ bt, genislik, EG, tas, ilerleme, siradaki, sec, ustRenk }) {
  const [g1, g2] = gokRenk(bt.bi);
  const gece = geceMi(bt.bi);
  // Patika: ardışık taşlar arasında noktalar
  const noktalar = [];
  for (let i = 0; i < bt.yerler.length - 1; i++) {
    const a = bt.yerler[i];
    const b = bt.yerler[i + 1];
    // Alt alta gelen taşlarda yol kopuk görünüyordu: noktalar yıldızlarla taş arasına denk gelsin
    for (const t of a.x === b.x ? [0.36, 0.5, 0.64] : [0.3, 0.5, 0.7]) noktalar.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, acik: b.no <= ilerleme.acik });
  }
  // Taşın kendisi ve altındaki yıldız sırasıyla çakışan noktalar çizilmez
  const bos = (n) =>
    bt.yerler.every((p) => {
      const dx = n.x - p.x, dy = n.y - p.y;
      if (dx * dx + dy * dy < (tas * 0.66) ** 2) return false;
      if (p.no <= ilerleme.acik && Math.abs(dx) < tas * 0.62 && dy > tas * 0.3 && dy < tas * 0.5 + 26) return false;
      return true;
    });
  for (let k = noktalar.length - 1; k >= 0; k--) if (!bos(noktalar[k])) noktalar.splice(k, 1);
  // Kilitli bölüm VoiceOver'da tek öğe: "…, kilitli" (gören oyuncu taşları ve yolu yine görür)
  const vo = bt.kilitli
    ? { accessible: true, accessibilityRole: 'header', accessibilityLabel: `${bolumAdi(bt.b)}, ${t('seviye {a} ile {b} arası', { a: bt.b.ilk, b: bt.b.son })}, ${t('kilitli')}` }
    : {};
  const gizle = bt.kilitli ? { importantForAccessibility: 'no-hide-descendants', accessibilityElementsHidden: true } : {};
  return (
    <View style={{ width: EG, height: bt.yukseklik, backgroundColor: RESIMLI_ARAYUZ ? HARITA_ZEMIN[haritaTemasi(bt.bi)][1] : g1, alignItems: 'center', overflow: 'hidden' }} {...vo}>
      {RESIMLI_ARAYUZ ? (
        <CayirZemin EG={EG} yukseklik={bt.yukseklik} tema={haritaTemasi(bt.bi)} renk={g1} />
      ) : (
        Array.from({ length: 23 }, (_, k) => k + 1).map((i) => (
          <View key={i} style={{ position: 'absolute', left: 0, right: 0, top: (bt.yukseklik * i) / 24, height: bt.yukseklik / 24 + 1, backgroundColor: renkKaristir(g1, g2, i / 23) }} />
        ))
      )}
      {/* Bantlar arası yumuşak geçiş: üstteki bandın zemini bu bandın içine doğru sürer ve solar (birleşme çizgisi görünmez) */}
      {ustRenk && ustRenk !== haritaTemasi(bt.bi) ? <Gecis tema={ustRenk} EG={EG} /> : null}
      <View style={{ width: genislik, height: bt.yukseklik }} {...gizle}>
        {/* Tabela yolun başında (bandın altında). VoiceOver ekranı yukarıdan okur: bölüm başlığı bandın tepesinde görünmez bir öğe */}
        <View style={{ position: 'absolute', bottom: 14, left: 0, right: 0, alignItems: 'center' }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <Tabela ad={bolumAdi(bt.b)} renk={bt.b.renk} />
        </View>
        {!bt.kilitli && <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 18 }} accessible accessibilityRole="header" accessibilityLabel={`${bolumAdi(bt.b)}, ${t('seviye {a} ile {b} arası', { a: bt.b.ilk, b: bt.b.son })}`} />}
        {noktalar.map((n, i) => (
          <View key={i} style={{ position: 'absolute', left: n.x - 6, top: n.y - 6, width: 12, height: 12, borderRadius: 6, backgroundColor: n.acik ? '#fff4d0' : 'rgba(255,255,255,0.7)', borderWidth: 2, borderColor: n.acik ? '#e0a040' : 'rgba(120,140,160,0.4)' }} />
        ))}
        {bt.yerler.map((p) => (
          <Tas key={p.no} p={p} tas={tas} acik={p.no <= ilerleme.acik} yildiz={(ilerleme.yildiz || {})[p.no] || 0} siradaki={p.no === siradaki} sec={sec} gece={gece} />
        ))}
      </View>
    </View>
  );
}

function Gecis({ tema, EG }) {
  return (
    <Image source={HARITA_ZEMIN[tema][2]} fadeDuration={0} resizeMode="stretch" style={{ position: 'absolute', left: 0, top: 0, width: EG, height: (EG * 240) / 1080 }} importantForAccessibility="no" accessibilityElementsHidden />
  );
}

// Bandın zemin resmi, alttan yukarı dikişsiz döşenir. Bölüm rengiyle boyanmaz (bantların birleştiği yerde çizgi yapıyordu).
// faz: üstündeki / altındaki parçanın boyu; komşu şeritler resmin kaldığı yerden sürer (birleşme çizgisi olmasın)
function CayirZemin({ EG, yukseklik, tema = 'cayir', renk, ustten, faz = 0 }) {
  const [resim] = HARITA_ZEMIN[tema] || HARITA_ZEMIN.cayir;
  const H = Math.round(EG * HARITA_ORAN);
  const f = faz % H;
  const n = Math.ceil((yukseklik + f) / H);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width: EG, height: yukseklik, overflow: 'hidden' }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {Array.from({ length: n }, (_, i) => (
        <Image key={i} source={resim} fadeDuration={0} resizeMode="stretch" style={{ position: 'absolute', left: 0, top: ustten ? i * H - f : yukseklik + f - (i + 1) * H, width: EG, height: H }} />
      ))}
    </View>
  );
}

function Tas({ p, tas, acik, yildiz, siradaki, sec, gece }) {
  const n = useRef(new Animated.Value(0)).current;
  useSusDongu(n, () => Animated.loop(
      Animated.sequence([
        Animated.timing(n, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(n, { toValue: 0, duration: 600, useNativeDriver: true }),
      ])
    ), !!siradaki);
  const zor = zorMu(p.no);
  const etiket = (acik ? `${t('Seviye {n}', { n: p.no })}${yildiz ? ', ' + t('{n} yıldız', { n: yildiz }) : siradaki ? ', ' + t('sıradaki') : ''}` : `${t('Seviye {n}', { n: p.no })}, ${t('kilitli')}`) + (zor ? ', ' + t('zor seviye') : '');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiket}
      accessibilityState={{ disabled: !acik }}
      disabled={!acik}
      onPress={() => sec(p.no)}
      style={{ position: 'absolute', left: p.x - tas / 2 - 10, top: p.y - tas / 2, width: tas + 20, alignItems: 'center' }}
    >
      {RESIMLI_TAS ? (
        <Animated.View style={{ width: tas, height: tas, alignItems: 'center', justifyContent: 'center', transform: [{ scale: n.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }) }] }}>
          {siradaki && <View style={{ position: 'absolute', left: tas * 0.01, top: tas * 0.01, width: tas * 0.98, height: tas * 0.98, borderRadius: tas, backgroundColor: 'rgba(255,200,30,0.75)', borderWidth: 3, borderColor: '#fff3b0' }} />}
          <Image source={zor && TAS_RESIM.haritaTasZor ? TAS_RESIM.haritaTasZor : TAS_RESIM.haritaTas} style={{ position: 'absolute', left: tas * 0.08, top: tas * 0.08, width: tas * 0.84, height: tas * 0.84, opacity: acik ? 1 : 0.55 }} resizeMode="contain" fadeDuration={0} />
          {!acik && <View style={{ position: 'absolute', left: tas * 0.11, top: tas * 0.11, width: tas * 0.78, height: tas * 0.78, borderRadius: tas, backgroundColor: 'rgba(150,170,188,0.45)' }} />}
          <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
            {acik || !RESIMLI_ARAYUZ ? (
              <Text style={[hst.noResim, { fontSize: tas * (p.no >= 10000 ? 0.23 : p.no >= 1000 ? 0.28 : 0.38) }, zor && hst.noZor, !acik && { color: '#7d8c99' }]}>{acik ? p.no : '🔒'}</Text>
            ) : (
              <Simge ad="kilit" boy={tas * 0.5} />
            )}
          </View>
        </Animated.View>
      ) : (
      <Animated.View
        style={[
          hst.tas,
          { width: tas, height: tas, borderRadius: tas / 2 },
          !acik && hst.kilitli,
          siradaki && hst.siradaki,
          { transform: [{ scale: n.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }) }] },
        ]}
      >
        <Text style={[hst.no, { fontSize: tas * (p.no >= 10000 ? 0.23 : p.no >= 1000 ? 0.28 : 0.38) }, !acik && { color: '#9aa9b6' }]}>{acik ? p.no : '🔒'}</Text>
      </Animated.View>
      )}
      {acik && (
        <View style={{ flexDirection: 'row', marginTop: 1 }}>
          {[0, 1, 2].map((i) => (
            <Yildiz key={i} dolu={i < yildiz} boy={15} />
          ))}
        </View>
      )}
    </Pressable>
  );
}

const hst = {
  ust: { position: 'absolute', left: 0, right: 0, top: 0, paddingHorizontal: 12, backgroundColor: 'rgba(255,255,255,0.92)', borderBottomWidth: 2, borderBottomColor: '#e6d2a8' },
  ustSatir: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 46 },
  geri: { backgroundColor: '#fff4dc', borderRadius: 18, paddingVertical: 7, paddingHorizontal: 14, borderWidth: 2, borderColor: '#e6c48a' },
  geriYazi: oy({ fontSize: 17, fontWeight: '900', color: '#5a2c0c' }),
  baslik: oy({ fontSize: 24, fontWeight: '900', color: '#5a2c0c' }),
  yildiz: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff4dc', borderRadius: 16, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 2, borderColor: '#e6c48a' },
  yildizYazi: oy({ fontSize: 17, fontWeight: '900', color: '#5a2c0c', marginLeft: 4 }),
  diyarAd: oy({ fontSize: 19, fontWeight: '900', color: '#5a2c0c' }),
  diyarAlt: oy({ fontSize: 13, fontWeight: '700', color: '#8f6b48' }),
  sec: { backgroundColor: '#2fae4f', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 14, borderBottomWidth: 3, borderBottomColor: '#1f7d38' },
  secYazi: oy({ fontSize: 16, fontWeight: '900', color: '#ffffff' }),
  diyarDugme: { backgroundColor: '#fff4dc', borderRadius: 22, paddingVertical: 12, paddingHorizontal: 20, borderWidth: 2, borderColor: '#e6c48a', borderBottomWidth: 4 },
  diyarDugmeKilitli: { backgroundColor: '#e8eef3', borderColor: '#c4d0da' },
  ustResim: { backgroundColor: 'transparent', borderBottomWidth: 0, paddingHorizontal: 12 },
  diyarDugmeResim: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 30 },
  diyarDugmeYaziResim: oy({ fontSize: 19, color: '#ffffff', textShadowColor: '#7a3a0c', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } }),
  diyarDugmeYazi: oy({ fontSize: 17, fontWeight: '900', color: '#5a2c0c' }),
  satirResim: { backgroundColor: '#fdf0d8', borderWidth: 3, borderColor: '#c88442', paddingLeft: 6 },
  satir: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, marginBottom: 6, borderRadius: 14, backgroundColor: '#f6f9fb', borderWidth: 2, borderColor: '#e3eaf0' },
  satirSecili: { borderColor: '#e8a317', backgroundColor: '#fff6dc' },
  satirAd: oy({ fontSize: 18, fontWeight: '900', color: '#5a2c0c' }),
  satirAlt: oy({ fontSize: 13, fontWeight: '700', color: '#8f6b48', marginTop: 2 }),
  satirYildiz: oy({ fontSize: 15, fontWeight: '900', color: '#5a2c0c', marginLeft: 4 }),
  tas: {
    backgroundColor: '#ff9a3d',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#ffffff',
    borderBottomWidth: 6,
    borderBottomColor: '#d4561c',
    shadowColor: '#2c5d7c',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  kilitli: { backgroundColor: '#dfe7ee', borderBottomColor: '#b9c6d2' },
  siradaki: { backgroundColor: '#ffcf1f', borderBottomColor: '#d49b00' },
  no: oy({ color: '#ffffff', fontWeight: '900', textShadowColor: 'rgba(0,0,0,0.25)', textShadowRadius: 2, textShadowOffset: { width: 0, height: 2 }, padding: 5, margin: -5 }),
  noZor: { color: '#ffffff', textShadowColor: '#3d1470', textShadowRadius: 0, textShadowOffset: { width: 0, height: 2 } },
  noResim: oy({ color: '#7a4510', fontWeight: '900', textShadowColor: 'rgba(255,255,255,0.8)', textShadowRadius: 2, textShadowOffset: { width: 0, height: 1 }, padding: 5, margin: -5 }),
  yakinda: oy({ fontSize: 15, fontWeight: '800', color: '#8f6b48' }),
};
