// Necesario para poder instalar el radar como app (no guarda nada: siempre trae datos frescos)
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(function(){ return new Response('<p style="font-family:sans-serif;padding:24px">Sin internet. Revisa la conexión y vuelve a abrir el radar.</p>', {headers: {'Content-Type': 'text/html; charset=utf-8'}}); }));
});

// 13 dic 2026 (Aníbal): avisos de pagos nuevos (Web Push). El aviso se trae de Cloudflare con el token de este aparato (?t=...)
var PG_TK=new URL(self.location).searchParams.get('t')||'';
self.addEventListener('push',function(e){e.waitUntil(fetch('https://pizzerito-equipo.soyanibaldiaz.workers.dev/radar/push/aviso?t='+PG_TK,{cache:'no-store'}).then(function(r){return r.json()}).catch(function(){return{}}).then(function(a){return self.registration.showNotification(a.title||'💰 Radar Pizza Gourmet',{body:a.body||'Entró un pago nuevo',icon:'/radar/icono-192.png',badge:'/radar/icono-192.png',tag:a.tag||'radar',renotify:true,vibrate:[300,120,300],data:{url:'/radar/'}})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf('/radar/')>=0&&'focus' in cs[i])return cs[i].focus()}return self.clients.openWindow('/radar/')}))});
