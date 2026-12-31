/* K53 Drive offline cache. Bump VERSION on every release. */
const VERSION='k53-2026-12-31c',MAPV='4';
const MAPS=['sandton','midrand','soweto','pretoria','polokwane','durban','capetown','gqeberha','bloemfontein','mbombela','rustenburg','kimberley'];
const CORE=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.min.js'];
const FONTCSS='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700&display=swap';
const PICS=['hero',0,1,2,3,4,5,6,11,12,13,14,15].map(n=>`img/${n==='hero'?n:'l'+n}.webp`);
const EXTRA=[...PICS,...MAPS.map(m=>`maps/${m}.json?v=${MAPV}`)];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(VERSION);
 await c.addAll(CORE);
 await Promise.all(EXTRA.map(u=>c.add(u).catch(()=>{})));
 try{const r=await fetch(FONTCSS);if(r.ok){await c.put(FONTCSS,r.clone());const fonts=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await Promise.all(fonts.map(u=>c.add(u).catch(()=>{})))}}catch(_){}
 self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==VERSION)await caches.delete(k);await self.clients.claim()})())});
async function put(req,res){if(res&&(res.ok||res.type==='opaque')){const c=await caches.open(VERSION);await c.put(req,res.clone())}return res}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/\/(report|results|manage)\.html$/.test(u.pathname))return; // the owner's pages are never kept offline
 if(r.mode==='navigate'&&u.origin===location.origin){
  const key=/\/(privacy|terms)\.html$/.test(u.pathname)?u.pathname:'./'; // these pages must never replace the saved game
  e.respondWith((async()=>{try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),4000);const res=await fetch(r,{signal:ctl.signal});clearTimeout(t);
   if(res.ok){const c=await caches.open(VERSION);await c.put(key,res.clone())}return res}
   catch(_){return (await caches.match(key))||Response.error()}})());return}
 const same=u.origin===location.origin,cdn=u.hostname==='cdn.jsdelivr.net'||u.hostname==='fonts.gstatic.com',css=u.hostname==='fonts.googleapis.com';
 if(same||cdn){e.respondWith((async()=>(await caches.match(r))||put(r,await fetch(r)))());return}
 if(css){e.respondWith((async()=>{const hit=await caches.match(r);const net=fetch(r).then(res=>put(r,res)).catch(()=>hit);return hit||net})());return}
});
