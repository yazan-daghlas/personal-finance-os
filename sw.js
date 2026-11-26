'use strict';
const PREFIX='personal-finance-os:'+self.registration.scope+':';
const CACHE=PREFIX+'v0.1.2';
const FILES=['./','./index.html','./style.css','./core.js','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async cache=>{
   const hit=await cache.match(e.request);if(hit)return hit;
   if(e.request.mode==='navigate'&&url.pathname===new URL(self.registration.scope).pathname){const shell=await cache.match('./index.html');if(shell)return shell;}
   try{return await fetch(e.request)}catch{if(e.request.mode==='navigate')return (await cache.match('./index.html'))||Response.error();return Response.error();}
 }));
});
