const CACHE='mes-dates-v3-cache';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('mes-dates-v1-cache')||k.startsWith('mes-dates-v2-cache')&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const isPage=e.request.mode==='navigate'||new URL(e.request.url).pathname.endsWith('/index.html');
  if(isPage){
    e.respondWith(fetch(e.request).then(response=>{
      const copy=response.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));return response;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(response=>{
    const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return response;
  })));
});

// Réception des notifications Push (même lorsque l'application est fermée).
self.addEventListener('push',event=>{
  let payload={};
  try{payload=event.data?event.data.json():{}}catch{
    payload={body:event.data?event.data.text():''};
  }
  const title=payload.title||'Mes Dates';
  const options={
    body:payload.body||'Un rappel t’attend.',
    icon:'./icon.svg',
    badge:'./icon.svg',
    data:{url:payload.url||'./'},
    tag:payload.tag||'mes-dates-rappel',
    renotify:false
  };
  event.waitUntil(self.registration.showNotification(title,options));
});

self.addEventListener('notificationclick',event=>{
  event.notification.close();
  const target=new URL(event.notification.data?.url||'./',self.location.origin).href;
  event.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const client of windows){
      if(new URL(client.url).origin===self.location.origin){
        await client.focus();
        return;
      }
    }
    if(self.clients.openWindow)await self.clients.openWindow(target);
  })());
});
