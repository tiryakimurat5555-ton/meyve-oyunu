// Arkadaş daveti (20 Aralık 2026, Murat): oyuncunun kendi davet kodu ve bağlantısı; davet edilen 10. seviyeyi geçince
// ikisine de 2 saat sınırsız can (ödülü sunucu verir: prism-sunucu /davet/durum, /davet/bagla).
// Kod tanıma, oyun ilk kez açılınca: Android'de Play Store yönlendirmesi (referrer "davet=KOD", expo-application),
// iPhone'da davet sayfasının panoya kopyaladığı "PRISM-KOD" (expo-clipboard; iOS "Yapıştırmaya izin ver" sorar).
// Yerel modüller yoksa (eski mağaza derlemesi) kod tanıma atlanır, panelden elle girilebilir; çökmez.
import { Platform, Share } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { kurulumKimligi, SUNUCU_ADRES } from './sunucu';
import { dilKodu, t } from './dil';
import { destekYeni } from './destek';
import { resimPaylas } from './SonucResmi';

const KAYIT = 'meyve-davet-v1';
const ILK_KAYIT = 'meyve-davet-ilk-v1';
export const DAVET_SEVIYE = 10;
export const DAVET_DK = 120;
const WEB = Platform.OS === 'web' || typeof document !== 'undefined';
const KAPALI = (WEB && !globalThis.__denemeDavet) || process.env.EXPO_PUBLIC_DENEME === '1';

let durum = null; // { kod, adres, davetEdilen, kazanilan, bagli }
const dinleyiciler = new Set();
const bildir = () => dinleyiciler.forEach((f) => f(durum));

export function davetDinle(f) {
  dinleyiciler.add(f);
  f(durum);
  return () => dinleyiciler.delete(f);
}
export const davetDurumu = () => durum;

// Metinden davet kodu: "PRISM-ABC234", "davet=ABC234", "prismorchard://davet/ABC234", "https://prismorchard.com/d/ABC234" ya da yalnız "ABC234"
export function kodAyikla(s, yalinKabul = false) {
  if (typeof s !== 'string') return null;
  const m = /(?:PRISM-|davet=|davet\/|prismorchard\.com\/d\/)([A-HJ-NP-Z2-9]{6})\b/i.exec(s) || (yalinKabul ? /^\s*([A-HJ-NP-Z2-9]{6})\s*$/i.exec(s) : null);
  return m ? m[1].toUpperCase() : null;
}

async function bekleKimlik() {
  for (let i = 0; i < 40 && !kurulumKimligi(); i++) await new Promise((r) => setTimeout(r, 250));
  return kurulumKimligi();
}

async function istek(yol, govde) {
  if (WEB && globalThis.__denemeDavet) return globalThis.__denemeDavet(yol, govde);
  const i = await bekleKimlik();
  if (!i) throw new Error('kimlik');
  const kontrol = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const zaman = kontrol ? setTimeout(() => kontrol.abort(), 12000) : null;
  try {
    const r = await fetch(SUNUCU_ADRES + yol, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ i, p: Platform.OS, ...govde }),
      signal: kontrol ? kontrol.signal : undefined,
    });
    return await r.json();
  } finally {
    if (zaman) clearTimeout(zaman);
  }
}

export async function davetYukle() {
  if (KAPALI) return;
  try {
    const k = await AsyncStorage.getItem(KAYIT);
    if (k && !durum) {
      durum = JSON.parse(k);
      bildir();
    }
  } catch {}
}

// Sunucudan kod, sayılar ve bekleyen ödüller (ödüller sunucuda alındı işaretlenir: oyun hemen uygulamalı). Ödül listesi döner.
export async function davetYenile() {
  if (KAPALI) return [];
  try {
    const v = await istek('/davet/durum', {});
    if (!v || !v.tamam) return [];
    durum = { kod: v.kod, adres: v.adres, davetEdilen: v.davetEdilen || 0, kazanilan: v.kazanilan || 0, bagli: v.bagli || null };
    AsyncStorage.setItem(KAYIT, JSON.stringify(durum)).catch(() => {});
    bildir();
    destekYeni(v.destek); // okunmamış destek yanıtı
    return Array.isArray(v.oduller) ? v.oduller : [];
  } catch {
    return [];
  }
}

// Davet kodunu bu oyuncuya bağla. Döner: { tamam } ya da { hata: 'kod'|'zaten'|'kendi'|'eski'|'karsilikli'|'sinir'|'ag' }
export async function davetBagla(kod, acik) {
  if (KAPALI) return { hata: 'ag' };
  try {
    const v = await istek('/davet/bagla', { kod, acik });
    if (v && v.tamam) {
      durum = { ...(durum || {}), bagli: 'bekliyor' };
      AsyncStorage.setItem(KAYIT, JSON.stringify(durum)).catch(() => {});
      bildir();
      return { tamam: true };
    }
    return { hata: (v && v.hata) || 'ag' };
  } catch {
    return { hata: 'ag' };
  }
}

export function davetHataMetni(h) {
  return {
    kod: t('Bu davet kodu bulunamadı.'),
    zaten: t('Zaten bir davet koduna bağlısın.'),
    kendi: t('Kendi davet kodunu giremezsin.'),
    eski: t('Davet kodu yalnız 10. seviyeyi henüz geçmemiş yeni oyuncular içindir.'),
    karsilikli: t('Bu arkadaşını sen davet etmişsin; onun kodunu giremezsin.'),
    sinir: t('Bu davet kodu en çok davet sayısına ulaştı.'),
  }[h] || t('Bağlantı kurulamadı. İnternetini denetleyip yeniden dene.');
}

// Oyun ilk kez açılınca bir kez: mağaza yönlendirmesinden (Android) ya da panodan (iPhone) davet kodu.
// yeni = oyuncu henüz başlamadı (eski oyunculara güncellemeden sonra pano izni sorulmasın).
export async function ilkAcilisKodu(yeni) {
  if (KAPALI || WEB) return null;
  try {
    if (await AsyncStorage.getItem(ILK_KAYIT)) return null;
    await AsyncStorage.setItem(ILK_KAYIT, '1');
    if (!yeni) return null;
    if (Platform.OS === 'android') {
      const A = requireOptionalNativeModule('ExpoApplication');
      if (!A || !A.getInstallReferrerAsync) return null;
      return kodAyikla(await A.getInstallReferrerAsync());
    }
    if (Platform.OS === 'ios') {
      const P = requireOptionalNativeModule('ExpoClipboard');
      if (!P || !P.getStringAsync) return null;
      if (P.hasStringAsync && !(await P.hasStringAsync())) return null;
      return kodAyikla(await P.getStringAsync({}));
    }
  } catch {}
  return null;
}

export async function davetPaylas() {
  const d = durum;
  if (!d || !d.kod) return false;
  const mesaj = t("Prism Orchard'a davetlisin! 🍓\n\nKristal meyvelerle dolu bu eşleştirme oyununda 12.800 seviye seni bekliyor.\n\n🎁 Davet ödülü: 10. seviyeyi geçtiğinde ikimiz de 2 saat sınırsız can kazanıyoruz.\n\nİndir: {adres}\nDavet kodu: {kod}", { adres: baglanti(d), kod: d.kod });
  return paylas(mesaj);
}
// Bağlantının önizlemesi (WhatsApp vb.) paylaşanın dilinde çıksın
const baglanti = (d) => `${d.adres}?l=${dilKodu()}`;
async function paylas(mesaj) {
  try {
    const r = await Share.share(Platform.OS === 'ios' ? { message: mesaj } : { message: mesaj, title: 'Prism Orchard' });
    return !!r && r.action === Share.sharedAction;
  } catch {
    return false;
  }
}
export const sayiYaz = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, { en: ',', fr: '\u202f' }[dilKodu()] || '.');
// Seviye sonucu (24 Aralık 2026, Murat): puan ve yıldızlar + davet bağlantısı; kod henüz alınamadıysa bağlantısız gider
export async function sonucPaylas({ no, yildiz, puan, rekor }, uri = null) {
  const d = durum && durum.kod ? durum : null;
  const satirlar = [
    t("Prism Orchard'da {seviye}. seviyeyi tamamladım! 🍓", { seviye: sayiYaz(no) }),
    `${'⭐'.repeat(yildiz)}\n` + (rekor ? t('🏆 Yeni rekorum: {puan} puan', { puan: sayiYaz(puan) }) : t('🏆 Puanım: {puan}', { puan: sayiYaz(puan) })),
    t('Skorumu geçebilir misin? Kristal meyvelerle dolu 12.800 seviye seni bekliyor.'),
  ];
  if (d) satirlar.push(t('🎁 Davetimle katıl: 10. seviyeyi geçtiğinde ikimiz de 2 saat sınırsız can kazanıyoruz.'), t('İndir: {adres}\nDavet kodu: {kod}', { adres: baglanti(d), kod: d.kod }));
  const mesaj = satirlar.join('\n\n');
  if (uri) {
    try {
      await resimPaylas(uri, mesaj);
      return true;
    } catch {} // resim gönderilemezse yazı gitsin
  }
  return paylas(mesaj);
}
