// Armored Canyon (test build) – offline mode; separate cache from Pancerny Kanion in the repo root.
const VERSION='armored-canyon-v1.6-1';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./fonts/barlow-condensed-latin-600-normal.woff2','./fonts/barlow-condensed-latin-700-normal.woff2','./fonts/barlow-condensed-latin-800-normal.woff2','./fonts/barlow-condensed-latin-ext-600-normal.woff2','./fonts/barlow-condensed-latin-ext-700-normal.woff2','./fonts/barlow-condensed-latin-ext-800-normal.woff2','./fonts/black-ops-one-latin-400-normal.woff2','./fonts/black-ops-one-latin-ext-400-normal.woff2','./fonts/fonts.css','./fonts/permanent-marker-latin-400-normal.woff2','./gfx/b_block.webp','./gfx/b_drum.webp','./gfx/b_moon.webp','./gfx/b_pipe.webp','./gfx/b_volcano.webp','./gfx/b_waste.webp','./gfx/b_winter.webp','./gfx/b_wreck.webp','./gfx/barrel.webp','./gfx/bone.webp','./gfx/bush.webp','./gfx/cactus.webp','./gfx/crystal.webp','./gfx/deadbush.webp','./gfx/deadgrass.webp','./gfx/deadtree.webp','./gfx/mrock.webp','./gfx/pine.webp','./gfx/pipe.webp','./gfx/rebar.webp','./gfx/ribs.webp','./gfx/rock.webp','./gfx/scrap.webp','./gfx/shroom.webp','./gfx/sign.webp','./gfx/slab.webp','./gfx/t_city.webp','./gfx/t_moon.webp','./gfx/t_toxic.webp','./gfx/t_volcano.webp','./gfx/t_waste.webp','./gfx/t_winter.webp','./gfx/tire.webp','./gfx/tree.webp','./gfx/weeds.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('armored-canyon')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  if(req.mode==='navigate'||url.pathname.endsWith('.html')){
    e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(VERSION).then(c=>c.put('./index.html',cp));return r}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(req,cp))}return r})));
});
