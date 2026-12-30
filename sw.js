const C='diwaniya-v23-githubfix';
const ASSETS=[
  './','manifest.webmanifest','icon-192.png','icon-512.png',
  'mafia.js','mazad.js','jarima.js','images/jarima-map.webp',
  'theme.js','theme.css','flags.js','questions.js','feud-questions.js',
  ...Array.from({length:25},(_,i)=>`images/game-${String(i+1).padStart(2,'0')}.webp`)
];
self.addEventListener('install',event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(C).then(cache=>cache.addAll(ASSETS)));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('diwaniya-')&&key!==C).map(key=>caches.delete(key)));
    await clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==location.origin)return;
  event.respondWith(fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(C).then(cache=>cache.put(request,copy));}
    return response;
  }).catch(()=>caches.match(request,{ignoreSearch:true})));
});
