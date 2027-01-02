// Tanıtım videosu çekimi (2 Ocak 2027): oyunun kendi kodu gerçekçi önizlemede, saat elle ilerletilerek kare kare (1080x1920, 30 kare/sn).
// Önce: node araclar/gercek/yap.cjs /tmp/gercek + sozluk.mjs. Kullanım: node video-cek.cjs <çıktı klasörü> <sahneler.json> [ad,ad] [adim=1 → her kare; 6 → bakış]
const fs = require('fs'), { spawn } = require('child_process'), o = require('../gercek/ortak.cjs');
const [, , O, PLAN, SUZ, ADIM = '1'] = process.argv; fs.mkdirSync(O, { recursive: true });
const FPS = 30, plan = JSON.parse(fs.readFileSync(PLAN));
o.CIHAZ.video = [405, 720, [10, 6]];
const SAAT = `(() => { let t = 1e5, no = 1, z = new Map(), raf = []; const D0 = new Date(2026, 11, 20, 9, 41).getTime(); const gS = window.setTimeout.bind(window);
  const MC = new MessageChannel(); let coz = null; MC.port1.onmessage = () => coz && coz(); const nefes = () => new Promise((r) => { coz = r; MC.port2.postMessage(0); });
  let th = TOHUM; Math.random = () => { th |= 0; th = (th + 0x6d2b79f5) | 0; let x = Math.imul(th ^ (th >>> 15), 1 | th); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  window.__tohum = (n) => { th = n; }; performance.now = () => t; Date.now = () => Math.round(D0 + t);
  window.setTimeout = (f, m, ...a) => { const i = no++; z.set(i, { f: () => f(...a), t: t + Math.max(0, m || 0) }); return i; }; window.clearTimeout = window.clearInterval = (i) => { z.delete(i); };
  window.setInterval = (f, m, ...a) => { const i = no++; z.set(i, { f: () => f(...a), t: t + Math.max(4, m || 0), her: Math.max(4, m || 0) }); return i; };
  window.requestAnimationFrame = (f) => { const i = no++; raf.push([i, f]); return i; }; window.cancelAnimationFrame = (i) => { raf = raf.filter((x) => x[0] !== i); };
  window.__ilerle = async (ms) => { const son = t + ms; for (let k = 0; k < 4000; k++) { let en = null, ei = 0; for (const [i, x] of z) if (x.t <= son && (!en || x.t < en.t)) { en = x; ei = i; } if (!en) break; t = Math.max(t, en.t); if (en.her) en.t = t + en.her; else z.delete(ei); en.f(); await nefes(); }
    t = son; const r = raf; raf = []; for (const [, f] of r) f(t); await nefes(); await nefes(); }; window.__gercekBekle = (ms) => new Promise((r) => gS(r, ms)); window.__ses = []; })();`;
const tahta = (S) => `globalThis.__denemeBotsuz = true; globalThis.__denemeTahta = ${S.tahta ? JSON.stringify(S.tahta) : '{ yalnizKanca: true }'};`;
(async () => {
  for (const S of plan) {
    if (SUZ && !SUZ.split(',').includes(S.ad)) continue; const t0 = Date.now();
    const s = await o.ac('video', o.il(S.no, { yildizSandik: S.sandik, ...(S.il || {}) }), { dil: 'en-US', olcek: 1080 / 405, bekle: 1500, kurulum: SAAT.replace('TOHUM', S.tohum || 7) + tahta(S) });
    const git = async (ms) => { for (let x = 0; x < ms; x += 1000 / FPS) await s.evaluate((d) => __ilerle(d), 1000 / FPS); };
    const bas = async (e, ms) => { const l = s.locator(`[aria-label^="${e}"]`).last(); if (!(await l.count())) { console.log(S.ad, 'YOK', e); return; } await l.evaluate((x) => { for (const k of ['mousedown', 'mouseup', 'click']) x.dispatchEvent(new MouseEvent(k, { bubbles: true })); }); await git(ms); };
    await git(6000); await s.evaluate(() => __gercekBekle(600));
    for (const [e, ms] of S.once || [['Play', 2600], ['Start', 3800]]) await bas(e, ms);
    await s.evaluate(() => __gercekBekle(500)); await s.evaluate((n) => { __tohum(n); __ses.length = 0; window.__bas = performance.now(); }, S.tohum || 7);
    const N = Math.round(S.sn * FPS), adim = +ADIM, yol = `${O}/${S.ad}`, is = [...(S.is || [])];
    let ff = null; if (adim === 1) { ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', FPS, '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', yol + '.gec.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] }); } else { fs.rmSync(yol, { recursive: true, force: true }); fs.mkdirSync(yol); }
    for (let i = 0; i < N; i++) {
      while (is.length && is[0][0] * FPS <= i) { const [, a, x] = is.shift(); if (a === 'hamle') await s.evaluate((h) => { __denemeOyun.hamleYap([h[0], h[1]], [h[2], h[3]]); }, x); else if (a === 'bas') await bas(x, 0); else if (a === 'js') await s.evaluate(x); }
      await s.evaluate((d) => __ilerle(d), 1000 / FPS);
      if (i % adim === 0) { const b = await s.screenshot({ type: 'jpeg', quality: adim === 1 ? 93 : 70, scale: adim === 1 ? 'device' : 'css' }); if (ff) { if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r)); } else fs.writeFileSync(`${yol}/${String(i).padStart(4, '0')}.jpg`, b); }
    }
    if (ff) { ff.stdin.end(); await new Promise((r) => ff.on('close', r)); fs.renameSync(yol + '.gec.mp4', yol + '.mp4'); }
    const ses = await s.evaluate(() => __ses.map(([t, a, d, h]) => [+((t - __bas) / 1000).toFixed(3), a, +d.toFixed(3), +h.toFixed(4)])); fs.writeFileSync(yol + '.json', JSON.stringify(ses));
    console.log(S.ad, ((Date.now() - t0) / 1000).toFixed(0) + ' sn', ses.length + ' ses', s.hata.slice(0, 2)); await s.context().close();
  }
  await o.kapat();
})();
