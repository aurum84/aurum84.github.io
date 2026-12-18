// Bump V whenever you change index.html or any asset so installed apps refresh.
const V='aurum-v1';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
const J='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
const FONT='https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&display=swap';
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',...['shaders/CopyShader','shaders/LuminosityHighPassShader','shaders/GammaCorrectionShader','postprocessing/EffectComposer','postprocessing/RenderPass','postprocessing/ShaderPass','postprocessing/MaskPass','postprocessing/UnrealBloomPass'].map(n=>J+n+'.js'),FONT];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(V);await c.addAll(CORE);
 await Promise.allSettled(CDN.map(u=>c.add(new Request(u,{mode:'cors'}))));
 try{const css=await (await fetch(FONT,{mode:'cors'})).text();const fonts=[...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await Promise.allSettled(fonts.map(u=>c.add(new Request(u,{mode:'cors'}))))}catch(x){}
 self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){ // network first so updates arrive, cache when offline
  e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put('index.html',cp));return x}).catch(()=>caches.match('index.html',{ignoreSearch:true})));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})));
});
