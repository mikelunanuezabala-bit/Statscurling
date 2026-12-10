var CACHE="stats-curling-v48";
var CORE=["./","index.html","manifest.webmanifest","icon-v2-192.png","icon-v2-512.png"];
var GUIA=["guia/04_0.jpg", "guia/05_0.jpg", "guia/05_1.jpg", "guia/06_0.jpg", "guia/06_1.jpg", "guia/07_0.jpg", "guia/07_1.jpg", "guia/08_0.jpg", "guia/09_0.jpg", "guia/09_1.jpg", "guia/10_0.jpg", "guia/10_1.jpg", "guia/11_0.jpg", "guia/11_1.jpg", "guia/12_0.jpg", "guia/13_0.jpg", "guia/13_1.jpg", "guia/14_0.jpg", "guia/14_1.jpg", "guia/15_0.jpg", "guia/16_0.jpg", "guia/16_1.jpg", "guia/17_0.jpg", "guia/17_1.jpg", "guia/18_0.jpg", "guia/18_1.jpg", "guia/19_0.jpg", "guia/20_0.jpg", "guia/20_1.jpg", "guia/21_0.jpg", "guia/21_1.jpg", "guia/22_0.jpg", "guia/22_1.jpg", "guia/23_0.jpg", "guia/24_0.jpg", "guia/25_0.jpg", "guia/25_1.jpg", "guia/26_0.jpg", "guia/26_1.jpg", "guia/28_0.jpg", "guia/29_0.jpg", "guia/29_1.jpg", "guia/30_0.jpg", "guia/30_1.jpg", "guia/31_0.jpg", "guia/32_0.jpg", "guia/32_1.jpg", "guia/33_0.jpg", "guia/33_1.jpg", "guia/34_0.jpg", "guia/35_0.jpg", "guia/35_1.jpg", "guia/36_0.jpg", "guia/36_1.jpg", "guia/37_0.jpg", "guia/38_0.jpg", "guia/38_1.jpg", "guia/39_0.jpg", "guia/39_1.jpg", "guia/40_0.jpg", "guia/40_small.jpg", "guia/41_0.jpg", "guia/41_1.jpg", "guia/42_0.jpg", "guia/42_1.jpg"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE).then(function(){return Promise.all(GUIA.concat(["captura.js"]).map(function(f){return c.add(f).catch(function(){})}))})}));
  self.skipWaiting();
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}));
  self.clients.claim();
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  // Solo la propia app y la librería de inicio de sesión (gstatic); el resto de Google (Firestore, login) va directo a la red
  var u=new URL(e.request.url);if(u.origin!==self.location.origin&&u.hostname!=="www.gstatic.com")return;
  e.respondWith(
    fetch(e.request).then(function(r){
      var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)});
      return r;
    }).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match("./")})})
  );
});
// Avisos del diario (notificaciones push enviadas desde el servicio de la app)
self.addEventListener("push",function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){d={}}
  var m=d.data||d.notification||d,t=m.title||"Stats Curling · Mi diario",b=m.body||"Aún no has rellenado tu diario de hoy. Tienes hasta las 24:00.";
  e.waitUntil(self.registration.showNotification(t,{body:b,icon:"icon-v2-192.png",badge:"icon-v2-192.png",tag:"diario",renotify:true,data:{url:m.url||"./#diario"}}))});
self.addEventListener("notificationclick",function(e){e.notification.close();var url=new URL((e.notification.data&&e.notification.data.url)||"./#diario",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(cs){for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf(self.registration.scope)===0&&"navigate" in cs[i]){return cs[i].navigate(url).then(function(c){return c&&c.focus()})}}return self.clients.openWindow(url)}))});
