const C="animais-v2-52385845";
const F=["animais.html", "animais.webmanifest", "./icone-180.png", "./icone-192.png", "./icone-512.png", "./cao-1.mp3", "./cao-2.mp3", "./cao-3.mp3", "./corvo-1.mp3", "./corvo-2.mp3", "./corvo-3.mp3", "./galinha-1.mp3", "./galinha-2.mp3", "./galinha-3.mp3", "./galo-1.mp3", "./galo-2.mp3", "./galo-3.mp3", "./gato-1.mp3", "./gato-2.mp3", "./gato-3.mp3", "./grilo-1.mp3", "./grilo-2.mp3", "./grilo-3.mp3", "./ovelha-1.mp3", "./ovelha-2.mp3", "./ovelha-3.mp3", "./passaro-1.mp3", "./passaro-2.mp3", "./passaro-3.mp3", "./porco-1.mp3", "./porco-2.mp3", "./porco-3.mp3", "./sapo-1.mp3", "./sapo-2.mp3", "./sapo-3.mp3", "./vaca-1.mp3", "./vaca-2.mp3", "./vaca-3.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{
  if(n.ok&&new URL(e.request.url).origin===location.origin||/fonts\.(googleapis|gstatic)/.test(e.request.url)){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n}).catch(()=>caches.match("animais.html"))))});
