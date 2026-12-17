const CACHE='mv360-app-v4';
const scope=new URL(self.registration.scope);
const files=['./','./index.html','./icon.png','./apple-touch-icon.png','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.add('./index.html');await Promise.all(files.filter(x=>x!=='./index.html').map(x=>c.add(x).catch(()=>{})));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mv360-app-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==scope.origin||!files.some(f=>new URL(f,scope).pathname===u.pathname))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok)await c.put(e.request,r.clone());return r}catch{const cached=await c.match(e.request,{ignoreSearch:true});if(cached)return cached;if(e.request.mode==='navigate')return await c.match('./index.html')||Response.error();return Response.error()}})())});
