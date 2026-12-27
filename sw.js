const V='khooneh-v5';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
 const net=e.request.mode==='navigate'||u.pathname.endsWith('.html')||/\.(js|css)$/.test(u.pathname);
 e.respondWith(net?fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)):
  caches.match(e.request).then(h=>{const f=fetch(e.request).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>h);return h||f}));
});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'خونه',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'خونه 🏠',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'khooneh',renotify:true,data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cl=>{for(const c of cl){if('focus' in c)return c.focus()}return clients.openWindow(e.notification.data&&e.notification.data.url||'./')}))});
