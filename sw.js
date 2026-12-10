/* offline shell for the training app; build 0a890eb127 */
const CACHE='pt-coach-0a890eb127',FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "fonts/bsd-700.woff2", "fonts/bsd-900.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pt-coach-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),3500),res=await fetch('index.html',{cache:'no-store',signal:ctl.signal});clearTimeout(t);if(res&&res.ok){await c.put('index.html',res.clone());return res}}catch(err){}return (await c.match('index.html'))||Response.error()})());return}
e.respondWith(caches.open(CACHE).then(async c=>(await c.match(r,{ignoreSearch:true}))||fetch(r)))});
