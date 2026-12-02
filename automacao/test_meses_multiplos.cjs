const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const env=vm.createContext({window:{},console});for(const n of ['meses_multiplos.js','dashboard_revisao.js','dashboard_pessoal.js','graficos_visao_geral.js','graficos_evolucoes.js','analise_financeira_core.js'])vm.runInContext(source(n),env);
const M=env.window.PFMonthSelection,C=env.window.PFAnalysisMath,G=env.window.PFGraphicsMath,D=env.window.PFPersonalMath;
const plain=x=>JSON.parse(JSON.stringify(x));
const from={year:2026,from:'2026-01-01',to:'2026-12-31',person:'PF',account:'Todas',basis:'realizado',dateMode:'efetiva',auto:{},excludeTransfers:true,granularity:'monthly'};
let f=M.toggle(from,'2026-01');assert.deepEqual(plain(f.months),['2026-01']);f=M.toggle(f,'2026-03');assert.deepEqual(plain(f.months),['2026-01','2026-03']);assert(!M.contains(f,'2026-02-10'));assert(M.contains(f,'2026-03-01'));assert(!M.contiguous(f));assert.equal(M.count(f,f.from,f.to),2);assert.deepEqual(plain(M.prior(f,C.previousRange(f.from,f.to,'2026-04-15')).months),['2025-10','2025-12']);
let x=M.toggle(f,'2026-01');x=M.toggle(x,'2026-03');assert.deepEqual(plain(x.months),[]);assert(!M.contains(x,'2026-03-01'));assert.equal(M.toggle(x,'year').months,null);assert(M.contains(M.toggle(x,'year'),'2026-02-01'));assert.throws(()=>M.toggle(f,'2027-01'));
const make=(id,tipo,valor,d,extra={})=>({id,tipo,valor,vencimento:d,dataPg:d,status:tipo==='Receita'?'Recebido':'Pago',tipoPessoa:'PF',categoria:'Casa',subItem:'Aluguel',descricao:'Registro '+id,...extra});
const rows=[];for(const [m,n] of [['01',100],['02',900],['03',300]]){rows.push(make('r'+m,'Receita',n,'2026-'+m+'-10'));rows.push(make('d'+m,'Despesa',n/10,'2026-'+m+'-10'));rows.push(make('p'+m,'Receita',n/5,'2026-'+m+'-20',{dataPg:'',status:'Pendente'}));}
rows.push(make('prior1','Receita',10,'2025-10-10'),make('prior2','Receita',99,'2025-11-10'),make('prior3','Receita',30,'2025-12-10'),make('pj','Receita',999,'2026-01-10',{tipoPessoa:'PJ'}));const before=JSON.stringify(rows),plan=C.defaultPlan();
const a=C.model(rows,f,plan,'2026-04-15'),d=D.model(rows,f,'2026-04-15'),g=G.model(rows,f,'2026-04-15');
for(const [v,label] of [[a.current.income,'analysis'],[d.r,'dashboard'],[g.revenue,'graphs']])assert.equal(v,40000,label);
assert.equal(a.current.expense,4000);assert.equal(a.prior.income,4000);assert.equal(a.pending.length,2);assert.equal(d.plannedIncome,48000);assert.equal(d.totalExpense,4000);assert.equal(d.pendingTotal,8000);assert.equal(g.referenceRevenue,40000);assert.equal(g.weekly.reduce((n,v)=>n+v.days,0),62);
for(const list of [a.rows,a.pending,d.active,d.registered,g.active])assert(!list.some(r=>String(r.vencimento).startsWith('2026-02')));
assert.deepEqual(plain(a.flow.map(v=>v.from.slice(0,7))),['2026-01','2026-03']);assert.deepEqual(plain(d.months),['2026-01','2026-03']);assert.deepEqual(plain(g.monthly.map(v=>v.key)),['2026-01','2026-03']);assert.equal(a.flow.at(-1).cumulative,36000);assert.equal(C.model(rows,{...f,months:[]},plan,'2026-04-15').rows.length,0);assert.equal(C.model(rows,{...f,type:'Despesa'},plan,'2026-04-15').current.income,0);
assert.equal(JSON.stringify(rows),before);assert.equal(JSON.stringify(from),JSON.stringify({...from}));
// Native entries keep due-date filtering and the existing ignore-period escape hatch.
for(const name of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(__dirname,'..',name),'utf8');assert.equal((html.match(/<script id="pf-month-selection-script">/g)||[]).length,1);
 const block=html.slice(html.indexOf('function getFilteredTransactions('),html.indexOf('\n        function ',html.indexOf('function getFilteredTransactions(')+1));
 const inputs={filtroTipo:'Todos',filtroRubrica:'Todas',filtroSubItem:'Todos',filtroBuscaRubrica:'',filtroBuscaSubItem:'',filtroDescricao:'',filtroDataInicio:f.from,filtroDataFim:f.to};const nodes=Object.fromEntries(Object.entries(inputs).map(([k,value])=>[k,{value}]));const c=vm.createContext({window:{},document:{getElementById:id=>nodes[id]},transacoes:rows,filtroRapidoEspecial:null});vm.runInContext(source('meses_multiplos.js'),c);c.window.PFMonthSelection.setNative('filtroDataInicio','filtroDataFim',f);vm.runInContext(block,c);const got=c.getFilteredTransactions();assert(!got.some(r=>r.vencimento.startsWith('2026-02')));assert(c.getFilteredTransactions({ignorarPeriodo:true}).some(r=>r.vencimento.startsWith('2026-02')));c.window.PFMonthSelection.clearNative('filtroDataInicio');assert(c.getFilteredTransactions().some(r=>r.vencimento.startsWith('2026-02')));
}
console.log('PASS Extra05: toggles, empty/year/reset, non-contiguous months, cents, actual/planned/due dates, prior equivalent mask, weekly denominator, rows/series, PF/type, native entry bridge and immutable data.');

env.document={addEventListener(){}};env.setInterval=()=>{};vm.runInContext(source('relatorios_pessoais.js'),env);const R=env.window.PFPersonalReports;
const raw={page:'analysis',owner:'fixture',today:'2026-04-15',filter:f,rows,plan,source:'Dados fictícios',isPaid:C.paid,date:C.day,calculate:(rows,filter,p)=>C.model(rows,filter,p,'2026-04-15')},opt={kind:'cash',from:f.from,to:f.to,accounts:[],type:'',status:'all',graphs:true,details:true,comments:false,granularity:'monthly'};
const snap=R.cashSnapshot(raw,opt);assert.equal(C.totals(snap.real).income,40000);assert.equal(snap.pending.length,2);for(const kind of ['cash','analysis','dashboard']){const doc=R.renderDocument(raw,{...opt,kind});assert(doc.includes('Meses selecionados:'));assert(!doc.includes('Registro r02'));assert(!doc.includes('Registro d02'));assert(doc.includes('2026-01 · 2026-03'));}
assert.equal(R.cashSnapshot(raw,{...opt,from:'2026-02-01',to:'2026-02-28'}).real.length,2);
console.log('PASS Extra05 reports: inherited masks, three exports, excluded February transactions and explicit report date override.');

assert.deepEqual(plain(M.toggle({...from,from:'2026-01-07',to:'2026-01-20'},'2026-01').months),['2026-01']);assert.equal(M.toggle({year:2024,from:'2024-01-01',to:'2024-12-31'},'2024-02').to,'2024-02-29');
const crossing=make('cross','Receita',77,'2026-02-15',{dataPg:'2026-03-10'});assert.equal(C.model([crossing],f,plan,'2026-04-15').current.income,7700);assert.equal(D.model([crossing],f,'2026-04-15').plannedIncome,0);assert.equal(D.model([crossing],f,'2026-04-15').r,7700);assert.equal(G.model([crossing],{...f,dateMode:'efetiva'},'2026-04-15').revenue,7700);assert.equal(G.model([crossing],{...f,dateMode:'vencimento'},'2026-04-15').revenue,0);
console.log('PASS Extra05 edge cases: custom dates to whole month, leap February and effective vs due-date crossing.');
