// 3B bahçe ürünleri: hepsi kodla kurulur (ücretsiz). Birim: 1 kare = 1. Zemin y = 0, ön yüz +z.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const mat = {};
const M = (c, o = {}) => {
  const k = c + JSON.stringify(o);
  return (mat[k] ||= new T.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0, ...o }));
};
const parlak = (c, o = {}) => M(c, { roughness: 0.16, ...o });
const AHSAP = '#b8733a', AHSAP2 = '#8f5327', KREM = '#fff1d2', TAS = '#cfc8bd', TAS2 = '#a9a196', YESIL = '#5fbf3f', YESIL2 = '#3f9e35', YESIL3 = '#86d64f';
const ekle = (g, geo, m, x = 0, y = 0, z = 0, o = {}) => {
  const n = new T.Mesh(geo, m);
  n.position.set(x, y, z);
  if (o.r) n.rotation.set(...o.r);
  if (o.s) Array.isArray(o.s) ? n.scale.set(...o.s) : n.scale.setScalar(o.s);
  n.castShadow = o.golge !== false;
  n.receiveShadow = true;
  g.add(n);
  return n;
};
const kutu = (w, h, d, r = 0.03) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const sil = (a, b, h, n = 20) => new T.CylinderGeometry(a, b, h, n);
const top = (r, n = 20) => new T.SphereGeometry(r, n, Math.round(n * 0.7));
const zar = (tohum) => () => ((tohum = (tohum * 16807) % 2147483647) / 2147483647);
// Pürüzlü yaprak topağı
const yaprak = (r, tohum) => {
  const h = new T.IcosahedronGeometry(r, 4);
  h.deleteAttribute('uv');
  h.deleteAttribute('normal');
  const g = mergeVertices(h, 1e-4), p = g.attributes.position, v = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = Math.sin(v.x * 9 / r + tohum) * Math.sin(v.y * 8 / r + tohum * 2) * Math.sin(v.z * 9 / r + tohum * 3);
    v.multiplyScalar(1 + n * 0.09);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
};
const tac = (r) => {
  const s = new T.Shape();
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI * 2, q = i % 2 ? r * 0.35 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
  return new T.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false });
};
function yuz(g, x, y, z, b) {
  for (const s of [-1, 1]) {
    ekle(g, top(0.045 * b), parlak('#2a1710'), x + s * 0.12 * b, y, z, { golge: false });
    ekle(g, top(0.016 * b), M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.6 }), x + s * 0.12 * b + 0.014 * b, y + 0.018 * b, z + 0.036 * b, { golge: false });
    ekle(g, top(0.04 * b), M('#ff8fa3'), x + s * 0.21 * b, y - 0.06 * b, z - 0.025 * b, { golge: false, s: [1, 0.6, 0.4] });
  }
  ekle(g, new T.TorusGeometry(0.05 * b, 0.012 * b, 8, 14, Math.PI), parlak('#5a1710'), x, y - 0.04 * b, z + 0.01 * b, { golge: false, r: [0, 0, Math.PI] });
}
const suMat = () => new T.MeshStandardMaterial({ color: '#4fc3f0', roughness: 0.05, transparent: true, opacity: 0.88, emissive: '#1a86c0', emissiveIntensity: 0.25 });

function agac() {
  const g = new T.Group();
  ekle(g, sil(0.09, 0.17, 0.9, 12), M(AHSAP2), 0, 0.45, 0);
  ekle(g, sil(0.04, 0.07, 0.45, 8), M(AHSAP2), 0.17, 0.85, 0, { r: [0, 0, -0.8] });
  ekle(g, sil(0.04, 0.07, 0.4, 8), M(AHSAP2), -0.16, 0.85, 0.03, { r: [0, 0, 0.8] });
  const y = [[0, 1.5, 0, 0.5, YESIL], [0.36, 1.2, 0.08, 0.36, YESIL2], [-0.36, 1.22, 0.02, 0.37, YESIL], [0.02, 1.18, 0.34, 0.34, YESIL3], [0, 1.2, -0.33, 0.36, YESIL2]];
  y.forEach(([a, b, c, r, k], i) => ekle(g, yaprak(r, i + 1), M(k, { roughness: 0.75 }), a, b, c));
  const z = zar(77);
  for (let i = 0; i < 16; i++) {
    const [a, b, c, r] = y[i % 5], u = z() * Math.PI * 2, w = z() * 1.5 - 0.6;
    const ren = ['#ef2b3d', '#ff9326', '#ffd21f'][i % 3];
    ekle(g, top(0.075, 14), parlak(ren), a + Math.cos(u) * Math.cos(w) * r, b + Math.sin(w) * r, c + Math.sin(u) * Math.cos(w) * r);
  }
  return g;
}
function cam() {
  const g = new T.Group();
  ekle(g, sil(0.1, 0.14, 0.5, 12), M(AHSAP2), 0, 0.25, 0);
  [[0.58, 0.8, 0.75, '#2f8f4a'], [0.46, 0.7, 1.15, '#37a556'], [0.32, 0.62, 1.55, '#4bbd66']].forEach(([r, h, y, c]) => {
    const geo = new T.ConeGeometry(r, h, 22, 4), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < -h / 2 + 0.01) { const a = Math.atan2(p.getZ(i), p.getX(i)); p.setY(i, p.getY(i) - Math.abs(Math.sin(a * 5)) * 0.07); }
    geo.computeVertexNormals();
    ekle(g, geo, M(c, { roughness: 0.75 }), 0, y, 0);
  });
  ekle(g, tac(0.13), parlak('#ffcf2e', { emissive: '#ffb400', emissiveIntensity: 0.35 }), 0, 1.95, -0.01, { r: [0, 0, Math.PI / 10] });
  return g;
}
function cit() {
  const g = new T.Group();
  for (const y of [0.2, 0.43]) ekle(g, kutu(1, 0.07, 0.05), M(KREM), 0, y, -0.03);
  for (let i = 0; i < 5; i++) {
    const x = -0.4 + i * 0.2;
    ekle(g, kutu(0.12, 0.54, 0.05), M('#fff8e8'), x, 0.29, 0.02);
    ekle(g, new T.ConeGeometry(0.085, 0.12, 4), M('#fff8e8'), x, 0.61, 0.02, { r: [0, Math.PI / 4, 0], s: [1, 1, 0.42] });
  }
  return g;
}
function yol() {
  const g = new T.Group();
  [[-0.24, -0.25, 0.42, 0.4], [0.25, -0.27, 0.42, 0.36], [-0.26, 0.22, 0.38, 0.44], [0.22, 0.2, 0.46, 0.46]].forEach(([x, z, w, d], i) =>
    ekle(g, kutu(w, 0.07, d, 0.05), M(['#d9d0c2', '#c9bfb0', '#e3dacb', '#d0c5b4'][i]), x, 0.03, z, { r: [0, (i - 1.5) * 0.07, 0] }));
  return g;
}
function cesme() {
  const g = new T.Group(), su = suMat();
  ekle(g, sil(0.88, 0.94, 0.12, 40), M(TAS2), 0, 0.06, 0);
  ekle(g, new T.TorusGeometry(0.78, 0.11, 14, 44), M(TAS), 0, 0.32, 0, { r: [Math.PI / 2, 0, 0] });
  ekle(g, new T.CylinderGeometry(0.82, 0.8, 0.26, 44, 1, true), M(TAS, { side: 2 }), 0, 0.21, 0);
  ekle(g, sil(0.72, 0.72, 0.02, 40), su, 0, 0.3, 0, { golge: false });
  ekle(g, sil(0.1, 0.17, 0.62, 18), M(TAS), 0, 0.55, 0);
  ekle(g, new T.SphereGeometry(0.42, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M(TAS, { side: 2 }), 0, 1.02, 0, { s: [1, 0.5, 1] });
  ekle(g, sil(0.38, 0.38, 0.02, 30), su, 0, 0.99, 0, { golge: false });
  ekle(g, sil(0.05, 0.08, 0.26, 14), M(TAS), 0, 1.1, 0);
  const k = ekle(g, new T.OctahedronGeometry(0.17), parlak('#ff7ad1', { emissive: '#ff4fc0', emissiveIntensity: 0.3, flatShading: true }), 0, 1.4, 0, { s: [0.8, 1.15, 0.8] });
  k.userData.ayri = true;
  const N = 60, dam = new T.InstancedMesh(top(0.028, 8), new T.MeshStandardMaterial({ color: '#c9f1ff', roughness: 0.05, emissive: '#7fd8ff', emissiveIntensity: 0.5 }), N);
  dam.frustumCulled = false;
  g.add(dam);
  const o = new T.Object3D();
  g.userData.canlandir = (t) => {
    k.rotation.y = t * 0.8;
    for (let i = 0; i < N; i++) {
      const f = (t * 0.75 + (i * 0.618) % 1) % 1, a = (i / N) * Math.PI * 2 * 7, ust = i % 3 === 0;
      const r = ust ? f * 0.3 : 0.36 + f * 0.22;
      o.position.set(Math.cos(a) * r, ust ? 1.2 + f * 0.7 - f * f * 0.92 : 1.0 + f * 0.12 - f * f * 0.82, Math.sin(a) * r);
      o.updateMatrix();
      dam.setMatrixAt(i, o.matrix);
    }
    dam.instanceMatrix.needsUpdate = true;
  };
  g.userData.canlandir(0.3);
  return g;
}
function bank() {
  const g = new T.Group();
  for (let i = 0; i < 3; i++) ekle(g, kutu(0.92, 0.05, 0.12), M(AHSAP), 0, 0.34, -0.1 + i * 0.14);
  for (let i = 0; i < 2; i++) ekle(g, kutu(0.92, 0.13, 0.045), M(AHSAP), 0, 0.52 + i * 0.17, -0.21 - i * 0.035, { r: [-0.18, 0, 0] });
  for (const s of [-1, 1]) {
    ekle(g, kutu(0.06, 0.34, 0.06), M('#4b5a57'), s * 0.38, 0.17, 0.16);
    ekle(g, kutu(0.06, 0.78, 0.06), M('#4b5a57'), s * 0.38, 0.39, -0.24, { r: [-0.12, 0, 0] });
    ekle(g, kutu(0.07, 0.05, 0.42), M('#4b5a57'), s * 0.42, 0.52, -0.03);
  }
  return g;
}
function fener() {
  const g = new T.Group();
  const demir = M('#33504a', { roughness: 0.4, metalness: 0.4 });
  ekle(g, sil(0.12, 0.17, 0.12, 16), demir, 0, 0.06, 0);
  ekle(g, sil(0.035, 0.05, 1.2, 12), demir, 0, 0.68, 0);
  ekle(g, top(0.07, 12), demir, 0, 1.28, 0);
  const cam = new T.MeshStandardMaterial({ color: '#ffe7a0', emissive: '#ffb52e', emissiveIntensity: 0.35, roughness: 0.3 });
  ekle(g, sil(0.15, 0.1, 0.27, 6), cam, 0, 1.45, 0, { golge: false });
  ekle(g, new T.ConeGeometry(0.21, 0.17, 6), demir, 0, 1.67, 0);
  ekle(g, top(0.035, 10), demir, 0, 1.77, 0);
  g.userData.gece = (a) => (cam.emissiveIntensity = a ? 2.4 : 0.35);
  g.userData.isik = 1.45;
  return g;
}
function cicek() {
  const g = new T.Group();
  ekle(g, kutu(0.94, 0.16, 0.94, 0.05), M(AHSAP), 0, 0.08, 0);
  ekle(g, kutu(0.82, 0.05, 0.82), M('#6b4226', { roughness: 1 }), 0, 0.155, 0);
  const z = zar(9), renk = ['#ff5d8f', '#ffd23f', '#ff8a3c', '#c77dff', '#ffffff'];
  for (let i = 0; i < 16; i++) {
    const x = -0.3 + (i % 4) * 0.2 + (z() - 0.5) * 0.07, w = -0.3 + Math.floor(i / 4) * 0.2 + (z() - 0.5) * 0.07, h = 0.2 + z() * 0.16;
    ekle(g, sil(0.012, 0.014, h, 6), M(YESIL2), x, 0.17 + h / 2, w);
    ekle(g, top(0.05, 8), M(YESIL), x + 0.04, 0.24, w, { s: [1.3, 0.35, 0.7] });
    const c = M(renk[(i * 3) % 5]);
    for (let j = 0; j < 5; j++) { const a = (j / 5) * Math.PI * 2; ekle(g, top(0.038, 8), c, x + Math.cos(a) * 0.05, 0.18 + h, w + Math.sin(a) * 0.05, { s: [1, 0.55, 1] }); }
    ekle(g, top(0.032, 8), M('#ffb000'), x, 0.195 + h, w);
  }
  return g;
}
function kopru() {
  const g = new T.Group();
  const f = (x) => 0.42 * Math.cos((x / 1) * Math.PI * 0.5) ** 0.9;
  for (let i = 0; i < 13; i++) {
    const x = -0.96 + i * 0.16, x2 = Math.max(-0.99, Math.min(0.99, x));
    const e = Math.atan2(f(Math.min(0.99, x2 + 0.02)) - f(Math.max(-0.99, x2 - 0.02)), 0.04);
    ekle(g, kutu(0.15, 0.06, 0.8), M(i % 2 ? AHSAP : '#c98446'), x, 0.05 + f(x2), 0, { r: [0, 0, e * 0.8] });
  }
  for (const s of [-1, 1]) {
    const e = new T.CatmullRomCurve3([-0.96, -0.6, -0.2, 0.2, 0.6, 0.96].map((x) => new T.Vector3(x, 0.42 + f(x), s * 0.37)));
    ekle(g, new T.TubeGeometry(e, 30, 0.035, 8), M(AHSAP2));
    for (const x of [-0.94, -0.48, 0, 0.48, 0.94]) ekle(g, sil(0.03, 0.035, 0.44, 8), M(AHSAP2), x, 0.24 + f(x), s * 0.37);
  }
  return g;
}
function salincak() {
  const g = new T.Group();
  for (const s of [-1, 1]) for (const q of [-1, 1]) ekle(g, sil(0.04, 0.05, 1.5, 10), M('#e4576b'), s * 0.72, 0.71, q * 0.21, { r: [-q * 0.28, 0, 0] });
  ekle(g, sil(0.045, 0.045, 1.62, 12), M('#ffd23f'), 0, 1.42, 0, { r: [0, 0, Math.PI / 2] });
  const p = new T.Group();
  p.position.y = 1.42;
  g.add(p);
  for (const s of [-1, 1]) ekle(p, sil(0.012, 0.012, 1.02, 6), M('#8d8d8d'), s * 0.27, -0.51, 0);
  ekle(p, kutu(0.66, 0.06, 0.26), M(AHSAP), 0, -1.03, 0);
  g.userData.canlandir = (t) => (p.rotation.x = Math.sin(t * 1.7) * 0.32);
  return g;
}
function cardak() {
  const g = new T.Group();
  ekle(g, sil(0.95, 0.98, 0.12, 6), M('#e8dcc5'), 0, 0.06, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6, x = Math.sin(a) * 0.78, z = Math.cos(a) * 0.78;
    ekle(g, sil(0.05, 0.06, 1.2, 12), M('#fff8e8'), x, 0.72, z);
    if (i !== 5) { const b = a + Math.PI / 6; ekle(g, kutu(0.72, 0.06, 0.05), M('#fff8e8'), Math.sin(b) * 0.68, 0.42, Math.cos(b) * 0.68, { r: [0, b, 0] }); }
  }
  ekle(g, sil(0.92, 0.92, 0.09, 6), M('#ffd9e2'), 0, 1.35, 0);
  ekle(g, new T.ConeGeometry(1.02, 0.62, 6), M('#f0608a', { flatShading: true }), 0, 1.7, 0);
  ekle(g, top(0.1), parlak('#ffcf2e'), 0, 2.05, 0);
  return g;
}
function kusevi() {
  const g = new T.Group();
  ekle(g, sil(0.04, 0.05, 1.05, 10), M(AHSAP2), 0, 0.52, 0);
  ekle(g, kutu(0.38, 0.34, 0.32), M('#64c7e8'), 0, 1.2, 0);
  for (const s of [-1, 1]) ekle(g, kutu(0.34, 0.05, 0.44), M('#f0608a'), s * 0.12, 1.46, 0, { r: [0, 0, -s * 0.75] });
  ekle(g, sil(0.075, 0.075, 0.02, 20), M('#3b2415'), 0, 1.22, 0.161, { r: [Math.PI / 2, 0, 0] });
  ekle(g, sil(0.014, 0.014, 0.14, 6), M(AHSAP2), 0, 1.1, 0.22, { r: [Math.PI / 2, 0, 0] });
  const k = new T.Group();
  k.position.set(0.02, 1.62, 0);
  g.add(k);
  ekle(k, top(0.1), M('#ffd23f'), 0, 0.05, 0, { s: [1, 0.95, 1.15] });
  ekle(k, top(0.068), M('#ffd23f'), 0, 0.16, 0.06);
  ekle(k, new T.ConeGeometry(0.022, 0.06, 8), M('#ff8a1f'), 0, 0.155, 0.14, { r: [Math.PI / 2, 0, 0] });
  for (const s of [-1, 1]) { ekle(k, top(0.012, 8), parlak('#20120b'), s * 0.035, 0.18, 0.115); ekle(k, top(0.05), M('#ffbe1f'), s * 0.09, 0.06, -0.01, { s: [0.4, 0.8, 1.2] }); }
  g.userData.canlandir = (t) => { k.position.y = 1.62 + Math.max(0, Math.sin(t * 2.4)) * 0.05; k.rotation.y = Math.sin(t * 0.7) * 0.7; };
  return g;
}
function golet() {
  const g = new T.Group(), su = suMat();
  const s = new T.Shape(), s2 = new T.Shape();
  for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2, r = 0.82 + Math.sin(a * 3) * 0.06 + Math.cos(a * 2) * 0.05; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); s2[i ? 'lineTo' : 'moveTo'](Math.cos(a) * (r + 0.06), Math.sin(a) * (r + 0.06)); }
  ekle(g, new T.ShapeGeometry(s2, 1), M('#d8bd86', { roughness: 1 }), 0, 0.012, 0, { r: [-Math.PI / 2, 0, 0], golge: false });
  ekle(g, new T.ShapeGeometry(s, 1), su, 0, 0.03, 0, { r: [-Math.PI / 2, 0, 0], golge: false });
  const z = zar(5);
  for (let i = 0; i < 17; i++) { const a = (i / 17) * Math.PI * 2, r = 0.86 + Math.sin(-a * 3) * 0.06 + Math.cos(a * 2) * 0.05; ekle(g, top(0.08 + z() * 0.045, 10), M(i % 2 ? TAS : TAS2), Math.cos(a) * r, 0.03, Math.sin(a) * r, { s: [1.1, 0.7, 1] }); }
  const y = [];
  for (const [x, w, b] of [[0.32, 0.2, 0.17], [-0.3, -0.24, 0.14], [0.1, -0.38, 0.12]]) {
    const n = new T.Group();
    n.position.set(x, 0.045, w);
    g.add(n);
    y.push(n);
    ekle(n, new T.CylinderGeometry(b, b, 0.018, 22, 1, false, 0.3, 5.7), M('#4faf45'));
    if (b > 0.13) for (let j = 0; j < 7; j++) { const a = (j / 7) * Math.PI * 2; ekle(n, top(0.045, 8), M('#ffb3d1'), Math.cos(a) * 0.05, 0.05, Math.sin(a) * 0.05, { s: [0.8, 1.2, 0.8] }); }
  }
  g.userData.canlandir = (t) => y.forEach((n, i) => { n.position.y = 0.045 + Math.sin(t * 1.4 + i * 2) * 0.008; n.rotation.y = Math.sin(t * 0.4 + i) * 0.25; });
  return g;
}
function kaya() {
  const g = new T.Group();
  [[0, 0.2, 0, 0.36, 1], [0.3, 0.11, 0.16, 0.2, 5], [-0.27, 0.09, 0.2, 0.16, 9]].forEach(([x, y, z, r, t], i) => {
    const geo = new T.IcosahedronGeometry(r, 1), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const a = Math.sin(p.getX(k) * 31 + t) * Math.cos(p.getY(k) * 27 + t) * Math.sin(p.getZ(k) * 29 + t); p.setXYZ(k, p.getX(k) * (1 + a * 0.15), p.getY(k) * (0.8 + a * 0.12), p.getZ(k) * (1 + a * 0.15)); }
    geo.computeVertexNormals();
    ekle(g, geo, M(i ? '#b9b2a8' : '#a8a096', { flatShading: true, roughness: 0.9 }), x, y, z);
  });
  ekle(g, top(0.2, 12), M('#6fbf45', { roughness: 1 }), -0.05, 0.42, -0.02, { s: [1.1, 0.28, 0.9] });
  return g;
}
function cilek() {
  const g = new T.Group();
  ekle(g, kutu(0.74, 0.14, 0.74, 0.04), M(TAS2), 0, 0.07, 0);
  ekle(g, sil(0.24, 0.3, 0.42, 24), M(TAS), 0, 0.34, 0);
  ekle(g, sil(0.33, 0.27, 0.08, 24), M(TAS), 0, 0.58, 0);
  const pr = [[0, 0], [0.12, 0.02], [0.24, 0.13], [0.33, 0.3], [0.37, 0.46], [0.34, 0.6], [0.22, 0.7], [0.08, 0.72], [0, 0.72]].map(([x, y]) => new T.Vector2(x, y));
  const c = new T.Group();
  c.position.y = 0.6;
  g.add(c);
  ekle(c, new T.LatheGeometry(new T.SplineCurve(pr).getPoints(40), 40), new T.MeshPhysicalMaterial({ color: '#f0213a', roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.1, emissive: '#7a0010', emissiveIntensity: 0.25 }));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) {
    const a = ((i + (j % 2) / 2) / 9) * Math.PI * 2, y = 0.17 + j * 0.14, r = [0.262, 0.345, 0.372, 0.33][j];
    if (Math.cos(a) > 0.55 && j > 0 && j < 3) continue;
    ekle(c, top(0.02, 8), parlak('#ffd84a'), Math.sin(a) * r, y, Math.cos(a) * r, { s: [0.7, 1.2, 0.7], golge: false });
  }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; ekle(c, new T.ConeGeometry(0.08, 0.28, 5), M('#4fb83c'), Math.sin(a) * 0.15, 0.73, Math.cos(a) * 0.15, { r: [Math.cos(a) * 1.75, 0, -Math.sin(a) * 1.75] }); }
  ekle(c, sil(0.025, 0.03, 0.14, 8), M(YESIL2), 0, 0.8, 0);
  yuz(c, 0, 0.42, 0.365, 1.05);
  return g;
}
function cali() {
  const g = new T.Group();
  [[0, 0.3, 0, 0.34, YESIL], [0.27, 0.23, 0.07, 0.25, YESIL2], [-0.27, 0.23, 0.05, 0.26, YESIL3]].forEach(([x, y, z, r, c], i) => ekle(g, yaprak(r, i + 4), M(c, { roughness: 0.8 }), x, y, z));
  const z = zar(31);
  for (let i = 0; i < 14; i++) { const a = z() * Math.PI * 2, w = z() * 1.1 + 0.15; ekle(g, top(0.05, 8), M(['#ff6fa5', '#ffffff', '#ffc93c'][i % 3]), Math.cos(a) * Math.cos(w) * 0.46, 0.27 + Math.sin(w) * 0.32, Math.sin(a) * Math.cos(w) * 0.32); }
  return g;
}

// Aynı malzemeli duran parçaları tek örgüde toplar (telefonda çizim sayısı düşsün)
export function birlestir(g) {
  g.children.filter((c) => c.isGroup).forEach(birlestir);
  const k = new Map();
  for (const c of g.children) if (c.isMesh && !c.isInstancedMesh && !c.userData.ayri) { const a = c.material.uuid + c.castShadow; k.set(a, [...(k.get(a) || []), c]); }
  for (const l of k.values()) {
    if (l.length < 2) continue;
    const geo = l.map((c) => {
      c.updateMatrix();
      const n = (c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone()).applyMatrix4(c.matrix);
      for (const a of Object.keys(n.attributes)) if (a !== 'position' && a !== 'normal') n.deleteAttribute(a);
      return n;
    });
    const n = new T.Mesh(mergeGeometries(geo), l[0].material);
    n.castShadow = l[0].castShadow;
    n.receiveShadow = true;
    l.forEach((c) => { g.remove(c); c.geometry.dispose(); });
    g.add(n);
  }
  return g;
}

// ad, kısa tarif (ekran okuyucu ve kart), boyut [en, derinlik], kur, duz: üstüne başka şey konabilen yassı ürün
export const URUNLER = {
  agac: { ad: 'Meyve ağacı', tarif: 'Yuvarlak yeşil taçlı, kırmızı, turuncu ve sarı meyveli ağaç', b: [1, 1], kur: agac },
  cam: { ad: 'Çam ağacı', tarif: 'Üç katlı, tepesinde altın yıldız olan çam', b: [1, 1], kur: cam },
  cali: { ad: 'Çiçekli çalı', tarif: 'Pembe, beyaz ve sarı çiçekli alçak çalı', b: [1, 1], kur: cali },
  cicek: { ad: 'Çiçek tarhı', tarif: 'Ahşap kenarlı, on altı renkli çiçek', b: [1, 1], kur: cicek },
  cit: { ad: 'Çit', tarif: 'Sivri uçlu beyaz bahçe çiti, yan yana birleşir', yonlu: true, b: [1, 0.3], kur: cit },
  yol: { ad: 'Taş yol', tarif: 'Dört açık renk yassı taş, yan yana birleşir', b: [1, 1], kur: yol, duz: true },
  cesme: { ad: 'Çeşme', tarif: 'İki katlı taş çeşme, tepesinde dönen pembe kristal', b: [2, 2], kur: cesme },
  golet: { ad: 'Gölet', tarif: 'Taş kenarlı küçük gölet, yüzen nilüferler', b: [2, 2], kur: golet, duz: true },
  kopru: { ad: 'Köprü', tarif: 'Kavisli ahşap köprü, göletin üstüne de konur', yonlu: true, b: [2, 1], kur: kopru },
  bank: { ad: 'Bank', tarif: 'Sırtlıklı ahşap oturma bankı', yonlu: true, b: [1, 0.6], kur: bank },
  fener: { ad: 'Fener', tarif: 'İnce direkli bahçe feneri, gece yanar', b: [0.5, 0.5], kur: fener },
  salincak: { ad: 'Salıncak', tarif: 'Kırmızı ayaklı, kendi kendine sallanan salıncak', yonlu: true, b: [1.6, 1], kur: salincak },
  cardak: { ad: 'Çardak', tarif: 'Altı beyaz direkli, pembe çatılı çardak', yonlu: true, b: [2, 2], kur: cardak },
  kusevi: { ad: 'Kuş evi', tarif: 'Direk üstünde mavi kuş evi, çatısında zıplayan sarı kuş', yonlu: true, b: [0.6, 0.6], kur: kusevi },
  kaya: { ad: 'Kayalık', tarif: 'Üstü yosunlu üç kaya', b: [1, 1], kur: kaya },
  cilek: { ad: 'Çilek heykeli', tarif: 'Taş kaide üstünde gülümseyen parlak çilek', yonlu: true, b: [0.8, 0.8], kur: cilek },
};
export { M, ekle, top, yaprak, zar, kutu };
