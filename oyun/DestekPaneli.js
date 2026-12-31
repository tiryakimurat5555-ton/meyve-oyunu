// Destek kartı (31 Aralık 2026, Murat): konuşma (oyuncunun yazdıkları sağda, yanıtlar solda), yazma alanı, Gönder.
// Murat'ın yanıtı burada görünür. Mesajlar silinebilir (onaylı).
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { Text, TextInput } from './Yazi';
import { yetimsiz, GirisKart, st, oy, SekerDugme, okuyucuOdak } from './gorsel';
import { cal } from './ses';
import { dilKodu, t } from './dil';
import { DESTEK_EN_COK, destekGonder, destekHataMetni, destekListe, destekSil, destekTaslak, destekTaslakYaz, yeniAnahtar } from './destek';

const duyur = (m) => {
  try {
    AccessibilityInfo.announceForAccessibility(m);
  } catch {}
};

function zamanYazi(z) {
  const d = new Date(z);
  try {
    return d.toLocaleDateString(dilKodu(), { day: 'numeric', month: 'long' });
  } catch {
    return `${d.getDate()}.${d.getMonth() + 1}`;
  }
}

export function DestekPaneli({ acik, kapat }) {
  const [mesajlar, setMesajlar] = useState(null);
  const [metin, setMetin] = useState(destekTaslak());
  const [mesgul, setMesgul] = useState(false);
  const [hata, setHata] = useState('');
  const [gitti, setGitti] = useState(false);
  const [silOnay, setSilOnay] = useState(false);
  const anahtar = useRef(yeniAnahtar());
  const liste = useRef(null);
  const gittiYazi = useRef(null);
  const { height: EY } = useWindowDimensions();
  const sik = EY < 700;

  const yukle = async () => {
    setHata('');
    setMesajlar(null);
    const v = await destekListe();
    if (v && v.tamam) setMesajlar(v.mesajlar || []);
    else {
      setMesajlar([]);
      setHata(destekHataMetni(v && v.hata));
    }
  };
  useEffect(() => {
    yukle();
  }, []);

  const hataVer = (h) => {
    const m = destekHataMetni(h);
    setHata(m);
    cal('gecersiz');
    duyur(m);
  };
  const gonder = async () => {
    if (mesgul) return;
    if (metin.trim().length < 2) return hataVer('bos');
    setMesgul(true);
    setHata('');
    // Yeniden denemede aynı anahtar gider: sunucu aynı mesajı iki kez yazmaz
    const v = await destekGonder(metin.trim(), anahtar.current, acik);
    setMesgul(false);
    if (!v || !v.tamam) return hataVer(v && v.hata);
    anahtar.current = yeniAnahtar();
    setMetin('');
    destekTaslakYaz('');
    setMesajlar(v.mesajlar || []);
    setGitti(true);
    cal('yildiz_2');
    okuyucuOdak(() => gittiYazi.current, 500);
  };
  const sil = async () => {
    setMesgul(true);
    const v = await destekSil();
    setMesgul(false);
    setSilOnay(false);
    if (!v || !v.tamam) return hataVer(v && v.hata);
    setMesajlar([]);
    setGitti(false);
    cal('dugme_geri');
    duyur(t('Mesajların silindi.'));
  };

  if (silOnay)
    return (
      <View style={st.perde} accessibilityViewIsModal>
        <GirisKart key="sil" baslik={t('Mesajları sil')}>
          <Text style={dst.metin}>{yetimsiz(t('Yazdıkların ve gelen yanıtlar silinecek. Geri alınamaz.'))}</Text>
          {mesgul && <ActivityIndicator color="#8a5a2a" style={{ marginTop: 10 }} accessibilityLabel={t('Bekleniyor')} />}
          <SekerDugme etiket={t('Vazgeç (silme)')} yazi={t('Vazgeç (silme)')} onPress={() => { cal('dugme_geri'); setSilOnay(false); }} />
          <SekerDugme tur="tahta" etiket={t('Mesajları sil')} yazi={t('Mesajları sil')} onPress={sil} />
        </GirisKart>
      </View>
    );

  const varMi = !!(mesajlar && mesajlar.length);
  return (
    <View style={st.perde} accessibilityViewIsModal>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ alignSelf: 'stretch', flex: 1 }}>
        <ScrollView style={{ alignSelf: 'stretch', flex: 1 }} contentContainerStyle={{ flexGrow: 1, flexShrink: 0, justifyContent: 'center', alignItems: 'center', paddingVertical: 12 }} keyboardShouldPersistTaps="handled">
          <GirisKart key="yaz" baslik={t('Destek')}>
            {mesajlar === null ? (
              <ActivityIndicator color="#8a5a2a" style={{ marginVertical: 24 }} accessibilityLabel={t('Bekleniyor')} />
            ) : varMi ? (
              <ScrollView ref={liste} nestedScrollEnabled style={[dst.liste, { maxHeight: sik ? 170 : 250 }]} contentContainerStyle={{ padding: 8 }} onContentSizeChange={() => liste.current && liste.current.scrollToEnd({ animated: false })}>
                {mesajlar.map((m) => (
                  <View key={m.no} accessible accessibilityLabel={`${m.yon ? t('Yanıt') : t('Sen')}, ${zamanYazi(m.zaman)}. ${m.metin}`} style={[dst.balon, m.yon ? dst.yanit : dst.ben]}>
                    <Text style={dst.kim}>{`${m.yon ? t('Yanıt') : t('Sen')} · ${zamanYazi(m.zaman)}`}</Text>
                    <Text style={dst.mesaj}>{m.metin}</Text>
                  </View>
                ))}
              </ScrollView>
            ) : (
              <Text style={dst.metin}>{yetimsiz(t('Bir sorun mu yaşadın, bir önerin mi var? Bize yaz, yanıtımız burada görünür.'))}</Text>
            )}
            {gitti && (
              <View ref={gittiYazi} accessible accessibilityLabel={t('Mesajın gönderildi. Yanıt gelince burada görürsün.')}>
                <Text style={dst.bilgi}>{yetimsiz(t('Mesajın gönderildi. Yanıt gelince burada görürsün.'))}</Text>
              </View>
            )}
            <TextInput
              value={metin}
              onChangeText={(v) => { setMetin(v); destekTaslakYaz(v); if (gitti && v) setGitti(false); }}
              placeholder={t('Mesajını yaz')}
              placeholderTextColor="#a07f58"
              accessibilityLabel={t('Mesajın')}
              multiline
              maxLength={DESTEK_EN_COK}
              textAlignVertical="top"
              style={[dst.giris, { height: sik ? 84 : 110 }]}
            />
            <Text style={[st.kartAlt, { textAlign: 'center' }]}>{yetimsiz(t('Adını, telefonunu ya da şifreni yazma.'))}</Text>
            {!!hata && <Text style={st.kartUyari}>{hata}</Text>}
            {mesgul ? <ActivityIndicator color="#8a5a2a" style={{ marginVertical: 20 }} accessibilityLabel={t('Bekleniyor')} /> : <SekerDugme etiket={t('Mesajı gönder')} yazi={t('Gönder')} onPress={gonder} />}
            <SekerDugme tur="tahta" etiket={t('Kapat')} yazi={t('Kapat')} onPress={kapat} />
            {varMi && (
              <Pressable accessibilityRole="button" accessibilityLabel={t('Mesajları sil')} onPress={() => { cal('dugme'); setSilOnay(true); }} hitSlop={8} style={{ marginTop: 10, padding: 4 }}>
                <Text style={dst.bag}>{t('Mesajları sil')}</Text>
              </Pressable>
            )}
          </GirisKart>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const dst = {
  metin: oy({ marginTop: 12, fontSize: 17, color: '#5a2c0c', textAlign: 'center', lineHeight: 24, maxWidth: 300 }),
  liste: { alignSelf: 'stretch', marginTop: 20, borderRadius: 18, backgroundColor: 'rgba(160,110,60,0.10)', borderWidth: 1.5, borderColor: 'rgba(150,95,40,0.25)' },
  balon: { maxWidth: '88%', marginVertical: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, borderWidth: 1.5 },
  ben: { alignSelf: 'flex-end', backgroundColor: '#fffaf0', borderColor: '#dcb583' },
  yanit: { alignSelf: 'flex-start', backgroundColor: '#ffe3ec', borderColor: '#e59ab4' },
  kim: oy({ fontSize: 13, color: '#8f6b48' }),
  mesaj: { fontSize: 16, lineHeight: 21, fontWeight: '600', color: '#5a2c0c', marginTop: 2 },
  bilgi: oy({ marginTop: 10, fontSize: 15, color: '#2f7a1f', textAlign: 'center', maxWidth: 290 }),
  giris: { alignSelf: 'stretch', marginTop: 12, marginBottom: 6, borderRadius: 14, borderWidth: 3, borderColor: '#c88442', backgroundColor: '#fffaf0', paddingHorizontal: 12, paddingTop: 10, paddingBottom: 10, fontSize: 17, lineHeight: 22, fontWeight: '600', color: '#5a2c0c' },
  bag: oy({ fontSize: 15, color: '#8a4a1a', textDecorationLine: 'underline' }),
};
