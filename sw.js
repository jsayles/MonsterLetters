// Newest version when online, saved copy when offline
const C='monsters';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
 const c=await caches.open(C),names=await (await fetch('levels/levels.json',{cache:'no-cache'})).json();
 await c.addAll(['./','icon.png','car.png','manifest.json','levels/levels.json',...names.flatMap(n=>[`levels/${n}/level.json`,`levels/${n}/background.jpg`])])})())});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const mine=new URL(q.url).origin===location.origin;
 e.respondWith((mine?fetch(q.url,{cache:'no-cache'}):fetch(q)).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q)))});
