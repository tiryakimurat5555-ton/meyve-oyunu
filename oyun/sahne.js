// Canlı bahçe sahnesi (tamamen kodla): renk geçişli gökyüzü, gülen güneş, süzülen bulutlar,
// tepeler, ağaçlar, çiçekler ve bölüme göre uçuşan taç yaprakları / kelebekler / sonbahar yaprakları.
// Resimli arka planlar gelince gökyüzü ve tepeler resimle değişir; hareketli katmanlar üstte kalır.
// Hepsi süs: dokunmayı geçirir ve VoiceOver'dan gizlidir. "Hareketi azalt" açıksa sahne durgun kalır.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Image, View } from 'react-native';

// Resimli bölüm arka planları (16 Aralık 2026: 32 temel sahnenin hepsi; türetilen sahneler (tret) tabanının resmini kullanır). Resim varsa gök, güneş, bulut ve tepeler çizilmez;
// uçuşan taç yaprakları / kelebekler resmin üstünde kalır.
// Bölüm sahnesinin resmi (türetilen sahnede tabanınki); diyar seçme küçük resmi de kullanır
export function sahneResmi(bolum) {
  const renk = RENKLER[bolum] || RENKLER[0];
  return ARKA_RESIM[bolum] || (renk.taban != null ? ARKA_RESIM[renk.taban] : null) || ARKA_RESIM[0];
}
// Küçük resim (Diyar seç listesi): büyük arka planı 54 px'e küçültmek Android'de geç yükleniyordu
export function sahneKucuk(bolum) {
  const renk = RENKLER[bolum] || RENKLER[0];
  return KUCUK_RESIM[bolum] || (renk.taban != null ? KUCUK_RESIM[renk.taban] : null) || KUCUK_RESIM[0];
}
const KUCUK_RESIM = {
  0: require('../assets/sahne/kucuk/k01.jpg'),
  1: require('../assets/sahne/kucuk/k02.jpg'),
  2: require('../assets/sahne/kucuk/k03.jpg'),
  3: require('../assets/sahne/kucuk/k04.jpg'),
  4: require('../assets/sahne/kucuk/k05.jpg'),
  5: require('../assets/sahne/kucuk/k06.jpg'),
  6: require('../assets/sahne/kucuk/k07.jpg'),
  7: require('../assets/sahne/kucuk/k08.jpg'),
  8: require('../assets/sahne/kucuk/k09.jpg'),
  9: require('../assets/sahne/kucuk/k10.jpg'),
  10: require('../assets/sahne/kucuk/k11.jpg'),
  11: require('../assets/sahne/kucuk/k12.jpg'),
  12: require('../assets/sahne/kucuk/k13.jpg'),
  13: require('../assets/sahne/kucuk/k14.jpg'),
  14: require('../assets/sahne/kucuk/k15.jpg'),
  15: require('../assets/sahne/kucuk/k16.jpg'),
  16: require('../assets/sahne/kucuk/k17.jpg'),
  17: require('../assets/sahne/kucuk/k18.jpg'),
  18: require('../assets/sahne/kucuk/k19.jpg'),
  19: require('../assets/sahne/kucuk/k20.jpg'),
  20: require('../assets/sahne/kucuk/k21.jpg'),
  21: require('../assets/sahne/kucuk/k22.jpg'),
  22: require('../assets/sahne/kucuk/k23.jpg'),
  23: require('../assets/sahne/kucuk/k24.jpg'),
  24: require('../assets/sahne/kucuk/k25.jpg'),
  25: require('../assets/sahne/kucuk/k26.jpg'),
  26: require('../assets/sahne/kucuk/k27.jpg'),
  27: require('../assets/sahne/kucuk/k28.jpg'),
  28: require('../assets/sahne/kucuk/k29.jpg'),
  29: require('../assets/sahne/kucuk/k30.jpg'),
  30: require('../assets/sahne/kucuk/k31.jpg'),
  31: require('../assets/sahne/kucuk/k32.jpg'),
};
const ARKA_RESIM = {
  0: require('../assets/sahne/bolum01.jpg'),
  1: require('../assets/sahne/bolum02.jpg'),
  2: require('../assets/sahne/bolum03.jpg'),
  3: require('../assets/sahne/bolum04.jpg'),
  4: require('../assets/sahne/bolum05.jpg'),
  5: require('../assets/sahne/bolum06.jpg'),
  6: require('../assets/sahne/bolum07.jpg'),
  7: require('../assets/sahne/bolum08.jpg'),
  8: require('../assets/sahne/bolum09.jpg'),
  9: require('../assets/sahne/bolum10.jpg'),
  10: require('../assets/sahne/bolum11.jpg'),
  11: require('../assets/sahne/bolum12.jpg'),
  12: require('../assets/sahne/bolum13.jpg'),
  13: require('../assets/sahne/bolum14.jpg'),
  14: require('../assets/sahne/bolum15.jpg'),
  15: require('../assets/sahne/bolum16.jpg'),
  16: require('../assets/sahne/bolum17.jpg'),
  17: require('../assets/sahne/bolum18.jpg'),
  18: require('../assets/sahne/bolum19.jpg'),
  19: require('../assets/sahne/bolum20.jpg'),
  20: require('../assets/sahne/bolum21.jpg'),
  21: require('../assets/sahne/bolum22.jpg'),
  22: require('../assets/sahne/bolum23.jpg'),
  23: require('../assets/sahne/bolum24.jpg'),
  24: require('../assets/sahne/bolum25.jpg'),
  25: require('../assets/sahne/bolum26.jpg'),
  26: require('../assets/sahne/bolum27.jpg'),
  27: require('../assets/sahne/bolum28.jpg'),
  28: require('../assets/sahne/bolum29.jpg'),
  29: require('../assets/sahne/bolum30.jpg'),
  30: require('../assets/sahne/bolum31.jpg'),
  31: require('../assets/sahne/bolum32.jpg'),
};

export const bolumNo = (seviyeNo) => Math.min(RENKLER.length - 1, Math.floor((seviyeNo - 1) / 10));

const RENKLER = [
  // 0: İlkbahar
  {
    gok: ['#74c8ff', '#dff5ff'],
    gunes: '#ffe14d',
    gunesKenar: '#ffc928',
    tepeArka: ['#a6e08e', '#86cc6e'],
    tepeArka2: ['#b4e69a', '#93d47a'],
    tepeOn: ['#c9f0a6', '#ade08a'],
    tac: ['#5fbf57', '#4aa847', '#86d672'],
    nokta: ['#ffc1dc', '#ffffff', '#ff9cc6'],
    cicek: ['#ff9cc6', '#ffffff', '#ffd1e6'],
    parca: [
      { tip: 'yaprak', renk: '#ffb8d6' },
      { tip: 'yaprak', renk: '#ffffff' },
      { tip: 'yaprak', renk: '#ff9cc6' },
      { tip: 'yaprak', renk: '#ffd1e6' },
      { tip: 'kelebek', renk: '#ffd23f' },
      { tip: 'kelebek', renk: '#b98cff' },
    ],
  },
  // 1: Yaz
  {
    gok: ['#3fb0ff', '#fff2c6'],
    gunes: '#ffd93a',
    gunesKenar: '#ffb81c',
    tepeArka: ['#77c95e', '#5cb44a'],
    tepeArka2: ['#86d26a', '#69bd54'],
    tepeOn: ['#a5e07a', '#86cf5e'],
    tac: ['#3fa94a', '#2f923c', '#5cc45d'],
    nokta: ['#ff4d4d', '#ffb13b', '#ff4d4d'],
    cicek: ['#ff5a5a', '#ffd23f', '#a06bff'],
    parca: [
      { tip: 'kelebek', renk: '#ff8a3d' },
      { tip: 'kelebek', renk: '#4fc3ff' },
      { tip: 'kelebek', renk: '#ff6fb5' },
      { tip: 'kelebek', renk: '#ffd23f' },
    ],
  },
  // 2: Sonbahar
  {
    gok: ['#86bfe6', '#ffd8a6'],
    gunes: '#ffc94a',
    gunesKenar: '#ffa62b',
    tepeArka: ['#d9b056', '#c59a40'],
    tepeArka2: ['#e2bd62', '#cda54a'],
    tepeOn: ['#ecd078', '#dcbb5e'],
    tac: ['#f08a2c', '#d8641f', '#f6c445'],
    nokta: ['#e0452b', '#ffd34d', '#b8431c'],
    cicek: ['#e8743b', '#ffb13b', '#c4502a'],
    parca: [
      { tip: 'yaprak', renk: '#f08a2c', buyuk: true },
      { tip: 'yaprak', renk: '#e0452b', buyuk: true },
      { tip: 'yaprak', renk: '#f6c445', buyuk: true },
      { tip: 'yaprak', renk: '#d8641f', buyuk: true },
      { tip: 'yaprak', renk: '#f08a2c', buyuk: true },
      { tip: 'yaprak', renk: '#b8431c', buyuk: true },
      { tip: 'yaprak', renk: '#f6c445', buyuk: true },
    ],
  },
  // 3: Kış
  {
    gok: ['#8fc2e6', '#eef6fb'],
    gunes: '#fff3b0',
    gunesKenar: '#ffe07a',
    tepeArka: ['#f4f9fd', '#dcebf6'],
    tepeArka2: ['#f7fbfe', '#e2eff8'],
    tepeOn: ['#ffffff', '#eaf4fb'],
    tac: ['#eaf4fb', '#c9dfee', '#ffffff'],
    nokta: ['#ffffff', '#b9d9f0', '#ffffff'],
    cicek: ['#ffffff', '#cfe6f7', '#e8f3fb'],
    parca: [
      { tip: 'kar' },
      { tip: 'kar' },
      { tip: 'kar', buyuk: true },
      { tip: 'kar' },
      { tip: 'kar', buyuk: true },
      { tip: 'kar' },
      { tip: 'kar' },
      { tip: 'kar', buyuk: true },
    ],
  },
  // 4: Çiçek
  {
    gok: ['#6cc4ff', '#fde9f6'],
    gunes: '#ffe14d',
    gunesKenar: '#ffc928',
    tepeArka: ['#9fdc7e', '#82c964'],
    tepeArka2: ['#aee48c', '#8fd16f'],
    tepeOn: ['#c4ee9c', '#a8de80'],
    tac: ['#5fbf57', '#4aa847', '#86d672'],
    nokta: ['#ff6fb5', '#ffd23f', '#b98cff'],
    cicek: ['#ff6fb5', '#ffd23f', '#b98cff'],
    parca: [
      { tip: 'yaprak', renk: '#ff9cc6' },
      { tip: 'yaprak', renk: '#ffd23f' },
      { tip: 'yaprak', renk: '#c9a8ff' },
      { tip: 'kelebek', renk: '#ff6fb5' },
      { tip: 'kelebek', renk: '#4fc3ff' },
      { tip: 'kelebek', renk: '#ffd23f' },
    ],
  },
  // 5: Tropik
  {
    gok: ['#22b8f0', '#d8fbff'],
    gunes: '#ffd93a',
    gunesKenar: '#ffb81c',
    tepeArka: ['#4fc36a', '#38a955'],
    tepeArka2: ['#5ccf73', '#43b35e'],
    tepeOn: ['#f6e3a8', '#ead18a'],
    tac: ['#2fa84f', '#1f8f3f', '#58cc6a'],
    nokta: ['#ff8a1f', '#ffd23f', '#ff4d6d'],
    cicek: ['#ff4d6d', '#ff8a1f', '#ff6fb5'],
    parca: [
      { tip: 'kelebek', renk: '#ff4d6d' },
      { tip: 'kelebek', renk: '#22d3ee' },
      { tip: 'kelebek', renk: '#a3e635' },
      { tip: 'yaprak', renk: '#ff6fb5' },
      { tip: 'yaprak', renk: '#ff8a1f' },
    ],
  },
  // 6: Kiraz Çiçeği
  {
    gok: ['#9fd8ff', '#ffe9f3'],
    gunes: '#ffe680',
    gunesKenar: '#ffcf5a',
    tepeArka: ['#a8dc8f', '#8ccb73'],
    tepeArka2: ['#b6e39d', '#97d17e'],
    tepeOn: ['#cdeeb2', '#b2e095'],
    tac: ['#ffb7d5', '#f79cc2', '#ffd3e6'],
    nokta: ['#ffffff', '#ff8cbc', '#ffe3ef'],
    cicek: ['#ffb7d5', '#ffffff', '#ff8cbc'],
    parca: [
      { tip: 'yaprak', renk: '#ffb7d5' },
      { tip: 'yaprak', renk: '#ffd3e6' },
      { tip: 'yaprak', renk: '#ff9cc6' },
      { tip: 'yaprak', renk: '#ffffff' },
      { tip: 'yaprak', renk: '#ffb7d5' },
      { tip: 'yaprak', renk: '#ffc4dd' },
      { tip: 'kelebek', renk: '#ffffff' },
    ],
  },
  // 7: Bağ Bozumu (akşamüstü altın ışık, asma yaprakları, üzüm salkımları)
  {
    gok: ['#f7b267', '#fff1d6'],
    gunes: '#ffd36b',
    gunesKenar: '#ff9f43',
    tepeArka: ['#9bbf5a', '#86ab48'],
    tepeArka2: ['#a8c766', '#8fb350'],
    tepeOn: ['#d8c27a', '#c8ad62'],
    tac: ['#6f9e3a', '#5a8a2c', '#88b54c'],
    nokta: ['#7b3fa0', '#9c5cc4', '#5b2a7a'],
    cicek: ['#9c5cc4', '#ffd23f', '#7b3fa0'],
    parca: [
      { tip: 'yaprak', renk: '#c9a227' },
      { tip: 'yaprak', renk: '#d9822b' },
      { tip: 'yaprak', renk: '#88b54c' },
      { tip: 'yaprak', renk: '#b5542b' },
      { tip: 'kelebek', renk: '#9c5cc4' },
    ],
  },
  // 8: Gece (ay, yıldızlar, ateş böcekleri; tahta açık renk kalır)
  {
    gece: true,
    gok: ['#1c2559', '#6a5fa8'],
    gunes: '#fff4c2',
    gunesKenar: '#e8d98a',
    tepeArka: ['#2f4d6b', '#29445f'],
    tepeArka2: ['#36577a', '#2e4b69'],
    tepeOn: ['#3d5f55', '#34544b'],
    tac: ['#2e5a4c', '#244a3e', '#3c7060'],
    nokta: ['#fff4a8', '#c9b8ff', '#ffffff'],
    cicek: ['#c9b8ff', '#ffffff', '#8fd3ff'],
    parca: [
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
    ],
  },
  // 9: Kristal Bahçe (açık turkuaz-lila gök, cam gibi pastel ağaçlar, yükselen parıltılar)
  {
    gok: ['#8fd8f0', '#f3e8ff'],
    gunes: '#fff6a8',
    gunesKenar: '#ffd86b',
    tepeArka: ['#a7e3e0', '#8fd3d0'],
    tepeArka2: ['#c4d9ff', '#a9c4f5'],
    tepeOn: ['#d9f3ee', '#c2e9e2'],
    tac: ['#9fe6f2', '#7fd0e6', '#d6f7ff'],
    nokta: ['#ffffff', '#ffb3e6', '#c9b8ff'],
    cicek: ['#ffb3e6', '#9fe6f2', '#c9b8ff'],
    parca: [
      { tip: 'parilti', renk: '#ffffff' },
      { tip: 'parilti', renk: '#bff4ff' },
      { tip: 'parilti', renk: '#ffd6f4' },
      { tip: 'parilti', renk: '#ffffff' },
      { tip: 'parilti', renk: '#e2d6ff' },
      { tip: 'parilti', renk: '#bff4ff' },
      { tip: 'kelebek', renk: '#9fe6f2' },
    ],
  },
  // 10: Arı Bahçesi (sıcak bal sarısı ışık, çiçekli çayır, uçuşan arılar)
  {
    gok: ['#7cc8f5', '#fff3c4'],
    gunes: '#ffd93a',
    gunesKenar: '#ffb31c',
    tepeArka: ['#9ad468', '#86c454'],
    tepeArka2: ['#a9dc74', '#92cb5e'],
    tepeOn: ['#c2e88a', '#acd970'],
    tac: ['#5fb84a', '#4a9e38', '#7ccc5e'],
    nokta: ['#ffd23f', '#ff8fc7', '#ffffff'],
    cicek: ['#ffd23f', '#ff8fc7', '#ffffff'],
    parca: [
      { tip: 'ari' },
      { tip: 'ari' },
      { tip: 'ari' },
      { tip: 'yaprak', renk: '#ffd23f' },
      { tip: 'yaprak', renk: '#ff8fc7' },
    ],
  },
  // 11: Saat Kulesi (gün batımı: turuncu-pembe gök, taş rengi tepeler, altın yapraklar)
  {
    gok: ['#ff9a6b', '#ffe3c2'],
    gunes: '#ffcf5a',
    gunesKenar: '#ff9a3a',
    tepeArka: ['#a8b98a', '#93a676'],
    tepeArka2: ['#b7c595', '#9fb07f'],
    tepeOn: ['#d6d0b8', '#c7bfa3'],
    tac: ['#7aa35a', '#64894a', '#94bb72'],
    nokta: ['#ffcf5a', '#ff9a6b', '#ffffff'],
    cicek: ['#ffcf5a', '#ff9a6b', '#ffffff'],
    parca: [
      { tip: 'yaprak', renk: '#ffcf5a' },
      { tip: 'yaprak', renk: '#ff9a3a' },
      { tip: 'yaprak', renk: '#e0b050' },
      { tip: 'kelebek', renk: '#ff9a6b' },
    ],
  },
  // 12: Rüzgârlı Tepe (serin mavi gök, yeşil tepeler, rüzgârda uçuşan yapraklar)
  {
    gok: ['#5fb3ee', '#dff2ff'],
    gunes: '#fff08a',
    gunesKenar: '#ffd24a',
    tepeArka: ['#7cc46a', '#68b058'],
    tepeArka2: ['#8fd07a', '#78bc66'],
    tepeOn: ['#a9de8e', '#93cf78'],
    tac: ['#4f9e48', '#3f8a3a', '#6bbb5e'],
    nokta: ['#ffffff', '#ffd23f', '#a7d8ff'],
    cicek: ['#ffffff', '#a7d8ff', '#ffd23f'],
    parca: [
      { tip: 'yaprak', renk: '#6bbb5e', buyuk: true },
      { tip: 'yaprak', renk: '#8fd07a' },
      { tip: 'yaprak', renk: '#4f9e48' },
      { tip: 'yaprak', renk: '#a9de8e', buyuk: true },
      { tip: 'yaprak', renk: '#6bbb5e' },
      { tip: 'yaprak', renk: '#ffd23f' },
    ],
  },
  // 13: Mantar Ormanı (puslu yeşil gök, koyu orman tepeleri, havada süzülen sporlar)
  {
    gok: ['#8cc9b5', '#eef8e6'],
    gunes: '#fff6b0',
    gunesKenar: '#e8d77a',
    tepeArka: ['#4f8a52', '#427a46'],
    tepeArka2: ['#5c9a5c', '#4c884e'],
    tepeOn: ['#7fb36a', '#6ca35a'],
    tac: ['#2f6e3a', '#255c30', '#3f8a4a'],
    nokta: ['#e8402e', '#ffffff', '#ffd23f'],
    cicek: ['#e8402e', '#ffffff', '#c9a7ff'],
    parca: [
      { tip: 'parilti', renk: '#fffbe0' },
      { tip: 'parilti', renk: '#e6ffd6' },
      { tip: 'parilti', renk: '#fffbe0' },
      { tip: 'yaprak', renk: '#8a6a3a' },
      { tip: 'yaprak', renk: '#5c9a5c' },
    ],
  },
  // 14: Kuş Yuvası (sabah gökyüzü, yumuşak yeşil tepeler, uçuşan tüyler ve kelebekler)
  {
    gok: ['#8fd3ff', '#fff8e8'],
    gunes: '#ffe066',
    gunesKenar: '#ffc233',
    tepeArka: ['#9fd67a', '#8ac666'],
    tepeArka2: ['#b0de88', '#99cf74'],
    tepeOn: ['#cdeaa0', '#b8dd88'],
    tac: ['#6cb34f', '#5a9e42', '#86c766'],
    nokta: ['#ffffff', '#ffd93a', '#ffb3c7'],
    cicek: ['#ffd93a', '#ffffff', '#ffb3c7'],
    parca: [
      { tip: 'kar', buyuk: true },
      { tip: 'kar' },
      { tip: 'kelebek', renk: '#ffd93a' },
      { tip: 'kelebek', renk: '#ffb3c7' },
    ],
  },
  // 15: Göl Kıyısı (göl mavisi gök, sazlık yeşili tepeler, su kabarcıkları)
  {
    gok: ['#6cc4f0', '#e6f8ff'],
    gunes: '#fff4a0',
    gunesKenar: '#ffd760',
    tepeArka: ['#7fc6c0', '#6bb3ad'],
    tepeArka2: ['#8fd0b0', '#78be9c'],
    tepeOn: ['#9ad7e8', '#82c6da'],
    tac: ['#4fa070', '#3f8a5e', '#6bbb88'],
    nokta: ['#ffffff', '#9ad7e8', '#ffd93a'],
    cicek: ['#ffffff', '#c9b8ff', '#9ad7e8'],
    parca: [
      { tip: 'parilti', renk: '#e6f8ff' },
      { tip: 'parilti', renk: '#bfe8ff' },
      { tip: 'parilti', renk: '#ffffff' },
      { tip: 'kelebek', renk: '#2f9fe0' },
    ],
  },
  // 16: Gizli Bahçe (kafes ve anahtar: lila gök, sarmaşıklı duvarların ardında mor çiçekler)
  {
    gok: ['#b9a7ef', '#f6efff'],
    gunes: '#fff2a8',
    gunesKenar: '#ffd36b',
    tepeArka: ['#8fbf8a', '#7aab76'],
    tepeArka2: ['#a0c99a', '#88b583'],
    tepeOn: ['#c4ddb4', '#adcf9c'],
    tac: ['#6a9e5c', '#57884b', '#84b676'],
    nokta: ['#c9a7ff', '#ffd23f', '#ffffff'],
    cicek: ['#c9a7ff', '#ff9cd0', '#ffffff'],
    parca: [
      { tip: 'yaprak', renk: '#c9a7ff' },
      { tip: 'yaprak', renk: '#ff9cd0' },
      { tip: 'kelebek', renk: '#ffd23f' },
      { tip: 'kelebek', renk: '#c9a7ff' },
    ],
  },
  // 17: Bukalemun Bahçesi (rengârenk tropik: turkuaz gök, canlı yeşiller, her renkten kelebek)
  {
    gok: ['#52c7d8', '#eafff4'],
    gunes: '#ffe14a',
    gunesKenar: '#ffb81c',
    tepeArka: ['#5fcf7a', '#4bbb66'],
    tepeArka2: ['#7ed99a', '#66c884'],
    tepeOn: ['#a6e8b0', '#8edc9c'],
    tac: ['#2fae5a', '#22994a', '#4fcc74'],
    nokta: ['#ff3b4e', '#ffd21f', '#4263eb'],
    cicek: ['#ff3b4e', '#ffd21f', '#a24dff'],
    parca: [
      { tip: 'kelebek', renk: '#ff3b4e' },
      { tip: 'kelebek', renk: '#ffd21f' },
      { tip: 'kelebek', renk: '#4263eb' },
      { tip: 'kelebek', renk: '#a24dff' },
      { tip: 'yaprak', renk: '#4fcc74' },
    ],
  },
  // 18: Balon Festivali (parlak gök, şenlik renkleri, uçuşan konfeti)
  {
    gok: ['#7fd0ff', '#fff4fb'],
    gunes: '#ffe14a',
    gunesKenar: '#ffb81c',
    tepeArka: ['#8fd47a', '#7bc266'],
    tepeArka2: ['#a2dc8a', '#8bcd74'],
    tepeOn: ['#c4ec9e', '#addf88'],
    tac: ['#5cb84a', '#4aa03c', '#78cc62'],
    nokta: ['#ff5c8a', '#ffd21f', '#4cc3ff'],
    cicek: ['#ff5c8a', '#ffd21f', '#4cc3ff'],
    parca: [
      { tip: 'yaprak', renk: '#ff5c8a' },
      { tip: 'yaprak', renk: '#ffd21f' },
      { tip: 'yaprak', renk: '#4cc3ff' },
      { tip: 'yaprak', renk: '#a24dff' },
      { tip: 'kelebek', renk: '#ff5c8a' },
    ],
  },
  // 19: Hasat Pazarı (sıcak öğleden sonra, altın tarlalar, kırmızı-turuncu yapraklar)
  {
    gok: ['#f9c46b', '#fff3dc'],
    gunes: '#ffd93a',
    gunesKenar: '#ff9a1f',
    tepeArka: ['#c9b05a', '#b89e48'],
    tepeArka2: ['#d6bf6c', '#c4ab58'],
    tepeOn: ['#e8d38a', '#dac374'],
    tac: ['#c9762a', '#b0611f', '#e0913c'],
    nokta: ['#ff3b4e', '#ffd21f', '#7ed321'],
    cicek: ['#ff8a1f', '#ffd21f', '#ff3b4e'],
    parca: [
      { tip: 'yaprak', renk: '#e0913c' },
      { tip: 'yaprak', renk: '#c9762a' },
      { tip: 'yaprak', renk: '#ffd21f' },
      { tip: 'yaprak', renk: '#b0611f', buyuk: true },
    ],
  },
  // 20: Bal Kovanı (bal rengi ışık, çiçekli çayır, kovanın etrafında uçan arılar)
  {
    gok: ['#ffd06b', '#fff8e0'],
    gunes: '#fff0a0',
    gunesKenar: '#ffc233',
    tepeArka: ['#b4d46a', '#a0c458'],
    tepeArka2: ['#c2dc7a', '#adcd66'],
    tepeOn: ['#dbe89a', '#cbdd86'],
    tac: ['#7fb04a', '#6a9a3c', '#98c462'],
    nokta: ['#ffb726', '#ffffff', '#ff8fc7'],
    cicek: ['#ffb726', '#ffffff', '#ff8fc7'],
    parca: [
      { tip: 'ari' },
      { tip: 'ari' },
      { tip: 'ari' },
      { tip: 'ari' },
    ],
  },
  // 21: Kartopu Tepesi (karlı, akşamüstü pembemsi kış ışığı)
  {
    gok: ['#a9c8ea', '#fbeef4'],
    gunes: '#fff0c4',
    gunesKenar: '#ffd9a0',
    tepeArka: ['#f2f7fc', '#dbe8f4'],
    tepeArka2: ['#f6fafd', '#e0edf7'],
    tepeOn: ['#ffffff', '#ecf4fb'],
    tac: ['#2f7a5a', '#25664a', '#3f8f6a'],
    nokta: ['#ffffff', '#ffffff', '#d9ecfa'],
    cicek: ['#ffffff', '#cfe6f7', '#ffd0e0'],
    parca: [
      { tip: 'kar' },
      { tip: 'kar', buyuk: true },
      { tip: 'kar' },
      { tip: 'kar', buyuk: true },
      { tip: 'kar' },
      { tip: 'kar' },
    ],
  },
  // 22: Kurbağa Gölü (nilüferli göl kıyısı: yeşil-mavi, ateş böcekli akşamüstü değil gündüz)
  {
    gok: ['#7fd3e6', '#effbf4'],
    gunes: '#fff2a0',
    gunesKenar: '#ffd24a',
    tepeArka: ['#6fc08a', '#5cae78'],
    tepeArka2: ['#80cc96', '#6bba84'],
    tepeOn: ['#8fd6c8', '#78c6b6'],
    tac: ['#3f9a5a', '#33864c', '#58b470'],
    nokta: ['#ff9cd0', '#ffffff', '#ffd23f'],
    cicek: ['#ff9cd0', '#ffffff', '#c9b8ff'],
    parca: [
      { tip: 'kelebek', renk: '#5ccf4f' },
      { tip: 'kelebek', renk: '#ff9cd0' },
      { tip: 'parilti', renk: '#e6fff4' },
      { tip: 'parilti', renk: '#ffffff' },
    ],
  },
  // 23: Fener Bahçesi (gece: mor-lacivert gök, ay, ateş böcekleri)
  {
    gece: true,
    gok: ['#23204f', '#7a5aa8'],
    gunes: '#fff4c2',
    gunesKenar: '#e8d98a',
    tepeArka: ['#3a3f6b', '#32375f'],
    tepeArka2: ['#454a78', '#3b406c'],
    tepeOn: ['#4a5f5a', '#40544f'],
    tac: ['#2e5a4c', '#244a3e', '#3c7060'],
    nokta: ['#ffe66b', '#ff9a1f', '#ffffff'],
    cicek: ['#ffe66b', '#c9b8ff', '#ffffff'],
    parca: [
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
      { tip: 'atesbocegi' },
    ],
  },
  // 24: Uzay Bahçesi (gece: derin mor-lacivert uzay, yıldızlar, parlayan sporlar)
  {
    gece: true,
    gok: ['#140f3a', '#4a2f7a'],
    gunes: '#fff4c2',
    gunesKenar: '#e8d98a',
    tepeArka: ['#3b2f6b', '#32285e'],
    tepeArka2: ['#47387a', '#3c2f6c'],
    tepeOn: ['#5a4a8a', '#4e3f7c'],
    tac: ['#6a5ab0', '#5a4a9a', '#8a7ad0'],
    nokta: ['#9ff0ff', '#ffd6f4', '#ffffff'],
    cicek: ['#9ff0ff', '#ffd6f4', '#ffffff'],
    parca: [
      { tip: 'parilti', renk: '#9ff0ff' },
      { tip: 'parilti', renk: '#ffd6f4' },
      { tip: 'parilti', renk: '#ffffff' },
      { tip: 'parilti', renk: '#fff59a' },
      { tip: 'parilti', renk: '#9ff0ff' },
    ],
  },
  // 25: Kovan Arıları (sıcak yaz öğleni, bal sarısı ve yonca yeşili, çok arı)
  {
    gok: ['#8fd0f0', '#fff6d0'],
    gunes: '#ffe14a',
    gunesKenar: '#ffb81c',
    tepeArka: ['#9fd06a', '#8bc058'],
    tepeArka2: ['#b0d878', '#9bc964'],
    tepeOn: ['#cbe790', '#b8da7a'],
    tac: ['#5ea84a', '#4c923c', '#79c060'],
    nokta: ['#ffc94a', '#ffffff', '#ff8fc7'],
    cicek: ['#ffc94a', '#ffffff', '#c9a7ff'],
    parca: [
      { tip: 'ari' },
      { tip: 'ari' },
      { tip: 'ari' },
      { tip: 'kelebek', renk: '#ffc94a' },
    ],
  },
  // 26: İnci Koyu (yaz kumsalı: parlak gök, deniz mavisi arka tepeler, kum rengi ön tepe, palmiyemsi yeşil, parıltılar)
  {
    gok: ['#3fb0f0', '#e6f7ff'],
    gunes: '#ffd93a',
    gunesKenar: '#ffb31c',
    tepeArka: ['#2aa0c8', '#1f8ab0'],
    tepeArka2: ['#4fc0dc', '#3aaed0'],
    tepeOn: ['#f4dca0', '#e8cc88'],
    tac: ['#3f9e3a', '#2f8a2c', '#58b850'],
    nokta: ['#ff7aa0', '#ffd21f', '#ffffff'],
    cicek: ['#ff7aa0', '#ffd21f', '#ffffff'],
    parca: [
      { tip: 'parilti', renk: '#ffffff' },
      { tip: 'parilti', renk: '#bdeeff' },
      { tip: 'kelebek', renk: '#4fc3ff' },
      { tip: 'kelebek', renk: '#ff7aa0' },
    ],
  },
  // 27: Domino Bahçesi (oyun parkı: açık gök, düzenli çimenler, renkli yapraklar)
  {
    gok: ['#9ad0ff', '#f4f8ff'],
    gunes: '#ffe680',
    gunesKenar: '#ffc233',
    tepeArka: ['#86cc72', '#72ba5e'],
    tepeArka2: ['#96d47e', '#80c46a'],
    tepeOn: ['#b0e094', '#9cd480'],
    tac: ['#4aa04a', '#3a8a3a', '#64b864'],
    nokta: ['#ffffff', '#24384a', '#ffd23f'],
    cicek: ['#ffffff', '#ff8fc7', '#ffd23f'],
    parca: [
      { tip: 'yaprak', renk: '#ff5c8a' },
      { tip: 'yaprak', renk: '#4cc3ff' },
      { tip: 'yaprak', renk: '#ffd21f' },
      { tip: 'kelebek', renk: '#ffffff' },
    ],
  },
  // 28: Ayna Gölü (durgun göl: açık mavi-lila gök, gümüşi tepeler, parıltılar)
  {
    gok: ['#a8d8f5', '#f2eeff'],
    gunes: '#fff6c0',
    gunesKenar: '#ffe08a',
    tepeArka: ['#9ccfc8', '#88bdb6'],
    tepeArka2: ['#b0d8e8', '#9cc8da'],
    tepeOn: ['#c8e6f4', '#b4daee'],
    tac: ['#5aa88a', '#4a9478', '#74c0a0'],
    nokta: ['#ffffff', '#c9b8ff', '#a8d8f5'],
    cicek: ['#ffffff', '#c9b8ff', '#ffd6f4'],
    parca: [
      { tip: 'parilti', renk: '#ffffff' },
      { tip: 'parilti', renk: '#c9e8ff' },
      { tip: 'parilti', renk: '#e8dcff' },
      { tip: 'kelebek', renk: '#c9b8ff' },
    ],
  },
  // 29: Büyük Hasat (şenlikli hasat: altın ikindi göğü, buğday tepeleri, düşen yapraklar ve parıltılar)
  {
    gok: ['#ffc46b', '#fff1cf'],
    gunes: '#ffe680',
    gunesKenar: '#ffb84d',
    tepeArka: ['#d9a441', '#c88f30'],
    tepeArka2: ['#e8bb5a', '#d6a443'],
    tepeOn: ['#9cc45a', '#86b048'],
    tac: ['#e07a2e', '#c9562a', '#f0a640'],
    nokta: ['#ff5a4e', '#ffd23f', '#9b4dca'],
    cicek: ['#ff5a4e', '#ffd23f', '#ffffff'],
    parca: [
      { tip: 'yaprak', renk: '#e07a2e' },
      { tip: 'yaprak', renk: '#f0a640' },
      { tip: 'parilti', renk: '#fff3b0' },
      { tip: 'kelebek', renk: '#ff8a5c' },
    ],
  },
  // 30: Değirmen Tepesi (rüzgârlı buğday tepeleri, dönen yel değirmenleri, uçuşan buğday başakları)
  {
    gok: ['#8fd0f5', '#fff4d6'],
    gunes: '#ffe14d',
    gunesKenar: '#ffc02b',
    tepeArka: ['#d9b85a', '#c9a446'],
    tepeArka2: ['#e6c66a', '#d4b052'],
    tepeOn: ['#b8d66a', '#a0c254'],
    tac: ['#6fbf4f', '#58a43f', '#9ad66a'],
    nokta: ['#ff6a5a', '#ffd23f', '#ffffff'],
    cicek: ['#ff6a5a', '#ffd23f', '#a06bff'],
    degirmen: true,
    parca: [
      { tip: 'yaprak', renk: '#e8c45a' },
      { tip: 'yaprak', renk: '#d9a83a' },
      { tip: 'kelebek', renk: '#ff8a3d' },
      { tip: 'kelebek', renk: '#4fc3ff' },
    ],
  },
  // 31: Define Adası (turkuaz deniz göğü, kum tepeleri, palmiye yeşili, kelebek ve parıltılar)
  {
    gok: ['#4fc4e8', '#e6fbff'],
    gunes: '#ffe14d',
    gunesKenar: '#ffb82b',
    tepeArka: ['#f0d08a', '#e2bd70'],
    tepeArka2: ['#f5dc9c', '#e8c67c'],
    tepeOn: ['#f8e4ae', '#efd290'],
    tac: ['#3fae5a', '#2e9448', '#6fcf6a'],
    nokta: ['#ff6a5a', '#ffd23f', '#ffffff'],
    cicek: ['#ff6a8a', '#ffd23f', '#ff8a3d'],
    parca: [
      { tip: 'parilti', renk: '#ffffff' },
      { tip: 'parilti', renk: '#fff3b0' },
      { tip: 'kelebek', renk: '#ff6fb5' },
      { tip: 'kelebek', renk: '#4fc3ff' },
    ],
  },
];
// 33-50. bölümler: var olan sahnelerden türetilir (gök rengi ve uçuşanlar bölüme göre)
const tret = (i, ek) => ({ ...RENKLER[i], ...ek, taban: i });
RENKLER.push(
  tret(1, { gok: ['#6fc3ff', '#fff0c8'] }), // 33 Dev Meyve Bahçesi
  tret(6, { gok: ['#f7a8d0', '#fff0f6'] }), // 34 İkiz Bahçe
  tret(9, { gok: ['#9fb8ff', '#f0f4ff'] }), // 35 Renkli Kristaller
  tret(11, { gok: ['#f0a070', '#ffe8c8'] }), // 36 Çan Kulesi
  tret(16, { gok: ['#8aa4bd', '#dfe9f2'], parca: [{ tip: 'kar', buyuk: false }, { tip: 'kar' }, { tip: 'kelebek', renk: '#4fc3ff' }] }), // 37 Yağmur Bulutu
  tret(4, { gok: ['#7fd6a0', '#effff2'] }), // 38 Salyangoz Yarışı
  tret(8, { gok: ['#2b1d55', '#6a4fb0'] }), // 39 Sihirli Kazan
  tret(3, {}), // 40 Kış Masalı
  tret(2, { gok: ['#9cc8e8', '#ffe2b8'] }), // 41 Tren İstasyonu
  tret(7, { gok: ['#d9502a', '#ffc27a'] }), // 42 Lav Adası
  tret(8, { gok: ['#1c1838', '#4a3c7a'] }), // 43 Hayalet Bahçesi
  tret(18, { gok: ['#ff9ad5', '#fff6a8'] }), // 44 Boya Atölyesi
  tret(18, { gok: ['#ffb84d', '#fff2c4'] }), // 45 Panayır Çarkı
  tret(26, { gok: ['#3a6fa8', '#ffd59a'] }), // 46 Işık Kulesi
  tret(13, { gok: ['#d9a86a', '#fff1d6'] }), // 47 Sincap Ormanı
  tret(19, { gok: ['#f2c46a', '#fff8e4'] }), // 48 Terazi Pazarı
  tret(24, {}), // 49 Kuyruklu Yıldız Gecesi
  tret(29, { gok: ['#ffb05a', '#fff3d0'] }), // 50 Yarı Yol Şenliği
  tret(16, { gok: ['#6aa0d0', '#d8ecff'] }), // 51 Su Basan Bahçe
  tret(4, { gok: ['#9ad870', '#f4ffe0'] }), // 52 Tırtıl Yolu
  tret(13, { gok: ['#6a8a5a', '#e8f0d8'] }), // 53 Gizli Kapılar
  tret(18, { gok: ['#f0a0b8', '#fff2e0'] }), // 54 Mozaik Bahçe
  tret(11, { gok: ['#c87a6a', '#ffe8d8'] }), // 55 Mıknatıs Tepesi
  tret(26, { gok: ['#4ab0d8', '#e0f8ff'] }), // 56 Şelale
  tret(2, { gok: ['#d8b070', '#fff4dc'] }), // 57 Karınca Kervanı
  tret(8, { gok: ['#141a2c', '#3a4a6a'] }), // 58 Fırtınalı Gece
  tret(13, { gok: ['#c8a050', '#fff0c8'] }), // 59 Uykucu Ayı
  tret(29, { gok: ['#ff9ad5', '#fff6c4'] }), // 60 Altmış Çiçek Bayramı
  tret(13, { gok: ['#7a7a9a', '#e8e4f0'] }), // 61 Örümcek Ağı
  tret(8, { gok: ['#3a2a6a', '#8a6ad8'] }), // 62 Müzik Kutusu
  tret(31, { gok: ['#f2c46a', '#fff4d8'] }), // 63 Hazine Haritası
  tret(4, { gok: ['#a8d870', '#f4ffe0'] }), // 64 Köstebek Avı
  tret(16, { gok: ['#7ab8e0', '#e8f6ff'] }), // 65 Su Boruları
  tret(0, { gok: ['#8ad880', '#f0ffe8'] }), // 66 Filiz ve Ağaç
  tret(12, { gok: ['#9cc8f0', '#ffffff'] }), // 67 Rüzgâr Fırıldağı
  tret(11, { gok: ['#f0b070', '#3a4a8a'] }), // 68 Gece ve Gündüz
  tret(7, { gok: ['#e06a3a', '#ffd8a0'] }), // 69 Ejderha Yavrusu
  tret(29, { gok: ['#ffd84a', '#fff8d8'] }), // 70 Yetmiş Yıldız Şenliği
  tret(9, { gok: ['#8a9ae8', '#f0f2ff'] }), // 71 Hafıza Kartları
  tret(4, { gok: ['#a8d8f0', '#fff8e0'] }), // 72 Çiftlik Hayvanları
  tret(18, { gok: ['#f08aa8', '#fff0f4'] }), // 73 Reçel Mutfağı
  tret(8, { gok: ['#141030', '#4a2a7a'] }), // 74 Havai Fişek Gecesi
  tret(16, { gok: ['#5ab0d8', '#e8f8ff'] }), // 75 Balık Tutma
  tret(19, { gok: ['#e0b070', '#fff4e0'] }), // 76 Bowling Pisti
  tret(3, { gok: ['#a8d8f0', '#f4fbff'] }), // 77 Buz Pisti
  tret(8, { gok: ['#0c1424', '#2a3a4a'] }), // 78 Ateşböcekleri
  tret(13, { gok: ['#5a4a6a', '#c8b8d8'] }), // 79 Yankı Mağarası
  tret(29, { gok: ['#ffb84d', '#fff2c4'] }), // 80 Seksen Fener Şenliği
  tret(13, { gok: ['#7ac85a', '#f0ffe0'] }), // 81 Yılan Bahçesi
  tret(24, { gok: ['#0a0618', '#3a1a6a'] }), // 82 Kara Delik
  tret(18, { gok: ['#e8786a', '#fff0e8'] }), // 83 Matruşka Bebekleri
  tret(26, { gok: ['#e8c070', '#fff8e0'] }), // 84 Kum Saatleri
  tret(9, { gok: ['#4a8ae8', '#e8f4ff'] }), // 85 Işınlanma Kapıları
  tret(11, { gok: ['#f0d040', '#fffbe0'] }), // 86 Elektrik Devresi
  tret(8, { gok: ['#3a1a6a', '#8a5ad8'] }), // 87 Sihirli Şapka
  tret(4, { gok: ['#a8d870', '#f8ffe8'] }), // 88 Çit Labirenti
  tret(9, { gok: ['#a8e0ff', '#ffffff'] }), // 89 Prizma Bahçesi
  tret(29, { gok: ['#ff8ad0', '#fff0f8'] }), // 90 Doksan Prizma Şenliği
  tret(19, { gok: ['#2a8a4a', '#d8f8e0'] }), // 91 Bilardo Masası
  tret(16, { gok: ['#8ad0f0', '#ffffff'] }), // 92 Köpük Banyosu
  tret(6, { gok: ['#e88ab8', '#fff0f8'] }), // 93 Renkli Kapılar
  tret(13, { gok: ['#6a8a4a', '#e0f0c8'] }), // 94 Bataklık
  tret(14, { gok: ['#f0c070', '#fff8e0'] }), // 95 Kaçak Tavuklar
  tret(12, { gok: ['#9aa0b0', '#f0f2f6'] }), // 96 Zincirli Meyveler
  tret(11, { gok: ['#5a6a9a', '#e8ecf8'] }), // 97 Hırsız Saksağan
  tret(4, { gok: ['#f8d060', '#fffbe8'] }), // 98 Patlamış Mısır
  tret(0, { gok: ['#7ab0f0', '#f0f8ff'] }), // 99 Kelime Bahçesi
  tret(29, { gok: ['#ff6a4a', '#fff0e0'] }), // 100 Bin Meyve Şenliği
  tret(18, { gok: ['#f8b0d0', '#fff4f8'] }), // 101 Dondurma Kulesi
  tret(12, { gok: ['#8ac0f0', '#f4faff'] }), // 102 Tek Yön Okları
  tret(11, { gok: ['#e8786a', '#fff0e8'] }), // 103 Yasak Renk
  tret(4, { gok: ['#a8c0d8', '#f4f8fc'] }), // 104 Robot Bahçıvan
  tret(6, { gok: ['#f0a8c8', '#fff4fa'] }), // 105 Yün Yumağı
  tret(7, { gok: ['#c86a3a', '#ffe0c8'] }), // 106 Saatli Bombalar
  tret(0, { gok: ['#8ad0a0', '#f0fff4'] }), // 107 Yapboz Parçaları
  tret(24, { gok: ['#140a30', '#4a2a7a'] }), // 108 Göktaşı Yağmuru
  tret(8, { gok: ['#1a1430', '#5a3a2a'] }), // 109 Mum Gecesi
  tret(29, { gok: ['#ff8ad0', '#fff0f8'] }) // 110 Bin Yüz Şenliği
);

// Bölümün gök renkleri (harita bantları için)
export const gokRenk = (bolum) => (RENKLER[bolum] || RENKLER[0]).gok;
export const geceMi = (bolum) => !!(RENKLER[bolum] && RENKLER[bolum].gece);

// Harita bandının resim teması (16 Aralık 2026): elle sahnelerin temeli; türetilmiş sahne kendi temelinin temasını alır.
// 16 Gizli Bahçe kendisi kiraz/lila, ondan türetilenler (su basan, borular, balık, köpük) göl; 29 Büyük Hasat hasat, ondan türetilen şenlikler şenlik.
const HARITA_TEMA = ['cayir', 'cayir', 'sonbahar', 'kis', 'cayir', 'tropik', 'kiraz', 'aksam', 'gece', 'kristal', 'cayir', 'aksam', 'cayir', 'orman', 'cayir', 'gol',
  'kiraz', 'tropik', 'senlik', 'hasat', 'cayir', 'kis', 'gol', 'gece', 'uzay', 'cayir', 'kumsal', 'cayir', 'kristal', 'hasat', 'hasat', 'kumsal'];
export function haritaTemasi(bolum) {
  const r = RENKLER[bolum];
  if (!r) return 'cayir';
  if (r.taban == null) return HARITA_TEMA[bolum] || 'cayir';
  if (r.taban === 16) return 'gol';
  if (r.taban === 29) return 'senlik';
  return HARITA_TEMA[r.taban] || 'cayir';
}

const GIZLI = { pointerEvents: 'none', importantForAccessibility: 'no-hide-descendants', accessibilityElementsHidden: true };

function hex(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function karis(a, b, t) {
  const x = hex(a);
  const y = hex(b);
  const c = x.map((v, i) => Math.round(v + (y[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// 0'dan 1'e sürekli dönen değer (hareket kapalıysa durur)
function useDongu(sure, hareket) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!hareket) return undefined;
    const a = Animated.loop(Animated.timing(v, { toValue: 1, duration: sure, easing: Easing.linear, useNativeDriver: true }));
    a.start();
    return () => a.stop();
  }, [hareket, sure]);
  return v;
}

// ---------- yel değirmeni (Değirmen Tepesi) ----------
function Degirmen({ x, y, s, hareket, sure }) {
  const don = useDongu(sure, hareket);
  const donus = don.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const k = 34 * s;
  return (
    <View style={{ position: 'absolute', left: x - k, top: y - k * 2.6, width: k * 2, height: k * 2.6, alignItems: 'center' }}>
      {/* gövde */}
      <View style={{ position: 'absolute', bottom: 0, width: 0, height: 0, borderLeftWidth: k * 0.55, borderRightWidth: k * 0.55, borderBottomWidth: k * 1.7, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: '#f2e2c4' }} />
      <View style={{ position: 'absolute', bottom: k * 1.55, width: k * 0.72, height: k * 0.42, borderTopLeftRadius: k * 0.4, borderTopRightRadius: k * 0.4, backgroundColor: '#b0563a' }} />
      <View style={{ position: 'absolute', bottom: 0, width: k * 0.3, height: k * 0.5, borderTopLeftRadius: k * 0.15, borderTopRightRadius: k * 0.15, backgroundColor: '#8a5a24' }} />
      {/* kanatlar */}
      <Animated.View style={{ position: 'absolute', top: k * 0.05, width: k * 2, height: k * 2, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: donus }] }}>
        {[0, 90].map((a) => (
          <View key={a} style={{ position: 'absolute', width: k * 0.26, height: k * 1.9, borderRadius: k * 0.06, backgroundColor: 'rgba(255,255,255,0.92)', borderWidth: 1.5, borderColor: '#8a5a24', transform: [{ rotate: `${a}deg` }] }} />
        ))}
        <View style={{ width: k * 0.22, height: k * 0.22, borderRadius: k, backgroundColor: '#8a5a24' }} />
      </Animated.View>
    </View>
  );
}

// ---------- gökyüzü ----------
function Gok({ renk, EY }) {
  const n = 18;
  const h = EY / n;
  return Array.from({ length: n }, (_, i) => (
    <View key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * h, height: h + 1, backgroundColor: karis(renk[0], renk[1], i / (n - 1)) }} />
  ));
}

// ---------- güneş ----------
function Gunes({ x, y, boy, renk, kenar, hareket }) {
  const don = useDongu(48000, hareket);
  const nefes = useDongu(4200, hareket);
  const donus = don.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const olcek = nefes.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.12, 1] });
  const isin = boy * 2.7;
  return (
    <View style={{ position: 'absolute', left: x - isin / 2, top: y - isin / 2, width: isin, height: isin, alignItems: 'center', justifyContent: 'center' }}>
      {/* ışınlar */}
      <Animated.View style={{ position: 'absolute', width: isin, height: isin, transform: [{ rotate: donus }] }}>
        {[0, 30, 60, 90, 120, 150].map((a) => (
          <View
            key={a}
            style={{ position: 'absolute', left: isin / 2 - boy * 0.09, top: 0, width: boy * 0.18, height: isin, borderRadius: boy * 0.09, backgroundColor: 'rgba(255,240,160,0.45)', transform: [{ rotate: `${a}deg` }] }}
          />
        ))}
      </Animated.View>
      {/* hale */}
      <Animated.View style={{ position: 'absolute', width: boy * 1.75, height: boy * 1.75, borderRadius: boy, backgroundColor: 'rgba(255,244,170,0.45)', transform: [{ scale: olcek }] }} />
      <View style={{ position: 'absolute', width: boy * 1.35, height: boy * 1.35, borderRadius: boy, backgroundColor: 'rgba(255,240,150,0.55)' }} />
      {/* yüzlü güneş */}
      <View style={{ width: boy, height: boy, borderRadius: boy / 2, backgroundColor: renk, borderWidth: boy * 0.05, borderColor: kenar, alignItems: 'center' }}>
        <View style={{ position: 'absolute', left: boy * 0.16, top: boy * 0.12, width: boy * 0.26, height: boy * 0.18, borderRadius: boy * 0.1, backgroundColor: 'rgba(255,255,255,0.7)' }} />
        <View style={{ flexDirection: 'row', marginTop: boy * 0.36 }}>
          <View style={{ width: boy * 0.1, height: boy * 0.13, borderRadius: boy * 0.06, backgroundColor: '#7a4a12', marginHorizontal: boy * 0.1 }} />
          <View style={{ width: boy * 0.1, height: boy * 0.13, borderRadius: boy * 0.06, backgroundColor: '#7a4a12', marginHorizontal: boy * 0.1 }} />
        </View>
        <View style={{ width: boy * 0.3, height: boy * 0.14, borderBottomLeftRadius: boy * 0.15, borderBottomRightRadius: boy * 0.15, borderWidth: boy * 0.035, borderTopWidth: 0, borderColor: '#9a5a10', marginTop: boy * 0.03 }} />
        <View style={{ position: 'absolute', left: boy * 0.14, top: boy * 0.56, width: boy * 0.14, height: boy * 0.08, borderRadius: boy * 0.05, backgroundColor: 'rgba(255,120,120,0.45)' }} />
        <View style={{ position: 'absolute', right: boy * 0.14, top: boy * 0.56, width: boy * 0.14, height: boy * 0.08, borderRadius: boy * 0.05, backgroundColor: 'rgba(255,120,120,0.45)' }} />
      </View>
    </View>
  );
}

// ---------- ay (gece): uykulu yüzlü hilal-dolunay, hafif ışıltılı hale ----------
function Ay({ x, y, boy, hareket }) {
  const nefes = useDongu(5200, hareket);
  const olcek = nefes.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.1, 1] });
  return (
    <View style={{ position: 'absolute', left: x - boy, top: y - boy, width: boy * 2, height: boy * 2, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{ position: 'absolute', width: boy * 1.8, height: boy * 1.8, borderRadius: boy, backgroundColor: 'rgba(255,248,200,0.18)', transform: [{ scale: olcek }] }} />
      <View style={{ position: 'absolute', width: boy * 1.35, height: boy * 1.35, borderRadius: boy, backgroundColor: 'rgba(255,248,200,0.25)' }} />
      <View style={{ width: boy, height: boy, borderRadius: boy / 2, backgroundColor: '#fff4c2', borderWidth: boy * 0.04, borderColor: '#e8d98a', alignItems: 'center', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: boy * 0.58, top: boy * 0.18, width: boy * 0.16, height: boy * 0.16, borderRadius: boy, backgroundColor: 'rgba(214,196,120,0.45)' }} />
        <View style={{ position: 'absolute', left: boy * 0.2, top: boy * 0.66, width: boy * 0.12, height: boy * 0.12, borderRadius: boy, backgroundColor: 'rgba(214,196,120,0.45)' }} />
        {/* kapalı, uykulu gözler */}
        <View style={{ flexDirection: 'row', marginTop: boy * 0.4 }}>
          {[0, 1].map((i) => (
            <View key={i} style={{ width: boy * 0.16, height: boy * 0.08, borderBottomLeftRadius: boy * 0.1, borderBottomRightRadius: boy * 0.1, borderWidth: boy * 0.03, borderTopWidth: 0, borderColor: '#8a7330', marginHorizontal: boy * 0.08 }} />
          ))}
        </View>
        <View style={{ width: boy * 0.16, height: boy * 0.07, borderBottomLeftRadius: boy * 0.1, borderBottomRightRadius: boy * 0.1, borderWidth: boy * 0.03, borderTopWidth: 0, borderColor: '#8a7330', marginTop: boy * 0.06 }} />
        <View style={{ position: 'absolute', left: boy * 0.12, top: boy * 0.55, width: boy * 0.14, height: boy * 0.07, borderRadius: boy, backgroundColor: 'rgba(255,150,150,0.4)' }} />
        <View style={{ position: 'absolute', right: boy * 0.12, top: boy * 0.55, width: boy * 0.14, height: boy * 0.07, borderRadius: boy, backgroundColor: 'rgba(255,150,150,0.4)' }} />
      </View>
    </View>
  );
}

// ---------- yıldızlar (gece): göğün üst yarısında göz kırpan noktalar ----------
function Yildizlar({ EG, EY, hareket }) {
  const v = useDongu(3600, hareket);
  const noktalar = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ x: ((i * 0.381 + 0.07) % 1) * EG, y: ((i * 0.613 + 0.03) % 1) * EY * 0.62, r: 1 + (i % 3) * 0.7, faz: (i % 5) / 5 })), [EG, EY]);
  return noktalar.map((n, i) => (
    <Animated.View
      key={i}
      style={{
        position: 'absolute',
        left: n.x,
        top: n.y,
        width: n.r * 2,
        height: n.r * 2,
        borderRadius: n.r,
        backgroundColor: '#ffffff',
        opacity: i % 3 === 0 ? Animated.modulo(Animated.add(v, n.faz), 1).interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.3, 1, 0.3] }) : 0.8,
      }}
    />
  ));
}

// ---------- ateş böceği (gece): sarı ışık, yavaşça süzülür ve yanıp söner ----------
function AtesBocegi({ x, y, sure, bas, EG, hareket }) {
  const v = useDongu(sure, hareket);
  const yan = useDongu(1800 + (bas * 1000), hareket);
  const t = Animated.modulo(Animated.add(v, bas), 1);
  const tx = t.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, EG * 0.12, EG * 0.04, -EG * 0.1, 0] });
  const ty = t.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, -30, -8, -36, 0] });
  const op = yan.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.25, 1, 0.25] });
  return (
    <Animated.View style={{ position: 'absolute', left: x, top: y, width: 18, height: 18, alignItems: 'center', justifyContent: 'center', opacity: op, transform: [{ translateX: tx }, { translateY: ty }] }}>
      <View style={{ position: 'absolute', width: 18, height: 18, borderRadius: 9, backgroundColor: 'rgba(255,236,80,0.5)' }} />
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#fff59a' }} />
    </Animated.View>
  );
}

// ---------- parıltı (Kristal Bahçe): aşağıdan yukarı süzülen, dönerek parlayan küçük yıldız ----------
function Parilti({ x, sure, bas, renk, EY, hareket }) {
  const v = useDongu(sure, hareket);
  const t = Animated.modulo(Animated.add(v, bas), 1);
  const ty = t.interpolate({ inputRange: [0, 1], outputRange: [EY * 0.95, -20] });
  const tx = t.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, 10, 0, -10, 0] });
  const op = t.interpolate({ inputRange: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1], outputRange: [0, 1, 0.4, 1, 0.4, 1, 0] });
  const donus = t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  return (
    <Animated.Text style={{ position: 'absolute', left: x, top: 0, fontSize: 14, lineHeight: 16, color: renk, textShadowColor: 'rgba(120,180,255,0.8)', textShadowRadius: 4, opacity: op, transform: [{ translateY: ty }, { translateX: tx }, { rotate: donus }] }}>
      ✦
    </Animated.Text>
  );
}

// ---------- uçan arı (Arı Bahçesi): dalgalı yolla süzülen, kanat çırpan küçük arı ----------
function UcanAri({ y, sure, bas, EG, yon, hareket }) {
  const v = useDongu(sure, hareket);
  const kanat = useDongu(160, hareket);
  const t = Animated.modulo(Animated.add(v, bas), 1);
  const tx = t.interpolate({ inputRange: [0, 1], outputRange: yon > 0 ? [-30, EG + 30] : [EG + 30, -30] });
  const ty = t.interpolate({ inputRange: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1], outputRange: [0, -14, 6, -16, 4, -12, 8, 0] });
  const cirp = kanat.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0.3, 1] });
  return (
    <Animated.View style={{ position: 'absolute', left: 0, top: y, width: 24, height: 20, transform: [{ translateX: tx }, { translateY: ty }, { scaleX: yon }] }}>
      <Animated.View style={{ position: 'absolute', left: 6, top: 0, width: 12, height: 9, transform: [{ scaleY: cirp }] }}>
        <View style={{ position: 'absolute', left: 0, top: 0, width: 7, height: 9, borderRadius: 5, backgroundColor: 'rgba(220,240,255,0.9)', borderWidth: 1, borderColor: '#9cc3e0' }} />
        <View style={{ position: 'absolute', left: 6, top: 1, width: 6, height: 8, borderRadius: 4, backgroundColor: 'rgba(220,240,255,0.9)', borderWidth: 1, borderColor: '#9cc3e0' }} />
      </Animated.View>
      <View style={{ position: 'absolute', left: 2, top: 7, width: 20, height: 12, borderRadius: 6, backgroundColor: '#ffd23f', borderWidth: 1, borderColor: '#5a3a00', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: 6, top: 0, bottom: 0, width: 3, backgroundColor: '#3b2a10' }} />
        <View style={{ position: 'absolute', left: 12, top: 0, bottom: 0, width: 3, backgroundColor: '#3b2a10' }} />
      </View>
      <View style={{ position: 'absolute', left: 17, top: 11, width: 2.5, height: 2.5, borderRadius: 2, backgroundColor: '#1a1a1a' }} />
    </Animated.View>
  );
}

// ---------- bulut ----------
function Bulut({ y, olcek, sure, bas, EG, saydam, hareket }) {
  const v = useDongu(sure, hareket);
  const g = 130 * olcek;
  const tx = Animated.modulo(Animated.add(v, bas), 1).interpolate({ inputRange: [0, 1], outputRange: [-g - 20, EG + 20] });
  const daire = (x, yy, r, renk) => <View key={`${x}-${yy}`} style={{ position: 'absolute', left: (x - r) * olcek, top: (yy - r) * olcek, width: r * 2 * olcek, height: r * 2 * olcek, borderRadius: r * olcek, backgroundColor: renk }} />;
  return (
    <Animated.View style={{ position: 'absolute', left: 0, top: y, width: g, height: 70 * olcek, opacity: saydam, transform: [{ translateX: tx }] }}>
      {/* alt gölge */}
      <View style={{ position: 'absolute', left: 6 * olcek, top: 40 * olcek, width: 118 * olcek, height: 26 * olcek, borderRadius: 13 * olcek, backgroundColor: '#dcecfa' }} />
      {daire(36, 36, 24, '#dcecfa')}
      {daire(70, 30, 30, '#dcecfa')}
      {daire(100, 40, 20, '#dcecfa')}
      <View style={{ position: 'absolute', left: 4 * olcek, top: 36 * olcek, width: 120 * olcek, height: 26 * olcek, borderRadius: 13 * olcek, backgroundColor: '#ffffff' }} />
      {daire(36, 33, 22, '#ffffff')}
      {daire(70, 27, 28, '#ffffff')}
      {daire(100, 37, 18, '#ffffff')}
    </Animated.View>
  );
}

// ---------- tepe (büyük daire) ----------
function Tepe({ cx, ust, cap, renk }) {
  return (
    <>
      <View style={{ position: 'absolute', left: cx - cap / 2, top: ust, width: cap, height: cap, borderRadius: cap / 2, backgroundColor: renk[0] }} />
      <View style={{ position: 'absolute', left: cx - cap / 2 + 3, top: ust + 7, width: cap - 6, height: cap - 6, borderRadius: cap / 2, backgroundColor: renk[1] }} />
    </>
  );
}
// Dairenin x noktasındaki üst kenarı
function tepeY(cx, ust, cap, x) {
  const r = cap / 2;
  const d = Math.min(Math.abs(x - cx), r * 0.98);
  return ust + r - Math.sqrt(r * r - d * d) + 6;
}

// ---------- ağaç ----------
function Agac({ x, y, s, renk }) {
  const daire = (dx, dy, r, c, k) => (
    <View key={k} style={{ position: 'absolute', left: x + (dx - r) * s, top: y + (dy - r) * s, width: r * 2 * s, height: r * 2 * s, borderRadius: r * s, backgroundColor: c }} />
  );
  const [ana, koyu, acik] = renk.tac;
  const noktalar = [
    [-11, -46, 0],
    [7, -58, 1],
    [15, -38, 2],
    [-2, -36, 1],
    [-20, -34, 0],
    [4, -48, 2],
    [-8, -62, 1],
  ];
  return (
    <>
      <View style={{ position: 'absolute', left: x - 5 * s, top: y - 30 * s, width: 10 * s, height: 30 * s, borderRadius: 3 * s, backgroundColor: '#8a5a2b' }} />
      <View style={{ position: 'absolute', left: x - 5 * s, top: y - 30 * s, width: 4 * s, height: 30 * s, borderRadius: 2 * s, backgroundColor: '#a7713c' }} />
      {daire(0, -45, 24, koyu, 'a')}
      {daire(-17, -33, 17, koyu, 'b')}
      {daire(17, -33, 17, koyu, 'c')}
      {daire(0, -48, 22, ana, 'd')}
      {daire(-16, -36, 15, ana, 'e')}
      {daire(16, -36, 15, ana, 'f')}
      {daire(-7, -58, 8, acik, 'g')}
      {noktalar.map(([dx, dy, i], k) => daire(dx, dy, 3.6, renk.nokta[i], `n${k}`))}
    </>
  );
}

// ---------- çiçek ----------
function Cicek({ x, y, renk, s = 1 }) {
  const p = 4.2 * s;
  return (
    <>
      <View style={{ position: 'absolute', left: x - 1, top: y - 10 * s, width: 2, height: 10 * s, backgroundColor: '#4e9a3a' }} />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <View
            key={a}
            style={{ position: 'absolute', left: x + Math.cos(r) * p - p, top: y - 12 * s + Math.sin(r) * p - p, width: p * 2, height: p * 2, borderRadius: p, backgroundColor: renk }}
          />
        );
      })}
      <View style={{ position: 'absolute', left: x - 2.6 * s, top: y - 12 * s - 2.6 * s, width: 5.2 * s, height: 5.2 * s, borderRadius: 2.6 * s, backgroundColor: '#ffcf33' }} />
    </>
  );
}

// ---------- uçuşan taç yaprağı / sonbahar yaprağı ----------
function Yaprak({ x, sure, bas, renk, buyuk, EY, hareket }) {
  const v = useDongu(sure, hareket);
  const t = Animated.modulo(Animated.add(v, bas), 1);
  const ty = t.interpolate({ inputRange: [0, 1], outputRange: [-30, EY * 0.92] });
  const tx = t.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, 22, 0, -22, 0] });
  const donus = t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', buyuk ? '540deg' : '400deg'] });
  const op = t.interpolate({ inputRange: [0, 0.06, 0.85, 1], outputRange: [0, 0.95, 0.95, 0] });
  const g = buyuk ? 16 : 11;
  const y = buyuk ? 10 : 7;
  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: x,
        top: 0,
        width: g,
        height: y,
        opacity: op,
        backgroundColor: renk,
        borderTopLeftRadius: y,
        borderBottomRightRadius: y,
        borderTopRightRadius: 1.5,
        borderBottomLeftRadius: 1.5,
        transform: [{ translateY: ty }, { translateX: tx }, { rotate: donus }],
      }}
    />
  );
}

// ---------- kar tanesi ----------
function KarTanesi({ x, sure, bas, buyuk, EY, hareket }) {
  const v = useDongu(sure, hareket);
  const t = Animated.modulo(Animated.add(v, bas), 1);
  const ty = t.interpolate({ inputRange: [0, 1], outputRange: [-20, EY * 0.95] });
  const tx = t.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, 14, 0, -14, 0] });
  const op = t.interpolate({ inputRange: [0, 0.05, 0.9, 1], outputRange: [0, 0.95, 0.95, 0] });
  const g = buyuk ? 9 : 6;
  return <Animated.View style={{ position: 'absolute', left: x, top: 0, width: g, height: g, borderRadius: g, backgroundColor: '#ffffff', borderWidth: 1, borderColor: 'rgba(150,190,220,0.6)', opacity: op, transform: [{ translateY: ty }, { translateX: tx }] }} />;
}

// ---------- kelebek ----------
// Kelebek: kristal kelebek resmi (16 Aralık 2026; eski kodla çizim telefonda "duraklat" simgesine benziyordu), kanat çırpma = yatay sıkıştırma
const KELEBEK_RESIM = require('../assets/nesne/kelebek.png');
function Kelebek({ y, sure, bas, renk, EG, yon, hareket }) {
  const v = useDongu(sure, hareket);
  const kanat = useDongu(420, hareket);
  const t = Animated.modulo(Animated.add(v, bas), 1);
  const tx = t.interpolate({ inputRange: [0, 1], outputRange: yon > 0 ? [-34, EG + 34] : [EG + 34, -34] });
  const ty = t.interpolate({ inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1], outputRange: [0, -22, 6, -18, 10, 0] });
  const cirp = kanat.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0.35, 1] });
  return (
    <Animated.View style={{ position: 'absolute', left: 0, top: y, width: 32, height: 32, transform: [{ translateX: tx }, { translateY: ty }, { scaleX: yon }] }}>
      <Animated.View style={{ width: 32, height: 32, transform: [{ scaleX: cirp }] }}>
        <Image source={KELEBEK_RESIM} style={{ width: 32, height: 32 }} resizeMode="contain" fadeDuration={0} />
      </Animated.View>
    </Animated.View>
  );
}

function Sahne({ bolum = 0, EG, EY, gunesX, gunesY, gunesBoy = 58 }) {
  const renk = RENKLER[bolum] || RENKLER[0];
  const [hareket, setHareket] = useState(true);
  useEffect(() => {
    let canli = true;
    AccessibilityInfo.isReduceMotionEnabled?.().then((a) => canli && setHareket(!a)).catch(() => {});
    const d = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (a) => setHareket(!a));
    return () => {
      canli = false;
      d && d.remove && d.remove();
    };
  }, []);

  // Durgun katman (tepeler, ağaçlar, çiçekler) yalnızca ölçü ya da bölüm değişince yeniden çizilir
  const durgun = useMemo(() => {
    const t1 = { cx: EG * 0.12, ust: EY * 0.755, cap: EG * 1.25 };
    const t2 = { cx: EG * 0.92, ust: EY * 0.775, cap: EG * 1.15 };
    const t3 = { cx: EG * 0.5, ust: EY * 0.875, cap: EG * 2.4 };
    const agaclar = [
      [t1, 0.07, 1.15],
      [t1, 0.24, 0.85],
      [t2, 0.74, 0.95],
      [t2, 0.92, 1.2],
    ];
    const cicekler = [0.06, 0.17, 0.31, 0.45, 0.58, 0.7, 0.83, 0.95];
    return (
      <>
        <Tepe {...t1} renk={renk.tepeArka} />
        <Tepe {...t2} renk={renk.tepeArka2} />
        {agaclar.map(([t, x, s], i) => (
          <Agac key={i} x={EG * x} y={tepeY(t.cx, t.ust, t.cap, EG * x)} s={s * Math.min(1.4, EG / 390)} renk={renk} />
        ))}
        {renk.degirmen && <Degirmen x={EG * 0.16} y={tepeY(t1.cx, t1.ust, t1.cap, EG * 0.16) + 8} s={Math.min(1.4, EG / 390)} hareket={hareket} sure={9000} />}
        {renk.degirmen && <Degirmen x={EG * 0.86} y={tepeY(t2.cx, t2.ust, t2.cap, EG * 0.86) + 8} s={0.75 * Math.min(1.4, EG / 390)} hareket={hareket} sure={7000} />}
        <Tepe {...t3} renk={renk.tepeOn} />
        {cicekler.map((x, i) => (
          <Cicek key={i} x={EG * x} y={tepeY(t3.cx, t3.ust, t3.cap, EG * x) + 14 + (i % 3) * 9} renk={renk.cicek[i % 3]} s={1 + (i % 2) * 0.25} />
        ))}
      </>
    );
  }, [bolum, EG, EY, hareket]);

  const resim = ARKA_RESIM[bolum] || (renk.taban != null ? ARKA_RESIM[renk.taban] : null);
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, overflow: 'hidden' }} {...GIZLI}>
      {resim ? (
        <Image source={resim} style={{ position: 'absolute', left: 0, top: 0, width: EG, height: EY }} resizeMode="cover" fadeDuration={0} />
      ) : (
      <>
      <Gok renk={renk.gok} EY={EY} />
      {renk.gece && <Yildizlar EG={EG} EY={EY} hareket={hareket} />}
      {renk.gece ? (
        <Ay x={gunesX ?? EG - 62} y={gunesY ?? EY * 0.085} boy={gunesBoy} hareket={hareket} />
      ) : (
        <Gunes x={gunesX ?? EG - 62} y={gunesY ?? EY * 0.085} boy={gunesBoy} renk={renk.gunes} kenar={renk.gunesKenar} hareket={hareket} />
      )}
      <Bulut y={EY * 0.035} olcek={0.8} sure={70000} bas={0.15} EG={EG} saydam={renk.gece ? 0.22 : 0.95} hareket={hareket} />
      <Bulut y={EY * 0.2} olcek={1.1} sure={95000} bas={0.6} EG={EG} saydam={renk.gece ? 0.2 : 0.9} hareket={hareket} />
      <Bulut y={EY * 0.42} olcek={0.9} sure={82000} bas={0.35} EG={EG} saydam={renk.gece ? 0.18 : 0.85} hareket={hareket} />
      <Bulut y={EY * 0.6} olcek={0.7} sure={60000} bas={0.85} EG={EG} saydam={renk.gece ? 0.16 : 0.8} hareket={hareket} />
      {durgun}
      </>
      )}
      {renk.parca.map((p, i) =>
        p.tip === 'ari' ? (
          <UcanAri key={i} y={EY * (0.6 + (i % 3) * 0.09)} sure={13000 + i * 2700} bas={(i * 0.41) % 1} EG={EG} yon={i % 2 ? -1 : 1} hareket={hareket} />
        ) : p.tip === 'parilti' ? (
          <Parilti key={i} x={EG * ((i * 0.27 + 0.06) % 1)} sure={12000 + i * 1600} bas={(i * 0.19) % 1} renk={p.renk} EY={EY} hareket={hareket} />
        ) : p.tip === 'atesbocegi' ? (
          <AtesBocegi key={i} x={EG * ((i * 0.29 + 0.1) % 1)} y={EY * (0.7 + (i % 3) * 0.08)} sure={9000 + i * 1300} bas={(i * 0.23) % 1} EG={EG} hareket={hareket} />
        ) : p.tip === 'kar' ? (
          <KarTanesi key={i} x={EG * ((i * 0.17 + 0.05) % 1)} sure={14000 + i * 1900} bas={(i * 0.31) % 1} buyuk={p.buyuk} EY={EY} hareket={hareket} />
        ) : p.tip === 'kelebek' ? (
          <Kelebek key={i} y={EY * (0.66 + (i % 3) * 0.07)} sure={16000 + i * 3500} bas={(i * 0.37) % 1} renk={p.renk} EG={EG} yon={i % 2 ? -1 : 1} hareket={hareket} />
        ) : (
          <Yaprak key={i} x={EG * ((i * 0.23 + 0.08) % 1)} sure={11000 + i * 1700} bas={(i * 0.29) % 1} renk={p.renk} buyuk={p.buyuk} EY={EY} hareket={hareket} />
        )
      )}
    </View>
  );
}

export default React.memo(Sahne);
