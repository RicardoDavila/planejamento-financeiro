/* pf-audit-worker-gate-start */
(()=>{'use strict';if(self.pfAuditWorkerGate)return;self.pfAuditWorkerGate=true;
const add=self.addEventListener,lockName='pf-audit-navigation-v1';let supported=!!self.navigator?.locks?.request;
add.call(self,'message',event=>{if(event.data?.type!=='PF_AUDIT_GATE_QUERY'||!event.ports?.[0])return;
 const answer=async()=>{let single=false;try{const list=await self.clients.matchAll({type:'window',includeUncontrolled:true}),source=event.source,top=list.filter(c=>c.frameType!=='nested');const allowed=new Set([source?.id]);if(source?.frameType==='nested'&&top.length===1&&top[0].url.startsWith(self.registration.scope))allowed.add(top[0].id);single=!!source?.id&&list.some(c=>c.id===source.id)&&list.every(c=>allowed.has(c.id));}catch{}
 event.ports[0].postMessage({type:'PF_AUDIT_GATE_REPLY',nonce:event.data.nonce,version:1,supported,single,scope:self.registration.scope});};event.waitUntil?.(answer());
});
if(!supported)return;
try{self.addEventListener=function(type,listener,...args){if(type!=='fetch')return add.call(this,type,listener,...args);return add.call(this,type,function(event){if(event.request.mode!=='navigate')return listener.call(this,event);const proxy=new Proxy(event,{get(target,key){if(key==='respondWith')return promise=>target.respondWith(self.navigator.locks.request(lockName,{mode:'shared'},()=>Promise.resolve(promise)));const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;}});return listener.call(this,proxy);},...args);};}catch{supported=false;}
})();
/* pf-audit-worker-gate-end */
/* Distribuição: o cache guarda somente arquivos públicos desta pasta. */
const CACHE='pf-distribuicao-v5-1-117';
const BASE=new URL(self.registration.scope);
const FILES=['./','index.html','app.html','graficos.html','conta.js','isolamento.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
 if(url.pathname===BASE.pathname+'version.json'){event.respondWith(fetch(request,{cache:'no-store'}));return;}
 const relative=url.pathname.slice(BASE.pathname.length);
 if(!['','index.html','app.html','graficos.html','conta.js','isolamento.js','manifest.webmanifest','icon-192.png','icon-512.png'].includes(relative))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),key=new URL(relative||'index.html',BASE).href;
  try{const response=await fetch(request,{cache:'no-store'});if(response.ok)await cache.put(key,response.clone());return response;}
  catch(error){const saved=await cache.match(key);if(saved)return saved;throw error;}
 })());
});
