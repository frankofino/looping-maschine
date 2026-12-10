const CACHE="looping-15a3be1420",FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(async c=>{
  await c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})));
  // Klangbank gleich mit ablegen, damit sie auch ohne Netz da ist
  try{const r=await fetch("klaenge/index.json",{cache:"reload"}),j=await r.clone().json();await c.put(new Request("klaenge/index.json"),r);await c.addAll(j.sets.map(f=>new Request("klaenge/"+f,{cache:"reload"})))}catch(err){}
}).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("looping-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Mit Netz immer die neueste Fassung, ohne Netz aus dem Zwischenspeicher
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope)||r.url.includes("/klaenge/zusatz/"))return;
  e.respondWith(fetch(r,{cache:"no-cache"}).then(a=>{if(a.ok){const c=a.clone();caches.open(CACHE).then(x=>x.put(r,c))}return a}).catch(()=>caches.match(r,{ignoreSearch:true})));
});
