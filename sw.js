'use strict';
const VERSION='v0.1.4';
const PREFIX='personal-finance-os:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const FILES=['./index.html','./style.css?v=0.1.4','./core.js?v=0.1.4','./app.js?v=0.1.4','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k)})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 if(e.request.mode==='navigate'){const hit=await c.match(new URL('./index.html',self.registration.scope));return hit||fetch(e.request)}
 const hit=await c.match(e.request);return hit||fetch(e.request);
 })());
});
