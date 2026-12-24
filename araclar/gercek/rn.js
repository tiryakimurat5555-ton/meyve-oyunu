// Gerçekçi React Native önizlemesi (24 Aralık 2026). Yerleşimi telefondaki motor (Yoga, 3x ızgara) hesaplar, yazılar ölçülür,
// animasyonlar gerçek süre ve eğriyle oynar. Eski web-deneme taklidi (CSS yerleşimi, anlık animasyon) görüntü denetimi için KULLANILMAZ.
import React from 'react';
export * from '../web-deneme/rn-taklit.js';

let Y = null;
let ayar = null;
export function yogaKur(y) {
  Y = y;
  ayar = Y.Config.create();
  ayar.setUseWebDefaults(false);
  ayar.setPointScaleFactor(window.devicePixelRatio || 3);
  ayar.setErrata(Y.ERRATA_ALL);
}

// ---------- Animated ----------
const simdi = () => performance.now();
const etkin = new Set();
const bagli = new Set(); // ekrandaki Animated öğeler
let kare = 0;
let kirli = false;
function kareIste() {
  if (!kare) kare = requestAnimationFrame(kareYap);
}
function kareYap() {
  kare = 0;
  const t = simdi();
  for (const a of [...etkin]) a.adim(t);
  if (kirli) {
    kirli = false;
    bagli.forEach((f) => f());
  }
  if (etkin.size) kareIste();
}
const deg = (x) => (x && typeof x.__al === 'function' ? x.__al() : x);
const degisti = () => {
  kirli = true;
  kareIste();
};
class Dugum {
  interpolate(c) {
    return new Ara(this, c);
  }
}
class Deger extends Dugum {
  constructor(v) {
    super();
    this._v = v;
    this.ilk = v;
    this.anim = null;
  }
  __al() {
    return this._v;
  }
  yaz(v) {
    if (v !== this._v) {
      this._v = v;
      degisti();
    }
  }
  setValue(v) {
    if (this.anim) this.anim.kes();
    this.ilk = v;
    this.yaz(v);
  }
  stopAnimation(cb) {
    if (this.anim) this.anim.kes();
    if (cb) cb(this._v);
  }
  resetAnimation(cb) {
    if (this.anim) this.anim.kes();
    this.yaz(this.ilk);
    if (cb) cb(this._v);
  }
}
const ayir = (o) => {
  if (typeof o === 'number') return [o, ''];
  const m = String(o).match(/^(-?[\d.]+)(.*)$/);
  return m ? [parseFloat(m[1]), m[2]] : [0, String(o)];
};
class Ara extends Dugum {
  constructor(k, c) {
    super();
    this.k = k;
    this.c = c;
  }
  __al() {
    const c = this.c;
    const i = c.inputRange;
    const o = c.outputRange;
    let x = deg(this.k);
    const sol = c.extrapolateLeft || c.extrapolate || 'extend';
    const sag = c.extrapolateRight || c.extrapolate || 'extend';
    if (x < i[0] && sol === 'clamp') x = i[0];
    if (x > i[i.length - 1] && sag === 'clamp') x = i[i.length - 1];
    let j = 0;
    while (j < i.length - 2 && x >= i[j + 1]) j++;
    const [a, ek] = ayir(o[j]);
    const [b] = ayir(o[j + 1]);
    if (!ek === false && /^#|^rgb/.test(String(o[j]))) return o[j];
    let u = i[j + 1] === i[j] ? (x <= i[j] ? 0 : 1) : (x - i[j]) / (i[j + 1] - i[j]);
    if (c.easing) u = c.easing(u);
    const v = a + (b - a) * u;
    return ek ? v + ek : v;
  }
}
class Islem extends Dugum {
  constructor(a, b, f) {
    super();
    this.a = a;
    this.b = b;
    this.f = f;
  }
  __al() {
    return this.f(deg(this.a), deg(this.b));
  }
}
class DegerXY {
  constructor(v) {
    this.x = new Deger(v ? v.x : 0);
    this.y = new Deger(v ? v.y : 0);
  }
  setValue(v) {
    this.x.setValue(v.x);
    this.y.setValue(v.y);
  }
  stopAnimation(cb) {
    this.x.stopAnimation();
    this.y.stopAnimation();
    if (cb) cb({ x: this.x._v, y: this.y._v });
  }
}
// Tek değerlik hareket: f(geçen ms, başlangıç) → [değer, bitti]
function hareket(v, kurucu, gecikme) {
  let a = null;
  return {
    start(cb) {
      if (v.anim) v.anim.kes();
      const bas = v._v;
      const f = kurucu(bas);
      const t0 = simdi() + (gecikme || 0);
      a = {
        adim(t) {
          if (t < t0) return;
          const [d, b] = f(t - t0);
          v.yaz(d);
          if (b) a.son(true);
        },
        son(tamam) {
          etkin.delete(a);
          if (v.anim === a) v.anim = null;
          if (cb) {
            const c = cb;
            cb = null;
            c({ finished: tamam });
          }
        },
        kes() {
          a.son(false);
        },
      };
      v.anim = a;
      etkin.add(a);
      kareIste();
    },
    stop() {
      if (a && etkin.has(a)) a.kes();
    },
    reset() {
      v.resetAnimation();
    },
  };
}
const bezier = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
const xy = (v, cfg, f) => {
  if (!(v instanceof DegerXY)) return null;
  return paralel([f(v.x, { ...cfg, toValue: cfg.toValue.x }), f(v.y, { ...cfg, toValue: cfg.toValue.y })]);
};
const timing = (v, c) =>
  xy(v, c, timing) ||
  hareket(v, (bas) => {
    const s = c.duration === undefined ? 500 : c.duration;
    const e = c.easing || bezier;
    return (t) => {
      const hedef = deg(c.toValue);
      return t >= s ? [hedef, true] : [bas + (hedef - bas) * e(t / s), false];
    };
  }, c.delay);
function yayKatsayi(c) {
  if (c.stiffness !== undefined || c.damping !== undefined || c.mass !== undefined) return [c.stiffness ?? 100, c.damping ?? 10, c.mass ?? 1];
  let g = c.tension ?? 40;
  let s = c.friction ?? 7;
  if (c.bounciness !== undefined || c.speed !== undefined) {
    const n = (x, a, b) => (x - a) / (b - a);
    const p = (x, a, b) => a + x * (b - a);
    let b = p(n((c.bounciness ?? 8) / 1.7, 0, 20), 0, 0.8);
    g = p(n((c.speed ?? 12) / 1.7, 0, 20), 0.5, 200);
    const b3 = g <= 18 ? 0.0007 * g ** 3 - 0.031 * g ** 2 + 0.64 * g + 1.28 : g <= 44 ? 0.000044 * g ** 3 - 0.006 * g ** 2 + 0.36 * g + 2 : 0.00000045 * g ** 3 - 0.000332 * g ** 2 + 0.1078 * g + 5.84;
    s = p(2 * b - b * b, b3, 0.01);
  }
  return [(g - 30) * 3.62 + 194, (s - 8) * 3 + 25, 1];
}
const spring = (v, c) =>
  xy(v, c, spring) ||
  hareket(v, (bas) => {
    const [k, d, m] = yayKatsayi(c);
    const v0 = -(c.velocity || 0);
    const z = d / (2 * Math.sqrt(k * m));
    const w0 = Math.sqrt(k / m);
    const w1 = w0 * Math.sqrt(Math.max(0, 1 - z * z));
    return (ms) => {
      const h = deg(c.toValue);
      const x0 = h - bas;
      const t = ms / 1000;
      let p;
      let hiz;
      if (z < 1) {
        const e = Math.exp(-z * w0 * t);
        const S = Math.sin(w1 * t);
        const C = Math.cos(w1 * t);
        p = h - e * (((v0 + z * w0 * x0) / w1) * S + x0 * C);
        hiz = z * w0 * e * ((S * (v0 + z * w0 * x0)) / w1 + x0 * C) - e * (C * (v0 + z * w0 * x0) - w1 * x0 * S);
      } else {
        const e = Math.exp(-w0 * t);
        p = h - e * (x0 + (v0 + w0 * x0) * t);
        hiz = e * (v0 * (t * w0 - 1) + t * x0 * (w0 * w0));
      }
      if (c.overshootClamping && ((bas < h && p > h) || (bas > h && p < h))) return [h, true];
      if (Math.abs(hiz) <= (c.restSpeedThreshold ?? 0.001) && Math.abs(h - p) <= (c.restDisplacementThreshold ?? 0.001)) return [h, true];
      return [p, ms > 20000];
    };
  }, c.delay);
const delay = (ms) => {
  const v = new Deger(0);
  return timing(v, { toValue: 0, duration: 0, delay: ms });
};
function sira(l) {
  let i = 0;
  let dur = false;
  return {
    start(cb) {
      dur = false;
      if (!l.length) return cb && cb({ finished: true });
      i = 0;
      const sonraki = (r) => {
        if (dur || !r.finished) return cb && cb({ finished: false });
        i++;
        if (i >= l.length) return cb && cb(r);
        l[i].start(sonraki);
      };
      l[i].start(sonraki);
    },
    stop() {
      dur = true;
      if (l[i]) l[i].stop();
    },
    reset() {
      l.forEach((x) => x.reset());
      i = 0;
    },
  };
}
function paralel(l, o) {
  let kalan = 0;
  return {
    start(cb) {
      kalan = l.length;
      if (!kalan) return cb && cb({ finished: true });
      let ilkSonuc = true;
      l.forEach((x) =>
        x.start((r) => {
          kalan--;
          if (!r.finished && ilkSonuc && (!o || o.stopTogether !== false)) {
            ilkSonuc = false;
            l.forEach((q) => q !== x && q.stop());
          }
          if (kalan === 0 && cb) cb({ finished: ilkSonuc && r.finished });
        })
      );
    },
    stop() {
      l.forEach((x) => x.stop());
    },
    reset() {
      l.forEach((x) => x.reset());
    },
  };
}
const loop = (a, o) => {
  let dur = false;
  const n = o && o.iterations !== undefined ? o.iterations : -1;
  return {
    start(cb) {
      let k = 0;
      dur = false;
      const tekrar = (r) => {
        if (dur || k === n || !r.finished) return cb && cb(r);
        k++;
        if (!o || o.resetBeforeIteration !== false) a.reset();
        a.start(tekrar);
      };
      if (n === 0) return cb && cb({ finished: true });
      tekrar({ finished: true });
    },
    stop() {
      dur = true;
      a.stop();
    },
    reset() {
      a.reset();
    },
  };
};
export const Animated = {
  Value: Deger,
  ValueXY: DegerXY,
  add: (a, b) => new Islem(a, b, (x, y) => x + y),
  subtract: (a, b) => new Islem(a, b, (x, y) => x - y),
  multiply: (a, b) => new Islem(a, b, (x, y) => x * y),
  divide: (a, b) => new Islem(a, b, (x, y) => x / y),
  modulo: (a, m) => new Islem(a, m, (x, y) => ((x % y) + y) % y),
  timing,
  spring,
  delay,
  sequence: sira,
  parallel: paralel,
  stagger: (ms, l) => paralel(l.map((x, i) => sira([delay(ms * i), x]))),
  loop,
};
const E = {
  linear: (t) => t,
  quad: (t) => t * t,
  cubic: (t) => t * t * t,
  poly: (n) => (t) => Math.pow(t, n),
  sin: (t) => 1 - Math.cos((t * Math.PI) / 2),
  circle: (t) => 1 - Math.sqrt(1 - t * t),
  exp: (t) => Math.pow(2, 10 * (t - 1)),
  ease: bezier,
  elastic: (b = 1) => (t) => 1 - Math.pow(Math.cos((t * Math.PI) / 2), 3) * Math.cos(t * b * Math.PI),
  back: (s = 1.70158) => (t) => t * t * ((s + 1) * t - s),
  bounce(t) {
    if (t < 1 / 2.75) return 7.5625 * t * t;
    if (t < 2 / 2.75) return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
    if (t < 2.5 / 2.75) return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
    return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
  },
  in: (f) => f,
  out: (f) => (t) => 1 - f(1 - t),
  inOut: (f) => (t) => (t < 0.5 ? f(t * 2) / 2 : 1 - f((1 - t) * 2) / 2),
};
export const Easing = E;

// ---------- Biçim ----------
function duz(s) {
  if (!s) return {};
  if (Array.isArray(s)) return Object.assign({}, ...s.map(duz));
  return s;
}
const px = (v) => (typeof v === 'number' ? v + 'px' : v);
const donusum = (l) =>
  (l || [])
    .map((t) => {
      const [ad, d0] = Object.entries(t)[0];
      const d = deg(d0);
      return ad.startsWith('translate') || ad === 'perspective' ? `${ad}(${px(d)})` : `${ad}(${d})`;
    })
    .join(' ');
const SISTEM = "Inter, 'Liberation Sans', sans-serif";
function gorunum(el, s, tur) {
  const y = el.style;
  y.position = 'absolute';
  y.boxSizing = 'border-box';
  y.transform = s.transform ? donusum(s.transform) : '';
  y.transformOrigin = s.transformOrigin || '';
  y.opacity = s.opacity === undefined ? '' : deg(s.opacity);
  y.zIndex = s.zIndex || 0;
  y.background = s.backgroundColor || '';
  for (const k of ['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight']) y[`border${k}Radius`] = px(s[`border${k}Radius`] ?? s.borderRadius ?? 0);
  const K = { Top: 1, Right: 1, Bottom: 1, Left: 1 };
  let kenar = false;
  for (const k in K) {
    const w = s[`border${k}Width`] ?? s.borderWidth ?? 0;
    if (w) kenar = true;
    y[`border${k}Width`] = px(w);
    y[`border${k}Color`] = s[`border${k}Color`] || s.borderColor || '#000';
  }
  y.borderStyle = kenar ? s.borderStyle || 'solid' : 'none';
  y.overflow = tur === 'kay' ? 'hidden auto' : s.overflow === 'hidden' || tur === 'resim' || tur === 'yazi' ? 'hidden' : 'visible';
  if (s.shadowOpacity && s.shadowColor) {
    const o = s.shadowOffset || { width: 0, height: 0 };
    const g = `${o.width}px ${o.height}px ${s.shadowRadius || 0}px color-mix(in srgb, ${s.shadowColor} ${s.shadowOpacity * 100}%, transparent)`;
    if (s.backgroundColor) y.boxShadow = g;
    else y.filter = `drop-shadow(${g})`;
  } else y.boxShadow = '';
}
function yaziBicim(y, s, boy) {
  y.fontFamily = s.fontFamily ? s.fontFamily + ', ' + SISTEM : SISTEM;
  y.fontSize = px((s.fontSize || 14) * boy);
  y.fontWeight = s.fontWeight || 400;
  y.fontStyle = s.fontStyle || 'normal';
  y.lineHeight = s.lineHeight ? px(s.lineHeight * boy) : 'normal';
  y.letterSpacing = s.letterSpacing ? px(s.letterSpacing) : 'normal';
  y.color = s.color || '#000';
  y.textAlign = s.textAlign && s.textAlign !== 'auto' ? s.textAlign : 'left';
  y.textTransform = s.textTransform || 'none';
  y.textDecoration = s.textDecorationLine || 'none';
  y.fontVariantNumeric = (s.fontVariant || []).includes('tabular-nums') ? 'tabular-nums' : '';
  if (s.textShadowColor) {
    const o = s.textShadowOffset || { width: 0, height: 0 };
    y.textShadow = `${o.width}px ${o.height}px ${s.textShadowRadius || 0}px ${s.textShadowColor}`;
  }
}

// ---------- Yazı ölçümü ----------
let olcek = null;
function olcKutu() {
  if (olcek) return olcek;
  olcek = document.createElement('div');
  olcek.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;padding:0;margin:0';
  document.body.appendChild(olcek);
  return olcek;
}
const bellek = new Map();
function yaziOlc(el, w, h) {
  const p = el.__p;
  const s = el.__s;
  const k = window.__yaziOlcek && p.allowFontScaling !== false ? window.__yaziOlcek : 1;
  const icerik = el.__ic.innerHTML;
  const an = [icerik, w, h, k, p.numberOfLines, p.adjustsFontSizeToFit, p.minimumFontScale, s.fontSize, s.fontFamily, s.fontWeight, s.lineHeight, s.letterSpacing].join('|');
  if (bellek.has(an)) return bellek.get(an);
  const o = olcKutu();
  o.innerHTML = icerik;
  const bir = (boy) => {
    yaziBicim(o.style, s, boy);
    o.style.width = 'max-content';
    o.style.maxWidth = 'none';
    const tamEn = o.getBoundingClientRect().width;
    const satirBoy = (() => {
      o.style.whiteSpace = 'pre';
      const c = o.innerHTML;
      o.textContent = 'Ağ';
      const b = o.getBoundingClientRect().height;
      o.innerHTML = c;
      o.style.whiteSpace = 'pre-wrap';
      return b;
    })();
    if (w < 1e5 && tamEn > w + 0.02) o.style.width = w + 'px';
    const r = o.getBoundingClientRect();
    const satir = Math.max(1, Math.round(r.height / satirBoy));
    return { en: Math.min(tamEn, w), tamEn, boyY: r.height, satirBoy, satir };
  };
  let boy = k;
  let m = bir(boy);
  const n = p.numberOfLines || 0;
  const sigar = (q) => (!n || q.satir <= n) && q.boyY <= h + 0.5;
  if (p.adjustsFontSizeToFit && !sigar(m)) {
    const enAz = (p.minimumFontScale || 0.01) * k;
    while (boy > enAz && !sigar(m)) {
      boy = Math.max(enAz, boy - 0.02 * k);
      m = bir(boy);
    }
  }
  const kesik = (n && m.satir > n) || m.boyY > h * 1.12 + 0.5; // 1 pt'lik kırpma harf boyuna değmez; videoda ezilen yazı kırpılarak çiziliyordu
  let boyY = m.boyY;
  if (n && m.satir > n) boyY = m.satirBoy * n;
  const sonuc = { en: Math.min(w, Math.ceil(m.en * 3 - 0.01) / 3), boyY: Math.min(boyY, h), boy, kesik, satir: m.satir, tamEn: m.tamEn, istenen: boyY, h };
  bellek.set(an, sonuc);
  return sonuc;
}

// ---------- Yerleşim ----------
const KENAR = [['Top', 'EDGE_TOP'], ['Right', 'EDGE_RIGHT'], ['Bottom', 'EDGE_BOTTOM'], ['Left', 'EDGE_LEFT']];
const HIZA = { auto: 'ALIGN_AUTO', 'flex-start': 'ALIGN_FLEX_START', center: 'ALIGN_CENTER', 'flex-end': 'ALIGN_FLEX_END', stretch: 'ALIGN_STRETCH', baseline: 'ALIGN_BASELINE', 'space-between': 'ALIGN_SPACE_BETWEEN', 'space-around': 'ALIGN_SPACE_AROUND', 'space-evenly': 'ALIGN_SPACE_EVENLY' };
const YASLA = { 'flex-start': 'JUSTIFY_FLEX_START', center: 'JUSTIFY_CENTER', 'flex-end': 'JUSTIFY_FLEX_END', 'space-between': 'JUSTIFY_SPACE_BETWEEN', 'space-around': 'JUSTIFY_SPACE_AROUND', 'space-evenly': 'JUSTIFY_SPACE_EVENLY' };
const YON = { row: 'FLEX_DIRECTION_ROW', column: 'FLEX_DIRECTION_COLUMN', 'row-reverse': 'FLEX_DIRECTION_ROW_REVERSE', 'column-reverse': 'FLEX_DIRECTION_COLUMN_REVERSE' };
function dugumKur(el) {
  const s = el.__s;
  const n = Y.Node.createWithConfig(ayar);
  el.__y = n;
  const v = (x) => deg(x);
  if (s.width !== undefined) n.setWidth(v(s.width));
  if (s.height !== undefined) n.setHeight(v(s.height));
  if (s.minWidth !== undefined) n.setMinWidth(v(s.minWidth));
  if (s.minHeight !== undefined) n.setMinHeight(v(s.minHeight));
  if (s.maxWidth !== undefined) n.setMaxWidth(v(s.maxWidth));
  if (s.maxHeight !== undefined) n.setMaxHeight(v(s.maxHeight));
  if (s.aspectRatio !== undefined) n.setAspectRatio(Number(s.aspectRatio));
  if (s.flex !== undefined) n.setFlex(s.flex);
  if (s.flexGrow !== undefined) n.setFlexGrow(s.flexGrow);
  if (s.flexShrink !== undefined) n.setFlexShrink(s.flexShrink);
  if (s.flexBasis !== undefined) n.setFlexBasis(s.flexBasis);
  if (s.flexDirection) n.setFlexDirection(Y[YON[s.flexDirection]]);
  if (s.flexWrap === 'wrap') n.setFlexWrap(Y.WRAP_WRAP);
  if (s.alignItems) n.setAlignItems(Y[HIZA[s.alignItems]]);
  if (s.alignSelf) n.setAlignSelf(Y[HIZA[s.alignSelf]]);
  if (s.alignContent) n.setAlignContent(Y[HIZA[s.alignContent]]);
  if (s.justifyContent) n.setJustifyContent(Y[YASLA[s.justifyContent]]);
  if (s.position === 'absolute') n.setPositionType(Y.POSITION_TYPE_ABSOLUTE);
  if (s.display === 'none') n.setDisplay(Y.DISPLAY_NONE);
  if (s.overflow === 'hidden') n.setOverflow(Y.OVERFLOW_HIDDEN);
  if (el.__t === 'kay') n.setOverflow(Y.OVERFLOW_SCROLL);
  if (s.gap !== undefined) n.setGap(Y.GUTTER_ALL, s.gap);
  if (s.rowGap !== undefined) n.setGap(Y.GUTTER_ROW, s.rowGap);
  if (s.columnGap !== undefined) n.setGap(Y.GUTTER_COLUMN, s.columnGap);
  for (const [K, E1] of KENAR) {
    const dikey = K === 'Top' || K === 'Bottom' ? 'Vertical' : 'Horizontal';
    const p = s['padding' + K] ?? s['padding' + dikey] ?? s.padding;
    const m = s['margin' + K] ?? s['margin' + dikey] ?? s.margin;
    const b = s[`border${K}Width`] ?? s.borderWidth;
    const k = s[K.toLowerCase()] ?? s.inset;
    if (p !== undefined) n.setPadding(Y[E1], v(p));
    if (m !== undefined) n.setMargin(Y[E1], v(m));
    if (b) n.setBorder(Y[E1], b);
    if (k !== undefined) n.setPosition(Y[E1], v(k));
  }
  if (el.__t === 'yazi') {
    n.setMeasureFunc((w, wm, h, hm) => {
      const r = yaziOlc(el, wm === Y.MEASURE_MODE_UNDEFINED ? 1e6 : w, hm === Y.MEASURE_MODE_UNDEFINED ? 1e6 : h);
      return { width: wm === Y.MEASURE_MODE_EXACTLY ? w : r.en, height: hm === Y.MEASURE_MODE_EXACTLY ? h : r.boyY };
    });
  } else {
    let i = 0;
    for (const c of el.children) if (c.__t) n.insertChild(dugumKur(c), i++);
  }
  return n;
}
function uygula(el, olaylar) {
  const n = el.__y;
  const l = n.getComputedLeft();
  const t = n.getComputedTop();
  const w = n.getComputedWidth();
  const h = n.getComputedHeight();
  const y = el.style;
  const ust = el.parentElement && el.parentElement.__t ? el.parentElement.__y : null;
  const bl = ust ? ust.getComputedBorder(Y.EDGE_LEFT) : 0;
  const bt = ust ? ust.getComputedBorder(Y.EDGE_TOP) : 0;
  y.left = l - bl + 'px';
  y.top = t - bt + 'px';
  y.width = w + 'px';
  y.height = h + 'px';
  y.display = el.__s.display === 'none' ? 'none' : 'block';
  const an = [l, t, w, h].join();
  if (el.__p.onLayout && el.__an !== an) olaylar.push(() => el.__p.onLayout({ nativeEvent: { layout: { x: l, y: t, width: w, height: h } } }));
  el.__an = an;
  if (el.__t === 'yazi') {
    const pl = n.getComputedPadding(Y.EDGE_LEFT);
    const pr = n.getComputedPadding(Y.EDGE_RIGHT);
    const pt = n.getComputedPadding(Y.EDGE_TOP);
    const pb = n.getComputedPadding(Y.EDGE_BOTTOM);
    const r = yaziOlc(el, Math.max(0, w - pl - pr) + 0.4, Math.max(0, h - pt - pb) + 0.4);
    el.__olcum = r;
    yaziBicim(y, el.__s, r.boy);
    y.padding = `${pt}px ${pr}px ${pb}px ${pl}px`;
    y.whiteSpace = 'pre-wrap';
    y.overflowWrap = 'anywhere';
    // Telefon yazıyı gölgesiyle birlikte kutunun dışına da çizer; yalnız sığmayan satır düşer
    y.overflow = r.kesik ? 'hidden' : 'visible';
    const ic = el.__ic.style;
    ic.display = 'block';
    ic.width = '100%';
    const satir = Math.max(0, Math.min(el.__p.numberOfLines || 99, Math.floor((h - pt - pb + 1) / (r.istenen / Math.min(r.satir, el.__p.numberOfLines || r.satir)))));
    if (r.kesik && satir > 0) {
      ic.display = '-webkit-box';
      ic.webkitBoxOrient = 'vertical';
      ic.webkitLineClamp = satir;
      ic.overflow = 'hidden';
    } else ic.overflow = 'visible';
    
  } else {
    if (el.__t === 'kay') {
      const c = el.children[0];
      const ch = c.__y.getComputedHeight();
      if (el.__ch !== ch && el.__p.onContentSizeChange) olaylar.push(() => el.__p.onContentSizeChange(c.__y.getComputedWidth(), ch));
      el.__ch = ch;
    }
    for (const c of el.children) if (c.__t) uygula(c, olaylar);
  }
}
let bekliyor = false;
function yerlestir() {
  if (bekliyor) return;
  bekliyor = true;
  queueMicrotask(() => {
    bekliyor = false;
    yerlesimYap();
  });
}
export function yerlesimYap() {
  const kok = document.getElementById('kok');
  const olaylar = [];
  for (const el of kok.children) {
    if (!el.__t) continue;
    const n = dugumKur(el);
    n.setWidth(kok.clientWidth);
    n.setHeight(kok.clientHeight);
    n.calculateLayout(kok.clientWidth, kok.clientHeight, Y.DIRECTION_LTR);
    uygula(el, olaylar);
    n.freeRecursive();
  }
  if (olaylar.length) setTimeout(() => olaylar.forEach((f) => f()), 0);
}
window.__yerlestir = () => { bellek.clear(); yerlesimYap(); };
window.addEventListener('resize', () => yerlestir());

// ---------- Bileşenler ----------
function etiket(p) {
  const a = {};
  if (p.accessibilityLabel) a['aria-label'] = p.accessibilityLabel;
  if (p.accessibilityRole) a['data-rol'] = p.accessibilityRole;
  if (p.accessibilityElementsHidden) a['aria-hidden'] = 'true';
  if (p.testID) a['data-test'] = p.testID;
  return a;
}
function useKutu(tur, p, ref, canli) {
  const el = React.useRef(null);
  const bagla = React.useCallback((n) => {
    if (n) n.__t = tur;
    el.current = n;
    if (typeof ref === 'function') ref(n);
    else if (ref) ref.current = n;
  }, [ref]);
  React.useLayoutEffect(() => {
    const e = el.current;
    e.__s = duz(typeof p.style === 'function' ? p.style({ pressed: false }) : p.style);
    if (tur === 'resim') {
      const k = p.source || {};
      e.__s = { width: k.width, height: k.height, ...e.__s };
      for (const a of ['width', 'height']) if (e.__s[a] === undefined) delete e.__s[a];
    }
    if (tur === 'kay') e.__s = { flexGrow: 1, flexShrink: 1, flexDirection: 'column', ...e.__s };
    e.__p = p;
    gorunum(e, e.__s, tur);
    e.style.pointerEvents = p.pointerEvents === 'none' ? 'none' : p.pointerEvents === 'box-none' ? 'none' : 'auto';
    yerlestir();
  });
  React.useLayoutEffect(() => () => yerlestir(), []);
  React.useLayoutEffect(() => {
    if (!canli) return;
    const f = () => {
      const e = el.current;
      if (!e) return;
      if (e.__s.transform) e.style.transform = donusum(e.__s.transform);
      if (e.__s.opacity !== undefined) e.style.opacity = deg(e.__s.opacity);
    };
    bagli.add(f);
    return () => bagli.delete(f);
  }, []);
  return bagla;
}
function pan(p) {
  const c = p.__pan;
  if (!c) return {};
  return {
    onMouseDown: (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      const x0 = e.clientX;
      const y0 = e.clientY;
      const ne = { locationX: x0 - r.left, locationY: y0 - r.top, pageX: x0, pageY: y0, touches: [{}] };
      let sahip = false;
      const al = () => {
        sahip = true;
        c.onPanResponderGrant && c.onPanResponderGrant({ nativeEvent: ne }, { dx: 0, dy: 0 });
      };
      let g = { dx: 0, dy: 0, numberActiveTouches: 1 };
      if (c.onStartShouldSetPanResponder && c.onStartShouldSetPanResponder({ nativeEvent: ne }, g)) al();
      const tasi = (m) => {
        g = { dx: m.clientX - x0, dy: m.clientY - y0, numberActiveTouches: 1 };
        if (!sahip && c.onMoveShouldSetPanResponder && c.onMoveShouldSetPanResponder({ nativeEvent: ne }, g)) al();
        if (sahip) c.onPanResponderMove && c.onPanResponderMove({ nativeEvent: { ...ne, pageX: m.clientX, pageY: m.clientY } }, g);
      };
      const birak = () => {
        window.removeEventListener('mousemove', tasi);
        window.removeEventListener('mouseup', birak);
        if (sahip) c.onPanResponderRelease && c.onPanResponderRelease({ nativeEvent: ne }, g);
      };
      window.addEventListener('mousemove', tasi);
      window.addEventListener('mouseup', birak);
    },
  };
}
const kutuYap = (canli) =>
  React.forwardRef(function View(p, ref) {
    const b = useKutu('kutu', p, ref, canli);
    return (
      <div ref={b} {...etiket(p)} {...pan(p)}>
        {p.children}
      </div>
    );
  });
export const View = kutuYap(false);
Animated.View = kutuYap(true);
const Icte = React.createContext(false);
const yaziYap = (canli) =>
  React.forwardRef(function Text(p, ref) {
    const icte = React.useContext(Icte);
    return icte ? <IcYazi {...p} /> : <DisYazi {...p} r={ref} canli={canli} />;
  });
function IcYazi(p) {
  const s = duz(p.style);
  const y = {};
  if (s.color) y.color = s.color;
  if (s.fontSize) y.fontSize = s.fontSize;
  if (s.fontWeight) y.fontWeight = s.fontWeight;
  if (s.fontFamily) y.fontFamily = s.fontFamily;
  return <span style={y}>{p.children}</span>;
}
function DisYazi({ r, canli, ...p }) {
  const b = useKutu('yazi', p, r, canli);
  return (
    <div ref={b} {...etiket(p)} onClick={p.onPress}>
      <span ref={(n) => n && (n.parentElement.__ic = n)}>
        <Icte.Provider value={true}>{p.children}</Icte.Provider>
      </span>
    </div>
  );
}
export const Text = yaziYap(false);
Animated.Text = yaziYap(true);
const SIGDIR = { contain: 'contain', stretch: 'fill', center: 'none', cover: 'cover', repeat: 'cover' };
const resimYap = (canli) =>
  React.forwardRef(function Image(p, ref) {
    const b = useKutu('resim', p, ref, canli);
    const k = p.source || {};
    return (
      <div ref={b} {...etiket(p)}>
        <img src={k.uri} alt="" draggable={false} onLoad={() => { p.onLoad && p.onLoad({ nativeEvent: {} }); p.onLoadEnd && p.onLoadEnd(); }} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: SIGDIR[p.resizeMode || duz(p.style).resizeMode || 'cover'] }} />
      </div>
    );
  });
export const Image = resimYap(false);
Animated.Image = resimYap(true);
export const Pressable = React.forwardRef(function Pressable(p, ref) {
  const [basili, setBasili] = React.useState(false);
  const st = typeof p.style === 'function' ? p.style({ pressed: basili }) : p.style;
  const b = useKutu('kutu', { ...p, style: st }, ref, true);
  const ac = p.disabled ? {} : {
    onMouseDown: (e) => { setBasili(true); p.onPressIn && p.onPressIn({ nativeEvent: {} }); },
    onMouseUp: () => { setBasili(false); p.onPressOut && p.onPressOut({ nativeEvent: {} }); },
    onMouseLeave: () => setBasili(false),
    onClick: (e) => { if (p.onPress) { e.stopPropagation(); p.onPress({ nativeEvent: { locationX: e.nativeEvent.offsetX, locationY: e.nativeEvent.offsetY } }); } },
  };
  return (
    <div ref={b} data-dugme="1" {...etiket(p)} {...ac}>
      {typeof p.children === 'function' ? p.children({ pressed: basili }) : p.children}
    </div>
  );
});
export const ScrollView = React.forwardRef(function ScrollView(p, ref) {
  const ic = React.useRef(null);
  const b = useKutu('kay', p, ic, false);
  React.useImperativeHandle(ref, () => ({
    scrollTo: ({ y }) => { ic.current.scrollTop = y; },
    scrollToEnd: () => { ic.current.scrollTop = 1e7; },
  }));
  return (
    <div ref={b} onScroll={(e) => p.onScroll && p.onScroll({ nativeEvent: { contentOffset: { x: 0, y: e.currentTarget.scrollTop } } })}>
      <View style={p.contentContainerStyle}>{p.children}</View>
    </div>
  );
});
export function ActivityIndicator(p) {
  const n = p.size === 'large' ? 36 : 20;
  return <View style={[{ width: n, height: n, borderRadius: n, borderWidth: 3, borderColor: p.color || '#888' }, p.style]} />;
}
export function TextInput(p) {
  const s = duz(p.style);
  return (
    <View style={[{ minHeight: (s.fontSize || 14) * 1.3 }, s]} accessibilityLabel={p.accessibilityLabel}>
      <Text style={{ fontSize: s.fontSize, color: p.value ? s.color : p.placeholderTextColor || '#c7c7cd', fontFamily: s.fontFamily, textAlign: s.textAlign, letterSpacing: s.letterSpacing }} numberOfLines={1}>{p.value || p.placeholder || ' '}</Text>
    </View>
  );
}
export const useWindowDimensions = () => ({ width: window.innerWidth, height: window.innerHeight, scale: 3, fontScale: window.__yaziOlcek || 1 });
export const StyleSheet = { create: (x) => x, flatten: duz, hairlineWidth: 1 / 3, absoluteFill: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 } };
export function KeyboardAvoidingView(p) { return <View {...p} />; }
