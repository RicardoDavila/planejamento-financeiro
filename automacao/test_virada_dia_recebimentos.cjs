const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..');
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const html=read('index.html'),declarations=[...html.matchAll(/^        (?:async )?function (\w+)\s*\(/gm)];
function native(name){const i=declarations.findIndex(m=>m[1]===name);assert(i>=0,name);return html.slice(declarations[i].index,declarations[i+1].index);}
const nodes={},timers=[],store=new Map();let reference='2026-12-08',token=0,syncSchedules=0;
class E{
 constructor(id=''){this.id=id;this.hidden=false;this.value='';this.dataset={};this.events={};this.classList={contains:()=>false};}
 set innerHTML(s){this.writes=(this.writes||0)+1;this.html=s;for(const m of s.matchAll(/id="([^"]+)"/g))nodes[m[1]]=new E(m[1]);}
 get innerHTML(){return this.html||'';}
 setAttribute(){} before(e){nodes[e.id]=e;} append(e){nodes[e.id]=e;}
 addEventListener(k,f){this.events[k]=f;} querySelector(){return null;} close(){this.open=false;} focus(){}
}
for(const n of ['layout-workspace','painelGerencial','desktop-person','valor','editId','vencimento','dataPg','tipo','status','categoria','subItem','descricao','observacao'])nodes[n]=new E(n);
nodes['desktop-person'].value='Todas';
const body=new E();const noop=()=>{};
const env={window:{parent:{pfdUser:{id:'fixture'}},pfdAssert:()=> 'fixture'},console,transacoes:[],dadosPadraoCompletos:[],DATA_ABERTURA_PROJETO:'2026-01-01',
 localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},CHAVE_ULTIMA_ALTERACAO_LOCAL:'modified',
 crypto:{randomUUID:()=> 'fixture-'+(++token)},agendarSincronizacaoNuvem:()=>syncSchedules++,
 document:{readyState:'complete',body,getElementById:n=>nodes[n],createElement:()=>new E()},
 matchMedia:()=>({matches:false}),MutationObserver:class{observe(){}},setInterval:f=>timers.push(f),
 protecaoAutenticada:true,obterDataLocalISO:()=>reference,formatarMoeda:v=>String(v),confirm:()=>true,alert:noop,
 popularSelectsDinamicos:noop,renderTable:noop,atualizarPainelGerencial:noop,atualizarInfoBanco:noop,
 verificarContasVencendoHoje:noop,closeModal:noop,abrirSegurancaBanco:noop,obterTabelasReferencia:()=>({}),pfGuardarCatalogoReferencias:noop,
 fetch:()=>{throw Error('Rede real proibida');}};
vm.createContext(env);
for(const name of ['meses_multiplos.js','analise_financeira_core.js','dashboard_revisao.js','dashboard_pessoal.js','graficos_visao_geral.js'])
 vm.runInContext(read('automacao/'+name),env,{filename:name,timeout:3000});
for(const name of ['gerarIdTexto','getChaveStorageAtual','corrigirOrtografiaLancamento','corrigirSubItemLancamento','corrigirRubricaLancamento','corrigirCamposLancamento','normalizarTransacoes','carregarTransacoes','atualizarStatusDespesasAutomaticamente','obterHistorico','registrarHistorico','obterLixeira','enviarParaLixeira','recuperarDaLixeira','salvarLocalStorage','validarValorLancamento','salvarLancamento','atualizarCampoInline','excluirLancamento','coletarPacoteNuvem','aplicarPacoteNuvem'])
 vm.runInContext(native(name),env,{filename:'index.html:'+name,timeout:3000});
// carregarTransacoes também declara o let transacoes do script nativo.
Object.defineProperty(env,'transacoes',{get(){return vm.runInContext('transacoes',env);},set(value){env.__incoming=value;vm.runInContext('transacoes=__incoming',env);},configurable:true});
const C=env.window.PFAnalysisMath,D=env.window.PFPersonalMath,G=env.window.PFGraphicsMath;
const filter={from:'2026-12-01',to:'2026-12-31',person:'Todas',basis:'realizado',dateMode:'efetiva',auto:{}};
env.window.PFPersonalDashboard.show(true);
function metric(){const s=nodes.pfPersonalDashboard.innerHTML.split('data-pdp-metric="Receita recebida"')[1];assert(s);return s.split('</article>')[0];}
function tick(){for(const f of timers)f();}
const checks=[];
function check(name,received,planned){
 tick();const before=JSON.stringify(env.transacoes),d=D.model(env.transacoes,filter,reference),g=G.model(env.transacoes,filter,reference),c=C.model(env.transacoes,{...filter,account:'Todas'},C.defaultPlan(),reference);
 assert.equal(d.r,received,name+' D');assert.equal(g.revenue,received,name+' G');assert.equal(c.real.income,received,name+' C');
 assert.equal(d.plannedIncome,planned,name+' previsto '+JSON.stringify(env.transacoes));assert(metric().includes((received/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})),name+' UI Dashboard');
 assert.equal(JSON.stringify(env.transacoes),before,'consulta pura');
 checks.push({name,received,planned,ledgerCount:env.transacoes.length});
}
function form(value,payment='',id=''){
 const data={valor:String(value),editId:String(id),vencimento:'2026-12-20',dataPg:payment,tipo:'Receita',status:payment?'Recebido':'Não Recebido',categoria:'Trabalho',subItem:'Salário',descricao:'Receita fictícia',observacao:''};
 for(const [k,v]of Object.entries(data))nodes[k].value=v;
 env.salvarLancamento({preventDefault(){}});
}
check('Banco vazio',0,0);
form(100,'2026-12-20');check('Inclusão futura',0,10000);
form(150,'2026-12-20',1);check('Edição do valor',0,15000);
env.atualizarCampoInline(1,'dataPg','2026-12-08');check('Baixa em hoje',15000,15000);
env.atualizarCampoInline(1,'dataPg','');check('Remover baixa',0,15000);assert.equal(D.model(env.transacoes,filter,reference).pendingTotal,15000);
env.atualizarCampoInline(1,'dataPg','2026-12-08');check('Nova baixa',15000,15000);
env.excluirLancamento(1);check('Exclusão para lixeira',0,0);assert.equal(env.obterLixeira().length,1);
env.recuperarDaLixeira(0);check('Restauração da lixeira',15000,15000);assert.equal(env.obterLixeira().length,0);
env.transacoes=[];env.transacoes=env.carregarTransacoes();check('Recarga do banco mestre simulado',15000,15000);
const packet=JSON.parse(JSON.stringify(env.coletarPacoteNuvem()));packet.transacoes=[{id:7,tipo:'Receita',valor:200,vencimento:'2026-12-20',dataPg:'2026-12-20',status:'Recebido',categoria:'Trabalho',descricao:'Receita remota fictícia'}];
env.aplicarPacoteNuvem(packet);check('Receber pacote futuro simulado',0,20000);
env.aplicarPacoteNuvem(packet);check('Repetir recebimento do mesmo pacote',0,20000);assert.equal(env.transacoes.length,1);
packet.transacoes[0].dataPg='2026-12-08';env.aplicarPacoteNuvem(packet);check('Receber pacote com baixa atual',20000,20000);
assert(syncSchedules>0);assert(env.obterHistorico().some(h=>h.acao==='RECUPERAÇÃO'));
// Mesma função de renderização dos gráficos, com o construtor visual substituído
// por texto do resultado real. Isso testa invalidação do cache, não layout/browser.
const graphCode=read('automacao/graficos_visao_geral.js');
const render=graphCode.slice(graphCode.indexOf('function render('),graphCode.indexOf('function show('));
let graphText='',graphWrites=0;
const gr={dataset:{},set innerHTML(v){graphWrites++;graphText=String(v);},get innerHTML(){return graphText;}};
const ge={root:gr,document:{body:{dataset:{pfDashView:'charts'},className:''}},view:'overview',allowed:()=>true,revealed:()=>true,owner:()=> 'fixture',currentOwner:'fixture',filter:{...filter},$:()=>null,
 base:()=>env.transacoes,types:{},detailSection:'',error:'',comparisonMode:'',comparisonMonth:'',comparisonPick:null,signature:'',selections:[],back:{},today:()=>reference,model:G.model,overview:m=>String(m.revenue)};
vm.createContext(ge);vm.runInContext(render,ge);ge.render();assert.equal(graphText,'20000');
packet.transacoes[0].valor=250;env.aplicarPacoteNuvem(packet);ge.render();assert.equal(graphText,'25000');check('Gráficos reagem a alteração da base',25000,25000);
packet.transacoes[0].valor=300;packet.transacoes[0].dataPg='2026-12-09';env.aplicarPacoteNuvem(packet);ge.render();check('Preparar virada do dia',0,30000);assert.equal(graphText,'0');
const snapshot=JSON.stringify({rows:env.transacoes,filter:ge.filter,storage:[...store]});
const timersBefore=timers.length,dWrites=nodes.pfPersonalDashboard.writes,gWrites=graphWrites;
reference='2026-12-09';tick();ge.render();
assert(metric().includes('300,00'),'Dashboard atualiza no dia do recebimento sem refresh forçado');
assert.equal(graphText,'30000','Gráficos atualizam no dia do recebimento sem refresh forçado');
assert.equal(nodes.pfPersonalDashboard.writes,dWrites+1);assert.equal(graphWrites,gWrites+1);
assert.equal(JSON.stringify({rows:env.transacoes,filter:ge.filter,storage:[...store]}),snapshot,'Só muda a consulta, sem dados/filtros/storage');
for(let i=0;i<30;i++){tick();ge.render();}
assert.equal(nodes.pfPersonalDashboard.writes,dWrites+1,'Sem reconstrução contínua no mesmo dia');
assert.equal(graphWrites,gWrites+1,'Cache dos gráficos continua eficaz');
const selected=JSON.stringify(env.window.PFPersonalDashboard.reportContext().filter);
reference='2027-01-01';tick();ge.render();
assert(metric().includes('300,00'));assert.equal(graphText,'30000');
assert.equal(nodes.pfPersonalDashboard.writes,dWrites+2);assert.equal(graphWrites,gWrites+2);
assert.equal(JSON.stringify(env.window.PFPersonalDashboard.reportContext().filter),selected,'Virada de ano/mês preserva período escolhido');
assert.equal(JSON.stringify({rows:env.transacoes,filter:ge.filter,storage:[...store]}),snapshot);
assert.equal(timers.length,timersBefore,'Nenhum timer adicional');
const contract=JSON.parse(read('automacao/recursos_aprovados.json')).contratos_calculo.atualizacao_recebimentos_por_dia;
assert.equal(contract.teste,'automacao/test_virada_dia_recebimentos.cjs');
console.log(`PASS D-02: ${checks.length} estados de operações; virada diária, mensal/anual;30 consultas estáveis; filtros, timers e armazenamento preservados.`);
