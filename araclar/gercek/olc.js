// Sayfada çalışır: görünen kusurları ölçer (kesik yazı, ekrandan/çerçeveden taşma, yazı çakışması, çok küçük yazı)
window.__kusur = () => {
  const W = innerWidth, H = innerHeight, K = []; const e = (tip, y) => K.push(tip + ': ' + y);
  const stil = document.createElement('style'); stil.textContent = '*{pointer-events:auto!important}'; document.head.appendChild(stil);
  const saydam = (n) => { let o = 1; for (let x = n; x && x.style; x = x.parentElement) o *= x.style.opacity === '' ? 1 : Number(x.style.opacity); return o; };
  const ustte = (n, r) => { for (const [a, b] of [[0.5, 0.5], [0.2, 0.5], [0.8, 0.5]]) { const x = r.left + r.width * a, y = r.top + r.height * b; if (x < 0 || y < 0 || x > W || y > H) continue; const L = document.elementsFromPoint(x, y); for (const q of L) { if (n.contains(q) || q.contains(n)) return true; if (q.tagName === 'IMG' || (q.style && q.style.background && q.style.background !== 'transparent' && q.style.background !== 'none')) break; } } return false; };
  const yazilar = [];
  for (const n of document.querySelectorAll('div')) {
    if (n.__t !== 'yazi' || !n.textContent.trim()) continue;
    const m = n.textContent.slice(0, 46).replace(/\n/g, ' ');
    const rg = document.createRange(); rg.selectNodeContents(n.__ic); const r = rg.getBoundingClientRect(); const kutu = n.getBoundingClientRect();
    if (saydam(n) < 0.25) continue;
    let kay = null; for (let x = n.parentElement; x; x = x.parentElement) if (x.__t === 'kay') { kay = x.getBoundingClientRect(); break; }
    if (kay && (kutu.bottom < kay.top + 2 || kutu.top > kay.bottom - 2)) continue;
    if (kutu.bottom < 0 || kutu.top > H) continue;
    if (n.__olcum && n.__olcum.kesik) e('KESİK', `"${m}" gereken ${Math.round(n.__olcum.tamEn)}x${Math.round(n.__olcum.istenen)} kutu ${Math.round(kutu.width)}x${Math.round(kutu.height)}`);
    if (!r.width || !ustte(n, r)) continue;
    const f = parseFloat(n.style.fontSize) * (r.width / (n.__ic.offsetWidth || r.width) > 0 ? kutu.width / (n.offsetWidth || 1) : 1);
    if (f < 9.5) e('KÜÇÜK', `"${m}" ${f.toFixed(1)}`);
    if (r.left < 1 || r.right > W - 1) e('EKRAN DIŞI', `"${m}" ${Math.round(r.left)}..${Math.round(r.right)} / ${W}`);
    for (let x = n.parentElement; x && x.__t; x = x.parentElement) {
      const c = [...x.children].find((q) => { const g = q.children[0] && q.children[0].querySelector('img'); return g && /pano_/.test(g.src) && q.children.length === 3; }); if (!c) continue;
      const q = c.getBoundingClientRect(); const d = 4; const ox = (r.left + r.right) / 2, oy = (r.top + r.bottom) / 2; if (ox < q.left || ox > q.right || oy < q.top + (n.dataset.rol === 'header' ? 30 : 0) || oy > q.bottom) continue;
      if (r.left < q.left + d || r.right > q.right - d || (!kay && (r.top < q.top - 14 || r.bottom > q.bottom))) e('ÇERÇEVE', `"${m}" yazı ${[r.left, r.top, r.right, r.bottom].map(Math.round)} pano ${[q.left, q.top, q.right, q.bottom].map(Math.round)}`);
      break;
    }
    yazilar.push([n, r, m]);
  }
  for (let i = 0; i < yazilar.length; i++) for (let j = i + 1; j < yazilar.length; j++) { const [a, p, x] = yazilar[i], [b, q, y] = yazilar[j]; const w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top); if (w > 3 && h > 5) e('ÇAKIŞMA', `"${x}" × "${y}" ${Math.round(w)}x${Math.round(h)}`); }
  const D = [...document.querySelectorAll('[data-dugme]')].map((n) => [n, n.getBoundingClientRect()]).filter(([n, r]) => r.width && r.bottom > 0 && r.top < H && saydam(n) > 0.25 && ustte(n, r));
  for (const [n, r] of D) { const ad = (n.getAttribute('aria-label') || n.textContent).slice(0, 40); let kay = false; for (let x = n; x; x = x.parentElement) if (x.__t === 'kay') kay = true; if (r.left < -1 || r.right > W + 1 || (!kay && (r.bottom > H + 1 || r.top < -1))) e('DÜĞME DIŞARIDA', `${ad} ${[r.left, r.top, r.right, r.bottom].map(Math.round)}`); }
  for (const g of document.querySelectorAll('img')) if (g.src && g.complete && !g.naturalWidth) e('RESİM YOK', g.src.split('/').pop());
  stil.remove();
  return [...new Set(K)];
};
