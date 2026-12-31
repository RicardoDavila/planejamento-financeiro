const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
const env={window:{},document:{readyState:'loading',addEventListener(){}},setInterval(){}};vm.createContext(env);for(const n of ['analise_financeira_core.js','planejamento_pessoal_store.js','dashboard_pessoal.js','quadro_integrado.js'])vm.runInContext(read(n),env);
const C=env.window.PFAnalysisMath,S=env.window.PFPlanningStore,D=env.window.PFPersonalMath,Q=env.window.PFIntegratedOverview,today='2026-12-10',filter={from:'2026-12-01',to:'2026-12-31',account:'Todas',person:'Todas',auto:{},excludeTransfers:true};
const cfg={id:'cfg',account:'Todas',person:'Todas',savingTarget:17,reserveMonths:6,essentialRubrics:['Casa'],classifications:[],coveredMonths:['2026-11'],reserveGoalId:''};
const goal=(id,name='Reserva de teste')=>({id,account:'Todas',person:'Todas',name,date:'2026-12-01',kind:'reserve',current:200000,target:400000,deadline:'2027-12-31'});
const plan=()=>({...C.defaultPlan(),settings:[structuredClone(cfg)]});
function state(p){return C.reserveState(p,filter,today,{monthly:null})}
const ui=read('analise_financeira.js'),criteria=ui.slice(ui.indexOf('function criteriaForm('),ui.indexOf('function readCriteria('));
function render(p){const ctx={C,plan:p,filter,base:()=>[],today:()=>today,esc:v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};vm.createContext(ctx);vm.runInContext(criteria+';html=criteriaForm(C.settings(plan,filter))',ctx);return ctx.html}
function field(q,key){return q.supplemental.find(g=>g.id==='02.5').fields.find(f=>f.key===key)}
(async()=>{
 let p=plan(),before=JSON.stringify(p);assert.equal(state(p).current,null);assert(render(p).includes('Cadastrar reserva de emergência'));assert.equal(JSON.stringify(p),before);
 p.goals=[goal('INTERNAL-A','<img>Reserva')];let s=state(p),html=render(p);assert.equal(s.selected.id,'INTERNAL-A');assert.equal(s.current,200000);assert.equal(s.target,400000);assert.equal(C.goalStatus(s.selected).progress,50);assert.equal(s.calculatedTarget,null);
 const visible=html.replace(/<[^>]*>/g,'');assert(!visible.includes('INTERNAL-A'));assert(visible.includes('&lt;img&gt;Reserva'));assert(html.includes('value="INTERNAL-A" selected'));assert(html.includes('Seleção automática'));
 p.settings[0].reserveGoalId='REMOVED';s=state(p);assert.equal(s.selected.id,'INTERNAL-A');assert.equal(s.stale,false,'One remaining reserve is automatic after deleting the saved choice');
 p.goals.push(goal('INTERNAL-B','Segunda reserva'));s=state(p);assert.equal(s.current,null);assert.equal(s.stale,true);assert(render(p).includes('Escolha outra reserva principal'));assert(render(p).includes(' required'));
 p.settings[0].reserveGoalId='INTERNAL-B';assert.equal(state(p).selected.id,'INTERNAL-B');assert(render(p).includes('value="INTERNAL-B" selected'));assert(!render(p).replace(/<[^>]*>/g,'').includes('INTERNAL-B'));
 // Shared consumers keep the same selected balance and monetary progress.
 const core=C.model([],filter,p,today),dashboard=D.model([],filter,today,p),quad=Q.build([],filter,today,p,{owner:'A'});assert.equal(core.reserve,200000);assert.equal(dashboard.contracts.reserve.selected.id,'INTERNAL-B');assert.equal(field(quad,'current').value,200000);assert.equal(field(quad,'progress').value,50);
 const original=JSON.stringify(p);C.reserveSelection(p.goals,p.settings[0].reserveGoalId);assert.equal(JSON.stringify(p),original);
 // Save and reload using the real existing owner-isolated planning store.
 const store=S.memory();await store.change('A',()=>p);const saved=await store.read('A');assert.equal(saved.data.settings[0].reserveGoalId,'INTERNAL-B');assert.equal(state(saved.data).selected.id,'INTERNAL-B');assert.equal(await store.read('B'),null);
 await store.change('A',data=>{const item=data.goals.find(g=>g.id==='INTERNAL-B');return S.remove(data,'goals',item.id,item)});let reloaded=(await store.read('A')).data;assert.equal(state(reloaded).selected.id,'INTERNAL-A');assert.equal(reloaded.settings[0].reserveGoalId,'INTERNAL-B','No silent persistence/migration of automatic choice');assert.equal(reloaded.settings[0].savingTarget,17);assert.equal(reloaded.settings[0].coveredMonths[0],'2026-11');assert.equal(reloaded.goals[0].target,400000);assert.equal(reloaded.goals[0].current,200000);
 reloaded.goals.push(goal('INTERNAL-C'));assert.equal(state(reloaded).current,null,'With two replacements, request a new choice');reloaded.goals=[];assert.equal(state(reloaded).current,null,'No reserve is not zero');
 const scoped=plan();scoped.goals=[{...goal('OTHER'),person:'PJ'}];assert.equal(state(scoped).current,null,'Never select another person scope');scoped.goals=[{...goal('FUTURE'),date:'2027-01-01'}];assert.equal(state(scoped).current,null,'Do not promote a future position');
 // Exercise the actual create-button action and transactional settings guard.
 const action=ui.match(/if\(b\.matches\('\[data-pa-reserve-create\]'\)\)\{([\s\S]*?)return;\}/)[1];let opened='',kindField={value:'goal'};const actionEnv={openForm:k=>opened=k,root:{querySelector:()=>kindField}};vm.createContext(actionEnv);vm.runInContext(action,actionEnv);assert.equal(opened,'goals');assert.equal(kindField.value,'reserve');
 const mutation=ui.match(/save\((p=>\{if\(kind==='settings'\)\{[\s\S]*?return S\.upsert\(p,kind,record,previous\)\})\)/)[1];
 const guarded=plan();guarded.goals=[goal('ONE'),goal('TWO')];guarded.settings[0].reserveGoalId='REMOVED';const guardStore=S.memory();await guardStore.change('A',()=>guarded);const initial=(await guardStore.read('A')).data,previous=initial.settings[0],record={...previous};const mutationEnv={requestedReserveConfirmation:false,C,S,kind:'settings',record,previous,today:()=>today};vm.createContext(mutationEnv);vm.runInContext('mutate='+mutation,mutationEnv);await assert.rejects(()=>guardStore.change('A',mutationEnv.mutate),/reserva principal válida/);assert.equal(JSON.stringify((await guardStore.read('A')).data),JSON.stringify(initial),'Invalid selection does not overwrite other settings');record.reserveGoalId='TWO';await guardStore.change('A',mutationEnv.mutate);assert.equal((await guardStore.read('A')).data.settings[0].reserveGoalId,'TWO');
 assert(ui.includes('Salvar configurações'));assert(!ui.includes('Salvar critérios'));assert(ui.includes("if(field)field.value='reserve'"),'Original goal form is preset to reserve');assert(ui.includes('Escolha uma reserva principal válida antes de salvar as configurações.'));
 console.log('PASS reserva principal: zero/uma/várias, nomes sem IDs, escopo, escolha válida, exclusão/recarregamento, persistência original, configurações preservadas e três consumidores com 50%.');
})().catch(e=>{console.error(e);process.exitCode=1});

// Rev. 6, p.24. O mês corrente não substitui os meses fechados da média.
(async()=>{
 const p=plan();p.goals=[goal('primary')];
 const months=['2026-09','2026-10','2026-11'];
 p.settings[0].coveredMonths=months;
 const rows=months.map((m,i)=>({id:i+1,tipo:'Despesa',categoria:'Casa',status:'Pago',dataPg:m+'-07',vencimento:m+'-05',valor:3000}));
 const initial=JSON.stringify(rows);
 for(const n of [3,6,9,12]){
  p.settings[0].reserveMonths=n;
  const a=C.model(rows,filter,p,today),d=D.model(rows,filter,today,p).contracts.reserve;
  assert.equal(a.targetReserve,300000*n);
  assert.equal(d.effectiveTarget,a.targetReserve);
  assert.equal(d.basis.monthly,300000);
  assert.equal(d.current,200000);
  assert.equal(d.remaining,300000*n-200000);
  assert.equal(d.coverage.toFixed(2),'0.67');
  if(n===6)assert.equal(d.progress.toFixed(2),'11.11');
 }
 p.settings[0].reserveMonths=6;
 const reserve=list=>C.consultation(list,filter,p,today).reserve;
 assert.equal(reserve(rows.slice(1)).effectiveTarget,null);
 assert.equal(reserve(rows.map(t=>({...t,valor:0}))).progress,null);
 assert.equal(reserve(rows.map(t=>({...t,categoria:'Outra'}))).effectiveTarget,null);
 assert.equal(reserve(rows.map(t=>({...t,valor:null}))).effectiveTarget,null);
 assert.equal(reserve(rows).remaining,1600000);
 assert.equal(C.consultation(rows,filter,p,today,{reserve:200000,months:6}).reserve.progress,null);
 const store=S.memory();
 p.settings[0].reserveManualTarget=100000;p.settings[0].reservePreviousTarget=1800000;
 await store.change('A',()=>p);
 const saved=(await store.read('A')).data;
 const r=C.consultation(rows,filter,saved,today).reserve;
 assert.equal(r.remaining,0);assert.equal(r.progress,200);assert.equal(r.previousTarget,1800000);
 assert.equal(r.calculatedTarget,1800000);assert.equal(r.target,400000);
 assert.equal(saved.goals.length,1);
 assert.throws(()=>C.validatePlan({...p,settings:[{...p.settings[0],reserveManualTarget:0}]}));
 await store.change('A',data=>{data.settings[0].reserveManualTarget=null;return data});
 assert.equal(C.consultation(rows,filter,(await store.read('A')).data,today).reserve.effectiveTarget,1800000);
 assert.equal(JSON.stringify(rows),initial);
 console.log('PASS 04.3 meta automática e manual, meses completos, cobertura e saldo preservado');
})().catch(e=>{console.error(e);process.exitCode=1});
