/* Reservation-only synchronization domain. The planning record remains authoritative. */
(()=>{'use strict';const C=window.PFAnalysisMath;if(!C)return;
const clone=v=>JSON.parse(JSON.stringify(v)),stable=v=>JSON.stringify(canonical(v)),canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
function targetFields(cfg){
 return Object.fromEntries(['reserveManualTarget','reservePreviousTarget'].filter(k=>cfg[k]!==undefined).map(k=>[k,cfg[k]]));
}
function extract(input){const p=C.validatePlan(input),keys=new Map();for(const g of p.goals.filter(g=>g.kind==='reserve'))keys.set(JSON.stringify([g.account,g.person]),{account:g.account,person:g.person});for(const c of p.settings.filter(c=>c.reserveGoalId))keys.set(JSON.stringify([c.account,c.person]),{account:c.account,person:c.person});return {version:1,scopes:[...keys.values()].sort((a,b)=>stable(a).localeCompare(stable(b))).map(f=>{const cfg=C.settings(p,f);return {...f,goals:C.scoped(p.goals,f).filter(g=>g.kind==='reserve').sort((a,b)=>a.id.localeCompare(b.id)),config:{...targetFields(cfg),reserveMonths:cfg.reserveMonths,reserveGoalId:cfg.reserveGoalId||'',reserveReconciliation:cfg.reserveReconciliation||null}}})};}
function normalize(input){if(!input||input.version!==1||!Array.isArray(input.scopes)||input.scopes.length>2000)throw Error('A cópia da reserva é inválida ou incompatível.');const p=C.defaultPlan(),seen=new Set();input.scopes.forEach((s,i)=>{if(!s||!Array.isArray(s.goals)||!s.config||s.goals.some(g=>g.kind!=='reserve'||g.account!==s.account||g.person!==s.person))throw Error('Escopo inválido na cópia da reserva.');const key=JSON.stringify([s.account,s.person]);if(seen.has(key))throw Error('Escopo repetido na cópia da reserva.');seen.add(key);p.goals.push(...clone(s.goals));p.settings.push({id:'scope-'+i,account:s.account,person:s.person,savingTarget:10,essentialRubrics:[],...targetFields(s.config),reserveMonths:s.config.reserveMonths,reserveGoalId:s.config.reserveGoalId,reserveReconciliation:s.config.reserveReconciliation});});return extract(C.validatePlan(p));}
function merge(input,snapshot){const p=C.validatePlan(input),remote=normalize(snapshot),keys=new Map(remote.scopes.map(s=>[JSON.stringify([s.account,s.person]),s]));p.goals=p.goals.filter(g=>g.kind!=='reserve').concat(remote.scopes.flatMap(s=>s.goals));
 for(const cfg of p.settings){const s=keys.get(JSON.stringify([cfg.account,cfg.person]));if(s){Object.assign(cfg,s.config);keys.delete(JSON.stringify([cfg.account,cfg.person]));}else{cfg.reserveGoalId='';cfg.reserveReconciliation=null;}}
 for(const s of keys.values())p.settings.push({id:crypto.randomUUID(),account:s.account,person:s.person,savingTarget:10,essentialRubrics:[],...s.config});return C.validatePlan(p);}
const empty=()=>({version:1,scopes:[]});
function envelope(raw,who){if(raw==null)return null;if(raw.version!==1||raw.owner!==who||typeof raw.token!=='string'||!raw.token||raw.token.length>100)throw Error('A reserva da nuvem não pertence à conta atual ou é incompatível.');return {version:1,owner:who,token:raw.token,data:normalize(raw.data)};}
function meta(record){const s=record?.reserveSync;if(!s)return {version:1,base:null,token:null,backups:[]};if(s.version!==1||!Array.isArray(s.backups)||s.token!==null&&typeof s.token!=='string')throw Error('O registro local de sincronização da reserva é inválido.');return {...clone(s),base:s.base?normalize(s.base):null};}
function create(io){let busy=false;
 const check=who=>{if(!who||io.owner()!==who||!io.allowed())throw Error('A conta mudou ou foi bloqueada. Nenhuma confirmação foi registrada.');};
 async function read(who){const r=await io.store.read(who);check(who);return r||{owner:who,revision:0,data:C.defaultPlan()};}
 async function commit(who,r,data,state){check(who);const result=await io.store.change(who,()=>data,{expectedRevision:r.revision,expectedData:r.data,reserveSync:state});check(who);return result;}
 async function run({resolution=null,expected=null}={}){if(busy)throw Error('Aguarde a sincronização da reserva em andamento.');busy=true;const who=io.owner();try{
  check(who);let r=await read(who),local=extract(r.data),state=meta(r);const remote=await io.readRemote(who);check(who);const cloud=envelope(remote.envelope,who),data=cloud?.data||empty(),token=cloud?.token||null;
  const comparison={local,remote:cloud?.data||null,remoteToken:token,localSignature:stable(local)};
  const same=stable(local)===stable(data),localDirty=state.base?stable(local)!==stable(state.base):local.scopes.length>0,remoteDirty=state.base?(token!==state.token||stable(data)!==stable(state.base)):cloud!==null;
  const lost=!!state.token&&!cloud;
  async function backup(reason){state={...state,backups:[...state.backups,{at:new Date().toISOString(),reason,local:clone(local),remote:cloud?.data||null,remoteToken:token}]};r=await commit(who,r,r.data,state);}
  async function conflict(){await backup(lost?'missing-cloud-copy':'divergence');const e=Error(lost?'A cópia da reserva não está mais na nuvem. A cópia local foi preservada.':'PC e celular têm reservas diferentes. As duas cópias foram preservadas; escolha como continuar.');e.code='PF_RESERVE_CONFLICT';e.comparison=comparison;throw e;}
  if(resolution){if(!['push','pull'].includes(resolution)||!expected||expected.remoteToken!==token||expected.localSignature!==stable(local))return await conflict();if(resolution==='pull'&&!cloud)throw Error('Não existe cópia válida da reserva na nuvem para receber.');}
  if(same&&!lost){state={...state,base:data,token};await commit(who,r,r.data,state);return {kind:'equal',snapshot:local};}
  if(!resolution&&(lost||localDirty&&remoteDirty))return await conflict();
  const push=resolution==='push'||!resolution&&localDirty&&!remoteDirty;
  if(push){await backup('before-send');const latest=await read(who);if(stable(extract(latest.data))!==stable(local))throw Error('A reserva local mudou. Tente sincronizar novamente.');const next={version:1,owner:who,token:crypto.randomUUID(),data:local};const sent=await io.writeRemote(who,remote,next);check(who);if(!sent||sent.token!==next.token)throw Error('O envio da reserva não foi confirmado.');
   const after=await read(who);if(meta(after).token!==state.token)throw Error('A confirmação local mudou. Confira a reserva antes de tentar novamente.');const current=meta(after);await commit(who,after,after.data,{...current,base:local,token:next.token});return {kind:'sent',snapshot:local};}
  if(!cloud)throw Error('Não existe cópia válida da reserva na nuvem para receber.');
  await backup('before-receive');const updated=merge(r.data,data);await commit(who,r,updated,{...state,base:data,token});return {kind:'received',snapshot:data};
 }finally{busy=false;}}
 async function backups(){const who=io.owner();check(who);return clone(meta(await read(who)).backups);}
 async function restore(){if(busy)throw Error('Aguarde a sincronização da reserva.');const who=io.owner();check(who);const r=await read(who),state=meta(r),last=state.backups.at(-1);if(!last)throw Error('Não há cópia local anterior para restaurar.');const current=extract(r.data);state.backups.push({at:new Date().toISOString(),reason:'before-restore',local:current,remote:null,remoteToken:state.token});await commit(who,r,merge(r.data,last.local),state);return {kind:'restored'};}
 return {sync:run,backups,restore};}
window.PFReserveCloud={extract,normalize,merge,envelope,create,stable};
})();
