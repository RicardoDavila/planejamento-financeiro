/* Integral planning synchronization; the owner-scoped planning record remains authoritative. */
(()=>{'use strict';const C=window.PFAnalysisMath;if(!C)return;
const clone=v=>JSON.parse(JSON.stringify(v)),stable=v=>JSON.stringify(canonical(v)),canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
function normalize(input){const result=C.validatePlan(input);if(stable(result)!==stable(input))throw Error('Planejamento incompatível: campos seriam perdidos.');return result;}
const extract=normalize,merge=(input,snapshot)=>normalize(snapshot),empty=()=>C.defaultPlan();
function envelope(raw,who){if(raw==null)return null;if(raw.version!==1||raw.owner!==who||typeof raw.token!=='string'||!raw.token||raw.token.length>100)throw Error('O planejamento da nuvem não pertence à conta atual ou é incompatível.');return {version:1,owner:who,token:raw.token,data:normalize(raw.data)};}
function meta(record){const s=record?.planningSync;if(!s)return {version:1,base:null,token:null,backups:[]};if(s.version!==1||!Array.isArray(s.backups)||s.token!==null&&typeof s.token!=='string')throw Error('O registro local de sincronização do planejamento é inválido.');return {...clone(s),base:s.base?normalize(s.base):null};}
function create(io){let busy=false;
 const check=who=>{if(!who||io.owner()!==who||!io.allowed())throw Error('A conta mudou ou foi bloqueada. Nenhuma confirmação foi registrada.');};
 async function read(who){const r=await io.store.read(who);check(who);if(r)window.PFPlanningBackup?.validateRecord(r,who);return r||{owner:who,revision:0,data:C.defaultPlan()};}
 async function commit(who,r,data,state,confirmed=false){check(who);const result=await io.store.change(who,()=>data,{expectedRevision:r.revision,expectedData:r.data,planningSync:state,...(confirmed?{clearPlanningRestore:true}:{})});check(who);return result;}
 async function run({resolution=null,expected=null}={}){if(busy)throw Error('Aguarde a sincronização do planejamento em andamento.');busy=true;const who=io.owner();try{
  check(who);let r=await read(who),local=extract(r.data),state=meta(r);const remote=await io.readRemote(who);check(who);const cloud=envelope(remote.envelope,who),data=cloud?.data||empty(),token=cloud?.token||null;
  const comparison={local,remote:cloud?.data||null,remoteToken:token,localSignature:stable(local)};
  const same=stable(local)===stable(data),localDirty=r.planningRestorePending===true||(state.base?stable(local)!==stable(state.base):local.expenseRules!==undefined||Object.values(local).some(v=>Array.isArray(v)&&v.length>0)),remoteDirty=state.base?(token!==state.token||stable(data)!==stable(state.base)):cloud!==null;
  const lost=!!state.token&&!cloud;
  async function backup(reason){state={...state,backups:[...state.backups,{at:new Date().toISOString(),reason,local:clone(local),remote:cloud?.data||null,remoteToken:token}]};r=await commit(who,r,r.data,state);}
  async function conflict(){await backup(lost?'missing-cloud-copy':'divergence');const e=Error(lost?'A cópia do planejamento não está mais na nuvem. A cópia local foi preservada.':'PC e celular têm planejamentos diferentes. As duas cópias foram preservadas; escolha como continuar.');e.code='PF_PLANNING_CONFLICT';e.comparison=comparison;throw e;}
  if(resolution){if(!['push','pull'].includes(resolution)||!expected||expected.remoteToken!==token||expected.localSignature!==stable(local))return await conflict();if(resolution==='pull'&&!cloud)throw Error('Não existe cópia válida do planejamento na nuvem para receber.');}
  if(same&&!lost){state={...state,base:data,token};await commit(who,r,r.data,state,true);return {kind:'equal',snapshot:local};}
  if(!resolution&&(lost||localDirty&&remoteDirty))return await conflict();
  const push=resolution==='push'||!resolution&&localDirty&&!remoteDirty;
  if(push){await backup('before-send');const latest=await read(who);if(stable(extract(latest.data))!==stable(local))throw Error('O planejamento local mudou. Tente sincronizar novamente.');const next={version:1,owner:who,token:crypto.randomUUID(),data:local};const sent=await io.writeRemote(who,remote,next);check(who);if(!sent||sent.token!==next.token)throw Error('O envio do planejamento não foi confirmado.');
   const after=await read(who);if(meta(after).token!==state.token)throw Error('A confirmação local mudou. Confira o planejamento antes de tentar novamente.');const current=meta(after);await commit(who,after,after.data,{...current,base:local,token:next.token},true);return {kind:'sent',snapshot:local};}
  if(!cloud)throw Error('Não existe cópia válida do planejamento na nuvem para receber.');
  await backup('before-receive');const updated=merge(r.data,data);await commit(who,r,updated,{...state,base:data,token},true);return {kind:'received',snapshot:data};
 }finally{busy=false;}}
 async function backups(){const who=io.owner();check(who);return clone(meta(await read(who)).backups);}
 async function restore(){if(busy)throw Error('Aguarde a sincronização do planejamento.');const who=io.owner();check(who);const r=await read(who),state=meta(r),last=state.backups.at(-1);if(!last)throw Error('Não há cópia local anterior para restaurar.');const current=extract(r.data);state.backups.push({at:new Date().toISOString(),reason:'before-restore',local:current,remote:null,remoteToken:state.token});await commit(who,r,merge(r.data,last.local),state);return {kind:'restored'};}
 return {sync:run,backups,restore};}
window.PFPlanningCloud={extract,normalize,merge,envelope,create,stable};
})();
