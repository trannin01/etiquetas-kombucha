/* Guarda o aplicativo no celular para abrir mesmo sem internet. */
const APP='kb-app-11';
const EXT='kb-ext-1';
const BASE=['./','index.html','lib/niimbluelib-0.50.0.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','pietra.jpg'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(APP).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!==EXT).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

/* arquivos do próprio app: busca a versão nova na internet e, sem sinal, usa a guardada */
async function doApp(req){
  const c=await caches.open(APP);
  try{
    const r=await Promise.race([fetch(req),new Promise((_,no)=>setTimeout(()=>no(new Error('demorou')),6000))]);
    if(r&&r.ok)c.put(req,r.clone());
    return r;
  }catch(err){
    const m=await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await c.match('index.html'):undefined);
    if(m)return m;
    throw err;
  }
}

/* fontes e bibliotecas (versões fixas): usa a guardada; se não tiver, baixa e guarda */
async function doExt(req){
  const c=await caches.open(EXT);
  const m=await c.match(req);
  if(m)return m;
  const r=await fetch(req);
  if(r.ok||r.type==='opaque')c.put(req,r.clone());
  return r;
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin===self.location.origin){e.respondWith(doApp(req));return}
  if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname))e.respondWith(doExt(req));
});
