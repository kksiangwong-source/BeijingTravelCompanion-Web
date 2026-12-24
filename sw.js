const CACHE="beijing-journey-social-video-delete-v2";
const CORE=[
 "./","./index.html","./styles.css","./v2.css","./v3.css","./v4.css","./v6.css","./v7.css",
 "./hsk-vocabulary.css","./phrasebook-4lang.css","./social-auth.css","./premium-red-theme.css","./more-dashboard.css",
 "./app.js","./v2.js","./v3.js","./v4.js","./v6.js","./v7.js","./v7.2.js",
 "./hsk-vocab-data.js","./hsk-vocabulary.js","./phrasebook-4lang-data.js","./phrasebook-4lang.js",
 "./social-auth.js","./more-dashboard.js","./itinerary-update.js","./manifest.webmanifest","./logo.svg","./icon.svg",
 "./more-header-art.webp","./more-footer-art.webp"
];
self.addEventListener("install",event=>event.waitUntil(
 caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())
));
self.addEventListener("activate",event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
 .then(()=>self.clients.claim())
));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 if(url.origin!==location.origin)return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
  return response;
 }).catch(()=>caches.match("./index.html"))));
});
