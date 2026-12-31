// Oyun içi destek mesajları (31 Aralık 2026, Murat): oyuncu Ayarlar > Destek'ten yazar, Murat panelden yanıtlar (prism-sunucu src/destek.js).
// Oyuncu yalnız kurulum kimliğiyle tanınır. Okunmamış yanıt sayısı davet durumuyla birlikte gelir (davetYenile → destekYeni).
import { Platform } from 'react-native';
import { kurulumKimligi, surumBilgisi, SUNUCU_ADRES } from './sunucu';
import { dilKodu, t } from './dil';

const WEB = Platform.OS === 'web' || typeof document !== 'undefined';
export const DESTEK_EN_COK = 1000;
let yeni = 0;
let taslak = ''; // kart kapanıp açılınca yazılan kaybolmasın
const dinleyiciler = new Set();
export function destekDinle(f) {
  dinleyiciler.add(f);
  f(yeni);
  return () => dinleyiciler.delete(f);
}
export function destekYeni(n) {
  const v = Number(n) > 0 ? Number(n) : 0;
  if (v === yeni) return;
  yeni = v;
  dinleyiciler.forEach((f) => f(yeni));
}
export const destekTaslak = () => taslak;
export const destekTaslakYaz = (v) => { taslak = v; };

async function istek(yol, govde) {
  if (WEB) return globalThis.__denemeDestek ? globalThis.__denemeDestek(yol, govde) : { hata: 'ag' };
  const i = kurulumKimligi();
  if (!i) return { hata: 'ag' };
  const kontrol = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const zaman = kontrol ? setTimeout(() => kontrol.abort(), 15000) : null;
  try {
    const r = await fetch(SUNUCU_ADRES + yol, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ i, p: Platform.OS, v: surumBilgisi(), ...govde }),
      signal: kontrol ? kontrol.signal : undefined,
    });
    return await r.json();
  } catch {
    return { hata: 'ag' };
  } finally {
    if (zaman) clearTimeout(zaman);
  }
}

// Hepsi { mesajlar: [{ no, yon: 0 oyuncu | 1 yanıt, metin, zaman }] } ya da { hata } döner
export async function destekListe() {
  const v = await istek('/destek/liste', {});
  if (v && v.tamam) destekYeni(0);
  return v;
}
export const destekGonder = (metin, k, acik) => istek('/destek/gonder', { m: metin, k, d: dilKodu(), n: acik });
export const destekSil = () => istek('/destek/sil', {});
export const yeniAnahtar = () => Array.from({ length: 16 }, () => Math.floor(Math.random() * 36).toString(36)).join('');

export function destekHataMetni(h) {
  if (h === 'cok') return t('Çok fazla mesaj gönderdin. Biraz sonra yeniden dene.');
  if (h === 'bos') return t('Önce mesajını yaz.');
  return t('Bağlantı kurulamadı. İnternetini denetleyip yeniden dene.');
}
