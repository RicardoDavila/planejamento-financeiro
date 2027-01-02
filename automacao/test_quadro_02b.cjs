const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
const env={setInterval(){},window:{},document:{readyState:'loading',addEventListener(){}},fetch(){throw Error('Rede indevida');},localStorage:{setItem(){throw Error('Gravação indevida');}}};vm.createContext(env);
for(const n of ['meses_multiplos.js','analise_financeira_core.js','dashboard_pessoal.js','relatorios_pessoais.js','quadro_integrado.js'])vm.runInContext(read(n),env,{filename:n});
const C=env.window.PFAnalysisMath,Q=env.window.PFIntegratedOverview,R=env.window.PFPersonalReports,D=env.window.PFPersonalMath,today='2026-12-10',f={from:'2026-12-01',to:'2026-12-31',person:'Todas',account:'Todas',auto:{},excludeTransfers:true};
const row=(id,tipo,valor,extra={})=>({id,tipo,valor,vencimento:'2026-12-05',dataPg:'2026-12-05',status:'Pago',categoria:'Moradia',tipoPessoa:'PF',...extra});
const plan=()=>({...C.defaultPlan(),settings:[{id:'cfg',account:'Todas',person:'Todas',savingTarget:10,reserveMonths:6,essentialRubrics:[],classifications:[{rubric:'Moradia',subItem:'',financial:'nonfinancial',essential:'essential'},{rubric:'Taxas',subItem:'',financial:'financial',essential:'nonessential'}],coveredMonths:[],reserveGoalId:''}]});
const goal=(id='g',current=350000,target=1500000)=>({id,account:'Todas',person:'Todas',name:'Reserva de teste',date:'2026-12-09',current,target,deadline:'2027-12-31',kind:'reserve'});
const opening=balance=>({id:'ab',account:'Todas',person:'Todas',date:'2026-12-01',balance});
function build(rows,filter=f,p=plan(),options={}){const cash=R.integratedCash({rows,filter,today,plan:p,owner:'teste',legacyReserve:options.legacy});return Q.build(rows,filter,today,p,{owner:'teste',cash,...options});}
const field=(q,id,key)=>q.supplemental.find(g=>g.id===id).fields.find(v=>v.key===key),group=(q,id)=>q.supplemental.find(g=>g.id===id);
const rows=[row('r','Receita',10000,{cliente:'Cliente <fictício>'}),row('d','Despesa',8000),row('j','Despesa',500,{categoria:'Taxas',subItem:'Juros'}),row('i','Investimentos',1000)],p=plan();p.goals=[goal()];const before=JSON.stringify({rows,p,f}),q=build(rows,f,p);
assert.equal(JSON.stringify({rows,p,f}),before);assert.equal(q.groups.length+q.supplemental.length,8);
assert(!q.supplemental.some(g=>g.id==='02.4'));
assert(!field(q,'02.6','essential'));assert(!field(q,'02.6','nonessential'));assert.equal(field(q,'02.6','sources').value,1);assert.equal(field(q,'02.6','leader').value,'Cliente <fictício>');
assert.equal(field(q,'02.7','result').value,50000);assert.equal(field(q,'02.7','savingBefore').value,15);assert.equal(field(q,'02.7','savingAfter').value,5);assert.equal(field(q,'02.7','countAll').value,4);
assert.equal(field(q,'02.5','current').value,350000);assert.equal(field(q,'02.5','target').value,1500000);assert.equal(field(q,'02.5','remaining').value,1150000);assert.equal(field(q,'02.5','progress').value,350000/1500000*100);assert(field(q,'02.5','current').confirmed);
for(const key of ['monthly','additions'])assert.equal(field(q,'02.5',key).value,null);assert(!field(q,'02.6','potential'));
const html=D.ledgerContent(q);assert.equal((html.match(/data-pdp-ledger-group=/g)||[]).length,8);assert(!html.includes('aria-disabled="true"'));assert(!html.includes('<fictício>'));assert(html.includes('&lt;fictício&gt;'));assert(!/<input|<form|<select|<details[^>]* open/.test(html));assert(!/NaN|undefined/.test(html));
// Posição de reserva é atual, independente do intervalo transacional; meta não é movimento.
assert.equal(field(build(rows,{...f,from:'2026-11-01',to:'2026-11-30'},p),'02.5','current').value,350000);
const excess=plan();excess.goals=[goal('g',2000000)];const above=build([],f,excess);assert.equal(group(above,'02.5').progress.barPercent,100);assert.equal(field(above,'02.5','remaining').value,0);assert.equal(field(above,'02.5','excess').value,500000);
const conflicting=build([],f,p,{legacy:{reserve:1}});assert(!field(conflicting,'02.5','current').confirmed);assert(field(conflicting,'02.5','target').confirmed);assert.equal(field(conflicting,'02.5','legacy').value,1);assert(group(conflicting,'02.9').alerts.some(a=>a.code==='reserve'));
const multiple=plan();multiple.goals=[goal(),goal('g2')];assert.equal(field(build([],f,multiple),'02.5','current').value,null);multiple.settings[0].reserveGoalId='g2';assert(field(build([],f,multiple),'02.5','current').confirmed);multiple.settings[0].reserveGoalId='inexistente';assert.equal(field(build([],f,multiple),'02.5','current').value,null);
assert.equal(field(Q.build([],f,today,null),'02.5','current').value,null);assert.equal(field(Q.build([],f,today,{version:9}),'02.5','current').value,null);assert.equal(C.goalStatus({current:0,target:0}).progress,null);




// Identidade e ausência qualificam somente os indicadores afetados; zero continua zero.
const unknown=row('unknown','Despesa',null,{categoria:'Taxas',subItem:'Juros'}),bad=build([...rows,unknown]);assert(!bad.supplemental.some(g=>g.id==='02.4'));assert(!field(bad,'02.7','result').confirmed);assert(field(bad,'02.7','countActual').confirmed);assert.equal(field(bad,'02.7','countActual').value,5);assert.equal(unknown.valor,null);
assert(!field(build([rows[0],{...rows[0]}]),'02.7','result').confirmed);assert(!field(build([row(null,'Receita',10)]),'02.7','countActual').confirmed);
const pendingUnknown=row('pu','Receita',null,{dataPg:'',status:'Pendente',vencimento:'2026-12-15'}),pendingCase=build([...rows,pendingUnknown]);assert(field(pendingCase,'02.7','result').confirmed);assert(!field(pendingCase,'02.7','plannedBalance').confirmed);assert(field(pendingCase,'02.7','countPending').confirmed);
assert.equal(field(build([row('z','Receita',0)]),'02.7','savingAfter').value,null);assert.equal(field(build([row('z','Receita',-1)]),'02.7','savingAfter').value,null);assert.equal(field(build([]),'02.7','result').value,0);
for(const filter of [{type:'Despesa'},{rubric:'Moradia'},{subItem:'Juros'},{search:'Cliente'},{min:0},{status:'Pago'}])assert.equal(field(build(rows,{...f,...filter}),'02.7','result').state,'Não aplicável');
assert(!build(rows,{...f,type:'Receita'}).supplemental.some(g=>g.id==='02.4'));
// Simulação explícita, isolada por dono; nunca soma ao realizado/reserva.
const sim=build(rows,f,p,{simulation:{owner:'teste',value:12000}});assert.equal(field(sim,'02.6','simulation').value,12000);assert.equal(field(sim,'02.7','result').value,50000);assert(!field(build(rows,f,p,{simulation:{owner:'outro',value:12000}}),'02.6','simulation'));
// Mesmo adaptador do relatório, inclusive abertura zero, projeção e datas incompletas.
const flowPlan=plan();flowPlan.openings=[opening(0)];const cashRows=[row('r','Receita',100),row('p','Despesa',150,{dataPg:'',status:'Pendente',vencimento:'2026-12-12'})],flow=build(cashRows,f,flowPlan),source=R.integratedCash({rows:cashRows,filter:f,today,plan:flowPlan,owner:'teste'});
assert(group(flow,'02.8').sourceAvailable);assert.equal(field(flow,'02.8','opening').value,0);assert(field(flow,'02.8','opening').confirmed);assert.equal(field(flow,'02.8','closing').value,source.data.closing);assert.equal(field(flow,'02.8','projected').value,source.data.conditional);assert.equal(field(flow,'02.8','minimum').value,-5000);assert.equal(field(flow,'02.8','minimumDate').value,'2026-12-12');assert(field(flow,'02.8','minimum').confirmed);assert(group(flow,'02.9').alerts.some(a=>a.code==='cash'));
const noOpening=build(cashRows);assert.equal(field(noOpening,'02.8','opening').value,null);assert.equal(field(noOpening,'02.8','closing').value,null);assert(field(noOpening,'02.8','movement').confirmed);
const overdue=[...cashRows,row('late','Despesa',10,{dataPg:'',status:'Pendente',vencimento:'2026-12-02'})],undated=build(overdue,f,flowPlan);assert(!field(undated,'02.8','minimum').confirmed);assert(field(undated,'02.8','projected').confirmed);assert(group(undated,'02.9').alerts.some(a=>a.code==='overdue'));
for(const patch of [{owner:'outro'},{today:'2026-12-09'},{filter:{...source.filter,type:'Despesa'}}]){const stale=Q.build(cashRows,f,today,flowPlan,{owner:'teste',cash:{...source,...patch}});assert(!group(stale,'02.8').sourceAvailable);assert.equal(field(stale,'02.8','projected').value,null);}
for(const extra of [{dataPg:'',status:'Pago'},{dataPg:'2026-12-20'}]){const inferred=build([...cashRows,row('inferido','Despesa',10,extra)],f,flowPlan);assert(!field(inferred,'02.8','projected').confirmed);}
const carried=plan();carried.openings=[{...opening(0),date:'2026-11-01'}];const carryCase=build([...cashRows,row('carry','Receita',null,{vencimento:'2026-11-15',dataPg:'2026-11-15'})],f,carried);assert(!field(carryCase,'02.8','opening').confirmed);
// Limite zero é configuração válida; orçamento não é comparável a mês parcial/subitem.
const budgetPlan=plan();budgetPlan.budgets=[{id:'b',account:'Todas',person:'Todas',month:'2026-12',rubric:'Moradia',limit:0}];const budget=build(rows,f,budgetPlan);assert.equal(group(budget,'02.9').budgetCount,1);assert(group(budget,'02.9').alerts.some(a=>a.code.startsWith('budget:')));assert.equal(group(build(rows,{...f,to:'2026-12-10'},budgetPlan),'02.9').budgetCount,0);assert.equal(group(build(rows,{...f,subItem:'x'},budgetPlan),'02.9').budgetCount,0);
const lifecycle=[];for(const action of [()=>lifecycle.push(row('r','Receita',10)),()=>lifecycle[0].valor=20,()=>lifecycle[0].dataPg='2026-12-20',()=>lifecycle.pop()]){action();const changed=build(lifecycle);assert.equal(field(changed,'02.7','result').value,C.totals(C.chosen(lifecycle,{...f,basis:'realizado'},today)).result);}
console.log('PASS 02-B: nove grupos, fontes canônicas, reserva atual/conflitos, naturezas independentes, caixa/projeções, identidade/ausências, filtros, cenários, limites e consulta imutável.');

// Instalação real dos módulos em DOM simulado: leitura assíncrona, proteção e troca de dono.
(async()=>{
 const nodes={},timers=[],ready=[];class El{constructor(id=''){this.id=id;this.hidden=false;this.value='';this.classList={contains:()=>false};this.dataset={};this.events={};}set innerHTML(html){this.html=html;for(const m of html.matchAll(/id="([^"]+)"/g))nodes[m[1]]=new El(m[1]);}get innerHTML(){return this.html||'';}setAttribute(){}before(el){nodes[el.id]=el;}append(el){nodes[el.id]=el;}addEventListener(type,fn){this.events[type]=fn;}close(){this.open=false;}querySelector(){return null;}}
 for(const id of ['layout-workspace','painelGerencial','desktop-person','filtroDataFim'])nodes[id]=new El(id);nodes['desktop-person'].value='Todas';nodes.filtroDataFim.value=f.to;const body=new El();
 const ui={window:{parent:{pfdUser:{id:'A'}},pfdAssert(){},PFPersonalAnalysis:{sessionOwner:()=>ui.window.parent.pfdUser.id,investmentSummary:()=>({annualSavings:12300}),planningSnapshot:async()=>p}},document:{readyState:'loading',body,getElementById:id=>nodes[id],createElement:()=>new El(),addEventListener:(type,fn)=>{if(type==='DOMContentLoaded')ready.push(fn);}},matchMedia:()=>({matches:false}),MutationObserver:class{observe(){}},setInterval:fn=>timers.push(fn),transacoes:rows,protecaoAutenticada:true,obterDataLocalISO:()=>today,console};vm.createContext(ui);
 for(const n of ['meses_multiplos.js','analise_financeira_core.js','dashboard_revisao.js','dashboard_pessoal.js','relatorios_pessoais.js','quadro_integrado.js'])vm.runInContext(read(n),ui,{filename:n});for(const fn of ready)fn();
 ui.window.PFPersonalDashboard.show(true);await new Promise(resolve=>setImmediate(resolve));ui.window.PFPersonalDashboard.refresh();
 let rendered=nodes.pfPersonalDashboard.innerHTML;assert.equal((rendered.match(/data-pdp-ledger-group=/g)||[]).length,8);assert(!rendered.includes('Integração ao quadro ainda não disponível.'));assert(rendered.includes('02.5:current'));assert(rendered.includes('Reserva de teste'));assert(rendered.includes('role="progressbar"'));assert(!rendered.includes('123,00'),'Manual legacy estimate is not an automatic annual projection');ui.window.PFPersonalAnalysis.economyHypothesis=()=>({owner:ui.window.parent.pfdUser.id,percent:10});ui.window.PFPersonalDashboard.refresh();assert(!nodes.pfPersonalDashboard.innerHTML.includes('123,00'),'Incomplete/current period does not get annual extrapolation');
 ui.protecaoAutenticada=false;for(const tick of timers)await tick();assert(!nodes.pfPersonalDashboard.innerHTML.includes('Cliente'));ui.protecaoAutenticada=true;ui.window.parent.pfdUser.id='B';ui.transacoes=[];for(const tick of timers)await tick();ui.window.PFPersonalDashboard.refresh();assert(!nodes.pfPersonalDashboard.innerHTML.includes('Cliente &lt;fictício&gt;'));
 // A instalação adiciona somente os timers já existentes dos módulos de origem.
 assert.equal(timers.length,2);console.log('PASS 02-B UI: nove grupos instalados, atualização e cenários em sessão, privacidade e nenhum novo timer.');
})().catch(e=>{console.error(e);process.exitCode=1;});



assert(html.includes('5,00%'),'Percentuais com duas casas decimais');
