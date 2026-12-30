const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const env={window:{},document:{addEventListener(){}},setInterval(){},console,Map,Date:class extends Date{constructor(...a){super(...a.length?a:['2026-11-15T12:00:00Z']);}}};vm.createContext(env);for(const f of ['analise_financeira_core.js','relatorios_pessoais.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),env);const C=env.window.PFAnalysisMath,R=env.window.PFPersonalReports;
const make=(id,tipo,valor,date,extra={})=>({id,tipo,valor,vencimento:date,dataPg:date,status:tipo==='Receita'?'Recebido':'Pago',conta:'A',tipoPessoa:'PF',categoria:'Serviços',subItem:'Base',descricao:'Exemplo '+id,...extra});
const rows=[make(1,'Receita',1000,'2026-11-01'),make(2,'Despesa',200,'2026-11-02',{categoria:'Moradia',subItem:'Água',descricao:'Água da residência'}),make(3,'Investimentos',50,'2026-11-03',{categoria:'Reserva'}),make(4,'Receita',300,'2026-11-04',{conta:'B',tipoPessoa:'PJ'}),make(5,'Despesa',80,'2026-11-05',{conta:'B',tipoPessoa:'PJ',categoria:'Saúde'}),make(6,'Receita',400,'2026-11-20',{dataPg:'',status:'Pendente'}),make(7,'Despesa',90,'2026-11-10',{dataPg:'',status:'Pendente',categoria:'Moradia',subItem:'Aluguel'}),make(8,'Investimentos',20,'2026-11-15',{dataPg:'',status:'Pendente',conta:'B',tipoPessoa:'PJ',categoria:'Reserva'}),make(9,'Receita',900,'2026-11-20'),make(10,'Despesa',25,'2026-11-06',{dataPg:'',status:'Pagamento',categoria:'Moradia',subItem:'Água',descricao:'Pagamento água'}),make(11,'Despesa',12,'',{dataPg:''}),make(12,'Receita',100,'2026-10-31',{dataPg:'2026-11-01'}),make(13,'Receita',999,'2026-11-01',{cancelado:true}),make(14,'Despesa',30,'2026-11-07',{transferenciaInterna:true}),make(15,'Receita',30,'2026-11-07',{transferenciaInterna:true,conta:'B'}),make(16,'Despesa',10,'2026-11-08',{categoria:'Transferência sem confirmação'}),make(17,'Despesa',null,'2026-11-09'),make(18,'Receita',50,'2026-11-09',{conta:'',categoria:'Outros'}),make(19,'Receita',-20,'2026-11-10'),make(20,'Despesa',60,'2026-12-05',{dataPg:'',status:'Pendente'}),make(21,'Receita',700,'2026-10-01'),make(22,'Despesa',250,'2026-10-02'),make(23,'Receita',100,'2026-01-01'),make(24,'Despesa',40,'2025-12-31'),make(25,'Receita',0,'2026-09-01'),make(26,'Despesa',100,'2026-09-02')];
const filter={from:'2026-11-01',to:'2026-11-30',person:'Todas',account:'Todas',excludeTransfers:true,auto:{}},plan=C.defaultPlan();plan.openings=[{id:'global',account:'Todas',person:'Todas',date:'2026-11-01',balance:50000},{id:'A',account:'A',person:'Todas',date:'2026-11-01',balance:30000},{id:'B',account:'B',person:'Todas',date:'2026-11-01',balance:20000}];
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}freeze(rows);freeze(plan);freeze(filter);
const ctx={page:'analysis',owner:'fixture',today:'2026-11-15',rows,filter,plan,source:'Dados fictícios',date:C.day,isPaid:C.paid},opt={kind:'cash',from:filter.from,to:filter.to,accounts:[],type:'',status:'all',graphs:true,details:true,comments:true,granularity:'monthly'};
function snapshot(raw=ctx,o=opt){const q=R.cashSnapshot(raw,o),v=C.totals(q.real),opening=o.status==='all'&&!o.type&&o.accounts.length<=1&&!q.f.overdue?q.m.opening:null,s={...q,r:v.income,d:v.expense,inv:v.investment,net:v.result,opening,categories:C.groups(q.real.filter(t=>t.tipo==='Despesa')).map(g=>[g.label,g.total]),evidence:R.reportEvidence(q.ctx,o,q.selected,q.f,q.m,q.real,q.pending,opening)};return {s,manager:R.managerialData(q.ctx,o,s),cash:R.cashData(q.ctx,o,s),analysis:R.analysisData(q.ctx,o,s)};}
// Expected IDs are hand-selected from the fixture, not selected using the production filters.
const cases=[
 ['mensal',[1,2,3,4,5,12,16,18,19],[6,7,8],{},{}],
 ['diario',[1,12],[],{from:'2026-11-01',to:'2026-11-01',granularity:'daily'},{}],
 ['semanal',[1,2,3,4,5,12],[],{from:'2026-11-01',to:'2026-11-07',granularity:'weekly'},{}],
 ['anual',[1,2,3,4,5,12,16,18,19,21,22,23,25,26],[6,7,8,20],{from:'2026-01-01',to:'2026-12-31'},{}],
 ['personalizado',[4,5,16,18,19],[7],{from:'2026-11-04',to:'2026-11-10'},{}],
 ['vazio',[],[],{from:'2024-01-01',to:'2024-01-31'},{}],
 ['futuro',[],[20],{from:'2026-12-01',to:'2026-12-31'},{}],
 ['conta A',[1,2,3,12,16,19],[6,7],{accounts:['A']},{}],
 ['conta B',[4,5],[8],{accounts:['B']},{}],
 ['duas contas',[1,2,3,4,5,12,16,19],[6,7,8],{accounts:['A','B']},{}],
 ['conta ausente',[],[],{accounts:['C']},{}],
 ['pessoa PF',[1,2,3,12,16,18,19],[6,7],{},{person:'PF'}],
 ['pessoa PJ',[4,5],[8],{},{person:'PJ'}],
 ['rubrica',[2],[7],{},{rubric:'Moradia'}],
 ['subitem',[2],[],{},{subItem:'Água'}],
 ['rubrica e subitem',[],[7],{},{rubric:'Moradia',subItem:'Aluguel'}],
 ['receitas',[1,4,12,18,19],[6],{type:'Receita'},{}],
 ['despesas',[2,5,16],[7],{type:'Despesa'},{}],
 ['aportes',[3],[8],{type:'Investimentos'},{}],
 ['liquidados',[1,2,3,4,5,12,16,18,19],[],{status:'paid'},{}],
 ['pendentes',[],[6,7,8],{status:'pending'},{}],
 ['vencidos',[],[7],{status:'overdue'},{}],
 ['status literal',[],[],{},{status:'Pagamento'}],
 ['busca sem acento',[2],[],{},{search:'agua'}],
 ['limites de valor',[2,4,12],[],{},{min:100,max:300}],
 ['inclui transferencias',[1,2,3,4,5,12,14,15,16,18,19],[6,7,8],{},{excludeTransfers:false}],
 ['autofiltro rubrica',[1,4,12,19],[6],{},{auto:{rubric:'Serviços'}}],
 ['autofiltro tipo',[2,5,16],[7],{},{auto:{type:'Despesa'}}],
 ['autofiltro tipos',[1,2,4,5,12,16,18,19],[6,7],{},{auto:{types:['Receita','Despesa']}}],
 ['autofiltro datas',[5,16,18,19],[7],{},{auto:{from:'2026-11-05',to:'2026-11-10'}}],
 ['intersecao vazia',[],[],{type:'Receita'},{rubric:'Moradia'}],
 ['vencimento versus pagamento',[12,1],[],{from:'2026-11-01',to:'2026-11-01'},{}],
 ['vencem hoje',[],[8],{from:'2026-11-15',to:'2026-11-15'},{}]
];
const cents=t=>Math.round(t.valor*100),totals=ids=>{const a=ids.map(id=>rows.find(t=>t.id===id));return ['Receita','Despesa','Investimentos'].map(type=>a.filter(t=>t.tipo===type).reduce((n,t)=>n+cents(t),0));};
const ids=a=>Array.from(a,t=>t.id).sort((a,b)=>a-b),frozen=JSON.stringify({rows,plan,filter});
const results=[];
for(const [name,real,pending,options,filters] of cases){const raw={...ctx,filter:{...filter,...filters}},o={...opt,...options},x=snapshot(raw,o),r=totals(real),p=totals(pending),net=r[0]-r[1]-r[2];assert.deepEqual(ids(x.s.real),[...real].sort((a,b)=>a-b),name+' realized');assert.deepEqual(ids(x.s.pending),[...pending].sort((a,b)=>a-b),name+' pending');assert.deepEqual([x.s.r,x.s.d,x.s.inv,x.s.net],[...r,net],name+' cents');assert.deepEqual([x.manager.forecast.income,x.manager.forecast.expense,x.manager.forecast.investment,x.manager.forecast.result],[r[0]+p[0],r[1]+p[1],r[2]+p[2],net+p[0]-p[1]-p[2]],name+' forecast');assert.equal(x.cash.movement,x.manager.forecast.result,name+' conditional');assert.equal(x.analysis.before,r[0]-r[1],name+' before contributions');
 for(const kind of ['dashboard','cash','analysis'])for(const page of ['dashboard','analysis']){const h=R.renderDocument({...raw,page},{...o,kind});assert(!/NaN|Infinity|undefined/.test(h),name+' finite '+kind);assert(!/<input|<button|<select/.test(h),name+' static '+kind);assert(h.includes('pfr-kind-'+kind));}
 assert.equal(JSON.stringify({rows,plan,filter}),frozen,name+' immutable');results.push({case:name,real:real.length,pending:pending.length,income:r[0],expense:r[1],investment:r[2],net,conditional:x.cash.movement});
}
assert.equal(snapshot().s.r,143000);assert.equal(snapshot().s.d,29000);assert.equal(snapshot().s.inv,5000);assert.equal(snapshot().manager.forecast.result,138000);
// Excluding identified transfers makes an opening incompatible; do not presume it.
assert.equal(snapshot().cash.closing,null);assert.equal(snapshot().cash.conditional,null);
const compatible={...ctx,rows:rows.filter(t=>![14,15].includes(t.id))};assert.equal(snapshot(compatible).cash.closing,159000);assert.equal(snapshot(compatible).cash.conditional,188000);
assert.equal(snapshot({...ctx,plan:C.defaultPlan()}).cash.closing,null);assert.equal(snapshot(ctx,{...opt,accounts:['A','B']}).cash.closing,null);assert.equal(snapshot(compatible,{...opt,accounts:['A']}).cash.closing,112000);assert.equal(snapshot(compatible,{...opt,accounts:['B']}).cash.closing,42000);
const zeroPlan=C.defaultPlan();zeroPlan.openings=[{id:'zero',account:'Todas',person:'Todas',date:'2026-11-01',balance:0}];assert.equal(snapshot({...compatible,plan:zeroPlan}).cash.closing,109000);
const a=snapshot().analysis.auto;assert.equal(a.priorRange.from,'2026-10-01');assert.equal(a.priorRange.to,'2026-10-15');assert.equal(a.priorRange.partial,true);assert.equal(a.metrics[0].previous,70000);assert.equal(a.metrics[0].percent,(143000-70000)/70000*100);
// Missing previous data must differ from an observed zero and a negative base.
const tiny=(old,kind='Receita')=>[make(100,kind,old,'2026-10-01'),make(101,'Receita',100,'2026-11-01')];
for(const [old,type] of [[0,'Receita'],[-10,'Receita'],[100,'Despesa']]){const q=snapshot({...ctx,rows:tiny(old,type),plan:C.defaultPlan()}).analysis.auto;assert.equal(q.comparable,true);assert.equal(q.metrics[0].percent,null);assert.equal(q.metrics[3].percent,null);assert.notEqual(q.metrics[3].delta,null);}
const missing=snapshot({...ctx,rows:[make(101,'Receita',100,'2026-11-01')],plan:C.defaultPlan()}).analysis.auto;assert.equal(missing.comparable,false);assert.equal(missing.metrics[0].previous,null);assert.equal(missing.metrics[0].percent,null);
for(const [from,to,pf,pt] of [['2026-11-01','2026-11-01','2026-10-31','2026-10-31'],['2026-11-01','2026-11-07','2026-10-25','2026-10-31'],['2026-11-04','2026-11-10','2026-10-28','2026-11-03'],['2026-01-01','2026-12-31','2025-01-01','2025-11-15']]){const q=C.previousRange(from,to,ctx.today);assert.equal(q.from,pf);assert.equal(q.to,pt);}
assert.throws(()=>R.renderDocument(ctx,{...opt,from:'2026-11-31'}),/período/i);assert.throws(()=>R.renderDocument(ctx,{...opt,from:'2026-12-01',to:'2026-11-01'}),/período/i);assert.throws(()=>R.renderDocument({...ctx,filter:{...filter,auto:{from:'2026-12-01'}}},opt),/autofiltro/i);
const leap={...ctx,today:'2024-03-01',rows:[make(201,'Receita',123.45,'2024-02-29')],plan:C.defaultPlan(),filter:{...filter,from:'2024-02-29',to:'2024-02-29'}};assert.equal(snapshot(leap,{...opt,from:'2024-02-29',to:'2024-02-29'}).s.r,12345);
const longMissing={...ctx,rows:[make(301,'Receita',100,'2026-11-01'),make(302,'Despesa',null,'2026-11-02'),make(303,'Receita',Infinity,'2026-11-03')]};assert.equal(snapshot(longMissing).s.r,10000);assert.equal(snapshot(longMissing).s.d,0);
for(const granularity of ['daily','weekly','monthly']){const flow=snapshot(ctx,{...opt,granularity}).cash.flow;assert.equal(flow.at(-1).cumulative,109000);assert.equal(flow.reduce((n,p)=>n+p.result,0),109000);assert.equal(flow[0].from,'2026-11-01');assert.equal(flow.at(-1).to,'2026-11-15');assert.equal(flow.length,granularity==='daily'?15:granularity==='weekly'?3:1);}
console.log('44.6 PASS: '+cases.length+' independent ID cases × three models × two origins; time windows, filters, transfers, forecast, balances, comparison bases, leap day, invalid dates and immutable data.');
if(process.env.PF_REPORT_MATRIX_OUTPUT)fs.writeFileSync(process.env.PF_REPORT_MATRIX_OUTPUT,JSON.stringify({fixture:'deterministic fictitious',unit:'BRL cents',cases:results},null,2));

// E07.03: o filtro de datas do gráfico só permanece no período original.
{
 const frozen=freeze({...ctx,filter:{...filter,auto:{from:'2026-11-02',to:'2026-11-02'},months:null}});
 const day=R.cashSnapshot(frozen,opt);
 assert.equal(day.f.from,'2026-11-02');assert.equal(day.f.to,day.f.from);
 const next={...opt,from:'2026-11-01',to:'2026-11-07'};
 const week=R.cashSnapshot(frozen,next);
 assert.deepEqual(Array.from(week.real,t=>t.id).sort((a,b)=>a-b),[1,2,3,4,5,12]);
 assert.equal(frozen.filter.auto.from,'2026-11-02');
 for(const kind of ['dashboard','analysis','cash']){
  const html=R.renderContent(frozen,{...next,kind});
  assert.ok(html.includes('07/11/2026'),kind);
 }
 const changed=C.reportScope({...ctx,filter:{...filter,auto:{...frozen.filter.auto,rubric:'Moradia'}}},next);
 assert.equal(changed.auto.rubric,'Moradia');assert.equal(changed.auto.from,undefined);
}
