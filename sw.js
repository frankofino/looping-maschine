const CACHE="looping-b1d4c40f8c",FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("looping-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Mit Netz immer die neueste Fassung, ohne Netz aus dem Zwischenspeicher
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r,{cache:"no-cache"}).then(a=>{if(a.ok){const c=a.clone();caches.open(CACHE).then(x=>x.put(r,c))}return a}).catch(()=>caches.match(r,{ignoreSearch:true})));
});
