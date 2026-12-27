/* Offline režim a automatické aktualizace.
   Vždy se nejdřív zeptá serveru na čerstvou verzi, bez signálu použije uloženou.
   Při úpravách hry tu není potřeba nic měnit ani zvyšovat číslo verze. */
const CACHE = 'mestecko-usina';
const FILES = ['./index.html', './fonts.css', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png'];
const TIMEOUT = 4000;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;

  const key = req.mode === 'navigate' || url.href === self.registration.scope
    ? new URL('./index.html', self.registration.scope).href
    : url.origin + url.pathname;

  const network = fetch(key, { cache: 'no-cache' }).then(async res => {
    if (res.ok && !res.redirected) {
      const copy = res.clone();
      const c = await caches.open(CACHE);
      await c.put(key, copy);
    }
    return res;
  });
  e.waitUntil(network.catch(() => {}));

  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key);
    if (!saved) return network;
    const slow = new Promise(r => setTimeout(() => r(saved), TIMEOUT));
    return Promise.race([network.then(r => (r.ok ? r : saved)).catch(() => saved), slow]);
  })());
});
