// Sakin kip (pil, 23 Aralık 2026): 30 sn hiçbir şey yapılmazsa süs hareketleri (uçuşan yapraklar, nefes alan düğme, parıltılar) yumuşakça durur;
// ilk dokunuşta ya da oyundan gelen ilk seste sürer. Ekran okuyucuya özel DEĞİL, herkeste aynı. Oyunun kendi animasyonlarına karışmaz.
import { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';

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
// Sakin kipte durup deger'e dönen, sonra yeniden başlayan döngü. kur(): Animated.loop döndürür
export function useSusDongu(v, kur, acik = true) {
  const s = useSakin();
  useEffect(() => {
    if (!acik) { v.setValue(0); return undefined; }
    if (s) {
      Animated.timing(v, { toValue: 0, duration: 600, useNativeDriver: true }).start();
      return undefined;
    }
    const d = kur();
    d.start();
    return () => d.stop();
  }, [s, acik]);
}
// Sürekli dönen değer (0→1): sakin kipte olduğu yerde durur, kaldığı yerden sürer
export function useDonus(v, sure, kolay) {
  const s = useSakin();
  const kalan = useRef(0);
  useEffect(() => {
    if (s) return undefined;
    let canli = true;
    let d = null;
    const dongu = () => {
      if (!canli) return;
      v.setValue(0);
      d = Animated.loop(Animated.timing(v, { toValue: 1, duration: sure, easing: kolay, useNativeDriver: true }));
      d.start();
    };
    if (kalan.current > 0.001 && kalan.current < 0.999) {
      d = Animated.timing(v, { toValue: 1, duration: sure * (1 - kalan.current), easing: kolay, useNativeDriver: true });
      d.start(({ finished }) => finished && dongu());
    } else dongu();
    return () => {
      canli = false;
      v.stopAnimation((x) => { kalan.current = x; });
      if (d) d.stop();
    };
  }, [s]);
}
