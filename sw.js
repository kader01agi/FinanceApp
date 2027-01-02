const C='mak-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
self.onfetch=e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
const old=()=>caches.match(e.request,{ignoreSearch:true});
e.respondWith(fetch(e.request).then(r=>{if(!r.ok)return old().then(c=>c||r);const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(old))};
