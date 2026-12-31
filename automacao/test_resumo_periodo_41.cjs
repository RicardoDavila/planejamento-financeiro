const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict');
const env={window:{},document:{addEventListener(){}},setInterval(){},Date,Intl,console};vm.createContext(env);
for(const n of ['meses_multiplos.js','analise_financeira_core.js','resumo_periodo.js','relatorios_pessoais.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,n),'utf8'),env);
const C=env.window.PFAnalysisMath,P=env.window.PFPeriodReport,R=env.window.PFPersonalReports;
const row=(id,tipo,valor,vencimento,dataPg='',extra={})=>({id,tipo,valor,vencimento,dataPg,status:dataPg?'Pago':'Pendente',categoria:'Casa',subItem:'Luz',descricao:'Registro '+id,tipoPessoa:'PF',conta:'A',...extra});
const rows=[row(1,'Receita',100,'2026-11-02','2026-10-30'),row(2,'Receita',200,'2026-10-20','2026-11-02'),row(3,'Receita',300,'2026-11-03','2026-11-03'),row(4,'Receita',400,'2026-11-20'),row(5,'Despesa',50,'2026-11-02','2026-10-30'),row(6,'Despesa',60,'2026-10-20','2026-11-02'),row(7,'Despesa',70,'2026-11-03','2026-11-03'),row(8,'Despesa',80,'2026-11-10'),row(9,'Investimentos',30,'2026-11-04','2026-11-04'),row(10,'Receita',50,'2026-11-04','',{status:'Recebido'}),row(11,'Despesa',20,'2026-11-04','2026-12-01'),row(12,'Receita',1000,'2026-11-01','',{cancelado:true}),row(13,'Receita',100,'2026-11-01','2026-11-01',{transferenciaInterna:true}),row(14,'Receita',null,'2026-11-01'),row(15,'Receita',900,'2026-11-01','2026-11-01',{tipoPessoa:'PJ'}),row(16,'Despesa',-10,'2026-11-04','2026-11-04')];
const ctx={page:'dashboard',owner:'fixture',today:'2026-11-30',source:'Dados fictícios',timeZone:'America/Sao_Paulo',filter:{from:'2026-11-01',to:'2026-11-30',person:'PF',account:'Todas',excludeTransfers:true,auto:{}},rows,plan:C.defaultPlan()},opt={kind:'period',preset:'month',from:ctx.filter.from,to:ctx.filter.to,type:'',status:'all',granularity:'weekly',accounts:[],graphs:true,details:true,compare:true};
const before=JSON.stringify(ctx),x=P.data(ctx,opt),expected={plannedIncome:85000,received:50000,receivable:40000,plannedExpense:21000,paidExpense:12000,payable:8000,plannedInvestment:3000,paidInvestment:3000,plannedBalance:64000,actualBalance:38000};
for(const [k,v]of Object.entries(expected))assert.equal(x.metrics[k],v,k);
assert(x.planned.includes(rows[0]));assert(!x.real.includes(rows[0]));assert(!x.planned.includes(rows[1]));assert(x.real.includes(rows[1]));assert.equal(x.missing.length,1);assert.equal(x.future.length,1);assert.equal(x.invalid.length,1);
assert(C.chosen(rows,{...ctx.filter,basis:'previsto'},ctx.today).includes(rows[0]),'B05: previsto usa vencimento');assert(!C.chosen(rows,{...ctx.filter,basis:'fluxo'},ctx.today).includes(rows[0]),'Fluxo híbrido preservado com nome próprio');
for(const k of Object.keys(expected))assert.equal(x.series.reduce((s,b)=>s+b.metrics[k],0),expected[k],k+' buckets');
assert.equal(P.data(ctx,{...opt,type:'Investimentos'}).metrics.plannedExpense,0);assert.equal(P.data(ctx,{...opt,type:'Investimentos'}).metrics.paidInvestment,3000);assert.equal(P.data(ctx,{...opt,type:'Despesa'}).metrics.received,0);
const pending=P.data(ctx,{...opt,status:'pending'});assert.equal(pending.metrics.plannedIncome,40000);assert.equal(pending.metrics.received,0);assert.equal(P.data(ctx,{...opt,status:'paid'}).metrics.plannedIncome,45000);
assert.equal(P.data(ctx,{...opt,accounts:['B']}).metrics.plannedIncome,0);assert.equal(P.data({...ctx,filter:{...ctx.filter,rubric:'Outra'}},opt).planned.length,0);assert.equal(P.data({...ctx,filter:{...ctx.filter,search:'Registro 3'}},opt).metrics.plannedIncome,30000);
assert.equal(P.data({...ctx,filter:{...ctx.filter,subItem:'Outro'}},opt).planned.length,0);assert.equal(P.data({...ctx,filter:{...ctx.filter,person:'PJ'}},opt).metrics.plannedIncome,90000);
const todayCtx={...ctx,today:'2026-11-15',rows:[row(20,'Despesa',10,'2026-11-14'),row(21,'Despesa',20,'2026-11-15'),row(22,'Despesa',30,'2026-11-16')]};assert.equal(P.data(todayCtx,{...opt,status:'overdue'}).metrics.plannedExpense,1000);
for(const [preset,date,from,to,g]of [['today','2026-01-01','2026-01-01','2026-01-01','daily'],['week','2026-01-01','2025-12-29','2026-01-04','daily'],['week','2026-11-29','2026-11-23','2026-11-29','daily'],['month','2024-02-15','2024-02-01','2024-02-29','weekly'],['year','2026-11-15','2026-01-01','2026-12-31','monthly']]){const r=P.range(preset,date);assert.equal(r.from,from);assert.equal(r.to,to);assert.equal(r.granularity,g);}
assert.equal(P.priorRange('2026-01-01','2026-01-31').from,'2025-12-01');assert.equal(P.priorRange('2026-01-01','2026-12-31').from,'2025-01-01');assert.equal(P.priorRange('2026-03-01','2026-03-31').from,'2026-02-01');assert.equal(P.priorRange('2026-11-10','2026-11-20').from,'2026-10-30');
const part=P.data({...ctx,today:'2026-11-05'},opt);assert.equal(part.actualTo,'2026-11-05');assert.equal(part.comparison.actualTo,'2026-10-05');assert.equal(x.comparison.actualTo,'2026-10-31');const lastDay=P.data({...ctx,rows:[row(60,'Receita',99,'2026-10-31','2026-10-31')]},opt);assert.equal(lastDay.comparison.metrics.received,9900);
const zero=P.data({...ctx,rows:[]},opt);assert(zero.comparison.rows.every(r=>r.percent===null));assert.equal(zero.series.length,6);
const neg=P.data({...ctx,rows:[row(30,'Receita',-100,'2026-10-01','2026-10-01'),row(31,'Receita',50,'2026-11-01','2026-11-01')]},opt);assert.equal(neg.comparison.rows.find(r=>r.key==='received').percent,-150);
const maskCtx={...ctx,filter:{...ctx.filter,from:'2026-01-01',to:'2026-03-31',months:['2026-01','2026-03']},rows:[row(40,'Receita',100,'2026-01-01','2026-01-01'),row(41,'Receita',900,'2026-02-01','2026-02-01'),row(42,'Receita',300,'2026-03-01','2026-03-01')]};assert.equal(P.data(maskCtx,{...opt,from:maskCtx.filter.from,to:maskCtx.filter.to}).metrics.received,40000);
for(const bad of [{from:'2026-02-30'},{from:'2027-01-01'},{granularity:'none'},{status:'none'},{type:'none'},{accounts:null},{from:'2000-01-01'}])assert.throws(()=>P.data(ctx,{...opt,...bad}));
const html=R.renderDocument(ctx,opt);assert(html.includes('pfr-kind-period'));assert(html.includes('Resumo Financeiro por Período'));assert(html.includes('850,00'));assert(html.includes('380,00'));assert(html.includes('N/A'));assert(!/NaN|Infinity|<script|<input|<button|<select/.test(html));assert(html.includes('Variação percentual'));assert(html.includes('America/Sao_Paulo'));
const lean=R.renderDocument(ctx,{...opt,graphs:false,details:false,compare:false});assert(!lean.includes('<svg'));assert(!lean.includes('Registro 3'));assert(!lean.includes('<h2>Comparação com período anterior equivalente'));
const hostile={...ctx,source:'<img src=x>',rows:[row(50,'Despesa',12,'2026-11-01','2026-11-01',{descricao:'<script>alert(1)</script>',categoria:'<img src=x>'})]};const safe=R.renderDocument(hostile,opt);assert(!safe.includes('<img'));assert(!safe.includes('<script'));assert(safe.includes('&lt;script&gt;'));
const yr=R.renderDocument(ctx,{...opt,preset:'year',from:'2026-01-01',to:'2026-12-31',granularity:'annual',graphs:false,details:false,compare:false});assert(yr.includes('Média mensal'));assert(yr.includes('01/01/2026 a 31/01/2026'));assert(yr.includes('01/12/2026 a 31/12/2026'));
assert.equal(JSON.stringify(ctx),before);assert.equal(R.renderContent.toString().includes('PFPeriodReport'),false,'existing three-model renderer stays untouched');
console.log('PASS41: advance/on-time/late bases; no mixed-date subtraction; 5 presets; weeks/leap/year/custom; filters/masks/status/overdue; separate investments; safe limits/zero/negative comparisons; partial equivalent cutoffs; annual12months; graphs/details/compare switches; static escaped output; immutable source.');

// Mesma janela efetiva do gráfico mensal. A previsão continua no vencimento.
{
 const income=(id,value,paid,status='Recebido')=>row(id,'Receita',value,'2026-01-25',paid,{status});
 const sample={...ctx,today:'2026-02-10',filter:{...ctx.filter,from:'2026-02-01',to:'2026-02-28'},
  rows:[income(101,390,'2026-01-10'),income(102,850,'2026-01-20'),income(103,410,'2026-02-08'),
  income(104,200,''),income(105,900,'2026-02-11'),income(106,300,'2026-02-08','Não Recebido'),
  row(107,'Despesa',100,'2026-01-27','2026-02-07')]};
 for(const to of ['2026-02-10','2026-02-28']){
  const options={...opt,from:'2026-02-01',to};
  const result=P.data(sample,options),item=result.comparison.rows.find(r=>r.key==='received');
  assert.equal(result.comparison.range.from,'2026-01-01');
  assert.equal(result.comparison.actualTo,'2026-01-10');
  assert.equal(result.metrics.paidExpense,10000);
  assert.equal(result.metrics.plannedIncome,0);
  assert.equal(item.current,41000);assert.equal(item.previous,39000);
  assert.equal(item.percent.toFixed(2),'5.13');
  const doc=R.renderDocument(sample,options);
  for(const text of ['10/01/2026','10/02/2026','5,13%'])assert(doc.includes(text),text);
 }
}
