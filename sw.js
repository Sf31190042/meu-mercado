// service worker simples: não guarda nada em cache (o jogo sempre vem atualizado do site)
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
