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

/* Planejamento Financeiro - PWA V4.11.10 */
const CACHE_NAME = 'planejamento-financeiro-v5-1-125';

const APP_SHELL = [
  './',
  './index.html',
  './graficos.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))

  );
});

self.addEventListener('message', event => { if(event.data?.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('planejamento-financeiro-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  const scopeUrl = new URL(self.registration.scope);
  if(url.origin === scopeUrl.origin && !url.pathname.startsWith(scopeUrl.pathname)) return;
  if(url.origin === scopeUrl.origin && url.pathname === scopeUrl.pathname + 'version.json'){event.respondWith(fetch(request,{cache:'no-store'}));return;}
  // Não interceptar indicadores econômicos nem conteúdo protegido.
  if(url.hostname === 'api.bcb.gov.br') return;
  // Não interceptar chamadas do Supabase.
  if (url.hostname.endsWith('.supabase.co')) return;

  // Para páginas, priorizar a versão publicada na rede.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Arquivos locais: usar cache e atualizar quando possível.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request, { cache: 'no-store' })
          .then((response) => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME)
                .then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);

        return cached || network;
      })
    );
    return;
  }

  // Bibliotecas externas: rede primeiro, cache como alternativa.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
