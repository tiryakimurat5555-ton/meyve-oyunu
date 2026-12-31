// Prism Orchard sunucusu (16 Aralık 2026): seviye istatistikleri ve hata günlüğü.
// Oyuncu yalnızca telefonda üretilen rastgele bir kimlikle tanınır; ad, e-posta, konum gönderilmez.
// Olaylar sıraya yazılır (telefonda da saklanır), toplu gönderilir; bağlantı yoksa sonra yeniden denenir.
// Olay türleri: a açılış (n = açık seviye), b başladı, k kazandı (k kalan hamle, y yıldız, e ek hamle, g güçlendirici),
// y kaybetti (r neden), c ortada çıktı.
import { AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Updates from 'expo-updates';
import UYGULAMA from '../app.json';

// Kendi alan adı (25 Aralık 2026); eski workers.dev adresi eski sürümler için açık kalır
const ADRES = 'https://prismorchard.com';
const KIMLIK_KAYIT = 'meyve-kimlik-v1';
const KUYRUK_KAYIT = 'meyve-kuyruk-v1';
const KUYRUK_SINIRI = 300;
const PARTI = 50;
const ARALIK = 30000;
const HATA_OTURUM_SINIRI = 10;

// Tarayıcı denemesinde (araclar/web-deneme) hiçbir şey gönderilmez
const KAPALI = Platform.OS === 'web' || typeof document !== 'undefined' || process.env.EXPO_PUBLIC_DENEME === '1';
let kimlik = null;
let kuyruk = [];
let gonderiliyor = false;
let kuruldu = false;
let hataSayisi = 0;
const gorulenHata = new Set();

function surum() {
  const u = Updates.updateId ? String(Updates.updateId).slice(0, 8) : 'gomulu';
  return `${(UYGULAMA.expo && UYGULAMA.expo.version) || '?'}/${u}`;
}

function yeniKimlik() {
  let s = '';
  for (let i = 0; i < 32; i++) s += Math.floor(Math.random() * 16).toString(16);
  return s;
}

function kuyruguSakla() {
  AsyncStorage.setItem(KUYRUK_KAYIT, JSON.stringify(kuyruk)).catch(() => {});
}

async function istek(yol, govde) {
  const kontrol = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const zaman = kontrol ? setTimeout(() => kontrol.abort(), 12000) : null;
  try {
    const r = await fetch(ADRES + yol, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(govde),
      signal: kontrol ? kontrol.signal : undefined,
    });
    return r.ok;
  } catch {
    return false;
  } finally {
    if (zaman) clearTimeout(zaman);
  }
}

export async function gonder() {
  if (KAPALI || !kimlik || gonderiliyor || !kuyruk.length) return;
  gonderiliyor = true;
  try {
    while (kuyruk.length) {
      const parti = kuyruk.slice(0, PARTI);
      const tamam = await istek('/olay', { i: kimlik, p: Platform.OS, v: surum(), o: parti });
      if (!tamam) break;
      kuyruk = kuyruk.slice(parti.length);
      kuyruguSakla();
    }
  } finally {
    gonderiliyor = false;
  }
}

// Uygulama açılınca bir kez: kimlik ve bekleyen olaylar yüklenir, düzenli gönderim başlar
export async function sunucuKur() {
  if (KAPALI || kuruldu) return;
  kuruldu = true;
  try {
    kimlik = await AsyncStorage.getItem(KIMLIK_KAYIT);
    if (!kimlik || !/^[a-f0-9]{16,40}$/.test(kimlik)) {
      kimlik = yeniKimlik();
      await AsyncStorage.setItem(KIMLIK_KAYIT, kimlik);
    }
    const eski = await AsyncStorage.getItem(KUYRUK_KAYIT);
    if (eski) kuyruk = [...JSON.parse(eski), ...kuyruk].slice(-KUYRUK_SINIRI);
  } catch {
    if (!kimlik) kimlik = yeniKimlik();
  }
  setInterval(gonder, ARALIK);
  AppState.addEventListener('change', (d) => {
    if (d !== 'active') gonder();
  });
  gonder();
}

// Kurulum kimliği (bulut kaydı bağlanırken de gönderilir); henüz yüklenmediyse null
export const kurulumKimligi = () => kimlik;
export const SUNUCU_ADRES = ADRES;
export const surumBilgisi = surum;

// Olay ekle; seviye sonu olayları hemen gönderilir
export function olay(o, hemen = false) {
  if (KAPALI) return;
  kuyruk.push(o);
  if (kuyruk.length > KUYRUK_SINIRI) kuyruk = kuyruk.slice(-KUYRUK_SINIRI);
  kuyruguSakla();
  if (hemen) gonder();
}

// Hata günlüğü: oturumda aynı hata bir kez, en çok 10 hata
export function hataBildir(hata) {
  if (KAPALI) return;
  try {
    const mesaj = String((hata && (hata.message || hata)) || 'bilinmeyen').slice(0, 300);
    const yigin = String((hata && hata.stack) || '').split('\n').slice(0, 8).join('\n').slice(0, 800);
    const anahtar = mesaj + '|' + yigin.split('\n')[0];
    if (gorulenHata.has(anahtar) || hataSayisi >= HATA_OTURUM_SINIRI) return;
    gorulenHata.add(anahtar);
    hataSayisi++;
    const yolla = () => istek('/hata', { i: kimlik, p: Platform.OS, v: surum(), m: mesaj, y: yigin });
    if (kimlik) yolla();
    else setTimeout(() => kimlik && yolla(), 3000);
  } catch {}
}

// Yakalanmayan hataları da günlüğe yazar (eski işleyici yine çalışır)
export function hataYakalayiciKur() {
  if (KAPALI) return;
  const EU = globalThis.ErrorUtils;
  if (!EU || !EU.getGlobalHandler) return;
  const eski = EU.getGlobalHandler();
  EU.setGlobalHandler((e, olumcul) => {
    hataBildir(e);
    if (eski) eski(e, olumcul);
  });
}
