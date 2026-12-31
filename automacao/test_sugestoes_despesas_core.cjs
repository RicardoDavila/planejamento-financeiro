const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync(__dirname+'/test_planejamento_backup.cjs','utf8').split('(async()=>{for(const indexed')[0];
harness=harness.replace("'classificacao_nuvem_core.js']","'classificacao_nuvem_core.js','planejamento_nuvem_core.js']");
harness=harness.replace('return {w,store,api,owner:', 'return {w,store,api,indexedDB,owner:');
const tests=`
const rule=(description='Conta')=>({id:'R1',type:'Despesa',rubric:'Casa',subItem:'Água',description,profile:{version:1,behavior:'variable',frequency:'monthly',subscription:'no'}}),rules=()=>({version:1,rules:[rule()]}),row=()=>({tipo:'Despesa',categoria:'Casa',subItem:'Água',descricao:'Conta'});
(async()=>{
 for(const indexed of [false,true]){
  const f=fixture(indexed),C=f.w.PFAnalysisMath,S=f.w.PFPlanningStore;let active='A';const guard=()=>active==='A';
  const pf={...rule(),person:'PF'},pj={...rule(),person:'PJ',id:'R2',profile:{...rule().profile,behavior:'fixed'}};
  const fallback={...rule(''),id:'R3',defaultForPair:true};
  const scopedRules={version:1,rules:[pf,pj,fallback]};
  assert.equal(C.expenseSuggestion({...row(),tipoPessoa:'PF'},scopedRules).ruleId,'R1');
  assert.equal(C.expenseSuggestion({...row(),tipoPessoa:'PJ'},scopedRules).ruleId,'R2');
  assert.equal(C.expenseSuggestion(row(),scopedRules),null);
  assert.equal(C.expenseSuggestion({...row(),tipoPessoa:'PJ'},{version:1,rules:[pf]}),null);
  assert.equal(C.expenseSuggestion({...row(),tipoPessoa:'PF',descricao:'Outra'},scopedRules).ruleId,'R3');
  assert.equal(C.expenseSuggestion({...row(),descricao:'Outra'},{version:1,rules:[rule('')]}),null);
  assert.equal(C.expenseSuggestion({...row(),tipoPessoa:'PF',classificacaoDespesa:rule().profile},scopedRules),null);
  for(const invalid of [{...pf,person:'XX'},{...pf,defaultForPair:true},{...fallback,defaultForPair:'sim'}])assert.throws(()=>C.validateExpenseRules({version:1,rules:[invalid]}));
  const scopedPlan=C.defaultPlan();scopedPlan.expenseRules=scopedRules;
  assert.deepEqual(clone(C.validatePlan(scopedPlan).expenseRules),clone(scopedRules));
  assert.equal(C.expenseSuggestion(row(),undefined),null);assert.equal(C.expenseSuggestion({...row(),tipo:'Receita'},rules()),null);assert.equal(C.expenseSuggestion({...row(),tipo:'Investimentos'},rules()),null);
  assert.equal(C.expenseSuggestion({...row(),descricao:'Outra'},rules()),null);assert.equal(C.expenseSuggestion({...row(),categoria:'Outra'},rules()),null);assert.equal(C.expenseSuggestion({...row(),subItem:'Outro'},rules()),null);
  assert.equal(C.expenseSuggestion(row(),rules()).profile.behavior,'variable');assert.equal(C.expenseSuggestion({...row(),classificacaoDespesa:{version:1,behavior:'unknown',subscription:'unknown',manual:true}},rules()),null);
  assert.equal(C.expenseSuggestion({...row(),descricao:''},{version:1,rules:[rule('Sem descrição')]}).profile.frequency,'monthly');assert.equal(C.expenseSuggestion({...row(),descricao:''},{version:1,rules:[rule('Sem descrição'),{...rule('Outra'),id:'R2'}]}),null);
  for(const bad of [{version:2,rules:[]},{version:1,rules:[rule(),{...rule(),id:'R2'}]},{version:1,rules:[{...rule(),type:'Receita'}]},{version:1,rules:[{...rule(),profile:{...rule().profile,frequency:'weekly'}}]}])assert.throws(()=>C.validateExpenseRules(bad));
  await f.store.change('A',p=>{p.quickWins=[{id:'keep',account:'Todas',person:'PF',name:'Fictício',monthly:123}];return p;});const before=await f.store.read('A'),original=clone(before.data);
  const result=await S.installExpenseRules(f.store,{owner:'A',rules:rules()},guard);assert(result.changed);const saved=await f.store.read('A');assert.equal(saved.data.expenseRules.rules.length,1);assert.deepEqual(clone(saved.recoveryBackup.record),clone(before));assert.deepEqual(clone(saved.data.quickWins),original.quickWins);
  const second=await S.installExpenseRules(f.store,{owner:'A',rules:rules()},guard);assert.equal(second.changed,false);assert.equal((await f.store.read('A')).revision,saved.revision);
  if(indexed){const reopened=S.indexedStore(f.indexedDB);assert.deepEqual(clone((await reopened.read('A')).data.expenseRules),clone(saved.data.expenseRules));f.quota(true);await assert.rejects(()=>S.installExpenseRules(f.store,{owner:'A',rules:{version:1,rules:[rule('Nova')]}},guard),/quota/);assert.deepEqual(clone(await f.store.read('A')),clone(saved));f.quota(false);}
  const backup=await f.api.exportBackup();assert.deepEqual(clone(backup.record.data.expenseRules),clone(saved.data.expenseRules));await f.api.prepare(JSON.stringify(backup));await f.api.apply();assert.deepEqual(clone((await f.store.read('A')).data.expenseRules),clone(saved.data.expenseRules));
  active='B';const prior=clone(await f.store.read('A'));await assert.rejects(()=>S.installExpenseRules(f.store,{owner:'A',rules:rules()},guard),/conta/);assert.deepEqual(clone(await f.store.read('A')),prior);assert.equal(await f.store.read('B'),null);active='A';
  const wrapped={...f.store,read:async who=>{const value=await f.store.read(who);await f.store.change(who,p=>p);return value;}};await assert.rejects(()=>S.installExpenseRules(wrapped,{owner:'A',rules:{version:1,rules:[rule('Diferente')]}},guard),/planejamento mudou/);
 }
 const f=fixture(),S=f.w.PFPlanningStore,X=f.w.PFPlanningCloud;let server=null,version=0,offline=false;const pc=S.memory(),phone=S.memory();
 const io=store=>({store,owner:()=> 'A',allowed:()=>true,readRemote:async()=>({envelope:clone(server),version}),writeRemote:async(who,source,next)=>{if(offline)throw Error('offline');assert.equal(source.version,version);server=clone(next);version++;return clone(next);}}),a=X.create(io(pc)),b=X.create(io(phone));
 await S.installExpenseRules(pc,{owner:'A',rules:rules()},()=>true);assert.equal((await a.sync()).kind,'sent');assert.equal((await b.sync()).kind,'received');assert.deepEqual(clone((await phone.read('A')).data.expenseRules),clone((await pc.read('A')).data.expenseRules));
 const fresh=X.create(io(phone));assert.equal((await fresh.sync()).kind,'equal');
 await S.installExpenseRules(pc,{owner:'A',rules:{version:1,rules:[{...rule(),profile:{...rule().profile,frequency:'annual'}}]}},()=>true);offline=true;await assert.rejects(()=>a.sync(),/offline/);assert.equal((await pc.read('A')).data.expenseRules.rules[0].profile.frequency,'annual');offline=false;await a.sync();
 await S.installExpenseRules(phone,{owner:'A',rules:{version:1,rules:[{...rule(),profile:{...rule().profile,frequency:'temporary'}}]}},()=>true);await assert.rejects(()=>b.sync(),e=>e.code==='PF_PLANNING_CONFLICT');assert.equal((await phone.read('A')).data.expenseRules.rules[0].profile.frequency,'temporary');assert((await b.backups()).some(v=>v.local.expenseRules&&v.remote.expenseRules));
 console.log('PASS regras: correspondência exata, ausência ambígua, manual preservado, validação, memória/IndexedDB, cópia integral anterior, restauração, reabertura, quota/conta/concorrência, idempotência e sincronização simulada PC/celular/offline/conflito.');
})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+tests,{require,__dirname,console,process,TextEncoder,Uint8Array,queueMicrotask,structuredClone});
