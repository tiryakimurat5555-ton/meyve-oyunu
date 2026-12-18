// Mağaza videosu çekimi için ağır çekim (18 Aralık 2026): YALNIZ EXPO_PUBLIC_YAVAS ile derlenen deneme paketinde çalışır.
// Yavaş emülatör (yazılımsal GPU) saniyede az kare çizer; oyunun bütün zamanını K kat yavaşlatıp kaydı sonra K kat hızlandırınca akıcı video çıkar.
// Zamanlayıcılar, Animated.timing/delay süreleri ve yay (spring) fiziği K ile ölçeklenir. Mağaza/OTA paketinde hiçbir şey yapmaz.
import { Animated } from 'react-native';

const K = Number(process.env.EXPO_PUBLIC_YAVAS || 0);

// React Native SpringConfig.fromBouncinessAndSpeed (Origami dönüşümü)
function yayDegerleri(bounciness, speed) {
  const normalize = (v, a, b) => (v - a) / (b - a);
  const proj = (n, a, b) => a + n * (b - a);
  const lin = (t, a, b) => t * b + (1 - t) * a;
  const quad = (t, a, b) => lin(2 * t - t * t, a, b);
  const f1 = (x) => 0.0007 * x ** 3 - 0.031 * x ** 2 + 0.64 * x + 1.28;
  const f2 = (x) => 0.000044 * x ** 3 - 0.006 * x ** 2 + 0.36 * x + 2;
  const f3 = (x) => 0.00000045 * x ** 3 - 0.000332 * x ** 2 + 0.1078 * x + 5.84;
  const nob = (t) => (t <= 18 ? f1(t) : t <= 44 ? f2(t) : f3(t));
  let b = normalize(bounciness / 1.7, 0, 20);
  b = proj(b, 0, 0.8);
  const s = normalize(speed / 1.7, 0, 20);
  const gerilim = proj(s, 0.5, 200);
  const surtunme = quad(b, nob(gerilim), 0.01);
  return { stiffness: (gerilim - 30) * 3.62 + 194, damping: (surtunme - 8) * 3 + 25 };
}

if (K > 1) {
  const st = global.setTimeout;
  const si = global.setInterval;
  global.setTimeout = (f, ms, ...a) => st(f, (ms || 0) * K, ...a);
  global.setInterval = (f, ms, ...a) => si(f, (ms || 0) * K, ...a);
  const tm = Animated.timing;
  const dl = Animated.delay;
  const sp = Animated.spring;
  try {
    Animated.timing = (v, c) => tm(v, { ...c, duration: (c.duration == null ? 500 : c.duration) * K, delay: (c.delay || 0) * K });
    Animated.delay = (ms) => dl(ms * K);
    Animated.spring = (v, c) => {
      const { speed, bounciness, tension, friction, stiffness, damping, ...geri } = c;
      let s;
      let d;
      if (stiffness != null) { s = stiffness; d = damping == null ? 10 : damping; }
      else if (tension != null || friction != null) {
        s = ((tension == null ? 40 : tension) - 30) * 3.62 + 194;
        d = ((friction == null ? 7 : friction) - 8) * 3 + 25;
      } else { const y = yayDegerleri(bounciness == null ? 8 : bounciness, speed == null ? 12 : speed); s = y.stiffness; d = y.damping; }
      return sp(v, { ...geri, stiffness: s / (K * K), damping: d / K, mass: 1 });
    };
  } catch (e) {}
}
