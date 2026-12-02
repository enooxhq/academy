const C="cfa-v13",CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-32.png", "assets/logo-bystanis-dark.svg", "assets/coach/haupt.webp", "assets/og-share.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(function(u){return new Request(u,{cache:"reload"})}))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;const u=new URL(r.url);
 if(u.origin!=location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  if(r.mode=="navigate"||/\/(index\.html)?$/.test(u.pathname)){try{const res=await fetch(r,{cache:"no-cache"});if(res&&res.ok){c.put("index.html",res.clone());return res}}catch(err){}return hit||c.match("index.html")}
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type=="opaque"))c.put(r,res.clone());return res}).catch(()=>hit||(r.mode=="navigate"?c.match("index.html"):undefined));
  return hit||net}))});
