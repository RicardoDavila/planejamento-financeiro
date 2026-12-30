const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const env={window:{},document:{addEventListener(){}},setInterval(){},console,Date:class extends Date{constructor(...v){super(...v.length?v:['2026-11-30T12:00:00Z'])}},Map};vm.createContext(env);for(const file of ['analise_financeira_core.js','relatorios_pessoais.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),env);const C=env.window.PFAnalysisMath,R=env.window.PFPersonalReports;
const row=(id,tipo,valor,date,categoria,extra={})=>({id,tipo,valor,dataPg:date,vencimento:date,status:tipo==='Receita'?'Recebido':'Pago',categoria,subItem:'Subitem exemplo',descricao:'Origem '+id,conta:'A',tipoPessoa:'PF',...extra});
const rows=[row(1,'Receita',22470,'2026-11-05','Serviços'),row(2,'Despesa',7490.42,'2026-11-06','Empresa'),row(3,'Despesa',4605.96,'2026-11-07','Moradia'),row(4,'Despesa',2476.46,'2026-11-08','Saúde'),row(5,'Despesa',2300,'2026-11-09','Transferência'),row(6,'Despesa',1950.86,'2026-11-10','Cartão'),row(7,'Despesa',2749.15,'2026-11-11','Demais'),row(8,'Investimentos',2000,'2026-11-12','Reserva'),row(9,'Receita',13000,'2026-11-20','Serviços',{status:'Pendente',dataPg:''}),row(10,'Receita',14050,'2026-10-05','Serviços'),row(11,'Despesa',19529.14,'2026-10-07','Demais'),row(12,'Receita',12000,'2026-09-05','Serviços'),row(13,'Despesa',10000,'2026-09-07','Demais')];
const filter={from:'2026-11-01',to:'2026-11-30',person:'Todas',account:'Todas',excludeTransfers:true,auto:{}},plan=C.defaultPlan();plan.settings=[{id:'cfg',account:'Todas',person:'Todas',savingTarget:10,reserveMonths:6,essentialRubrics:[]}];plan.budgets=[{id:'b',account:'Todas',person:'Todas',month:'2026-11',rubric:'Empresa',limit:700000}];plan.goals=[{id:'g',account:'Todas',person:'Todas',date:'2026-11-15',name:'Objetivo exemplo',current:200000,target:1800000,deadline:'2027-06-18',kind:'goal'}];plan.snapshots=[{id:'p',account:'Todas',person:'Todas',date:'2026-11-15',assets:10000000,liabilities:3000000,invested:2000000,reason:'Exemplo'}];
const ctx={page:'analysis',owner:'fixture',today:'2026-11-30',rows,filter,plan,source:'Dados fictícios',date:C.day,isPaid:C.paid,calculate:(rows,f,p)=>C.model(rows,f,p,'2026-11-30')},opt={kind:'analysis',from:filter.from,to:filter.to,accounts:[],type:'',status:'all',graphs:true,details:true,comments:true,granularity:'monthly'};
function compute(raw=ctx,options=opt){const q=R.cashSnapshot(raw,options),v=C.totals(q.real),s={...q,r:v.income,d:v.expense,inv:v.investment,net:v.result,categories:[],evidence:R.reportEvidence(q.ctx,options,q.selected,q.f,q.m,q.real,q.pending,q.m.opening)};return R.analysisData(q.ctx,options,s);}
const before=JSON.stringify(ctx),x=compute();assert.equal(x.additional,134985);assert.equal(x.before,89715);assert.equal(x.common.forecast.result,1189715);assert.equal(x.commitment.toFixed(2),'96.01');assert.equal(x.saving.toFixed(2),'3.99');assert.equal(x.concentration.toFixed(2),'56.07');assert.equal(x.auto.metrics[3].delta,437629);assert.equal(x.auto.metrics[3].percent,null);assert.equal(x.auto.metrics[0].percent.toFixed(2),'59.93');assert.equal(x.auto.metrics[1].percent.toFixed(2),'10.46');assert.equal(x.budgets[0].spent,749042);assert.equal(x.budgets[0].deviation,49042);assert.equal(x.unbudgeted.length,5);assert.equal(x.goals[0].required,null);assert.equal(x.history.length,3);assert(x.history.every(a=>a.count));
const monthly=compute(ctx,{...opt,analysisGoalFrequency:'monthly',analysisFirstContribution:'2026-12-18',analysisCutRate:'10',analysisHistoryMonths:'6'});assert.equal(monthly.goals[0].installments,7);assert.equal(monthly.goals[0].required,228572);assert.equal(monthly.goals[0].finish,'2027-06-18');assert.equal(monthly.economy,215729);assert.equal(monthly.simulated,105444);assert.equal(monthly.history.length,6);assert.equal(monthly.history[0].income,null);
const missing=C.defaultPlan(),none=compute({...ctx,plan:missing});assert.equal(none.target,null);assert.equal(none.additional,null);assert.equal(none.snapshot,null);assert.equal(none.debtTotal,null);assert.equal(none.goals.length,0);
const unrelated=compute(ctx,{...opt,accounts:['A','B']});assert.equal(unrelated.compatible,false);assert.equal(unrelated.target,null);assert.equal(unrelated.snapshot,null);assert.equal(unrelated.goals.length,0);
assert.throws(()=>compute(ctx,{...opt,analysisCutRate:'101'}),/taxa de redução/);assert.throws(()=>compute(ctx,{...opt,analysisHistoryMonths:'4'}),/janela histórica/);assert.throws(()=>compute(ctx,{...opt,analysisGoalFrequency:'monthly',analysisFirstContribution:'2026-11-01'}),/primeiro aporte/);
const expired=JSON.parse(JSON.stringify(plan));expired.goals[0].deadline='2026-11-10';assert.equal(compute({...ctx,plan:expired},{...opt,analysisGoalFrequency:'monthly',analysisFirstContribution:'2026-12-01'}).goals[0].required,null);
const reached=JSON.parse(JSON.stringify(plan));reached.goals[0].current=1800000;assert.equal(compute({...ctx,plan:reached}).goals[0].required,0);
assert.equal(compute(ctx,{...opt,analysisGoalFrequency:'monthly'}).goals[0].required,null);assert.equal(compute(ctx,{...opt,analysisHistoryMonths:'12'}).history.length,12);
const partial=compute({...ctx,filter:{...filter,auto:{from:'2026-11-01',to:'2026-11-15'}}});assert.equal(partial.reference,'2026-11-15');assert.equal(partial.history.at(-1).full,false);assert.equal(partial.history.at(-1).percent,null);
const debtPlan=JSON.parse(JSON.stringify(plan));debtPlan.debts=[{id:'debt',account:'Todas',person:'Todas',name:'Dívida exemplo',date:'2026-11-15',balance:100000,initial:200000,installment:10000,rate:0,months:10,firstDue:'2026-12-05'}];assert.equal(compute({...ctx,plan:debtPlan}).debtTotal,100000);assert(R.renderDocument({...ctx,plan:debtPlan},opt).includes('0,00%'));
const zero=R.renderDocument({...ctx,rows:[]},opt);assert(zero.includes('Não há lançamentos realizados'));assert(zero.includes('Não calculável'));assert(!zero.includes('NaN'));assert(!zero.includes('Infinity'));
const h=R.renderDocument(ctx,opt);for(const text of ['1.349,85','96,01%','3,99%','56,07%','4.376,29','Rubrica / Subitem','Objetivos financeiros e aportes','Patrimônio e dívidas informados','Simulação local de economia'])assert(h.includes(text),text);for(const absent of ['Movimentação por conta','Fluxo de caixa detalhado','Pendências e vencimentos','Lançamentos realizados','Extrato cronológico realizado'])assert(!h.includes(absent),absent);assert.equal(JSON.stringify(ctx),before);
assert(!h.includes('<input'));
const hostile=R.renderDocument({...ctx,rows:rows.map(t=>({...t,categoria:'<img src=x onerror=alert(1)>',descricao:'<script>alert(1)</script>'}))},opt);assert(!hostile.includes('<img'));assert(!hostile.includes('<script>'));assert(hostile.includes('data-pf-i18n-skip'));
console.log('44.4 PASS: November diagnostics, explicit vs missing targets, separate types/hierarchy, negative/zero prior bases, 3/6-month windows without invented zeros, scoped budgets, goal assumptions/dates, wealth, local savings scenarios, account incompatibility, escape and immutable records/plan.');
for(const lang of ['en','es']){const l={window:{localStorage:{getItem:()=>lang}},document:{readyState:'loading',addEventListener(){}},console};vm.createContext(l);vm.runInContext(fs.readFileSync(__dirname+'/idiomas.js','utf8'),l);assert.notEqual(l.window.PFI18n.translate('Diagnóstico e saúde financeira'),'Diagnóstico e saúde financeira');assert(l.window.PFI18n.translate('Para a meta cadastrada de 10,00%, faltam R$ 1.349,85 de economia neste recorte. Revise gastos e viabilidade da meta.').startsWith(lang==='en'?'The recorded target':'Para la meta registrada'));}

// Rev. 6, 03.2. Valores fictícios em centavos. Alternar o filtro não altera a ficha.
{
 const fixture=structuredClone(debtPlan),sample=fixture.debts[0];
 const make=(id,person,balance,installment)=>({...sample,id,name:'Ficha '+id,person,balance,installment});
 const pf=make('municipal','PF',960000,9600),pj=make('empresa','PJ',1364909,95277);
 fixture.debts=[pf,pj];
 const run=person=>({...ctx,filter:{...filter,person},plan:fixture});
 const both=compute(run('Todas'));
 assert.equal(both.debtTotal,2324909);
 assert.equal(C.debtSummary(both.debts).installments,104877);
 fixture.debts.push(make('pendente','Não classificado',100,null),make('geral','Todas',0,0),
  {...pf,id:'outra',name:'Ficha outra',account:'Outra'},{...pj,id:'futura',name:'Ficha futura',date:'2027-01-01'});
 const saved=JSON.stringify(fixture);
 const source=fs.readFileSync(__dirname+'/analise_financeira.js','utf8');
 const editStart=source.indexOf("if(kind==='debts'&&previous){");
 const editEnd=source.indexOf("if(kind==='budgets'&&previous",editStart);
 assert(editStart>0&&editEnd>editStart);
 const protect=vm.runInNewContext('(previous,filter,record,id=previous.id,kind="debts")=>{'+source.slice(editStart,editEnd)+'return record}',{C});
 assert.equal(protect(pf,filter,{...pf,person:'Todas'}).person,'PF');
 assert.equal(protect(pj,filter,{...pj,person:'Todas'}).person,'PJ');
 assert.throws(()=>protect(pj,{...filter,person:'PF'},{...pj}),/Reabra/);
 const render=vm.runInNewContext('('+source.slice(source.indexOf('function debts(m)'),source.indexOf('function goalsSection(m)')).trim()+')',
  {C,selectedDebt:pj.id,head:()=>'',cash:String,esc:String,fmtDate:String,pct:String,progress:()=>'',plot:()=>''});
 for(const [person,ids,balance,amount] of [
  ['Todas',['municipal','empresa','pendente','geral'],2325009,104877],
  ['PJ',['empresa'],1364909,95277],['PF',['municipal'],960000,9600],
  ['Não classificado',['pendente'],100,null],['Todas',['municipal','empresa','pendente','geral'],2325009,104877]]){
  const data=run(person),result=compute(data),summary=C.debtSummary(result.debts);
  assert.deepEqual(Array.from(result.debts,d=>d.id),ids);
  assert.equal(summary.count,ids.length);
  assert.equal(summary.balance,balance);
  assert.equal(summary.installments,amount);
  const card=render(result),doc=R.renderDocument(data,opt);
  assert(doc.includes('Quantidade de dívidas: '+ids.length));
  for(const debt of fixture.debts){
   assert.equal(card.includes('data-pa-debt="'+debt.id+'"'),ids.includes(debt.id));
   assert.equal(card.includes('<option value="'+debt.id+'"'),ids.includes(debt.id));
   assert.equal(doc.includes(debt.name),ids.includes(debt.id));
  }
 }
 assert.equal(JSON.stringify(fixture),saved);
 assert.equal(C.debtSummary([fixture.debts[3]]).installments,0);
 fixture.debts=[];
 const empty=compute(run('Todas'));
 assert.equal(empty.debtTotal,null);
 assert.equal(C.debtSummary(empty.debts).installments,null);
 assert(!render(empty).includes('pa-debt-select'));
 console.log('PASS card 02, cronograma e impressão nos quatro filtros');
}
