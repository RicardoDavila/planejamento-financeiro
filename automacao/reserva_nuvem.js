/* Explicit reserve synchronization using the existing authenticated financial endpoint. */
(()=>{'use strict';const X=window.PFReserveCloud,S=window.PFPlanningStore;if(!X||!S)return;const KEY='reserva_principal_v1',cache=new Map();let lastRead=null,engine=null,comparison=null,running=false;
const api=()=>window.PFPersonalAnalysis,owner=()=>api()?.authenticatedOwner?.()||null,allowed=()=>!!owner();
function check(who){if(!who||owner()!==who)throw Error('A conta mudou ou foi bloqueada. A reserva foi preservada.');}
function financeOwner(){try{return String(typeof pfIdContaSync==='function'?pfIdContaSync()||'local':owner()||'local')}catch{return owner()}}
function remember(who,row){cache.set(who,{present:!!row?.payload&&Object.prototype.hasOwnProperty.call(row.payload,KEY),value:row?.payload?.[KEY]});lastRead=who;}
function preserveTransport(){if(typeof carregarPacoteNuvem!=='function'||typeof coletarPacoteNuvem!=='function')return false;
 const read=carregarPacoteNuvem,collect=coletarPacoteNuvem;
 carregarPacoteNuvem=async function(...args){const before=await obterSessaoNuvem(),result=await read.apply(this,args),after=await obterSessaoNuvem();if(before?.user?.id!==after?.user?.id)throw Error('A conta mudou durante a leitura da nuvem.');if(after?.user?.id)remember(after.user.id,result);return result;};
 coletarPacoteNuvem=function(...args){const payload=collect.apply(this,args),who=financeOwner(),known=cache.get(who);if(lastRead&&cache.get(lastRead)?.present&&lastRead!==who)throw Error('Confirme a conta antes de enviar os dados.');return known?.present?{...payload,[KEY]:known.value}:payload;};return true;
}
async function readRemote(who){check(who);const row=await carregarPacoteNuvem();check(who);return {record:row,envelope:row?.payload?.[KEY]||null};}
async function writeRemote(who,remote,next){check(who);const row=remote.record;if(!row?.updated_at||!Array.isArray(row.payload?.transacoes))throw Error('Sincronize os lançamentos antes de enviar a reserva.');
 const session=await obterSessaoNuvem();check(who);if(session?.user?.id!==who)throw Error('A sessão da nuvem não corresponde à conta atual.');
 const known=localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)||'';if(!pfMesmaVersao(known,row.updated_at)||pfTemAlteracoesLocais())throw Error('Sincronize os lançamentos e tente novamente.');
 const headers=await obterHeadersRestNuvem(session);check(who);if(pfTemAlteracoesLocais()||!pfMesmaVersao(localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)||'',row.updated_at))throw Error('Os lançamentos mudaram. Sincronize o aplicativo antes de continuar.');headers.Prefer='return=representation';
 const stamp=new Date(Math.max(Date.now(),Date.parse(row.updated_at)+1)).toISOString(),payload=window.PFPlanningCloudRuntime?.augment({...row.payload,[KEY]:next},who,KEY,next)||{...row.payload,[KEY]:next},url=REST_SYNC_URL+'?user_id=eq.'+encodeURIComponent(who)+'&updated_at=eq.'+encodeURIComponent(row.updated_at);
 const response=await fetch(url,{method:'PATCH',headers,body:JSON.stringify({payload,updated_at:stamp})});check(who);if(!response.ok)throw Error('O envio da reserva falhou. A cópia local foi preservada.');const rows=await response.json();check(who);
 if(!Array.isArray(rows)||rows.length!==1||!rows[0].updated_at)throw Error('A nuvem mudou durante o envio. As cópias foram preservadas.');const saved=X.envelope(rows[0].payload?.[KEY],who);if(!saved||saved.token!==next.token||X.stable(saved.data)!==X.stable(next.data))throw Error('A nuvem não confirmou a reserva enviada.');
 remember(who,rows[0]);window.PFPlanningCloudRuntime?.rememberAll(who,rows[0]);
 // Only advance the known financial version: the financial payload did not change.
 // Never acknowledge a local financial edit made while PATCH was pending.
 if(pfMesmaVersao(localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)||'',row.updated_at)){
  if(pfTemAlteracoesLocais()&&!localStorage.getItem('pf_alteracao_token'))localStorage.setItem('pf_alteracao_token',crypto.randomUUID());
  localStorage.setItem(CHAVE_ULTIMA_SINCRONIZACAO,rows[0].updated_at);
  if(typeof pfSalvarBaseFinanceiraConfirmada==='function')pfSalvarBaseFinanceiraConfirmada(rows[0].payload,who,rows[0].updated_at);
 }
 return saved;
}
function panel(){return document.querySelector('[data-reserve-cloud]')}
function status(box,text){const n=box?.querySelector('[data-reserve-cloud-status]');if(n)n.textContent=text;}
function showComparison(box,c){const host=box.querySelector('[data-reserve-cloud-comparison]');host.replaceChildren();for(const [title,snap]of [['Neste dispositivo',c.local],['Na nuvem',c.remote]]){const section=document.createElement('section'),h=document.createElement('h4');h.textContent=title;section.append(h);if(!snap?.scopes.length){const p=document.createElement('p');p.textContent='Nenhuma reserva disponível.';section.append(p);}for(const s of snap?.scopes||[]){const p=document.createElement('p');p.textContent=s.account+' · '+s.person;section.append(p);for(const g of s.goals){const item=document.createElement('p');item.textContent=g.name+' · Reserva: '+(g.current/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})+' · Meta: '+(g.target/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});section.append(item);}}host.append(section);}host.hidden=false;box.querySelectorAll('[data-reserve-resolve]').forEach(b=>b.hidden=false);}
function download(data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='copias-reserva.json';a.click();URL.revokeObjectURL(url);}
async function execute(task){const who=owner();check(who);await window.PFPlanningCloudRuntime?.checkComplementary?.();if(running)throw Error('Aguarde a sincronização da reserva.');running=true;try{
 if(typeof pfFilaEnvio!=='undefined')await pfFilaEnvio;check(who);
 if(typeof pfSincronizarConta==='function')await pfSincronizarConta();check(who);
 const run=async()=>{check(who);if(typeof pfEnviosPendentes!=='undefined')pfEnviosPendentes++;try{return await task()}finally{if(typeof pfEnviosPendentes!=='undefined')pfEnviosPendentes--;}};
 return navigator.locks?.request?await navigator.locks.request('pf-pessoal-envio-'+who,{mode:'exclusive'},run):await run();
 }finally{running=false;}}
function install(){if(window.PFReserveCloudRuntime||!preserveTransport())return;const store=window.PFAnalysisConfig?.store||S.indexedStore(indexedDB);engine=X.create({owner,allowed,store,readRemote,writeRemote});
 document.addEventListener('click',async e=>{const button=e.target.closest?.('[data-reserve-sync],[data-reserve-resolve],[data-reserve-backups],[data-reserve-restore]');if(!button)return;const box=button.closest('[data-reserve-cloud]'),who=owner();if(!box||!who)return;try{
  if(button.hasAttribute('data-reserve-backups')){const copies=await engine.backups();check(who);download(copies);return;}
  if(button.hasAttribute('data-reserve-restore')){if(!confirm('Restaurar a última cópia local da reserva? A nuvem não será alterada e a posição atual será preservada em outra cópia.'))return;await engine.restore();check(who);await api()?.reloadPlanning?.();status(panel(),'Cópia local restaurada. Confira antes de sincronizar novamente.');return;}
  const resolution=button.dataset.reserveResolve||null;if(resolution){if(comparison?.who!==who)throw Error('Sincronize novamente para conferir as duas cópias.');if(!confirm(resolution==='push'?'Usar a reserva deste dispositivo na nuvem? As duas cópias serão preservadas.':'Usar a reserva da nuvem neste dispositivo? As duas cópias serão preservadas.'))return;}
  status(box,'Sincronizando a reserva…');const result=await execute(()=>engine.sync({resolution,expected:resolution?comparison.expected:null}));check(who);comparison=null;await api()?.reloadPlanning?.();const target=panel();target?.querySelectorAll('[data-reserve-resolve]').forEach(b=>b.hidden=true);const detail=target?.querySelector('[data-reserve-cloud-comparison]');if(detail){detail.replaceChildren();detail.hidden=true;}status(target,result.kind==='received'?'Reserva recebida da nuvem. Reabra as configurações antes de editar.':result.kind==='sent'?'Cópia da reserva enviada. Alterações feitas depois do envio continuam locais.':'Reserva igual à cópia da nuvem.');
 }catch(error){if(owner()!==who)return;const target=panel();if(error.code==='PF_RESERVE_CONFLICT'){comparison={who,expected:{remoteToken:error.comparison.remoteToken,localSignature:error.comparison.localSignature}};if(target)showComparison(target,error.comparison);}status(target,error.message);}
 });
 window.PFReserveCloudRuntime={engine,sync:()=>execute(()=>engine.sync({})),confere:async(snapshot,who)=>{check(who);const atual=await store.read(who);check(who);return X.stable(X.extract(atual.data))===X.stable(snapshot);},readRemote,writeRemote,transportPreserved:true,remember};
}
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install()}
})();
