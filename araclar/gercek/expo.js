// Expo taklitleri: ortak olanlar eski dosyadan, görünen parçalar gerçek yerleşimle
import React from 'react';
import AsyncStorage from '../web-deneme/expo-taklit.js';
import { View, Text } from './rn.js';
export * from '../web-deneme/expo-taklit.js';
export default AsyncStorage;
export function SafeAreaProvider(p) { return <View style={{ flex: 1 }}>{p.children}</View>; }
// Cihazın kenar boşlukları: window.__kenar = [üst, alt] (kos.cjs cihaz listesinden verir)
export const useSafeAreaInsets = () => { const [t, b] = window.__kenar || [47, 34]; return { top: t, bottom: b, left: 0, right: 0 }; };
export function AppleAuthenticationButton(p) {
  return <View accessibilityLabel="Apple ile devam et" style={[p.style, { backgroundColor: '#000', borderRadius: p.cornerRadius, alignItems: 'center', justifyContent: 'center' }]}><Text style={{ color: '#fff', fontSize: 19, fontWeight: '600' }}>Apple ile devam et</Text></View>;
}
// Tanıtım videosu çekiminde (window.__ses dizisi) çalınan sesler oyunun saatiyle yazılır
export const createAudioPlayer = (k) => { const p = { volume: 1, playing: false, loop: false, hiz: 1, play() { if (window.__ses && k && k.ses && !p.loop) window.__ses.push([performance.now(), k.ses, p.volume, p.hiz]); }, pause() {}, remove() {}, setPlaybackRate(h) { p.hiz = h; }, seekTo() {} }; return p; };
