/* Primeira proteção: nenhum produtor de correção financeira é habilitado aqui. */
(()=>{'use strict';if(window.PFAuditProtection)return;
const markerPrefix='pf_audit_pending_v1:',finance=/^(?:planejamento_financeiro_|pf_alteracao_|pf_catalogo_referencias_v3$|pf_rubricas_ocultas$|pf_subitens_ocultos$|rubricas_extras$|subitens_extras$)/;
let backend,proto,rawGet,rawSet,rawRemove,rawKey,ready=false,failure='',testPrefix=null,testScope=null;
let binding=null;
const currentScope=()=>typeof window.pfdAssert==='function'?(location.pathname.includes('/teste-gemini/')?'pfd:gemini-teste:v1:':'pfd:v1:')+window.pfdAssert()+':local:':'pessoal';
const currentOwner=()=>{try{return window.PFPersonalAnalysis?.authenticatedOwner?.()||null}catch{return null}};
function notice(){if(!window.document?.body||typeof document.getElementById!=='function'||typeof document.createElement!=='function')return;let n=document.getElementById('pf-audit-stale-window');if(n)return;n=document.createElement('section');n.id='pf-audit-stale-window';n.setAttribute('role','alert');n.style.cssText='position:fixed;inset:12px 12px auto;z-index:2147483647;padding:16px;background:#fff;color:#172b40;border:3px solid #9b2c2c;border-radius:8px';const p=document.createElement('p');p.textContent='Esta janela foi bloqueada porque o banco mudou ou existe recuperação pendente. Nenhuma gravação nova desta janela será aceita. Recarregue para conferir a versão atual.';const b=document.createElement('button');b.type='button';b.textContent='Recarregar aplicativo';b.onclick=()=>location.reload();n.append(p,b);document.body.append(n);}
function refuse(s,message){if(binding?.scope===s){binding.blocked=true;const who=currentOwner();if(!binding.loading&&binding.owner&&binding.owner===who&&binding.savedMemory){try{binding.set(JSON.parse(binding.savedMemory));}catch{binding.memoryRestoreFailed=true;}}notice();}throw Error(message);}
function remember(){if(!binding||!ready)return;binding.raw=rawGet.call(backend,binding.master);try{const rows=JSON.parse(binding.raw);binding.savedMemory=Array.isArray(rows)?JSON.stringify(rows):null;}catch{binding.savedMemory=null;}}
const scope=k=>{k=String(k);if(testPrefix&&k.startsWith(testPrefix))return testScope;const m=k.match(/^(pfd:(?:gemini-teste:)?v1:[^:]+:local:)(.*)$/);return finance.test(m?m[2]:k)?m?m[1]:'pessoal':null;};
const pending=s=>rawGet.call(backend,markerPrefix+encodeURIComponent(s))!==null;
function anyPending(includeTests=true){for(let i=0;i<backend.length;i++){const k=rawKey.call(backend,i);if(typeof k==='string'&&k.startsWith(markerPrefix)&&(includeTests||!k.slice(markerPrefix.length).startsWith('teste-')))return true;}return false;}
function check(k){const s=scope(k);if(!s)return;if(pending(s))refuse(s,'Recuperação de auditoria pendente. Gravação financeira bloqueada.');if(binding?.scope===s&&!binding.loading){if(binding.blocked)refuse(s,'Esta janela permanece bloqueada. Recarregue o aplicativo.');if(rawGet.call(backend,binding.master)!==binding.raw)refuse(s,'O banco mudou em outra operação ou janela. Gravação recusada; recarregue o aplicativo.');const who=currentOwner();if(binding.owner&&binding.owner!==who)refuse(s,'A conta mudou. Recarregue antes de gravar.');if(!binding.owner&&who)binding.owner=who;}}
const restore=[];
try{
 backend=window.localStorage;proto=window.Storage?.prototype;
 if(!proto||!(backend instanceof window.Storage))throw Error('Storage nativo indisponível.');
 rawGet=proto.getItem;rawSet=proto.setItem;rawRemove=proto.removeItem;rawKey=proto.key;
 for(const name of ['setItem','removeItem','clear']){const d=Object.getOwnPropertyDescriptor(proto,name);if(!d||typeof d.value!=='function'||!d.configurable&&!d.writable)throw Error('Métodos de armazenamento não interceptáveis.');const fn=d.value;Object.defineProperty(proto,name,{...d,value:function(...args){if(this===backend){if(name==='clear'){if(anyPending())throw Error('Recuperação de auditoria pendente. Limpeza bloqueada.');if(binding)check(binding.master);}else check(args[0]);}const result=fn.apply(this,args);if(this===backend&&binding&&(name==='clear'||String(args[0])===binding.master))remember();return result;}});restore.push(()=>Object.defineProperty(proto,name,d));}
 const fetchDescriptor=Object.getOwnPropertyDescriptor(window,'fetch'),fetchOriginal=window.fetch;
 if(typeof fetchOriginal!=='function'||!fetchDescriptor||!fetchDescriptor.configurable&&!fetchDescriptor.writable)throw Error('Proteção do envio indisponível.');
 Object.defineProperty(window,'fetch',{...fetchDescriptor,value:function(input,options){let financial=false;try{financial=new URL(typeof input==='string'||input instanceof URL?String(input):input.url,location.href).pathname==='/rest/v1/planejamento_financeiro_sync';}catch{}const method=String(options?.method||input?.method||'GET').toUpperCase();if(financial&&method!=='GET'){if(anyPending(false))return Promise.reject(Error('Recuperação de auditoria pendente. Envio financeiro bloqueado.'));try{if(binding)check(binding.master)}catch(e){return Promise.reject(e);}}return fetchOriginal.apply(this,arguments);}});
 restore.push(()=>Object.defineProperty(window,'fetch',fetchDescriptor));ready=true;
}catch(e){restore.reverse().forEach(f=>f());failure='Proteção nativa indisponível. Correções reais permanecem bloqueadas.';}
let testing=false;
const clone=v=>JSON.parse(JSON.stringify(v));
const api={
 bindMemory(get,set){if(binding)return;const s=currentScope();binding={scope:s,master:(s==='pessoal'?'':s)+'planejamento_financeiro_banco_mestre_v1',get,set,raw:null,savedMemory:null,loading:true,blocked:false,owner:null};},
 beforeLoad(){if(!ready){if(backend&&rawGet&&rawKey&&anyPending())throw Error('Proteção indisponível com recuperação pendente. Carregamento bloqueado.');return;}const s=currentScope();if(pending(s))throw Error('Recuperação de auditoria pendente. Carregamento bloqueado antes de ler o banco.');if(binding){if(binding.blocked)refuse(s,'Esta janela permanece bloqueada. Recarregue o aplicativo.');if(!binding.loading)check(binding.master);binding.loading=true;remember();}},
 afterLoad(){if(binding){remember();binding.loading=false;binding.owner=currentOwner();}},
 runEntry(action,self,args){if(ready&&binding)check(binding.master);return action.apply(self,args);},
 status(){return {nativeGuardInstalled:ready,realCorrectionsEnabled:false,message:failure||'Proteção inicial instalada; coordenação completa e recuperação real ainda não comprovadas.'};},
 async verify(){
  if(testing)throw Error('Aguarde a verificação em andamento.');
  const result={nativeGuardInstalled:ready,temporaryStorage:false,capturedAliasBlocked:false,removeBlocked:false,clearBlocked:false,twoCopiesReadBack:false,lockApi:false,allWritersCoordinated:false,recoveryAfterBrowserRestart:false,realCorrectionsEnabled:false,cleanup:false};
  if(!ready)return {...result,message:failure};
  if(!window.crypto?.randomUUID)throw Error('Identificador de teste indisponível.');
  testing=true;testScope='teste-'+window.crypto.randomUUID();testPrefix='pf_audit_selftest_'+testScope+'_';
  let mayCleanup=false;const keys=[testPrefix+'value',testPrefix+'slot0',testPrefix+'slot1'],marker=markerPrefix+encodeURIComponent(testScope),owned=new Set([...keys,marker]);
  try{
   if([...owned].some(k=>rawGet.call(backend,k)!==null))throw Error('Colisão de chaves temporárias; teste recusado.');
   mayCleanup=true;
   backend.setItem(keys[0],'ANTES');result.temporaryStorage=backend.getItem(keys[0])==='ANTES';
   const alias=backend.setItem;rawSet.call(backend,marker,JSON.stringify({version:1,scope:testScope,fictional:true}));
   try{alias.call(backend,keys[0],'DEPOIS')}catch{result.capturedAliasBlocked=backend.getItem(keys[0])==='ANTES';}
   try{backend.removeItem(keys[0])}catch{result.removeBlocked=backend.getItem(keys[0])==='ANTES';}
   try{backend.clear()}catch{result.clearBlocked=backend.getItem(keys[0])==='ANTES';}
   rawRemove.call(backend,marker);
   if(window.crypto?.subtle&&typeof TextEncoder==='function'){
    const hash=async value=>[...new Uint8Array(await window.crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(v=>v.toString(16).padStart(2,'0')).join('');
    const payload=JSON.stringify({fictional:true,value:'ANTES'}),record=JSON.stringify({payload,sha256:await hash(payload)});
    backend.setItem(keys[1],record);backend.setItem(keys[2],'{interrompido');
    const read=async()=>{const copies=[];for(const k of keys.slice(1)){try{const e=JSON.parse(backend.getItem(k));if(e&&await hash(e.payload)===e.sha256)copies.push(JSON.parse(e.payload));}catch{}}return copies;};
    const copies=await read();result.twoCopiesReadBack=copies.length===1&&copies[0].fictional===true&&copies[0].value==='ANTES';
   }
   if(window.navigator?.locks?.request){const name='pf-audit-selftest-'+testScope;await window.navigator.locks.request(name,{mode:'exclusive',ifAvailable:true},async lock=>{if(!lock)return;const second=await window.navigator.locks.request(name,{mode:'exclusive',ifAvailable:true},other=>!!other);result.lockApi=second===false;});}
  }finally{
   let clean=true;if(mayCleanup)for(const k of [...owned].reverse())try{rawRemove.call(backend,k)}catch{clean=false;}
   result.cleanup=mayCleanup&&clean&&[...owned].every(k=>rawGet.call(backend,k)===null);testPrefix=testScope=null;testing=false;
  }
  return clone({...result,message:'Teste com chaves temporárias; não modifica lançamentos. Não comprova coordenação de todos os gravadores nem recuperação após reiniciar o navegador.'});
 }
};
window.PFAuditProtection=Object.freeze(api);
})();
