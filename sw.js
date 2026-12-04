const CACHE = 'trustproof-shell-v3';
const ASSETS = ['./','./index.html','./quick.html','./offline.html','./style.css','./app.js','./site.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./TrustProof_Universal_Compact.md'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k.startsWith('trustproof-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).catch(async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, {ignoreSearch:true});
    if (hit) return hit;
    if (e.request.mode === 'navigate') {
      const path = new URL(e.request.url).pathname.replace(/\/$/, '');
      const alias = {'':'./index.html','/index':'./index.html','/quick':'./quick.html','/offline':'./offline.html'}[path];
      if (alias) { const page = await cache.match(alias); if (page) return page; }
    }
    return Response.error();
  }));
});
