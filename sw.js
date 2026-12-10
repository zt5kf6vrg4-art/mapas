const N="provincias-v1";
const LOCAL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
const CDN=["https://cdn.jsdelivr.net/npm/@highcharts/map-collection@2.3.3/countries/es/es-all.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(N).then(async c=>{await c.addAll(LOCAL);for(const u of CDN){try{await c.add(u)}catch(err){}}}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
  if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(N).then(c=>c.put(e.request,cp))}
  return res}).catch(()=>caches.match("index.html"))));
});
