// Bahçem önbelleği: kod ve yazı tipi önbellekten (adı sürümlü), sayfa ağdan (2 sn'de gelmezse önbellekten)
const AD = 'bahce';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const o = await caches.open(AD), var_ = await o.match(e.request);
    const sayfa = e.request.mode === 'navigate';
    if (var_ && !sayfa) return var_;
    const ag = fetch(e.request).then(async (y) => {
      if (y.ok) {
        const ad = new URL(e.request.url).pathname;
        for (const k of await o.keys()) if (new URL(k.url).pathname === ad) await o.delete(k);
        await o.put(e.request, y.clone());
      }
      return y;
    });
    if (!var_) return ag;
    ag.catch(() => {});
    return Promise.race([ag.catch(() => var_), new Promise((r) => setTimeout(() => r(var_), 2000))]);
  })());
});
