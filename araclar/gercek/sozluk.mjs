// diller → sozluk.json (betikler düğmeleri Türkçe adıyla bulsun, başka dilde de bassın): bun sozluk.mjs <çıktı>
import fs from 'fs';
const B = new URL('../../oyun/diller/', import.meta.url).pathname; const S = {};
for (const f of fs.readdirSync(B)) { if (f === 'tr.js') continue; const m = await import(B + f); for (const o of [m.default, ...Object.values(m)]) if (o && typeof o === 'object') for (const k in o) if (Array.isArray(o[k])) S[k] = o[k].map((x) => (Array.isArray(x) ? x[0] : x)); }
fs.writeFileSync(process.argv[2], JSON.stringify(S)); console.log(Object.keys(S).length);
