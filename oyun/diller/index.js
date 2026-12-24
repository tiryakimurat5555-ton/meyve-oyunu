// Sözlüklerin birleşimi. Her parça dosyası { 'Türkçe anahtar': [en, es, pt, de, fr] } biçiminde;
// bir öğe dizi olabilir: [tekil, çoğul] (yalnız {n} içeren anahtarlarda). tr.js yalnız Türkçe sıra düzeltmeleri.
import arayuz from './arayuz';
import oyun from './oyun';
import nesne from './nesne';
import hedef from './hedef';
import tanitim1 from './tanitim1';
import tanitim2 from './tanitim2';
import tanitim3 from './tanitim3';
import kisa from './kisa';
import bolum from './bolum';

export const KODLAR = ['en', 'es', 'pt', 'de', 'fr'];
const S = { en: {}, es: {}, pt: {}, de: {}, fr: {} };
for (const parca of [arayuz, oyun, nesne, hedef, tanitim1, tanitim2, tanitim3, kisa, bolum])
  for (const [k, v] of Object.entries(parca)) KODLAR.forEach((d, i) => { if (v[i] != null) S[d][k] = v[i]; });
export default S;
