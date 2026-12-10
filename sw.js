/* offline shell for the training app; build 4b35ea951b */
const CACHE='pt-coach-4b35ea951b',FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "fonts/bsd-700.woff2", "fonts/bsd-900.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pt-coach-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true});if(hit)return hit;try{return await fetch(r)}catch(err){return (await c.match('index.html'))||Response.error()}}))});
