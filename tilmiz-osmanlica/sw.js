// Eski adres için servis çalışanı: kendini kaldırır, eski önbelleği temizler, sayfayı yeni adrese yollar.
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.map(function(k){ return caches.delete(k); })); }).then(function(){ return self.registration.unregister(); }).then(function(){ return self.clients.matchAll(); }).then(function(cs){ cs.forEach(function(c){ c.navigate("https://tilmiz-osmanlica.github.io/"); }); })); });
