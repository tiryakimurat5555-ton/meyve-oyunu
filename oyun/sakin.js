// Sakin kip (pil, 23 Aralık 2026): 30 sn hiçbir şey yapılmazsa süs hareketleri (uçuşan yapraklar, nefes alan düğme, parıltılar) yumuşakça durur;
// ilk dokunuşta ya da oyundan gelen ilk seste sürer. Ekran okuyucuya özel DEĞİL, herkeste aynı. Oyunun kendi animasyonlarına karışmaz.
import { useEffect, useState } from 'react';
import { Animated, AppState } from 'react-native';

export const SAKIN_SURE = 30000;
let son = Date.now();
let sakin = false;
let zaman = null;
const dinleyenler = new Set();
const yay = () => dinleyenler.forEach((f) => f(sakin));
function bak() {
  const kalan = son + SAKIN_SURE - Date.now();
  if (kalan > 0) { zaman = setTimeout(bak, kalan + 50); return; }
  zaman = null;
  sakin = true;
  yay();
}
// Oyuncu bir şey yaptı: App'in kökündeki dokunma yakalayıcısı ve ses.js cal() çağırır (VoiceOver'ın etkinleştirmesi dokunma üretmez, ses üretir)
export function hareketVar() {
  son = Date.now();
  if (!zaman) zaman = setTimeout(bak, SAKIN_SURE);
  if (sakin) { sakin = false; yay(); }
}
export const sakinMi = () => sakin;
export function useSakin() {
  const [s, setS] = useState(sakin);
  useEffect(() => {
    setS(sakin);
    dinleyenler.add(setS);
    if (!zaman && !sakin) zaman = setTimeout(bak, SAKIN_SURE);
    return () => { dinleyenler.delete(setS); };
  }, []);
  return s;
}
// Oyuna her dönüşte artar: iPhone'da oyun arka plandan dönünce sürekli döngüler ölü kalabiliyordu (26 Aralık 2026 videosu: donmuş yaprak ve kelebek)
export function useDonusSayisi() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const d = AppState.addEventListener('change', (a) => a === 'active' && setN((x) => x + 1));
    return () => d && d.remove && d.remove();
  }, []);
  return n;
}
// Sakin kipte durup deger'e dönen, sonra yeniden başlayan döngü. kur(): Animated.loop döndürür
export function useSusDongu(v, kur, acik = true) {
  const s = useSakin();
  const donus = useDonusSayisi();
  useEffect(() => {
    if (!acik) { v.setValue(0); return undefined; }
    if (s) {
      Animated.timing(v, { toValue: 0, duration: 600, useNativeDriver: true }).start();
      return undefined;
    }
    const d = kur();
    d.start();
    return () => d.stop();
  }, [s, acik, donus]);
}
// Sürekli dönen değer (0→1): sakin kipte olduğu yerde durur, kaldığı yerden sürer
export function useDonus(v, sure, kolay) {
  useDonguDeger(v, sure, kolay, !useSakin());
}
// 0→1 dönen değer: acik değilse olduğu yerde durur; açılınca ve oyuna dönünce kaldığı yerden sürer
export function useDonguDeger(v, sure, kolay, acik) {
  const donus = useDonusSayisi();
  useEffect(() => {
    if (!acik) return undefined;
    let canli = true;
    let d = null;
    const dongu = () => {
      if (!canli) return;
      v.setValue(0);
      d = Animated.loop(Animated.timing(v, { toValue: 1, duration: sure, easing: kolay, useNativeDriver: true }));
      d.start();
    };
    let basladi = false;
    const basla = (x) => {
      if (!canli || basladi) return;
      basladi = true;
      if (x > 0.001 && x < 0.999) {
        d = Animated.timing(v, { toValue: 1, duration: sure * (1 - x), easing: kolay, useNativeDriver: true });
        d.start(({ finished }) => finished && dongu());
      } else dongu();
    };
    v.stopAnimation(basla); // şu anki yeri sorar
    const z = setTimeout(() => basla(0), 400); // yanıt gelmezse
    return () => {
      canli = false;
      clearTimeout(z);
      if (d) d.stop();
      else v.stopAnimation();
    };
  }, [acik, sure, donus]);
}
