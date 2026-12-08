const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),env={window:{}};
vm.createContext(env);
for(const n of ['meses_multiplos.js','analise_financeira_core.js','dashboard_revisao.js','dashboard_pessoal.js','graficos_visao_geral.js','resumo_periodo.js'])vm.runInContext(read(n),env,{filename:n,timeout:3000});
const C=env.window.PFAnalysisMath,D=env.window.PFPersonalMath,G=env.window.PFGraphicsMath,P=env.window.PFPeriodReport,R=env.window.PFPersonalReview;
const f={from:'2026-12-01',to:'2026-12-31',person:'Todas',account:'Todas',basis:'realizado',dateMode:'efetiva',auto:{}},today='2026-12-08';
const row=(id,tipo,valor,paid=true,extra={})=>({id,tipo,valor,vencimento:'2026-12-02',dataPg:paid?'2026-12-02':'',status:paid?(tipo==='Receita'?'Recebido':'Pago'):'Pendente',categoria:'Moradia',subItem:'Contrato',descricao:'Fictício '+id,...extra});
const variants=[{cancelado:true},{excluido:true},{deleted:true},...['Cancelado','Cancelada','Excluido','Excluida','Excluído','Excluída','deleted','CANCELADO'].map(status=>({status}))];
const calc=(rows,filter=f)=>({d:D.model(rows,filter,today),c:C.model(rows,filter,C.defaultPlan(),today),g:G.model(rows,filter,today),p:P.data({rows,filter,today},{from:filter.from,to:filter.to,granularity:'monthly',status:'all',type:'',accounts:[],compare:false})});
let combinations=0;
for(const tipo of ['Receita','Despesa','Investimentos'])for(const paid of [true,false])for(const marker of variants){
 const good=row(1,tipo,25),discarded=row(2,tipo,100,paid,{categoria:'Juros',...marker}),rows=[good,discarded],snapshot=JSON.stringify(rows),{d,c,g,p}=calc(rows);
 const key=tipo==='Receita'?'income':tipo==='Despesa'?'expense':'investment';
 assert.equal(c.real[key],2500,'Análise: só registro ativo');assert.equal(c.current.rows.length,1);assert.equal(c.scope.length,1);assert.equal(c.pending.length,0);
 assert.equal(d[tipo==='Receita'?'r':tipo==='Despesa'?'d':'inv'],2500,'Dashboard: só ativo');assert.equal(d.registered.length,1);assert.equal(d.active.length,1);assert.equal(d.scope.length,1);
 assert.equal(g.active.length,1);assert.equal(g.registered.length,1);assert.equal(g.scope.length,1);
 assert.equal(p.planned.length,1);assert.equal(p.real.length,1);
 const plannedKey=tipo==='Receita'?'plannedIncome':tipo==='Despesa'?'plannedExpense':'plannedInvestment';
 const realKey=tipo==='Receita'?'received':tipo==='Despesa'?'paidExpense':'paidInvestment';
 assert.equal(p.metrics[plannedKey],2500);assert.equal(p.metrics[realKey],2500);
 if(tipo==='Receita'){assert.equal(d.plannedIncome,2500);assert.equal(d.pendingTotal,0);assert.equal(g.revenue,2500);assert.equal(g.referenceRevenue,2500);assert.equal(p.metrics.receivable,0);}
 if(tipo==='Despesa'){assert.equal(d.totalExpense,2500);assert.equal(d.financialTotal,0);assert.equal(d.essentialTotal,0);assert.equal(g.total,2500);assert.equal(g.categories.length,1);assert.equal(p.metrics.payable,0);}
 assert(!d.monthly.flatMap(m=>m.rows).some(t=>t.id===2));assert(!g.monthly.flatMap(m=>m.rows).some(t=>t.id===2));
 assert(!c.flow.flatMap(v=>v.rows).some(t=>t.id===2));assert.equal(R.analyze(d,f,today).scopeCount,1);
 assert.equal(JSON.stringify(rows),snapshot,'Seleção não altera nem apaga registro cancelado');combinations++;
}
// Exatamente o critério do relatório anterior: não inferir exclusão de texto livre
// ou converter sinalizadores string em booleanos silenciosamente.
for(const extra of [{cancelado:false,excluido:false,deleted:false},{cancelado:'true'},{descricao:'Contrato cancelado no texto'},{status:'Cancelamento em análise'}]){
 const rows=[row(1,'Receita',100,true,extra)],{d,c,g,p}=calc(rows);assert.equal(d.r,10000);assert.equal(c.real.income,10000);assert.equal(g.revenue,10000);assert.equal(p.metrics.received,10000);
}
const adjustment=calc([row(1,'Despesa',-10)]);assert.equal(adjustment.d.d,-1000);assert.equal(adjustment.c.real.expense,-1000);assert.equal(adjustment.g.total,-1000);assert.equal(adjustment.p.metrics.paidExpense,-1000);
const original=row(1,'Receita',100,true,{cancelado:true}),snapshot=JSON.stringify(original);
assert.equal(calc([original]).d.r,0);assert.equal(JSON.stringify(original),snapshot);
const restored={...original,cancelado:false};assert.equal(calc([restored]).d.r,10000);assert.equal(JSON.stringify(original),snapshot);
const future=row(1,'Receita',100,true,{cancelado:true,dataPg:'2026-12-20',vencimento:'2026-12-20'});
assert.equal(calc([future]).d.plannedIncome,0);assert.equal(calc([future],{...f,basis:'previsto'}).c.current.income,0);
const filtered=calc([row(1,'Receita',25),row(2,'Receita',100,true,{cancelado:true})],{...f,rubric:'Outra'});assert.equal(filtered.d.r,0);assert.equal(filtered.c.real.income,0);assert.equal(filtered.g.revenue,0);assert.equal(filtered.p.metrics.received,0);
assert.equal(C.isActiveRecord(null),false);assert.equal(C.isActiveRecord(undefined),false);
const contract=JSON.parse(read('recursos_aprovados.json')).contratos_calculo.registros_ativos;
assert.equal(contract.funcao,'PFAnalysisMath.isActiveRecord');assert.equal(contract.teste,'automacao/test_registros_ativos.cjs');
assert(read('resumo_periodo.js').includes('const active=C.isActiveRecord;'));
console.log(`PASS D-04: ${combinations} combinações cancelado/excluído × tipo × pagamento; quatro seletores conciliados, detalhes, pendências, negativos, restauração lógica e imutabilidade.`);
