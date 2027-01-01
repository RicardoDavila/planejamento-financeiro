/* Proteção nativa e IO privado da correção individual com recuperação durável. */
(()=>{'use strict';if(window.PFAuditProtection)return;
const markerPrefix='pf_audit_pending_v1:',finance=/^(?:pf_audit_decisions_v1:|planejamento_financeiro_|pf_alteracao_|pf_catalogo_referencias_v3$|pf_rubricas_ocultas$|pf_subitens_ocultos$|rubricas_extras$|subitens_extras$)/;
let backend,proto,rawGet,rawSet,rawRemove,rawKey,ready=false,failure='',testPrefix=null,testScope=null;
let binding=null,readBlocked=false;
function blockRead(){
 readBlocked=true;
 if(binding){binding.loading=false;binding.blocked=true;}
 const message='Não foi possível ler os lançamentos. Gravação e sincronização bloqueadas. Recarregue o aplicativo. Se o erro continuar, preserve os dados locais e confira seu backup.';
 notice(message);
 throw Error(message);
}
function readStorage(key){
 try{return rawGet.call(backend,key);}catch{return blockRead();}
}
const currentScope=()=>typeof window.pfdAssert==='function'?(location.pathname.includes('/teste-gemini/')?'pfd:gemini-teste:v1:':'pfd:v1:')+window.pfdAssert()+':local:':'pessoal';
const currentOwner=()=>{try{return window.PFPersonalAnalysis?.authenticatedOwner?.()||null}catch{return null}};
let badgeWatch=null,checkTimer=null,attempt=0,checking=false;
function reflectBlock(){
 const badge=window.document?.getElementById?.('statusNuvemBadge');
 if(!badge||(!readBlocked&&!binding?.blocked))return;
 if(badge.textContent!=='Gravação bloqueada')badge.textContent='Gravação bloqueada';
 badge.title='Gravação bloqueada. Confira o aviso da janela.';
 if(!badgeWatch&&typeof MutationObserver==='function'){
  badgeWatch=new MutationObserver(reflectBlock);
  badgeWatch.observe(badge,{childList:true,characterData:true,subtree:true});
 }
}
function scheduleCheck(){
 if(!window.document?.body||typeof window.setTimeout!=='function'||checkTimer!=null||checking||attempt>=5)return;
 checkTimer=window.setTimeout(async()=>{
  checkTimer=null;
  if(!binding?.blocked||readBlocked||binding.loading||binding.memoryRestoreFailed||!binding.retryable)return;
  checking=true;
  try{
   const who=currentOwner();
   if(!who||who==='local'||typeof pfIdContaSync!=='function'||pfIdContaSync()!==who)return;
   if(binding.owner&&binding.owner!==who||pending(binding.scope)||binding.scope!==currentScope())return;
   if(typeof pfRevalidarJanelaSync!=='function'||typeof pfValidarLeituraSync!=='function'||typeof carregarPacoteNuvem!=='function')return;
   const base=pfLerBaseFinanceiraConfirmada();
   if(!base||base.user_id!==who)return;
   const remote=await carregarPacoteNuvem();
   if(!binding?.blocked||!binding.retryable||!remote?.payload||currentOwner()!==who)return;
   pfValidarLeituraSync(remote,who);
   pfRevalidarJanelaSync(remote);
   if(!binding.blocked)atualizarStatusNuvem('Conta e cópias financeiras conferidas. Nenhum envio realizado.',true);
  }catch{reflectBlock();}
  finally{checking=false;if(binding?.blocked&&binding.retryable)scheduleCheck();}
 },[800,1600,3200,6400,12800][attempt++]);
}
// Comparação somente de leitura. Preserva ordem dos lançamentos e todos os campos.
function mismatchReason(raw,rows){
 let saved;
 try{saved=JSON.parse(raw);}catch{return 'Formato local inválido.';}
 if(!Array.isArray(saved))return 'A lista gravada não está disponível.';
 if(saved.length!==rows.length)return 'Quantidades de lançamentos diferentes.';
 const ids=new Set(rows.map(r=>r?.id));
 if(saved.some((r,i)=>r?.id!==rows[i]?.id))
  return ids.size===rows.length&&new Set(saved.map(r=>r?.id)).size===rows.length&&saved.every(r=>ids.has(r?.id))?'Ordem dos lançamentos diferente.':'Identificadores diferentes.';
 const changed=keys=>saved.some((r,i)=>keys.some(k=>r?.[k]!==rows[i]?.[k]));
 if(changed(['valor','tipo','dataPg','vencimento']))return 'Valor, tipo ou data divergente.';
 if(changed(['tipoPessoa','tipoPessoaManual']))return 'Classificação de pessoa divergente.';
 if(changed(['status','idStatus']))return 'Situação ou código de pagamento divergente.';
 if(changed(['idRubrica','idSubItem','idDescricao','idTipo']))return 'Referências cadastrais diferentes.';
 return 'Outros campos do lançamento diferem.';
}
function matchesStored(raw,rows){
 let saved;
 try{saved=JSON.parse(raw);}catch{return false;}
 if(!Array.isArray(saved)||saved.length!==rows.length)return false;
 const equal=(a,b)=>{
  if(a===b)return true;
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));
 };
 const open=t=>t?.tipo==='Despesa'&&!t.dataPg&&/^\d{4}-\d{2}-\d{2}$/.test(t.vencimento)&&
  ['Pendente','Vencido','A Vencer'].includes(t.status)&&t.idStatus===gerarIdTexto('STA',t.status);
 return saved.every((item,i)=>{
  const row=rows[i];
  if(equal(item,row))return true;
  if(typeof atualizarStatusDespesasAutomaticamente!=='function'||typeof gerarIdTexto!=='function'||
     !open(item)||!open(row))return false;
  const a={...item},b={...row};
  atualizarStatusDespesasAutomaticamente([a,b]);
  return equal(a,b)&&(equal(a,item)||equal(b,row));
 });
}
function clearBlock(){
 if(checkTimer!=null)window.clearTimeout(checkTimer);
 checkTimer=null;attempt=0;binding.retryable=false;
 badgeWatch?.disconnect();badgeWatch=null;
 window.document?.getElementById?.('pf-audit-stale-window')?.remove();
 const badge=window.document?.getElementById?.('statusNuvemBadge');
 if(badge?.textContent==='Gravação bloqueada'){badge.textContent='Conferindo';badge.title='';}
}
function notice(message){reflectBlock();if(!window.document?.body||typeof document.getElementById!=='function'||typeof document.createElement!=='function')return;let n=document.getElementById('pf-audit-stale-window');if(n){if(message){const p=n.querySelector('p');if(p)p.textContent=message;}return;}n=document.createElement('section');n.id='pf-audit-stale-window';n.setAttribute('role','alert');n.style.cssText='position:fixed;inset:12px 12px auto;z-index:2147483647;padding:16px;background:#fff;color:#172b40;border:3px solid #9b2c2c;border-radius:8px';const p=document.createElement('p');p.textContent=message||'Esta janela foi bloqueada porque o banco mudou ou existe recuperação pendente. Nenhuma gravação nova desta janela será aceita. Recarregue para conferir a versão atual.';const b=document.createElement('button');b.type='button';b.style.cssText='background:#172b40!important;color:#fff!important;opacity:1!important;padding:6px 12px;border-radius:6px';b.textContent='Recarregar aplicativo';b.onclick=()=>location.reload();n.append(p,b);document.body.append(n);}
function refuse(s,message){if(binding?.scope===s){const first=!binding.blocked;binding.blocked=true;const who=currentOwner();if(!binding.loading&&binding.owner&&binding.owner===who&&binding.savedMemory){try{binding.set(JSON.parse(binding.savedMemory));}catch{binding.memoryRestoreFailed=true;}}if(first){binding.retryable=!pending(s);notice(message);if(binding.retryable)scheduleCheck();}else notice();}throw Error(message);}
function remember(verified){if(!binding||!ready)return;binding.raw=verified===undefined?readStorage(binding.master):verified;try{const rows=JSON.parse(binding.raw);binding.savedMemory=Array.isArray(rows)?JSON.stringify(rows):null;}catch{binding.savedMemory=null;}}
const scope=k=>{k=String(k);if(testPrefix&&k.startsWith(testPrefix))return testScope;const m=k.match(/^(pfd:(?:gemini-teste:)?v1:[^:]+:local:)(.*)$/);return finance.test(m?m[2]:k)?m?m[1]:'pessoal':null;};
const pending=s=>readStorage(markerPrefix+encodeURIComponent(s))!==null;
function anyPending(includeTests=true){for(let i=0;i<backend.length;i++){const k=rawKey.call(backend,i);if(typeof k==='string'&&k.startsWith(markerPrefix)&&(includeTests||!k.slice(markerPrefix.length).startsWith('teste-')))return true;}return false;}
function check(k){const s=scope(k);if(!s)return;if(readBlocked)blockRead();if(pending(s))refuse(s,'Recuperação de auditoria pendente. Gravação financeira bloqueada.');if(binding?.scope===s&&!binding.loading){if(binding.blocked)refuse(s,'Esta janela permanece bloqueada. Recarregue o aplicativo.');if(readStorage(binding.master)!==binding.raw)refuse(s,'O banco mudou em outra operação ou janela. Gravação recusada; recarregue o aplicativo.');const who=currentOwner();if(binding.owner&&binding.owner!==who)refuse(s,'A conta mudou. Recarregue antes de gravar.');if(!binding.owner&&who)binding.owner=who;}}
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
let recoveryStarted=false;
const transaction=ready&&window.PFAuditTransactionFactory?.create({
 ready:()=>ready,scope:currentScope,owner:currentOwner,allowed:()=>{try{return typeof protecaoAutenticada!=='undefined'&&protecaoAutenticada===true&&!document.body.classList.contains('auth-pendente')}catch{return false}},
 isAdmin:()=>typeof window.ehAdministrador==='function'?window.ehAdministrador():false,
 checkSession:async owner=>{if(owner==='local')return;const client=window.pfdClient||(typeof supabaseCliente!=='undefined'?supabaseCliente:null);let result;try{result=await client?.auth?.getSession()}catch{throw Error('Não foi possível confirmar a sessão.');}if(result?.error||result?.data?.session?.user?.id!==owner)throw Error('Entre na mesma conta antes de corrigir.');},
 read:k=>rawGet.call(backend,k),write:(k,v)=>rawSet.call(backend,k,v),remove:k=>rawRemove.call(backend,k),assertBase:()=>{if(!binding||binding.loading)throw Error('Banco ainda não carregado.');check(binding.master);},
 build:(rows,request,context)=>{if(request?.kind==='preclassify'){if(!window.PFPreclassification)throw Error('Atualize o aplicativo antes de aplicar a classificação.');return window.PFPreclassification.build(rows,request,context);}if(window.PFAuditMutation)return window.PFAuditMutation.build(rows,request,{...context,derive:typeof gerarIdTexto==='function'?gerarIdTexto:undefined,normalizeText:typeof corrigirOrtografiaLancamento==='function'?corrigirOrtografiaLancamento:undefined});if(!window.PFReadAudit?.buildCorrection||typeof gerarIdTexto!=='function')throw Error('Modelo de correção indisponível.');return window.PFReadAudit.buildCorrection(rows,request,gerarIdTexto,typeof corrigirOrtografiaLancamento==='function'?corrigirOrtografiaLancamento:undefined);},
 assertMutationSafe:()=>{if(typeof pfEnviosPendentes!=='undefined'&&pfEnviosPendentes>0||typeof sincronizacaoNuvemEmAndamento!=='undefined'&&sincronizacaoNuvemEmAndamento||typeof pfRecuperacaoEmAndamento!=='undefined'&&pfRecuperacaoEmAndamento)throw Error('Existe sincronização ou recuperação em andamento. Aguarde antes de alterar.');},
 checkUndo:async()=>{if(currentOwner()==='local')return;if(typeof carregarPacoteNuvem!=='function'||typeof pfMesmaVersao!=='function'||typeof CHAVE_ULTIMA_SINCRONIZACAO!=='string')throw Error('Conferência da nuvem indisponível para desfazer.');const s=currentScope(),prefix=s==='pessoal'?'':s,known=rawGet.call(backend,prefix+CHAVE_ULTIMA_SINCRONIZACAO)||'',remote=await carregarPacoteNuvem();if(remote?.payload?!pfMesmaVersao(remote.updated_at,known):!!known)throw Error('Conflito com a nuvem. Desfazer bloqueado; nenhuma cópia foi substituída.');},
 setMemory:(rows,owner)=>{if(!binding||currentOwner()!==owner)throw Error('Conta alterada antes de atualizar a apresentação.');binding.set(clone(rows));},acceptBase:()=>{if(binding){binding.blocked=false;remember();}},block:()=>{if(binding){binding.blocked=true;binding.retryable=false;}notice('Recuperação pendente. Feche outras janelas deste aplicativo e recarregue. Não force gravações; as cópias foram preservadas.');},
 effects:()=>{for(const name of ['popularSelectsDinamicos','renderTable','atualizarPainelGerencial','atualizarInfoBanco'])try{window[name]?.()}catch{};if(typeof window.agendarSincronizacaoNuvem==='function')window.agendarSincronizacaoNuvem();}
});
function startRecovery(){if(recoveryStarted)return;recoveryStarted=true;const run=()=>{notice('Existe uma correção interrompida. A recuperação local está sendo verificada; não altere os dados.');transaction?.recoverBoot().then(()=>location.reload()).catch(()=>notice('Recuperação pendente. Feche as outras janelas do aplicativo e recarregue. Se continuar bloqueado, preserve os dados e solicite conferência das cópias.'));};if(window.document?.body)run();else window.document?.addEventListener('DOMContentLoaded',run,{once:true});}
const api={
 blockRead,
 writeMaster(storage,previous,value){
  if(!ready||!binding||binding.loading||currentScope()!==binding.scope)throw Error('Banco indisponível para gravação.');
  const key=binding.master;
  check(key);
  if(binding.raw!==previous)refuse(binding.scope,'A base mudou antes da gravação.');
  if(storage!==backend&&!(binding.scope!=='pessoal'&&typeof pfdLocal!=='undefined'&&storage===pfdLocal))
   throw Error('Armazenamento inesperado.');
  const name='planejamento_financeiro_banco_mestre_v1';
  if(value===null)storage.removeItem(name);else storage.setItem(name,value);
  // Alguns adaptadores usam um método armazenado antes da instalação do monitor.
  if(readStorage(key)!==value)throw Error('Gravação não confirmada.');
  remember(value);
 },
 clearSaveFailure(){
  if(binding&&!binding.blocked&&!readBlocked&&!pending(binding.scope)&&readStorage(binding.master)===binding.raw){
   const node=window.document?.getElementById?.('pf-audit-stale-window');
   if(node?.querySelector('p')?.textContent?.startsWith('A alteração não foi salva.'))clearBlock();
  }
 },
 failedSave(uncertain,reason){
  if(!binding)return;
  if(uncertain||binding.blocked||readBlocked){
   binding.blocked=true;binding.retryable=false;
   notice('Não foi possível confirmar a gravação. Envio bloqueado. Recarregue e confira os lançamentos antes de tentar novamente.');
   return;
  }
  if(binding.savedMemory&&binding.owner&&binding.owner===currentOwner())binding.set(JSON.parse(binding.savedMemory));
  notice(reason==='QuotaExceededError'?'A alteração não foi salva. Espaço local insuficiente. Preserve os dados do aplicativo.':'A alteração não foi salva. A gravação local falhou. Confira o registro antes de tentar de novo.');
 },
 janelaBloqueada:()=>readBlocked||!!binding?.blocked,
 revalidarJanela(owner,rows,remote){
  const stop=reason=>{
   const message='A janela continua bloqueada. '+reason+' Gravações suspensas.';
   notice(message);
   throw Error(message);
  };
  if(readBlocked||!ready||!binding?.blocked||binding.loading||binding.memoryRestoreFailed)
   stop('J1 — Leitura local incompleta.');
  if(binding.scope!==currentScope())stop('J2 — O ambiente de dados mudou.');
  if(pending(binding.scope))stop('J3 — Existe uma recuperação pendente.');
  const active=currentOwner();
  if(!owner||!active)stop('J4 — Conta ainda não confirmada na abertura.');
  if((binding.owner&&binding.owner!==owner)||active!==owner)stop('J5 — A conta mudou desde a abertura.');
  const raw=readStorage(binding.master),different=raw!==JSON.stringify(rows);
  if(!binding.owner||(different&&remote)){
   // A primeira identificação pode chegar depois da carga e do bloqueio.
   const base=typeof pfLerBaseFinanceiraConfirmada==='function'&&pfLerBaseFinanceiraConfirmada();
   if(!remote?.payload||!base||owner==='local'||base.user_id!==owner||
      !pfMesmaVersao(base.version,remote.updated_at))
    stop('J4 — Falta confirmar a conta e a versão da nuvem.');
   const local=coletarPacoteNuvem();
   if(!pfDadosFinanceirosIguais(local,base.financeiro)||!pfDadosFinanceirosIguais(local,remote.payload)||
      JSON.stringify(local.transacoes)!==JSON.stringify(rows))
    stop('J4 — As cópias financeiras não coincidem.');
  }
  if(!Array.isArray(rows)||JSON.stringify(binding.get())!==JSON.stringify(rows))
   stop('J6 — Os lançamentos em memória diferem da cópia preparada para sincronizar.');
  if(different&&(!remote||!matchesStored(raw,rows)))
   stop('J7 — '+mismatchReason(raw,rows));
  if(readStorage(binding.master)!==raw)stop('J7 — A cópia local mudou durante a conferência.');
  remember(raw);binding.owner=owner;binding.blocked=false;
  clearBlock();
 },
 bindMemory(get,set){if(binding)return;const s=currentScope();binding={scope:s,master:(s==='pessoal'?'':s)+'planejamento_financeiro_banco_mestre_v1',get,set,raw:null,savedMemory:null,loading:true,blocked:false,owner:null};},
 beforeLoad(){if(readBlocked)blockRead();if(!ready){if(backend&&rawGet&&rawKey&&anyPending())throw Error('Proteção indisponível com recuperação pendente. Carregamento bloqueado.');return;}const s=currentScope();if(pending(s)){if(transaction)startRecovery();throw Error('Recuperação de auditoria pendente. Carregamento bloqueado antes de ler o banco.');}if(binding){if(binding.blocked)refuse(s,'Esta janela permanece bloqueada. Recarregue o aplicativo.');if(!binding.loading)check(binding.master);binding.loading=true;remember();}},
 afterLoad(){if(binding){remember();binding.loading=false;binding.owner=currentOwner();}},
 runEntry(action,self,args){if(readBlocked)blockRead();if(ready&&binding)check(binding.master);return action.apply(self,args);},
 commitDecision(input){if(!transaction||!window.PFAuditDecisions)throw Error('Registro de decisões indisponível.');return transaction.decide(input);},
 commitCorrection(input){if(!transaction)throw Error('Mecanismo de correção indisponível.');return transaction.commit(input);},
 async restoreTrash(index,operationId){if(!transaction||!window.PFAuditMutation)throw Error('Recuperação protegida indisponível.');const s=currentScope(),p=s==='pessoal'?'':s,owner=currentOwner(),raw=rawGet.call(backend,p+'planejamento_financeiro_banco_mestre_v1'),token=rawGet.call(backend,p+'pf_alteracao_token'),trashRaw=rawGet.call(backend,p+'planejamento_financeiro_lixeira_v1');return transaction.commit({owner,raw,token,request:{kind:'restore',trashIndex:index,operationId},isCurrent:()=>currentOwner()===owner&&currentScope()===s&&rawGet.call(backend,p+'planejamento_financeiro_lixeira_v1')===trashRaw});},
 backupCorrection(){if(!transaction)throw Error('Backup de correção indisponível.');return transaction.backup();},
 status(){return {nativeGuardInstalled:ready,realCorrectionsEnabled:false,correctionImplementationAvailable:!!transaction,mutationImplementationAvailable:!!transaction&&!!window.PFAuditMutation,decisionImplementationAvailable:!!transaction&&!!window.PFAuditDecisions,message:failure||'Proteção instalada. A disponibilidade da correção individual será verificada antes de cada gravação.'};},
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
  const cap=transaction?await transaction.capability():{available:false,message:'Mecanismo de correção indisponível.'};result.singleWindowGate=cap.available;result.recoveryImplemented=!!transaction;result.realCorrectionsEnabled=cap.available;return clone({...result,message:'Testes locais com chaves temporárias concluídos. '+cap.message});
 }
};
window.PFAuditProtection=Object.freeze(api);
})();
