// Keeps the app working offline after the first visit
const V="globe-v2",FILES=["./","index.html","countries.json","icon-192.png","icon-512.png","manifest.webmanifest",
"https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js","https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js",
"https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json","https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok&&(r.type==="basic"||r.type==="cors")){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);return hit||net}))});
