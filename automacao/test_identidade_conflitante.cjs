const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const env={window:{}};vm.createContext(env);
for(const n of ['meses_multiplos.js','analise_financeira_core.js','dashboard_revisao.js','dashboard_pessoal.js','graficos_visao_geral.js','graficos_comparativos.js','graficos_evolucoes.js','resumo_periodo.js'])vm.runInContext(read(n),env,{filename:n,timeout:3000});
const C=env.window.PFAnalysisMath,D=env.window.PFPersonalMath,G=env.window.PFGraphicsMath,P=env.window.PFPeriodReport;
const today='2026-12-08',f={from:'2026-12-01',to:'2026-12-31',person:'Todas',account:'Todas',basis:'realizado',dateMode:'efetiva',excludeTransfers:false,auto:{}};
const row=(id,tipo='Receita',valor=100,paid=true,extra={})=>({id,tipo,valor,vencimento:'2026-12-02',dataPg:paid?'2026-12-02':'',status:paid?(tipo==='Receita'?'Recebido':'Pago'):'Pendente',categoria:'Moradia',subItem:'Contrato',descricao:'Versão '+id,...extra});
const opt={kind:'period',preset:'month',from:f.from,to:f.to,accounts:[],status:'all',type:'',graphs:false,details:true,granularity:'monthly',compare:false};
const context=rows=>({page:'analysis',owner:'fixture',today,rows,filter:f,plan:C.defaultPlan(),source:'Dados fictícios',calculate:(rows,filter,plan)=>C.model(rows,filter,plan,today)});
const calc=(rows,filter=f)=>({d:D.model(rows,filter,today),c:C.model(rows,filter,C.defaultPlan(),today),g:G.model(rows,filter,today),p:P.data({...context(rows),filter},{...opt,from:filter.from,to:filter.to})});
let combinations=0;
for(const tipo of ['Receita','Despesa','Investimentos'])for(const paid of [true,false])for(const ids of [[1,1],[1,'1'],[' 1 ','1']])for(const second of [100,150]){
 const rows=[row(ids[0],tipo,100,paid,{descricao:'Versão A'}),row(ids[1],tipo,second,paid,{descricao:'Versão B'}),row(9,tipo==='Receita'?'Despesa':'Receita',40)],before=JSON.stringify(rows),{d,c,g,p}=calc(rows);
 assert.equal(d.identity?.confirmed,false);assert.equal(c.identity?.confirmed,false);assert.equal(g.identity?.confirmed,false);assert.equal(p.identity?.confirmed,false);
 assert.equal(d.scope.length,3);assert.equal(c.scope.length,3);assert.equal(g.scope.length,3);assert.equal(p.planned.length,3,'Não remover versões');
 const key=tipo==='Receita'?'income':tipo==='Despesa'?'expense':'investment';
 assert.equal(d.identities[tipo==='Receita'?'plannedIncome':tipo==='Despesa'?'plannedExpense':'investment'].confirmed,tipo==='Investimentos'&&!paid);
 assert.equal(c.identities.real[key].confirmed,!paid);assert.equal(c.identities.current[key].confirmed,!paid);
 assert.equal(p.identities[tipo==='Receita'?'plannedIncome':tipo==='Despesa'?'plannedExpense':'plannedInvestment'].confirmed,false);
 assert.equal(p.identities[tipo==='Receita'?'received':tipo==='Despesa'?'paidExpense':'paidInvestment'].confirmed,!paid);
 const control=tipo==='Receita'?'expense':'income';assert.equal(c.identities.real[control].confirmed,true,'Tipo independente continua confirmado');
 const identity=C.recordIdentity(rows,rows);assert.equal(identity.conflicts.length,1);assert.equal(identity.conflicts[0].versions.length,2);assert.equal(identity.distinctCount,2);assert.equal(identity.lineCount,3);
 const notice=C.identityNotice(identity);assert(notice.includes('Não confirmado'));assert(notice.includes('Versão A'));assert(notice.includes('Versão B'));
 if(paid)assert.equal(c.real[key],(100+second)*100,'Número interno é soma para conferência, sem escolher versão');
 assert.equal(JSON.stringify(rows),before);combinations++;
}
const duplicate=[row(1,'Receita',100,true,{descricao:'Versão A'}),row('1','Receita',150,true,{descricao:'Versão B'}),row(9,'Despesa',40)];
const original=JSON.stringify(duplicate),m=calc(duplicate);
assert.equal(m.d.identities.income.confirmed,false);assert.equal(m.d.identities.expense.confirmed,true);assert.equal(m.d.identities.result.confirmed,false);
assert.equal(m.g.identities.referenceIncome.confirmed,false);assert.equal(m.g.identities.expense.confirmed,true);
assert.equal(m.c.real.income,25000);assert.equal(m.c.real.expense,4000);
const filtered=calc(duplicate,{...f,search:'Versão A'});assert.equal(filtered.d.income.length,1);assert.equal(filtered.d.identities.income.confirmed,false,'Filtrar uma versão não resolve identidade');
const restored=duplicate.map((t,i)=>i===1?{...t,id:2}:t);assert.equal(calc(restored).d.identity.confirmed,true);assert.equal(calc(restored).d.r,25000);assert.equal(JSON.stringify(duplicate),original);
const inactive=duplicate.map((t,i)=>i===1?{...t,cancelado:true}:t);assert.equal(calc(inactive).d.identity.confirmed,true);assert.equal(calc(inactive).d.r,10000);
const sameObject=row(1);assert.equal(C.recordIdentity([sameObject,sameObject]).conflicts[0].versions.length,2,'Nem cópias idênticas são escolhidas automaticamente');
const hostile=[row('<img src=x>','Receita',100,true,{descricao:'<script>alert(1)</script>'}),row('<img src=x>')],escaped=C.identityNotice(C.recordIdentity(hostile));assert(!escaped.includes('<img'));assert(!escaped.includes('<script>'));assert(escaped.includes('&lt;script&gt;'));
assert.equal(C.recordIdentity([row(1)]).confirmed,true);assert.equal(C.recordIdentity([row(1)]).confirmed,true,'Bases isoladas podem reutilizar ID sem conflito cruzado');

// Renderização real do Dashboard em DOM simulado: o valor afetado é qualificado,
// a despesa independente continua disponível e as duas versões permanecem no detalhe.
const nodes={},timers=[];
class E{constructor(id=''){this.id=id;this.value='';this.hidden=false;this.dataset={};this.events={};this.classList={contains:()=>false};}set innerHTML(s){this.html=s;for(const m of s.matchAll(/id="([^"]+)"/g))nodes[m[1]]=new E(m[1]);}get innerHTML(){return this.html||'';}setAttribute(){}before(e){nodes[e.id]=e;}after(e){nodes[e.id]=e;}append(e){nodes[e.id]=e;}addEventListener(k,f){this.events[k]=f;}querySelector(){return null;}close(){this.open=false;}}
for(const id of ['layout-workspace','painelGerencial','desktop-person'])nodes[id]=new E(id);nodes['desktop-person'].value='Todas';
const ui={window:{parent:{pfdUser:{id:'fixture'}},pfdAssert:()=> 'fixture'},document:{readyState:'complete',body:new E(),getElementById:id=>nodes[id],createElement:()=>new E()},matchMedia:()=>({matches:false}),MutationObserver:class{observe(){}},setInterval:f=>timers.push(f),transacoes:duplicate,protecaoAutenticada:true,obterDataLocalISO:()=>today};vm.createContext(ui);
for(const name of ['analise_financeira_core.js','dashboard_revisao.js','dashboard_pessoal.js'])vm.runInContext(read(name),ui);
ui.window.PFPersonalDashboard.show(true);
const section=label=>nodes.pfPersonalDashboard.innerHTML.split('data-pdp-metric="'+label+'"')[1].split('</article>')[0];
assert(section('Receita recebida').includes('>Não confirmado</div>'));
assert(section('Despesa paga').includes('40,00</div>'),'Despesa independente permanece monetária');
assert(!section('Despesa paga').includes('>Não confirmado</div>'));
const card={dataset:{pdpMetric:'Receita recebida'},closest:()=>null,after:e=>nodes[e.id]=e};
nodes.pfPersonalDashboard.events.click({target:{closest:s=>s==='.pdp-kpi'?card:null}});
assert(nodes['pdp-metric-detail'].innerHTML.includes('<th>ID</th>'));assert(nodes['pdp-metric-detail'].innerHTML.includes('Versão A'));assert(nodes['pdp-metric-detail'].innerHTML.includes('Versão B'));
assert.equal(JSON.stringify(duplicate),original);

// Resumo da análise usa confirmação por grupo; patrimônio não herda conflito de fluxo.
const analysis=read('analise_financeira.js'),aenv={cached:m.c,filter:f,today:()=>today,head:()=>'',cash:v=>v==null?'Não informado':String(v),pct:String,variation:()=>'',hit:()=>'',esc:String,fmtDate:String,detail:()=>''};vm.createContext(aenv);
vm.runInContext(analysis.slice(analysis.indexOf('function metric('),analysis.indexOf('function plot(')),aenv);
const summary=aenv.summary(m.c);assert(summary.includes('<strong>Não confirmado</strong>'));assert(summary.includes('<strong>4000</strong>'));

// Gráficos por tipo e comparação: despesas não ficam não confirmadas só pela receita.
const u={types:{},controls:()=>'',plot:()=>'<svg></svg>',bars:()=>'',hit:()=>'',detail:()=>'',esc:String,money:String,pct:String,table:()=>''};
const evolution=env.window.PFGraphicsEvolution.render(m.g,f,u);assert(evolution.includes('Evolução das receitas (mensal) · Não confirmado'));assert(!evolution.includes('Evolução das despesas (mensal) · Não confirmado'));
const incomeComparison=env.window.PFGraphicsComparison.render(duplicate,f,{month:'2026-12',mode:'income'},today,u),expenseComparison=env.window.PFGraphicsComparison.render(duplicate,f,{month:'2026-12',mode:'expenses'},today,u);
assert(incomeComparison.includes('Não confirmado'));assert(!expenseComparison.includes('Não confirmado'));

// Documentos exportados continuam com as duas versões e indicação explícita.
env.document={addEventListener(){}};env.setInterval=()=>{};vm.runInContext(read('relatorios_pessoais.js'),env);
const reports=env.window.PFPersonalReports,ctx=context(duplicate);
for(const kind of ['period','dashboard','analysis','cash']){const html=reports.renderDocument(ctx,{...opt,kind});assert(html.includes('Não confirmado'),kind);assert(html.includes('Versão A'),kind);assert(html.includes('Versão B'),kind);assert(!html.includes('<script>'));}
const period=reports.renderDocument(ctx,opt);assert(period.includes('Não confirmado · R$'));assert(period.includes('<th scope="col">ID</th>'));assert(period.includes('40,00'));
const unique=reports.renderDocument(context(restored),opt);assert(!unique.includes('Não confirmado'));
assert.equal(JSON.stringify(duplicate),original);
const contract=JSON.parse(read('recursos_aprovados.json')).contratos_calculo.identidade_conflitante;assert(contract.funcoes.includes('PFAnalysisMath.recordIdentity'));
console.log(`PASS D-06: ${combinations} combinações; soma preservada, confirmação por grupo, versões/detalhes, UI Dashboard/análise, gráficos e quatro relatórios; filtros não escolhem versão; entrada imutável e escape.`);
