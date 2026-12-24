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
