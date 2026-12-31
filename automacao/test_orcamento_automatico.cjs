const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const env={window:{}};vm.createContext(env);for(const n of ['meses_multiplos.js','analise_financeira_core.js','planejamento_pessoal_store.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+n,'utf8'),env);
const C=env.window.PFAnalysisMath,S=env.window.PFPlanningStore,today='2026-11-15',f={from:'2026-11-01',to:'2026-11-30',account:'Todas',person:'Todas',auto:{},excludeTransfers:true},rows=[{id:1,tipo:'Despesa',valor:8500,vencimento:'2026-11-20',status:'Pendente',categoria:'Casa',tipoPessoa:'PF'}],p=C.defaultPlan(),before=JSON.stringify({rows,p,f});
let d=C.spendingBudget(rows,f,p,today);assert.equal(d.reference,850000);assert.equal(d.limit,null);assert.equal(d.excess,null);assert.equal(d.origin,'automatic');assert.equal(d.categories[0].reference,850000);
assert.equal(C.spendingBudget([{...rows[0],valor:9000}],f,p,today).reference,900000);assert.equal(C.spendingBudget([],f,p,today).reference,0);assert.equal(C.spendingBudget([{...rows[0],valor:null}],f,p,today).reference,null);assert.equal(C.spendingBudget(rows,{...f,type:'Receita'},p,today).reference,null);
const record={id:'limit',account:'Todas',person:'Todas',month:'2026-11',rubric:'Casa',limit:0};p.budgets=[record];d=C.spendingBudget(rows,f,p,today);assert.equal(d.limit,0);assert.equal(d.reference,null);assert.equal(d.origin,'personalized');assert.equal(d.excess,850000);
const partial=C.spendingBudget([...rows,{...rows[0],id:2,categoria:'Outra'}],f,p,today);assert.equal(partial.limit,null);assert.equal(partial.reference,null);assert.equal(partial.origin,'partial');assert.equal(partial.categories.find(c=>c.label==='Outra').reference,850000);
const filtered={...f,from:'2026-11-10',to:'2026-11-21',subItem:'incompatível',search:'sem resultado',status:'Pago',min:100000,auto:{rubric:'Casa'}};
let editor=C.budgetEditorContext(rows,filtered,p,today);assert.equal(editor.month,'2026-11');assert.equal(editor.rubric,'Casa');assert.equal(editor.reference,850000,'Editor mostra referência do mês/rubrica completo, sem rateio por filtro');assert.equal(editor.record.limit,0);
assert.equal(C.budgetEditorContext(rows,{...f,person:'PJ'},p,today,{month:'2026-11',rubric:'Casa'}).record,null);assert.equal(C.budgetEditorContext(rows,f,p,today,{month:'',rubric:'Casa'}).valid,false);assert.equal(C.budgetEditorContext(rows,f,p,today,{month:'2026-12',rubric:'Casa'}).reference,0);
assert.equal(C.budgetEditorContext(rows,{...f,from:'2026-10-01',to:'2026-12-31',auto:{from:'2026-11-01',to:'2026-11-30',rubric:'Casa'}},p,today).month,'2026-11');assert.equal(C.budgetEditorContext(rows,{...f,from:'2026-10-01',to:'2026-12-31',months:['2026-10','2026-12'],auto:{from:'2026-11-01'}},p,today).month,'2026-12');
assert.equal(C.budgetEditorContext([...rows,{...rows[0],categoria:'Outra'}],f,p,today).rubric,'');p.budgets=[];assert.equal(JSON.stringify({rows,p,f}),before);
(async()=>{const store=S.memory();await store.change('A',p=>S.upsert(p,'budgets',record));const saved=await store.read('A');assert.equal(saved.data.budgets[0].limit,0);await store.change('A',p=>S.remove(p,'budgets',record.id,record));assert.equal((await store.read('A')).data.budgets.length,0);await store.change('A',S.undo);assert.equal((await store.read('A')).data.budgets[0].limit,0);assert.equal(await store.read('B'),null);console.log('PASS orçamento automático: origem explícita, zero válido, ausência, parcial sem mistura, referência dinâmica, filtros/editor, persistência, remoção recuperável e isolamento.');})().catch(e=>{console.error(e);process.exitCode=1});

// 04.2 / 04.5 / 06.2. Apenas fichas locais fictícias.
(async()=>{
 const month='2026-11',ctx={...f,person:'PF'},plan=C.defaultPlan();
 const budget={id:'orig',person:'PF',account:'Todas',rubric:'Casa',month,limit:1000000};
 plan.budgets=[budget];
 const pay=(id,valor,m=month,categoria='Casa')=>({id,valor,categoria,tipo:'Despesa',tipoPessoa:'PF',status:'Pago',dataPg:m+'-05',vencimento:m+'-05'});
 const calc=(list,scope=ctx,source=plan)=>C.spendingBudget(list,scope,source,today).covered;
 for(const [v,left,pct,status] of [[6500,350000,65,'Dentro do orçamento'],[8000,200000,80,'Próximo do limite'],[10000,0,100,'Limite atingido'],[12000,-200000,120,'Orçamento ultrapassado']]){
  const c=calc([pay(1,v)]);
  assert.equal(c.remaining,left);assert.equal(c.ratio,pct);assert.equal(c.status,status);assert.equal(c.excess,Math.max(0,-left));
 }
 const covered=calc([pay(1,84609.96),{...pay(2,748.14),vencimento:'2026-10-15'},pay(3,250,month,'Lazer')],ctx,{...plan,budgets:[{...budget,limit:9000000}]});
 assert.equal(covered.limit,9000000);assert.equal(covered.remaining,464190);assert.equal(covered.balance,539004);
 assert.equal(covered.ratio.toFixed(2),'94.84');assert.equal(covered.excess,0);assert.equal(covered.uncoveredPaid,25000);
 assert.equal(covered.missing[0].rubric,'Lazer');
 const zero=calc([pay(1,5)],ctx,{...plan,budgets:[{...budget,limit:0}]});
 assert.equal(zero.limit,0);assert.equal(zero.ratio,null);assert.equal(zero.remaining,-500);
 assert.equal(calc([pay(1,5)],{...ctx,from:month+'-02'}).limit,null);
 assert.equal(calc([pay(1,5)],{...ctx,person:'PJ'}).limit,null);
 const cross=calc([{...pay(1,40),vencimento:'2026-10-05'}],{...ctx,from:'2026-10-01'});
 assert.equal(cross.uncoveredPlanned,4000);assert.equal(cross.paid,4000);assert.equal(cross.missing[0].month,'2026-10');
 const history=['08','09','10'].flatMap((m,i)=>[pay(10+i,10+i,'2026-'+m),pay(20+i,20+i,'2026-'+m,'Lazer')]);
 const list=[...history,pay(30,15,'2026-09','Saúde'),{...pay(31,1000,'2026-09'),tipoPessoa:'PJ'}];
 const draft=C.budgetDraft(list,ctx,plan,today,month);
 const lookup=k=>draft.rows.find(r=>r.label===k);
 assert.equal(lookup('Casa').initial,1000000);assert.equal(lookup('Casa').average,1100);
 assert.equal(lookup('Lazer').initial,2100);assert.equal(lookup('Saúde').average,null);
 const changes=[{month,label:'Casa',previous:budget,limit:3000},{month,label:'Lazer',limit:4000},{month:'2026-12',label:'Casa',limit:3000}];
 let id=0;const apply=(p,c)=>C.applyBudgetBatch(p,draft,c,()=>String(++id));
 const store=S.memory();await store.change('A',()=>plan);
 const saved=await store.change('A',data=>apply(data,changes));
 assert.equal(saved.data.budgets.length,3);
 assert.equal(saved.data.budgets[0].id,'orig');
 assert.equal(calc([pay(1,10)],ctx,saved.data).limit,7000);
 await assert.rejects(store.change('A',data=>apply(data,[{month,label:'Nova',limit:5},changes[0]])),/mudou/);
 assert.equal((await store.read('A')).data.budgets.length,3);
 assert.throws(()=>apply(plan,[changes[1],changes[1]]),/repetidas/);
 console.log('PASS limites por mês e rubrica, média, cobertura, reaproveitamento e lote atômico');
})().catch(e=>{console.error(e);process.exitCode=1});

// Fluxo do formulário existente com confirmação única e mês seguinte optativo.
(async()=>{
 const source=fs.readFileSync(__dirname+'/analise_financeira.js','utf8');
 const input={value:'',validity:{valid:true}},message={},month={value:'2026-11'};
 let calls=0,confirmations=0,approve=false;
 const host={closest:()=>form,querySelector:s=>s==='[data-budget-message]'?message:input,
  querySelectorAll:()=>[{dataset:{budgetNext:'2026-12'}}]};
 const form={querySelector:s=>s==='[data-budget-batch]'?host:s==='[name="month"]'?month:null};
 const ui={C,filter:f,plan:C.defaultPlan(),owner:()=> 'A',loadedOwner:'A',today:()=>today,revealed:()=>true,busy:false,
  cash:String,esc:String,crypto:{randomUUID:()=> 'id-'+Math.random()},openForm(){},
  base:()=>['08','09','10'].map((m,i)=>({...rows[0],id:i+1,status:'Pago',dataPg:'2026-'+m+'-05',valor:10+i})),
  window:{confirm:preview=>{confirmations++;assert(preview.includes('2026-12'));return approve}},
  save:async change=>{calls++;ui.plan=change(ui.plan)}};
 vm.runInNewContext(source.slice(source.indexOf('const budgetDrafts='),source.indexOf('function budgetFormInfo(')),ui);
 const click=budgetAction=>ui.budgetAction({dataset:{budgetAction},closest:()=>host});
 ui.showBudgetBatch(form);
 assert(host.innerHTML.includes('11.00'));
 await click('restore');assert.equal(input.value,'11.00');
 await click('cancel');assert.equal(calls,0);
 input.value='25';await click('save');assert.equal(calls,0);
 approve=true;await click('save');assert.equal(calls,1);assert.equal(confirmations,2);
 assert.deepEqual(Array.from(ui.plan.budgets,b=>b.limit),[2500,2500]);
 console.log('PASS prévia e confirmação única, cancelamento e reaproveitamento');
})().catch(e=>{console.error(e);process.exitCode=1});
