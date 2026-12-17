const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const harness=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
const checks=`
 const api=window.PFPersonalAnalysis,initial=await api.reportContext();assert.equal(initial.plan.goals[0].current,10000);
 // Outra janela recebe/salva uma nova revisão no mesmo armazenamento.
 await store.change('A',p=>{p.goals[0].current=17500;p.openings=[{id:'opening',account:'Todas',person:'Todas',date:'2026-11-01',balance:12345}];p.budgets=[{id:'budget',account:'Todas',person:'Todas',month:'2026-11',rubric:'Moradia',limit:5000}];return p;});
 const latest=await api.reportContext();assert.equal(latest.plan.goals[0].current,17500,'Relatório deve ler revisão atual, não cópia anterior');assert.equal(latest.plan.openings[0].balance,12345);assert.equal(latest.plan.budgets[0].limit,5000);
 const resolved=await window.PFPersonalReports.resolveContext('analysis');assert.equal(resolved.plan.goals[0].current,17500);const document=window.PFPersonalReports.renderDocument(resolved,{kind:'cash',from:resolved.filter.from,to:resolved.filter.to,accounts:[],status:'all',type:'',graphs:false,details:true,granularity:'monthly'});assert(document.includes('1.023,45'),'Fluxo exportado deve incluir o saldo inicial atualizado');const oldGoal=initial.plan.goals[0];await assert.rejects(()=>store.change('A',p=>window.PFPlanningStore.upsert(p,'goals',{...oldGoal,current:11000},oldGoal)),/alterada em outra aba/);
 const observed=JSON.stringify((await store.read('A')).data);assert.equal(JSON.stringify(latest.plan),observed);assert.equal(JSON.stringify(await api.planningSnapshot()),observed);
 await store.change('A',p=>{p.goals[0].current=19000;return p;});timers[0]();await new Promise(setImmediate);assert(root.innerHTML.includes('190,00'),'Painel deve atualizar pela rotina existente');
 const beforeFailure=JSON.stringify(await store.read('A')),read=store.read;store.read=async()=>{throw Error('Falha fictícia de leitura')};assert.equal(await api.reportContext(),null,'Falha não pode exportar a cópia anterior como atual');assert(root.innerHTML.includes('desatualizados'));store.read=read;assert.equal((await api.reportContext()).plan.goals[0].current,19000);assert.equal(JSON.stringify(await store.read('A')),beforeFailure);
 let finish;store.read=()=>new Promise(resolve=>finish=resolve);const pending=api.reportContext();await Promise.resolve();who='B';finish(JSON.parse(beforeFailure));assert.equal(await pending,null);store.read=read;assert.equal(await store.read('B'),null);assert.equal(JSON.stringify(env.transacoes),before);
 console.log('PASS consumidores '+(mobile?'mobile':'desktop')+': revisão externa, snapshot/relatório/painel atuais, rotina existente, erro sem relatório obsoleto, retomada, conta e zero gravações financeiras.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+checks,{require,__dirname,console,process,setImmediate});
