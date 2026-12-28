const CACHE='zander-eed2f1f7';
const FILES=["./", "d3.min.js", "data.js", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "intro.mp4", "leaflet.css", "leaflet.js", "logo.webp", "manifest.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('zander-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),hit=await c.match(q.mode==='navigate'?'./':q.url,{ignoreSearch:true});
  if(!hit)return fetch(q);
  const range=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');
  if(!range)return hit;
  const b=await hit.blob(),a=+range[1],z=range[2]?Math.min(+range[2],b.size-1):b.size-1;
  return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':b.type,'Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':z-a+1}});
 })());
});
