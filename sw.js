const V='ultima-luz-v3',CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(r,n)=>{if(n&&(n.ok||n.type==='opaque')){const c=n.clone();caches.open(V).then(ch=>ch.put(r,c))}return n};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(n=>put(r,n)).catch(()=>caches.match(r).then(c=>c||caches.match('./index.html'))));return}
e.respondWith(caches.match(r).then(c=>c||fetch(r).then(n=>put(r,n))))});
