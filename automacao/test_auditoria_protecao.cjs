const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto').webcrypto,code=fs.readFileSync(__dirname+'/auditoria_protecao_boot.js','utf8');
function fixture(){const map=new Map(),calls=[];class Storage{get length(){return map.size}key(i){return [...map.keys()][i]??null}getItem(k){return map.get(String(k))??null}setItem(k,v){map.set(String(k),String(v))}removeItem(k){map.delete(String(k))}clear(){map.clear()}}
 const store=new Storage(),held=new Set(),env={window:null,Storage,localStorage:store,crypto,TextEncoder,Uint8Array,URL,location:{href:'https://example.invalid/index.html',pathname:'/index.html'},fetch:async(...a)=>{calls.push(a);return {ok:true}},navigator:{locks:{request:async(name,options,fn)=>{if(held.has(name))return fn(null);held.add(name);try{return await fn({name})}finally{held.delete(name)}}}}};env.window=env;vm.createContext(env);return {env,map,store,calls,install:()=>vm.runInContext(code,env)};}
module.exports=fixture;
if(require.main===module)(async()=>{
 {
  const f=fixture(),key='planejamento_financeiro_banco_mestre_v1';
  f.store.setItem=f.store.setItem.bind(f.store);
  f.map.set(key,'[]');f.install();
  const guard=f.env.PFAuditProtection;
  guard.bindMemory(()=>[],()=>{});guard.afterLoad();
  guard.writeMaster(f.store,'[]','[{"id":1}]');
  f.store.removeItem('pf_alteracao_token');
  assert.equal(guard.janelaBloqueada(),false);
  f.map.set(key,'[{"id":2}]');
  assert.throws(()=>guard.writeMaster(f.store,'[{"id":1}]','[]'));
  assert.equal(f.map.get(key),'[{"id":2}]');
 }
 let cases=0;async function test(run){await run();cases++}
 await test(async()=>{const f=fixture();f.store.setItem('planejamento_financeiro_banco_mestre_v1','REAL-UNTOUCHED');f.install();const a=await f.env.PFAuditProtection.verify();for(const key of ['nativeGuardInstalled','temporaryStorage','capturedAliasBlocked','removeBlocked','clearBlocked','twoCopiesReadBack','lockApi','cleanup'])assert.equal(a[key],true,key);assert.equal(a.realCorrectionsEnabled,false);assert.equal(a.allWritersCoordinated,false);assert.equal(a.recoveryAfterBrowserRestart,false);assert.equal(f.map.size,1);assert.equal(f.store.getItem('planejamento_financeiro_banco_mestre_v1'),'REAL-UNTOUCHED');assert.equal(f.calls.length,0)});
 for(const prefix of ['','pfd:v1:A:local:','pfd:gemini-teste:v1:A:local:'])await test(async()=>{const f=fixture();f.install();const alias=f.store.setItem,namespace=prefix||'pessoal';f.store.setItem('pf_audit_pending_v1:'+encodeURIComponent(namespace),'{}');assert.throws(()=>alias.call(f.store,prefix+'planejamento_financeiro_banco_mestre_v1','[]'),/pendente/);assert.throws(()=>f.store.removeItem(prefix+'planejamento_financeiro_historico_v1'),/pendente/);assert.throws(()=>f.store.clear(),/pendente/);f.store.setItem(prefix+'tema','claro');assert.equal(f.store.getItem(prefix+'tema'),'claro');await assert.rejects(()=>f.env.fetch('https://example.invalid/rest/v1/planejamento_financeiro_sync',{method:'PATCH'}),/Envio financeiro/);await f.env.fetch('https://example.invalid/rest/v1/planejamento_financeiro_sync',{method:'GET'});await f.env.fetch('https://example.invalid/rest/v1/pf_notas',{method:'POST'});assert.equal(f.calls.length,2)});
 await test(async()=>{const f=fixture();f.install();f.store.setItem('pf_audit_pending_v1:pessoal','{}');let ran=false;assert.throws(()=>{f.env.PFAuditProtection.beforeLoad();ran=true},/antes de ler/);assert.equal(ran,false)});
 await test(async()=>{const f=fixture();f.env.location.pathname='/teste-gemini/app.html';f.env.pfdAssert=()=> 'A';f.install();f.store.setItem('pf_audit_pending_v1:'+encodeURIComponent('pfd:gemini-teste:v1:A:local:'),'{}');assert.throws(()=>f.env.PFAuditProtection.beforeLoad(),/pendente/)});
 await test(async()=>{const f=fixture();f.install();f.env.PFAuditProtection.beforeLoad();f.store.setItem('planejamento_financeiro_banco_mestre_v1','[]');assert.equal(f.store.getItem('planejamento_financeiro_banco_mestre_v1'),'[]')});
 await test(async()=>{const f=fixture();f.env.navigator={};f.install();const a=await f.env.PFAuditProtection.verify();assert.equal(a.lockApi,false);assert.equal(a.realCorrectionsEnabled,false);assert(a.cleanup)});
 await test(async()=>{const f=fixture();const old=f.env.Storage.prototype.setItem;Object.defineProperty(f.env.Storage.prototype,'clear',{value:f.env.Storage.prototype.clear,writable:false,configurable:false});f.install();assert.equal(f.env.Storage.prototype.setItem,old);assert.equal(f.env.PFAuditProtection.status().nativeGuardInstalled,false);assert.equal((await f.env.PFAuditProtection.verify()).realCorrectionsEnabled,false)});
 await test(async()=>{const f=fixture();f.env.crypto={randomUUID:()=> 'COLLISION'};f.store.setItem('pf_audit_selftest_teste-COLLISION_value','ORIGINAL');f.install();await assert.rejects(()=>f.env.PFAuditProtection.verify(),/Colisão/);assert.equal(f.store.getItem('pf_audit_selftest_teste-COLLISION_value'),'ORIGINAL')});
 await test(async()=>{const f=fixture();f.install();const current=f.env.Storage.prototype.setItem;f.install();assert.equal(f.env.Storage.prototype.setItem,current)});
 await test(async()=>{const f=fixture();f.install();f.store.setItem('pf_audit_pending_v1:teste-isolado','{}');await f.env.fetch(new URL('https://example.invalid/rest/v1/planejamento_financeiro_sync'),{method:'PATCH'});assert.equal(f.calls.length,1);assert.throws(()=>f.store.clear(),/pendente/)});
 await test(async()=>{
  const f=fixture(),key='planejamento_financeiro_banco_mestre_v1',marker='pf_audit_pending_v1:pessoal';
  let rows=[{id:1}];f.env.PFPersonalAnalysis={authenticatedOwner:()=> 'A'};
  f.map.set(key,JSON.stringify(rows));f.install();
  {
   const retry=fixture(),g=retry.env,queue=[],badge={textContent:'Online'};
   const remote={payload:{transacoes:rows},updated_at:'1'};
   let reads=0,owner=null;
   Object.assign(g,{document:{body:{},getElementById:id=>id==='statusNuvemBadge'?badge:null},
    setTimeout:fn=>queue.push(fn),PFPersonalAnalysis:{authenticatedOwner:()=>owner},
    pfIdContaSync:()=>owner,pfLerBaseFinanceiraConfirmada:()=>({user_id:'A',version:'1',financeiro:remote.payload}),
    pfMesmaVersao:(a,b)=>a===b,pfDadosFinanceirosIguais:(a,b)=>a===b,coletarPacoteNuvem:()=>remote.payload,
    carregarPacoteNuvem:async()=>{reads++;return remote},pfValidarLeituraSync:(_,who)=>assert.equal(who,'A'),
    pfRevalidarJanelaSync:r=>g.PFAuditProtection.revalidarJanela('A',rows,r),
    atualizarStatusNuvem:(_,ok)=>{assert(ok);badge.textContent='Online'}});
   retry.map.set(key,'[]');retry.install();
   const guard=g.PFAuditProtection;guard.bindMemory(()=>rows,()=>{});guard.afterLoad();
   retry.map.set(key,JSON.stringify(rows));
   assert.throws(()=>retry.store.setItem(key,'[]'),/banco mudou/);
   assert.equal(badge.textContent,'Gravação bloqueada');
   await queue.shift()();assert.equal(reads,0);
   owner='A';await queue.shift()();assert.equal(reads,1);assert.equal(queue.length,0);
   assert.equal(badge.textContent,'Online');assert(!guard.janelaBloqueada());
   owner='B';assert.throws(()=>retry.store.setItem(key,'[]'),/conta mudou/);
   for(let i=0;i<5;i++)await queue.shift()();
   assert.equal(queue.length,0);assert.equal(reads,1);assert(guard.janelaBloqueada());
   assert.equal(retry.store.getItem(key),JSON.stringify(rows));
  }
  const guard=f.env.PFAuditProtection;
  {
   const late=fixture(),g=late.env,local={transacoes:rows},remote={payload:local,updated_at:'1'};
   let account=null;
   g.PFPersonalAnalysis={authenticatedOwner:()=>account};
   late.map.set(key,'[]');late.install();
   const protection=g.PFAuditProtection;
   protection.bindMemory(()=>rows,()=>{});protection.afterLoad();
   late.map.set(key,JSON.stringify(rows));
   assert.throws(()=>late.store.setItem(key,'[]'),/banco mudou/);
   Object.assign(g,{pfLerBaseFinanceiraConfirmada:()=>({user_id:'A',version:'1',financeiro:local}),
    pfMesmaVersao:(a,b)=>a===b,coletarPacoteNuvem:()=>local,pfDadosFinanceirosIguais:(a,b)=>JSON.stringify(a)===JSON.stringify(b)});
   const retry=r=>protection.revalidarJanela('A',rows,r);
   assert.throws(()=>retry(remote),/J4/);
   account='B';assert.throws(()=>retry(remote),/J5/);
   account='A';assert.throws(()=>retry(null),/J4/);
   assert.throws(()=>retry({...remote,updated_at:'2'}),/J4/);
   assert.throws(()=>retry({...remote,payload:{transacoes:[]}}),/J4/);
   late.map.set(marker,'{}');assert.throws(()=>retry(remote),/J3/);late.map.delete(marker);
   assert(protection.janelaBloqueada());retry(remote);assert(!protection.janelaBloqueada());
   assert.equal(late.store.getItem(key),JSON.stringify(rows));
   const due={id:1,tipo:'Despesa',valor:12,vencimento:'2026-12-31',status:'Vencido',idStatus:'Vencido'};
   rows[0]=due;g.gerarIdTexto=(_,s)=>s;
   g.atualizarStatusDespesasAutomaticamente=list=>list.forEach(t=>{t.status=t.idStatus='Vencido'});
   const prior={...due,status:'Pendente',idStatus:'Pendente'};
   for(const item of [{...prior,valor:13},{...prior,dataPg:'2027-01-01'},{...prior,id:2},{...prior,status:'Pago'},{...prior,idStatus:'errado'}]){
    late.map.set(key,JSON.stringify([item]));
    assert.throws(()=>late.store.setItem(key,'[]'));
    assert.throws(()=>retry(remote),/J7/);
   }
   const text=JSON.stringify([prior]);late.map.set(key,text);retry(remote);
   assert.equal(late.map.get(key),text);assert(!protection.janelaBloqueada());
   late.map.set(key,JSON.stringify([Object.fromEntries(Object.entries(due).reverse())]));
   assert.throws(()=>late.store.setItem(key,'[]'));retry(remote);
   account='B';assert.throws(()=>late.store.setItem(key,'[]'),/conta mudou/);
  }
  guard.bindMemory(()=>rows,v=>rows=v);guard.afterLoad();
  f.map.set(marker,'{}');
  assert.throws(()=>f.store.setItem(key,'[]'),/pendente/);
  assert.throws(()=>guard.revalidarJanela('A',rows),/J3/);
  f.map.delete(marker);
  assert.throws(()=>guard.revalidarJanela('B',rows),/J5/);
  assert.throws(()=>guard.revalidarJanela(null,rows),/J4/);
  assert.throws(()=>guard.revalidarJanela('A',[]),/J6/);
  f.map.set(key,'[]');assert.throws(()=>guard.revalidarJanela('A',rows),/J7/);
  assert(guard.janelaBloqueada());
  f.map.set(key,JSON.stringify(rows));guard.revalidarJanela('A',rows);
  assert(!guard.janelaBloqueada());f.store.setItem(key,'[]');
 });
 console.log('PASS native protection: '+cases+' cases; Storage prototype/aliases, prefixes, preload, financial send guard, temporary diagnostics/cleanup/collision/no locks/unavailable/idempotence. Native APIs simulated.');
})().catch(e=>{console.error(e);process.exitCode=1});
