const C='app-v3',P='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const F=['./','index.html','manifest.json','icon-192.png',P+'pdf.min.js',P+'pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok&&!e.request.url.endsWith('.pdf')){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}
  return r;
 }).catch(()=>caches.match(e.request)));
});
