// Expo modullerinin deneme taklitleri
import React, { useEffect, useRef } from 'react';

export function LinearGradient(p) {
  const renk = (p.colors || []).join(', ');
  const st = Array.isArray(p.style) ? Object.assign({}, ...p.style.filter(Boolean)) : p.style || {};
  const o = { display: 'flex', flexDirection: 'column', position: 'relative', boxSizing: 'border-box', background: `linear-gradient(135deg, ${renk})` };
  for (const [k, v] of Object.entries(st)) {
    if (k === 'paddingVertical') o.paddingTop = o.paddingBottom = v;
    else if (k === 'paddingHorizontal') o.paddingLeft = o.paddingRight = v;
    else if (k === 'flex' && typeof v === 'number') o.flex = `${v} ${v} 0%`;
    else o[k] = v;
  }
  if (o.borderWidth) o.borderStyle = 'solid';
  return <div style={o}>{p.children}</div>;
}

window.__sesler = [];
export function setAudioModeAsyncX() {}
export function createAudioPlayer(kaynak) {
  return {
    loop: false,
    volume: 1,
    play() {
      window.__sesler.push(typeof kaynak === 'string' ? kaynak.replace(/^.*\//, '').replace('.mp3', '') : kaynak && kaynak.ad);
    },
    pause() {},
    seekTo() { return new Promise((r) => setTimeout(r, 5)); },
    release() {},
    remove() {},
    setPlaybackRate() {},
    addListener() { return { remove() {} }; },
    playing: false,
    duration: 1,
  };
}
export async function setAudioModeAsync() {}
export async function setIsAudioActiveAsync() {}

export function impactAsync() {}
export const selectionAsync = async () => {};
export function notificationAsync() {}
export const ImpactFeedbackStyle = { Light: 'l', Medium: 'm', Heavy: 'h' };
export const NotificationFeedbackType = { Error: 'e', Success: 's' };

export function StatusBar() {
  return null;
}

export function SafeAreaProvider(p) {
  return <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>{p.children}</div>;
}
// iPhone'daki gibi kenar boşlukları (çentik ve alt çubuk)
export const useSafeAreaInsets = () => (window.innerHeight < 700 ? { top: 20, bottom: 0, left: 0, right: 0 } : { top: 47, bottom: 34, left: 0, right: 0 });
export function SafeAreaView(p) {
  return <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 0%', overflow: 'auto' }}>{p.children}</div>;
}

const AsyncStorage = {
  getItem: async (k) => localStorage.getItem(k),
  setItem: async (k, v) => localStorage.setItem(k, v),
  removeItem: async (k) => localStorage.removeItem(k),
  multiRemove: async (l) => l.forEach((k) => localStorage.removeItem(k)),
};
export default AsyncStorage;

// expo-gl: tarayıcıdaki gerçek WebGL tuvali
export function GLView(p) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    c.width = c.clientWidth;
    c.height = c.clientHeight;
    const gl = c.getContext('webgl2');
    if (!gl) return;
    gl.endFrameEXP = () => {};
    p.onContextCreate && p.onContextCreate(gl);
  }, []);
  return <canvas ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} />;
}

// expo-speech: söylenenler pencereye yazılır
window.__konusmalar = [];
window.__konusmaDil = [];
export function speak(metin, o) {
  window.__konusmalar.push(metin);
  window.__konusmaDil.push(o && o.language);
  // window.__konusmaTakil: bazı Android motorları gibi 'bitti' haberi hiç gelmez
  if (!window.__konusmaTakil) setTimeout(() => o && o.onDone && o.onDone(), Math.min(1500, 200 + metin.length * 10));
}
export function stop() {}
export async function getAvailableVoicesAsync() {
  // window.__konusmaSesleri ile değiştirilebilir (ör. Türkçe sesi olmayan Android telefon)
  return window.__konusmaSesleri || [{ identifier: 'tr-deneme', language: 'tr-TR', quality: 'Default' }];
}
// expo-keep-awake ve expo-navigation-bar: çağrılar pencereye yazılır
window.__uyanik = [];
export async function activateKeepAwakeAsync(t) {
  window.__uyanik.push('ac:' + t);
}
export function deactivateKeepAwake(t) {
  window.__uyanik.push('kapat:' + t);
}
window.__gezinme = [];
export async function setVisibilityAsync(v) {
  window.__gezinme.push(v);
}

// expo-screen-orientation
export const OrientationLock = { LANDSCAPE: 'yatay', PORTRAIT_UP: 'dikey' };
export async function lockAsync() {}

export function useFonts() { return [true, null]; }
export const isEnabled = false; export const createdAt = null; export const isEmbeddedLaunch = true; export async function checkForUpdateAsync() { return {}; } export async function fetchUpdateAsync() { return {}; } export async function reloadAsync() {}
// Bulut kaydı (hesap.js) taklitleri: globalThis.__denemeHesap varsa yerel modüller "var" sayılır
export function requireOptionalNativeModule(ad) { if (globalThis.__denemeYerel && globalThis.__denemeYerel[ad]) return globalThis.__denemeYerel[ad]; return globalThis.__denemeHesap ? {} : null; }
export const AppleAuthenticationButtonType = { CONTINUE: 'devam' };
export const AppleAuthenticationButtonStyle = { BLACK: 'siyah' };
export const AppleAuthenticationScope = { EMAIL: 1 };
export function AppleAuthenticationButton(p) {
  const React = require('react');
  return React.createElement('div', { role: 'button', 'aria-label': 'Apple ile devam et', onClick: p.onPress,
    style: { width: p.style.width, height: p.style.height, borderRadius: p.cornerRadius, background: '#000', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, fontWeight: 600 } }, '\uF8FF Apple ile devam et');
}
export async function signInAsync() { throw Object.assign(new Error('iptal'), { code: 'ERR_REQUEST_CANCELED' }); }
export function useIdTokenAuthRequest() { return [{}, null, () => {}]; }
export function maybeCompleteAuthSession() {}
