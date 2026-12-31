// Открывает приложение без интернета: сначала сеть, при неудаче — копия в телефоне
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open('shop').then(async cache => {
    try {
      const r = await fetch(e.request);
      if (r.ok) cache.put(e.request, r.clone());
      return r;
    } catch {
      return (await cache.match(e.request)) || Response.error();
    }
  }));
});
