const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const env={window:{},document:{addEventListener(){}},setInterval(){},console,Date,Map};vm.createContext(env);
for(const file of ['analise_financeira_core.js','relatorios_pessoais.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),env);
const C=env.window.PFAnalysisMath,R=env.window.PFPersonalReports;
const f={from:'2026-11-01',to:'2026-11-30',person:'Todas',account:'Todas',excludeTransfers:true,auto:{}};
const row=(id,tipo,valor,date,extra={})=>({id,tipo,valor,vencimento:date,dataPg:date,status:tipo==='Receita'?'Recebido':'Pago',conta:'A',tipoPessoa:'PF',categoria:'Exemplo',...extra});
const rows=[row(1,'Receita',1000,'2026-11-02'),row(2,'Despesa',200,'2026-11-03'),row(3,'Despesa',100,'2026-11-04',{dataPg:'',status:'Pagamento'}),row(4,'Despesa',25,'2026-11-05',{categoria:'TRANSFERÊNCIA'}),row(5,'Receita',90,'2026-11-06',{conta:'B'}),row(6,'Despesa',900,'2026-11-28'),row(7,'Receita',300,'2026-11-29',{dataPg:'',status:'Pendente'}),row(8,'Receita',999,'2026-11-07',{cancelado:true}),row(9,'Despesa',30,'2026-11-08',{transferenciaInterna:true}),row(10,'Receita',30,'2026-11-08',{conta:'B',transferenciaInterna:true}),row(11,'Despesa',50,'2026-10-01',{dataPg:'2026-11-09'}),row(12,'Despesa',null,'2026-11-10')];
const plan=C.defaultPlan();plan.openings=[{id:'o',date:'2026-11-01',balance:50000,account:'Todas',person:'Todas'}];
const ctx={page:'analysis',owner:'fixture',today:'2026-11-15',rows,filter:f,plan,source:'Dados fictícios',calculate(){throw Error('Modelo antigo não deve ser chamado')},date:C.day,isPaid:C.paid};
const opts={kind:'cash',from:f.from,to:f.to,accounts:[],type:'',status:'all',graphs:true,details:true,comments:true,granularity:'monthly'};
const before=JSON.stringify(ctx),m=R.reportContext(ctx).calculate(rows.filter(t=>!R.discarded(t)),f,plan);
assert.equal(m.real.income,109000);assert.equal(m.real.expense,27500);assert.equal(m.real.result,81500);assert.equal(m.pending.length,1);assert.equal(m.contracts.inferredTotals.expense,10000);
assert.equal(R.reportContext({...ctx,filter:{...f,account:'A'}}).calculate(rows,{...f,account:'A'},plan).real.income,100000);
const docs=['dashboard','analysis','cash'].map(kind=>R.renderDocument({...ctx,page:kind==='dashboard'?'dashboard':'analysis'},{...opts,kind}));
for(const [index,h] of docs.entries()){assert(h.includes('815,00'));assert(h.includes('1.090,00'));assert(h.includes('275,00'));if(index!==0){assert(h.includes('Vencimento'));assert(h.includes('Data efetiva'));assert(h.includes(index===2?'Movimento líquido acumulado':'Comparação com o período anterior'));}else assert(h.includes('Resumo gerencial do período'));assert(h.includes('Não calculável'));assert(!h.includes('NaN'));assert(!h.includes('Infinity'));}
assert.equal(JSON.stringify(ctx),before);
const evidence=R.reportEvidence(ctx,opts,rows,f,m,m.realized,m.pending,m.opening);assert.equal(evidence.transfers.length,2);assert.equal(evidence.unconfirmed.length,1);assert.equal(evidence.fallback,1);assert.equal(evidence.future,1);assert.equal(evidence.invalidValue,1);
// Balance only appears when planning and scope are compatible; a real zero is preserved.
const clean=rows.filter(t=>!C.transfer(t)&&t.valor!==null);const zero=C.defaultPlan();zero.openings=[{id:'zero',date:f.from,balance:0,account:'Todas',person:'Todas'}];
const known=R.reportContext({...ctx,rows:clean,plan:zero}).calculate(clean,f,zero);assert.equal(known.opening,0);
const absent=R.reportContext({...ctx,rows:clean,plan:null}).calculate(clean,f,null);assert.equal(absent.opening,null);
assert.equal(R.reportContext(ctx).calculate(clean,{...f,rubric:'Exemplo'},zero).opening,null);
assert.equal(R.movementSeries([rows[0]],{from:f.from,to:'2026-11-03'}).title,'Movimento líquido diário');
assert.equal(R.movementSeries([rows[0]],{from:f.from,to:'2026-12-31'}).title,'Movimento líquido mensal');
// Same owner is required both before and after the asynchronous planning lookup.
(async()=>{env.window.PFPersonalDashboard={reportContext:()=>({...ctx,page:'dashboard',plan:null})};env.window.PFPersonalAnalysis={reportContext:()=>({...ctx,plan})};assert.equal((await R.resolveContext('dashboard')).plan,plan);
env.window.PFPersonalAnalysis.reportContext=()=>({...ctx,owner:'different',plan});assert.equal((await R.resolveContext('dashboard')).plan,null);
let n=0;env.window.PFPersonalDashboard.reportContext=()=>({...ctx,page:'dashboard',owner:++n===1?'fixture':'changed'});assert.equal(await R.resolveContext('dashboard'),null);
console.log('44.1 PASS: common criteria, settlement vs due dates, status aliases, account filters, future/pending/cancelled/missing amounts, identified vs unconfirmed transfers, zero vs unknown balances, scoped planning, short-period charts, account race and immutable input.');
})().catch(e=>{console.error(e);process.exitCode=1});
