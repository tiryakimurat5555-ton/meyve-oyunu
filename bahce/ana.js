// Bahçem: 3B bahçe denemesi (23 Aralık 2026, Murat). Tarayıcı sayfası; oyun içinden expo-web-browser ile açılır. Derleme: bash bahce/derle.sh
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { URUNLER, birlestir, M, ekle, top, yaprak, zar, kutu } from './urunler.js';

const N = 10, Y = N / 2, KAYIT = 'prism-bahce-v1';
const $ = (i) => document.getElementById(i);
const rad = (d) => (d * Math.PI) / 180;
const sahneEl = $('sahne');
const yavas = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- sahne ----------
const cizici = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false, powerPreference: 'default' });
cizici.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
cizici.shadowMap.enabled = true;
cizici.shadowMap.type = T.PCFSoftShadowMap;
cizici.toneMapping = T.NeutralToneMapping;
$('tuval').style.cssText = 'position:absolute;inset:0';
$('tuval').append(cizici.domElement);
cizici.domElement.setAttribute('aria-hidden', 'true');
const sahne = new T.Scene();
const pm = new T.PMREMGenerator(cizici);
sahne.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const kam = new T.PerspectiveCamera(32, 1, 0.5, 200);
const gok = new T.HemisphereLight('#dff3ff', '#8fbf6a', 1);
const gunes = new T.DirectionalLight('#fff1d0', 2.6);
gunes.position.set(-7, 13, 7);
gunes.castShadow = true;
gunes.shadow.mapSize.set(2048, 2048);
Object.assign(gunes.shadow.camera, { left: -8.5, right: 8.5, top: 8.5, bottom: -8.5, near: 1, far: 34 });
gunes.shadow.bias = -0.0006;
gunes.shadow.normalBias = 0.03;
sahne.add(gok, gunes);
const isiklar = Array.from({ length: 6 }, () => { const l = new T.PointLight('#ffb84d', 0, 5, 1.6); sahne.add(l); return l; });

// Gök kubbe
const kubbe = new T.Mesh(new T.SphereGeometry(90, 24, 16), new T.ShaderMaterial({
  side: T.BackSide, depthWrite: false, uniforms: { u: { value: new T.Color() }, a: { value: new T.Color() } },
  vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'varying float h;uniform vec3 u;uniform vec3 a;void main(){gl_FragColor=vec4(mix(a,u,smoothstep(-.75,.25,h)),1.);\n#include <colorspace_fragment>\n}',
}));
sahne.add(kubbe);
// Ada
const ada = new T.Group();
sahne.add(ada);
ekle(ada, kutu(N + 1, 0.5, N + 1, 0.24), M('#6fae4b', { roughness: 0.95 }), 0, -0.25, 0, { golge: false });
ekle(ada, kutu(N + 0.7, 1.1, N + 0.7, 0.3), M('#a9713f', { roughness: 1 }), 0, -0.95, 0, { golge: false });
ekle(ada, kutu(N - 0.9, 0.9, N - 0.9, 0.35), M('#8a5a31', { roughness: 1 }), 0, -1.75, 0, { golge: false });
{
  // Dama çimen: gören oyuncu kareleri hafifçe seçer
  const c = document.createElement('canvas');
  c.width = c.height = 640;
  const x = c.getContext('2d'), z = zar(3);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { x.fillStyle = (i + j) % 2 ? '#7dbb58' : '#73b24f'; x.fillRect(i * 64, j * 64, 64, 64); }
  for (let i = 0; i < 2600; i++) { x.strokeStyle = z() > 0.5 ? 'rgba(175,220,130,.5)' : 'rgba(75,140,55,.35)'; const a = z() * 640, b = z() * 640; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (z() - 0.5) * 5, b - 6); x.stroke(); }
  const d = new T.CanvasTexture(c);
  d.colorSpace = T.SRGBColorSpace;
  d.anisotropy = 4;
  const yer = new T.Mesh(new T.PlaneGeometry(N, N), new T.MeshStandardMaterial({ map: d, roughness: 0.95 }));
  yer.rotation.x = -Math.PI / 2;
  yer.position.y = 0.004;
  yer.receiveShadow = true;
  ada.add(yer);
  // Kenarda küçük taşlar ve çiçekler
  for (let i = 0; i < 44; i++) {
    const k = Math.floor(z() * 4), u = (z() - 0.5) * (N + 0.5), e = Y + 0.22, p = [[u, e], [u, -e], [e, u], [-e, u]][k];
    if (i % 3) ekle(ada, top(0.05, 8), M(['#ffffff', '#ffd23f', '#ff8fb5'][i % 3]), p[0], 0.05, p[1]);
    else ekle(ada, top(0.09, 8), M('#c9c2b6'), p[0], 0.02, p[1], { s: [1.2, 0.7, 1] });
  }
}
const bulutlar = [[-4.5, -7, -13, 1.25], [4.5, -9, -15, 1.5], [0, -14, -20, 1.2], [-15, -4, -4, 1.4], [15, -3, -6, 1.3], [-2.5, -6, 8.5, 0.85], [3, -7, 9.5, 1]].map(([x, y, z, s]) => {
  const g = new T.Group(), m = M('#ffffff', { roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.25 });
  [[0, 0, 0, 1], [1, -0.15, 0.1, 0.75], [-1, -0.18, 0, 0.7], [0.45, 0.35, -0.1, 0.7]].forEach(([a, b, c, r]) => ekle(g, top(r, 18), m, a, b, c, { golge: false, s: [1, 0.72, 0.9] }));
  g.position.set(x, y, z);
  g.scale.setScalar(s);
  sahne.add(g);
  return g;
});
const yildizlar = (() => {
  const z = zar(17), n = [];
  for (let i = 0; i < 260; i++) { const a = z() * Math.PI * 2, h = -0.98 + z() * 1.6, c = Math.sqrt(Math.max(0, 1 - h * h)); n.push(Math.cos(a) * c * 80, h * 80, Math.sin(a) * c * 80); }
  const p = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(n, 3)), new T.PointsMaterial({ color: '#fff6cf', size: 2.6, sizeAttenuation: false }));
  sahne.add(p);
  return p;
})();
// Seçim işareti
const isaret = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: '#ffe14d', transparent: true, opacity: 0.55, depthWrite: false }));
isaret.rotation.x = -Math.PI / 2;
isaret.visible = false;
const isaretG = new T.Group();
isaretG.add(isaret);
const ok = new T.Mesh(new T.ConeGeometry(0.13, 0.28, 3), new T.MeshBasicMaterial({ color: '#ff7b00' }));
ok.rotation.x = Math.PI / 2;
isaretG.add(ok);
isaretG.visible = false;
isaret.visible = true;
sahne.add(isaretG);

// ---------- ses (basit tınılar) ----------
let sesB;
function ses(...n) {
  try {
    sesB ||= new (window.AudioContext || window.webkitAudioContext)();
    sesB.resume();
    n.forEach((f, i) => {
      const o = sesB.createOscillator(), g = sesB.createGain(), s = sesB.currentTime + i * 0.08;
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0, s);
      g.gain.linearRampToValueAtTime(0.16, s + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.35);
      o.connect(g).connect(sesB.destination);
      o.start(s);
      o.stop(s + 0.4);
    });
  } catch {}
}

// ---------- durum ----------
let parca = []; // { k, x, z, a, g }
let sec = null;
let kareli = true;
let gece = false;
const gecmis = [];
const yalin = () => parca.map(({ k, x, z, a }) => ({ k, x: +x.toFixed(2), z: +z.toFixed(2), a }));
function kaydet() {
  try { localStorage.setItem(KAYIT, JSON.stringify({ parca: yalin(), gece, kareli })); } catch {}
}
function animsa() { gecmis.push(JSON.stringify(yalin())); if (gecmis.length > 60) gecmis.shift(); }
let notZ;
function soyle(m) {
  const c = $('canli');
  c.textContent = '';
  setTimeout(() => (c.textContent = m), 60);
  $('not').textContent = m;
  $('not').classList.add('ac');
  clearTimeout(notZ);
  notZ = setTimeout(() => $('not').classList.remove('ac'), 2200);
}
const sut = (x) => Math.max(1, Math.min(N, Math.floor(x + Y + 1e-6) + 1));
const YON = ['öne', 'sağ öne', 'sağa', 'sağ arkaya', 'arkaya', 'sol arkaya', 'sola', 'sol öne'];
const yonSoz = (p) => (URUNLER[p.k].yonlu || p.a ? `, ${yonAd(p.a)} bakıyor` : '');
const yonAd = (a) => YON[Math.round(a / 45) % 8];
// İki karelik ürünün yeri: kapladığı en arka, en sol kare
const yer = (p) => { const [w, d] = boy(p), q = Math.round(p.a / 90) % 2, k = (b) => (Math.max(1, Math.round(b)) - 1) / 2; return `${sut(p.z - k(q ? w : d))}. sıra ${sut(p.x - k(q ? d : w))}. sütun`; };
function boy(p) { return URUNLER[p.k].b; }

// Dönmüş dikdörtgen çakışması (ayıran eksen)
function koseler(p, pay = 0.9) {
  const [w, d] = boy(p), c = Math.cos(rad(p.a)), s = Math.sin(rad(p.a));
  return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => { const x = (i * w * pay) / 2, z = (j * d * pay) / 2; return [p.x + x * c + z * s, p.z - x * s + z * c]; });
}
function carpar(p, q) {
  const A = koseler(p), B = koseler(q);
  for (const P of [A, B]) for (let i = 0; i < 2; i++) {
    const ex = P[i + 1][0] - P[i][0], ez = P[i + 1][1] - P[i][1], nx = -ez, nz = ex;
    const iz = (Q) => Q.map(([x, z]) => x * nx + z * nz), a = iz(A), b = iz(B);
    if (Math.max(...a) <= Math.min(...b) || Math.max(...b) <= Math.min(...a)) return false;
  }
  return true;
}
const engel = (p) => parca.find((q) => q !== p && !!URUNLER[q.k].duz === !!URUNLER[p.k].duz && carpar(p, q));
const tasar = (p) => koseler(p, 1).some(([x, z]) => Math.abs(x) > Y + 0.26 || Math.abs(z) > Y + 0.26);
function otur(p) {
  if (kareli) {
    const [w, d] = boy(p), don = Math.round(p.a / 90) % 2, bx = Math.round(don ? d : w), bz = Math.round(don ? w : d);
    const f = (v, b) => (b % 2 ? Math.floor(v) + 0.5 : Math.round(v));
    p.x = f(p.x, Math.max(1, bx));
    p.z = f(p.z, Math.max(1, bz));
  }
  const ks = koseler(p, 1), mx = Math.max(...ks.map((k) => Math.abs(k[0] - p.x))), mz = Math.max(...ks.map((k) => Math.abs(k[1] - p.z)));
  const kis = (v, m) => Math.max(-Y + Math.min(m, Y) - 0.2 * (m % 0.5 > 0.01), Math.min(Y - Math.min(m, Y) + 0.2 * (m % 0.5 > 0.01), v));
  p.x = kis(p.x, mx);
  p.z = kis(p.z, mz);
  return p;
}
let golgeYeni = true;
function yerles(p) {
  p.g.position.set(p.x, 0, p.z);
  p.g.rotation.y = rad(p.a);
  golgeYeni = true;
  if (p === sec) isaretle();
}
function isaretle() {
  isaretG.visible = !!sec;
  if (!sec) return;
  const [w, d] = boy(sec);
  isaretG.position.set(sec.x, 0.085, sec.z);
  isaretG.rotation.y = rad(sec.a);
  isaret.scale.set(w + 0.12, d + 0.12, 1);
  ok.position.set(0, 0.02, d / 2 + 0.28);
  isaret.material.color.set(engel(sec) ? '#ff4433' : '#ffe14d');
}
function kur(o) {
  const g = birlestir(URUNLER[o.k].kur());
  const p = { ...o, g };
  g.userData.p = p;
  sahne.add(g);
  parca.push(p);
  g.userData.gece?.(gece);
  yerles(p);
  return p;
}
function at(p) { sahne.remove(p.g); parca = parca.filter((q) => q !== p); golgeYeni = true; }
function yukle(l) { [...parca].forEach(at); l.filter((o) => URUNLER[o.k]).forEach(kur); isikDagit(); etiketle(); }
function isikDagit() {
  const f = parca.filter((p) => p.g.userData.isik);
  isiklar.forEach((l, i) => { l.intensity = gece && f[i] ? 9 : 0; if (f[i]) l.position.set(f[i].x, 1.35, f[i].z); });
}

// ---------- işlemler ----------
function secili(p, odak) {
  sec = p;
  $('duz').hidden = !p;
  $('secim').hidden = !!p;
  if (p) {
    baslik();
    $('aci').value = p.a;
    if (odak) setTimeout(() => $('duzAd').focus({ preventScroll: true }), 350);
  }
  isaretle();
  olc();
}
function baslik() {
  $('duzAd').textContent = `${URUNLER[sec.k].ad}, ${yer(sec)}`;
  $('aci').value = sec.a;
  $('aci').setAttribute('aria-valuetext', `${sec.a} derece, ${yonAd(sec.a)} bakıyor`);
}
function bitir(p, m) {
  yerles(p);
  isikDagit();
  baslik();
  etiketle();
  kaydet();
  if (m) soyle(m);
}
// Verilen noktaya en yakın boş yer
function bosYer(p) {
  const x0 = p.x, z0 = p.z, yerler = [];
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) yerler.push([x0 + i * 0.5, z0 + j * 0.5, i * i + j * j]);
  yerler.sort((a, b) => a[2] - b[2]);
  // Önce tamamen boş yer; yoksa yol / gölet üstü de olur. Köprü baştan göletin üstüne konabilir.
  for (const sade of p.k === 'kopru' ? [false] : [true, false]) for (const [x, z] of yerler) {
    if (Math.abs(x) > Y || Math.abs(z) > Y) continue;
    p.x = x;
    p.z = z;
    otur(p);
    if (!engel(p) && !tasar(p) && !(sade && parca.some((q) => q !== p && carpar(p, q)))) return true;
  }
  p.x = x0;
  p.z = z0;
  return false;
}
function urunEkle(k, x = 0, z = 0, a = 0) {
  if (parca.length >= 120) return soyle('Bahçe doldu, en çok 120 ürün');
  const o = { k, x, z, a };
  const d = { ...o };
  if (!bosYer(d)) return soyle('Boş yer kalmadı');
  animsa();
  const p = kur(d);
  p.g.scale.setScalar(yavas ? 1 : 0.01);
  p.dogus = performance.now();
  ses(523, 784);
  secili(p, true);
  bitir(p, `${URUNLER[k].ad} eklendi, ${yer(p)}`);
}
function tasi(p, x, z, m = true, on = '') {
  const e = { x: p.x, z: p.z };
  p.x = x;
  p.z = z;
  otur(p);
  const b = engel(p);
  if (b) { Object.assign(p, e); ses(196); soyle(`Burası dolu, ${URUNLER[b.k].ad}`); return false; }
  const s = { x: p.x, z: p.z };
  Object.assign(p, e);
  animsa();
  Object.assign(p, s);
  ses(440);
  bitir(p, m && on + yer(p));
  return true;
}
function cevir(p, a) {
  a = ((Math.round(a) % 360) + 360) % 360;
  const e = { x: p.x, z: p.z, a: p.a };
  animsa();
  p.a = a;
  otur(p);
  const b = engel(p);
  if (b) { Object.assign(p, e); gecmis.pop(); ses(196); baslik(); soyle(`Dönemiyor, ${URUNLER[b.k].ad} engelliyor`); return; }
  ses(587);
  bitir(p, `${a} derece, ${yonAd(a)} bakıyor`);
}

// ---------- kareler (ekran okuyucu) ----------
const kareEl = [];
for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
  const b = document.createElement('button');
  b.dataset.r = r;
  b.dataset.c = c;
  $('kareler').append(b);
  kareEl.push(b);
}
function kapsayan(x, z) {
  const n = { k: 'fener', x, z, a: 0 };
  let duz = null;
  for (const p of parca) {
    const c = Math.cos(rad(p.a)), s = Math.sin(rad(p.a)), dx = x - p.x, dz = z - p.z, [w, d] = boy(p);
    if (Math.abs(dx * c - dz * s) <= Math.max(w, 0.9) / 2 && Math.abs(dx * s + dz * c) <= Math.max(d, 0.9) / 2) { if (!URUNLER[p.k].duz) return p; duz = p; }
  }
  return duz;
}
function etiketle() {
  for (const b of kareEl) {
    const r = +b.dataset.r, c = +b.dataset.c, p = kapsayan(c - Y + 0.5, r - Y + 0.5);
    b.setAttribute('aria-label', `${p ? `${URUNLER[p.k].ad}${yonSoz(p)}` : 'Boş'}, ${r + 1}. sıra ${c + 1}. sütun${p && p === sec ? ', seçili' : ''}`);
  }
}
const v = new T.Vector3();
function kareYerlestir() {
  const g = sahneEl.clientWidth, h = sahneEl.clientHeight;
  for (const b of kareEl) {
    v.set(+b.dataset.c - Y + 0.5, 0, +b.dataset.r - Y + 0.5).project(kam);
    // Yakın bakışta ekran dışında kalan kareler kenarda durur (okuyucu yine ulaşır, sahne kaymaz)
    const on = v.z < 1 ? 1 : -1, kis = (s, m) => Math.max(14, Math.min(m - 14, s));
    b.style.left = kis(((v.x * on + 1) / 2) * g, g) + 'px';
    b.style.top = kis(((1 - v.y * on) / 2) * h, h) + 'px';
  }
}

// ---------- kamera ----------
const BAS = { yon: 0.0, egim: 0.86, uzak: 1, tx: 0, tz: 0 };
let bak = { ...BAS };
let temel = 22;
function kamera() {
  const d = temel * bak.uzak, e = bak.egim;
  kam.position.set(bak.tx + Math.sin(bak.yon) * Math.cos(e) * d, Math.sin(e) * d, bak.tz + Math.cos(bak.yon) * Math.cos(e) * d);
  kam.lookAt(bak.tx, 0.1, bak.tz);
  kam.updateMatrixWorld();
  kareYerlestir();
}
function olc() {
  const g = sahneEl.clientWidth, h = sahneEl.clientHeight;
  if (!g || !h) return;
  cizici.setSize(g, h, false);
  kam.aspect = g / h;
  kam.updateProjectionMatrix();
  const yar = Math.tan(rad(16));
  temel = Math.max((N * 0.6) / (yar * kam.aspect) + 3.2, (N * 0.58) / yar);
  kamera();
}
sahneEl.addEventListener('scroll', () => sahneEl.scrollTo(0, 0));
new ResizeObserver(olc).observe(sahneEl);

// ---------- dokunma ----------
const isin = new T.Raycaster(), duzlem = new T.Plane(new T.Vector3(0, 1, 0), 0), nokta = new T.Vector3();
function isinAt(x, y) {
  const k = cizici.domElement.getBoundingClientRect();
  isin.setFromCamera({ x: ((x - k.left) / k.width) * 2 - 1, y: -((y - k.top) / k.height) * 2 + 1 }, kam);
}
function zemin(x, y) { isinAt(x, y); return isin.ray.intersectPlane(duzlem, nokta) ? nokta.clone() : null; }
function vur(x, y) {
  isinAt(x, y);
  const h = isin.intersectObjects(parca.map((p) => p.g), true)[0];
  let o = h && h.object;
  while (o && !o.userData.p) o = o.parent;
  return o ? o.userData.p : null;
}
const par = new Map();
let tut = null, oynadi = false, son2 = null, basX = 0, basY = 0, basZaman = 0;
sahneEl.addEventListener('pointerdown', (e) => {
  par.set(e.pointerId, { x: e.clientX, y: e.clientY });
  gecis = null;
  if (par.size === 1) {
    oynadi = false;
    basX = e.clientX; basY = e.clientY; basZaman = e.timeStamp;
    const p = vur(e.clientX, e.clientY), z = zemin(e.clientX, e.clientY);
    tut = sec && p === sec && z ? { dx: sec.x - z.x, dz: sec.z - z.z, e: { x: sec.x, z: sec.z } } : null;
  } else { tut = null; oynadi = true; son2 = null; }
});
addEventListener('pointermove', (e) => {
  const q = par.get(e.pointerId);
  if (!q) return;
  const dx = e.clientX - q.x, dy = e.clientY - q.y;
  if (!oynadi && Math.hypot(e.clientX - basX, e.clientY - basY) < 8) return;
  oynadi = true;
  q.x = e.clientX; q.y = e.clientY;
  if (par.size === 1) {
    if (tut) {
      const z = zemin(e.clientX, e.clientY);
      if (z) { sec.x = z.x + tut.dx; sec.z = z.z + tut.dz; otur(sec); yerles(sec); }
    } else {
      bak.yon -= dx * 0.008;
      bak.egim = Math.max(0.3, Math.min(1.45, bak.egim + dy * 0.006));
      kamera();
    }
  } else if (par.size === 2) {
    const [a, b] = [...par.values()], u = Math.hypot(a.x - b.x, a.y - b.y), ox = (a.x + b.x) / 2, oy = (a.y + b.y) / 2;
    if (son2) {
      bak.uzak = Math.max(0.28, Math.min(1.5, (bak.uzak * son2.u) / u));
      const k = (temel * bak.uzak * 0.6) / sahneEl.clientHeight, mx = (ox - son2.ox) * k, my = (oy - son2.oy) * k, c = Math.cos(bak.yon), s = Math.sin(bak.yon);
      bak.tx = Math.max(-Y, Math.min(Y, bak.tx - mx * c - my * s));
      bak.tz = Math.max(-Y, Math.min(Y, bak.tz + mx * s - my * c));
      kamera();
    }
    son2 = { u, ox, oy };
  }
});
const birak = (e) => {
  if (!par.delete(e.pointerId)) return;
  son2 = null;
  if (tut && oynadi) {
    const s = { x: sec.x, z: sec.z };
    Object.assign(sec, tut.e);
    if (Math.hypot(s.x - sec.x, s.z - sec.z) > 0.01) tasi(sec, s.x, s.z);
    yerles(sec);
  }
  tut = null;
};
addEventListener('pointerup', birak);
addEventListener('pointercancel', birak);
sahneEl.addEventListener('wheel', (e) => { e.preventDefault(); bak.uzak = Math.max(0.28, Math.min(1.5, bak.uzak * (1 + e.deltaY * 0.001))); kamera(); }, { passive: false });
sahneEl.addEventListener('click', (e) => {
  const kare = e.target.closest('#kareler button');
  let okuyucu = false;
  if (kare) { const k = kare.getBoundingClientRect(); okuyucu = e.detail === 0 || (Math.abs(e.clientX - k.left - k.width / 2) < 1.01 && Math.abs(e.clientY - k.top - k.height / 2) < 1.01); }
  if (!okuyucu && oynadi) return;
  let p, x, z;
  if (okuyucu) { x = +kare.dataset.c - Y + 0.5; z = +kare.dataset.r - Y + 0.5; p = kapsayan(x, z); }
  else { p = vur(e.clientX, e.clientY); const q = zemin(e.clientX, e.clientY); if (q) ({ x, z } = q); }
  // Köprü gibi ürünler yassı ürünün (gölet) üstüne konabilir
  const ustune = p && sec && p !== sec && URUNLER[p.k].duz && !URUNLER[sec.k].duz;
  if (p && !ustune) {
    if (p === sec) return soyle(`${URUNLER[p.k].ad} zaten seçili`);
    ses(659);
    secili(p, true);
    etiketle();
    return soyle(`${URUNLER[p.k].ad} seçildi`);
  }
  if (x == null || Math.abs(x) > Y || Math.abs(z) > Y) return sec && birakSec();
  if (sec) tasi(sec, x, z);
  else soyle(`Boş, ${sut(z)}. sıra ${sut(x)}. sütun. Aşağıdan ürün seç`);
});

// ---------- düğmeler ----------
function birakSec() { const a = sec && URUNLER[sec.k].ad; secili(null); etiketle(); return a; }
document.querySelectorAll('[data-y]').forEach((b) => (b.onclick = () => {
  const d = { sol: [-1, 0], sag: [1, 0], ileri: [0, -1], geri: [0, 1] }[b.dataset.y];
  const t = Math.round(bak.yon / (Math.PI / 2)) * (Math.PI / 2), c = Math.round(Math.cos(t)), s = Math.round(Math.sin(t));
  const dx = d[0] * c + d[1] * s, dz = -d[0] * s + d[1] * c, adim = kareli ? 1 : 0.25;
  const e = { x: sec.x, z: sec.z };
  const atlanan = new Set();
  // Dolu yerin üstünden atlar
  for (let i = 1; i <= N * (kareli ? 1 : 4); i++) {
    const q = otur({ ...sec, x: e.x + dx * adim * i, z: e.z + dz * adim * i });
    if (Math.hypot(q.x - e.x, q.z - e.z) < 0.05) break;
    q.g = sec.g;
    const b = parca.find((r) => r !== sec && !!URUNLER[r.k].duz === !!URUNLER[sec.k].duz && carpar(q, r));
    if (!b) return tasi(sec, q.x, q.z, true, atlanan.size ? `${[...atlanan].join(' ve ')} atlandı, ` : '');
    atlanan.add(URUNLER[b.k].ad);
  }
  ses(196);
  soyle(atlanan.size ? `Bu yönde boş yer yok, ${[...atlanan].join(' ve ')} var` : 'Bahçenin kenarı');
}));
$('donSol').onclick = () => cevir(sec, sec.a - (kareli ? 45 : 15));
$('donSag').onclick = () => cevir(sec, sec.a + (kareli ? 45 : 15));
$('aci').oninput = () => cevir(sec, +$('aci').value);
$('kopya').onclick = () => { const s = sec, c = Math.cos(rad(s.a)), w = boy(s)[0]; urunEkle(s.k, s.x + w * c, s.z - w * Math.sin(rad(s.a)), s.a); };
$('sil').onclick = () => { const p = sec; kareyeOdak(p); const a = URUNLER[p.k].ad; animsa(); at(p); birakSec(); isikDagit(); etiketle(); kaydet(); ses(392, 262); soyle(`${a} kaldırıldı`); };
const kareyeOdak = (p) => { const b = kareEl[(sut(p.z) - 1) * N + sut(p.x) - 1]; setTimeout(() => b.focus({ preventScroll: true }), 300); };
$('tamam').onclick = () => { const p = sec, a = birakSec(); kareyeOdak(p); ses(523, 659, 784); soyle(`${a} yerleşti`); };
$('geri').onclick = () => { if (!gecmis.length) return soyle('Geri alınacak bir şey yok'); if (sec) birakSec(); yukle(JSON.parse(gecmis.pop())); kaydet(); ses(330); soyle('Geri alındı'); };
function geceYap(g) {
  gece = g;
  $('gece').setAttribute('aria-pressed', g);
  kubbe.material.uniforms.u.value.set(g ? '#16245c' : '#57b8f5');
  kubbe.material.uniforms.a.value.set(g ? '#54509a' : '#e4f6ff');
  gunes.intensity = g ? 0.9 : 2.2;
  gunes.color.set(g ? '#9db4ff' : '#fff1d0');
  gok.intensity = g ? 0.4 : 0.75;
  gok.color.set(g ? '#6f82d8' : '#dff3ff');
  sahne.environmentIntensity = g ? 0.14 : 0.36;
  yildizlar.visible = g;
  cizici.toneMappingExposure = 1;
  bulutlar[0].children[0].material.emissiveIntensity = g ? 0.02 : 0.25;
  parca.forEach((p) => p.g.userData.gece?.(g));
  isikDagit();
  golgeYeni = true;
}
$('gece').onclick = () => { geceYap(!gece); kaydet(); ses(440, 330); soyle(gece ? 'Gece oldu, fenerler yandı' : 'Gündüz oldu'); };
$('kare').onclick = () => { kareli = !kareli; $('kare').setAttribute('aria-pressed', kareli); $('aci').step = kareli ? 15 : 5; kaydet(); soyle(kareli ? 'Kareye oturtma açık' : 'Serbest yerleştirme, küçük adımlarla taşınır'); };
// Kamera düğmesi üç bakış arasında döner: tüm bahçe, yakın (seçili ürün ya da orta), üstten
let bakis = 0, gecis = null;
$('bak').onclick = () => {
  bakis = (bakis + 1) % 3;
  const h = [{ ...BAS }, { yon: 0.45, egim: 0.55, uzak: 0.5, tx: sec ? sec.x : 0, tz: sec ? sec.z : 0 }, { ...BAS, egim: 1.45, uzak: 1.02 }][bakis], ad = ['tüm bahçe', 'yakın', 'üstten'][bakis];
  bak.yon = ((((bak.yon + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
  if (yavas) { bak = h; kamera(); } else gecis = { a: { ...bak }, h, t: performance.now() };
  $('bak').setAttribute('aria-label', `Kamera, ${ad}`);
  soyle(`Kamera: ${ad}`);
};
$('temiz').onclick = () => { if (!parca.length) return soyle('Bahçe zaten boş'); $('onay').hidden = false; $('uy').inert = true; setTimeout(() => $('onayYazi').focus(), 100); };
const onayKapat = () => { $('onay').hidden = true; $('uy').inert = false; $('temiz').focus(); };
$('onayHayir').onclick = onayKapat;
$('onayEvet').onclick = () => { onayKapat(); animsa(); if (sec) birakSec(); yukle([]); kaydet(); soyle('Bahçe boşaltıldı. Geri al ile dönebilirsin'); };
$('foto').onclick = () => {
  const g = isaretG.visible;
  isaretG.visible = false;
  cizici.render(sahne, kam);
  cizici.domElement.toBlob(async (b) => {
    const f = new File([b], 'bahcem.png', { type: 'image/png' });
    try {
      if (navigator.canShare?.({ files: [f] })) return await navigator.share({ files: [f], title: 'Bahçem' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = 'bahcem.png';
      a.click();
    } catch (h) { if (h.name !== 'AbortError') soyle('Fotoğraf paylaşılamadı'); }
  }, 'image/png');
  isaretG.visible = g;
};

// ---------- ürün rafı: küçük resimler aynı modellerden ----------
{
  const r = new T.WebGLRenderTarget(1, 1);
  r.dispose();
  const s2 = new T.Scene();
  s2.environment = sahne.environment;
  s2.environmentIntensity = 0.6;
  const l = new T.DirectionalLight('#fff4dd', 2.6);
  l.position.set(-4, 5, 2.5);
  s2.add(l, new T.HemisphereLight('#ffffff', '#b9d59a', 0.8));
  const k2 = new T.PerspectiveCamera(26, 1, 0.1, 50), c2 = document.createElement('canvas');
  c2.width = c2.height = 168;
  const x2 = c2.getContext('2d');
  cizici.setPixelRatio(1);
  cizici.setSize(168, 168, false);
  cizici.setClearColor(0, 0);
  cizici.toneMappingExposure = 0.95;
  for (const [k, u] of Object.entries(URUNLER)) {
    const g = u.kur();
    g.rotation.y = k === 'cilek' ? -0.3 : -0.55;
    s2.add(g);
    const kure = new T.Box3().setFromObject(g).getBoundingSphere(new T.Sphere());
    const m = kure.radius / Math.sin(rad(13)) * 0.93;
    k2.position.set(0, kure.center.y + m * 0.42, m * 0.907);
    k2.lookAt(0, kure.center.y, 0);
    cizici.render(s2, k2);
    x2.clearRect(0, 0, 168, 168);
    x2.drawImage(cizici.domElement, 0, 0);
    const li = document.createElement('li'), b = document.createElement('button'), i = new Image(), a = document.createElement('span');
    b.className = 'pano';
    i.src = c2.toDataURL();
    i.alt = '';
    a.textContent = u.ad;
    b.append(i, a);
    b.setAttribute('aria-label', `${u.ad} ekle. ${u.tarif}`);
    b.onclick = () => urunEkle(k, Math.round(bak.tx) + 0.01, Math.round(bak.tz) + 0.01);
    li.append(b);
    $('raf').append(li);
    s2.remove(g);
  }
  cizici.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
}

// ---------- başlangıç ----------
const ILK = [
  { k: 'cesme', x: 0, z: 0, a: 0 }, { k: 'agac', x: -3.5, z: -3.5, a: 0 }, { k: 'cam', x: 3.5, z: -3.5, a: 0 }, { k: 'cilek', x: 0.5, z: -3.5, a: 0 },
  { k: 'yol', x: 0.5, z: 1.5, a: 0 }, { k: 'yol', x: 0.5, z: 2.5, a: 0 }, { k: 'yol', x: 0.5, z: 3.5, a: 0 }, { k: 'fener', x: -1.5, z: 2.5, a: 0 }, { k: 'bank', x: 2.5, z: 0.5, a: 270 }, { k: 'cicek', x: -2.5, z: 0.5, a: 0 },
];
let k0 = null;
try { k0 = JSON.parse(localStorage.getItem(KAYIT)); } catch {}
kareli = k0 ? k0.kareli !== false : true;
$('kare').setAttribute('aria-pressed', kareli);
$('aci').step = kareli ? 15 : 5;
yukle(k0 && Array.isArray(k0.parca) ? k0.parca : ILK);
geceYap(!!(k0 && k0.gece));
olc();
cizici.shadowMap.autoUpdate = false;
const basla = performance.now();
let kareNo = 0;
cizici.setAnimationLoop(() => {
  const t = (performance.now() - basla) / 1000;
  if (gecis) {
    const f = Math.min(1, (performance.now() - gecis.t) / 650), e = 1 - (1 - f) ** 3;
    for (const k in gecis.h) bak[k] = gecis.a[k] + (gecis.h[k] - gecis.a[k]) * e;
    kamera();
    if (f === 1) gecis = null;
  }
  for (const p of parca) {
    if (!yavas) p.g.userData.canlandir?.(t);
    if (p.dogus) { const f = Math.min(1, (performance.now() - p.dogus) / 420); p.g.scale.setScalar(f < 1 ? 1 + 2.7 * (f - 1) ** 3 + 1.7 * (f - 1) ** 2 : 1); golgeYeni = true; if (f === 1) p.dogus = 0; }
  }
  if (!yavas) { bulutlar.forEach((b, i) => (b.position.y += Math.sin(t * 0.5 + i) * 0.002)); ok.position.y = 0.05 + Math.abs(Math.sin(t * 3)) * 0.08; }
  if (golgeYeni || ++kareNo % 4 === 0) { cizici.shadowMap.needsUpdate = true; golgeYeni = false; }
  cizici.render(sahne, kam);
});
$('yukle').hidden = true;
// İkinci açılış önbellekten gelsin
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
window.__bahce = { yalin, urunEkle, yukle, bakAyarla: (o) => { Object.assign(bak, o); kamera(); }, sec: () => sec };
