const C='piano-drill-14565b42';
const S='piano-drill-sounds-1f0e8030';
const FILES=["./","index.html","manifest.webmanifest","THIRD-PARTY.txt","icon-180.png","icon-192.png","icon-512.png","icon.svg"];
const SOUNDS=["sounds/bass.bin","sounds/drums.bin","sounds/index.json","sounds/piano-loud.bin","sounds/piano-soft.bin"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>caches.open(S)).then(c=>Promise.all(SOUNDS.map(u=>c.match(u).then(hit=>hit||c.add(u))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('piano-drill')&&x!==C&&x!==S).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
if(e.request.url.includes('/sounds/')){e.respondWith(caches.open(S).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}))));return;}
e.respondWith(fetch(e.request).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('index.html'):Response.error())))));});
