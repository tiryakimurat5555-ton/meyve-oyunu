// YALNIZ gl-dene dalı: 3B motor denemesi (expo-gl + three + bahçe ürünleri). Oyuna girmez.
import React, { useState } from 'react';
import { PixelRatio, Pressable, StyleSheet, Text, View } from 'react-native';
import { GLView } from 'expo-gl';
import * as T from 'three';
import { URUNLER, birlestir, M, ekle, kutu } from './bahce/urunler';

console.log('GLDENE modul yuklendi');

export default function GlDene() {
  const [goster, setGoster] = useState(false);
  React.useEffect(() => { console.log('GLDENE ilk ekran'); const z = setTimeout(() => setGoster(true), 3000); return () => clearTimeout(z); }, []);
  const [yazi, setYazi] = useState('GL bekleniyor');
  const [gece, setGece] = useState(false);
  const geceRef = React.useRef(false);
  geceRef.current = gece;
  const kur = (gl) => {
    console.log('GLDENE baglam geldi');
    try {
      const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
      const tuval = { width: w, height: h, style: {}, clientWidth: w, clientHeight: h, addEventListener() {}, removeEventListener() {}, getContext: () => gl };
      const c = new T.WebGLRenderer({ canvas: tuval, context: gl, antialias: true });
      c.setSize(w, h, false);
      c.shadowMap.enabled = true;
      c.shadowMap.type = T.PCFSoftShadowMap;
      c.toneMapping = T.NeutralToneMapping;
      console.log('GLDENE surum ' + gl.getParameter(gl.VERSION) + ' | ' + gl.getParameter(gl.RENDERER) + ' | doku ' + gl.getParameter(gl.MAX_TEXTURE_SIZE) + ' | ' + w + 'x' + h + ' olcek ' + PixelRatio.get());
      const s = new T.Scene();
      s.background = new T.Color('#bfe3ff');
      const kam = new T.PerspectiveCamera(32, w / h, 0.5, 200);
      const gok = new T.HemisphereLight('#dff3ff', '#8fbf6a', 2.2);
      const g = new T.DirectionalLight('#fff1d0', 2.6);
      g.position.set(-7, 13, 7); g.castShadow = true; g.shadow.mapSize.set(1024, 1024);
      Object.assign(g.shadow.camera, { left: -8.5, right: 8.5, top: 8.5, bottom: -8.5, near: 1, far: 34 });
      g.shadow.bias = -0.0006; g.shadow.normalBias = 0.03;
      const lamba = new T.PointLight('#ffb84d', 0, 6, 1.6);
      lamba.position.set(-3, 1.4, 3);
      s.add(gok, g, lamba);
      const ada = new T.Group(); s.add(ada);
      ekle(ada, kutu(11, 0.5, 11, 0.24), M('#6fae4b', { roughness: 0.95 }), 0, -0.25, 0, { golge: false });
      ekle(ada, kutu(10.7, 1.1, 10.7, 0.3), M('#a9713f', { roughness: 1 }), 0, -0.95, 0, { golge: false });
      console.log('GLDENE cizici hazir');
      const t0 = Date.now();
      Object.values(URUNLER).forEach((u, i) => {
        const o = birlestir(u.kur());
        o.position.set(-3.6 + (i % 4) * 2.4, 0, -3.6 + Math.floor(i / 4) * 2.4);
        s.add(o);
      });
      console.log('GLDENE urunler ' + Object.keys(URUNLER).length + ' kuruldu ' + (Date.now() - t0) + ' ms');
      let n = 0, son = Date.now(), ilk = true;
      const bas = Date.now();
      const ciz = () => {
        const a = 0.6 + (Date.now() - bas) / 9000, r = h > w ? 34 : 24;
        kam.position.set(Math.sin(a) * r * 0.78, r * 0.62, Math.cos(a) * r * 0.78); kam.lookAt(0, 0, 0);
        const ge = geceRef.current;
        s.background.set(ge ? '#1c2750' : '#bfe3ff'); gok.intensity = ge ? 0.5 : 2.2; g.intensity = ge ? 0.35 : 2.6; lamba.intensity = ge ? 14 : 0;
        c.render(s, kam);
        gl.endFrameEXP();
        n++;
        if (ilk) { ilk = false; console.log('GLDENE ilk kare hata=' + gl.getError() + ' cizim=' + c.info.render.calls + ' ucgen=' + c.info.render.triangles + ' ' + (Date.now() - bas) + ' ms'); }
        if (Date.now() - son > 3000) { const f = (n * 1000 / (Date.now() - son)).toFixed(1); n = 0; son = Date.now(); setYazi('Kare hızı ' + f); console.log('GLDENE fps ' + f + ' hata=' + gl.getError()); }
        requestAnimationFrame(ciz);
      };
      ciz();
    } catch (e) { setYazi('HATA ' + e.message); console.log('GLDENE HATA ' + e.message + ' ' + (e.stack || '').slice(0, 600)); }
  };
  return (
    <View style={{ flex: 1, backgroundColor: '#d6e8ff' }}>
      {goster && <GLView style={StyleSheet.absoluteFill} msaaSamples={4} onContextCreate={kur} />}
      <View style={{ position: 'absolute', top: 70, left: 20, right: 20, alignItems: 'center' }} pointerEvents="box-none">
        <Text style={{ fontSize: 22, color: '#5a2c0c', backgroundColor: '#fff8e6', padding: 10 }}>{yazi}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Gece" onPress={() => setGece((x) => !x)} style={{ marginTop: 10, backgroundColor: '#4caf50', padding: 16, borderRadius: 30 }}>
          <Text style={{ fontSize: 20, color: '#fff' }}>{gece ? 'Gündüz' : 'Gece'}</Text>
        </Pressable>
      </View>
    </View>
  );
}
