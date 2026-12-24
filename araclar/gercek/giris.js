import React from 'react';
import { createRoot } from 'react-dom/client';
import { loadYoga } from 'yoga-layout/load';
import { yogaKur } from './rn.js';
import App from '../../App.js';
(async () => {
  yogaKur(await loadYoga());
  await Promise.all(['400 20px PrismBahce', '400 16px Inter', '600 16px Inter', '700 16px Inter', '800 16px Inter'].map((f) => document.fonts.load(f, 'Ağşİ')));
  createRoot(document.getElementById('kok')).render(<App />);
  window.__hazir = true;
})();
