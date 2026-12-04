const CACHE='suiter-feeds-v0.1.1';
const SHELL=['./','./index.html','./manifest.webmanifest','./SuiterStays_logo.png','./SuiterStays_Hearticon_mini.png','./icon-192.png','./icon-512.png'];
const SHELL_PATHS=new Set(SHELL.map(u=>new URL(u, self.location.href).pathname));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  // Only the app shell is ever cached. No data response is written to the cache.
  if(!SHELL_PATHS.has(new URL(e.request.url).pathname))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))
});
