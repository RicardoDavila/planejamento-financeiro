const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),env={window:{}};
vm.createContext(env);
for(const n of ['meses_multiplos.js','analise_financeira_core.js','dashboard_revisao.js','dashboard_pessoal.js','graficos_visao_geral.js','resumo_periodo.js'])vm.runInContext(read(n),env,{filename:n,timeout:3000});
const C=env.window.PFAnalysisMath,D=env.window.PFPersonalMath,R=env.window.PFPersonalReview,G=env.window.PFGraphicsMath,P=env.window.PFPeriodReport;
const today='2026-12-08',f={from:'2026-12-01',to:'2026-12-31',person:'Todas',account:'Todas',basis:'realizado',dateMode:'efetiva',auto:{}};
const row=(id,tipo,valor,paid=true,extra={})=>({id,tipo,valor,vencimento:'2026-12-02',dataPg:paid?'2026-12-02':'',status:paid?(tipo==='Receita'?'Recebido':'Pago'):'Pendente',categoria:'Moradia',subItem:'Contrato',descricao:'Fictício '+id,...extra});
const calc=(rows,filter=f)=>({d:D.model(rows,filter,today),c:C.model(rows,filter,C.defaultPlan(),today),g:G.model(rows,filter,today),p:P.data({rows,filter,today},{from:filter.from,to:filter.to,granularity:'monthly',status:'all',type:'',accounts:[],compare:false})});
const invalid=[undefined,null,'',' ','\t','abc','1,23',NaN,Infinity,-Infinity];
let combinations=0;
for(const tipo of ['Receita','Despesa','Investimentos'])for(const paid of [true,false])for(const value of invalid){
 const rows=[row(1,tipo,25),row(2,tipo,0),row(3,tipo,value,paid)],before=JSON.stringify(rows),{d,c,g,p}=calc(rows),key=tipo==='Receita'?'income':tipo==='Despesa'?'expense':'investment';
 assert.equal(c.real[key],2500);assert.equal(c.current.rows.length,2,'Zero explícito conta; ausente não');
 assert.equal(d[tipo==='Receita'?'r':tipo==='Despesa'?'d':'inv'],2500);assert.equal(d.registered.length,2);assert.equal(d.active.length,2);
 assert.equal(g.active.length,2);assert.equal(p.real.length,2);assert.equal(p.planned.length,2);assert.equal(p.invalid.length,1);
 assert.equal(d.invalidAmounts.length,1);assert.equal(c.quality.invalidAmounts.length,1);assert.equal(g.invalidAmounts.length,1);
 const a=R.analyze(d,f,today);assert.equal(a.invalidAmounts.length,1);assert(R.audit(d,a).includes('Valores ausentes ou inválidos excluídos'));
 assert.equal(d.pendingTotal,0);assert.equal(c.pending.length,0);assert(!d.monthly.flatMap(v=>v.rows).some(t=>t.id===3));
 assert.equal(JSON.stringify(rows),before);combinations++;
}
for(const value of [0,'0','0.00',0.01,10,-10,'10.50']){
 const rows=[row(1,'Receita',value)],{d,c,g,p}=calc(rows),expected=Math.round(Number(value)*100);
 assert.equal(C.hasKnownAmount(rows[0]),true);assert.equal(d.r,expected);assert.equal(c.real.income,expected);assert.equal(g.revenue,expected);assert.equal(p.metrics.received,expected);assert.equal(d.income.length,1);assert.equal(d.invalidAmounts.length,0);
}
const filtered=calc([row(1,'Receita',null)],{...f,rubric:'Outra'});
assert.equal(filtered.d.r,0);assert.equal(filtered.d.invalidAmounts.length,1,'Diagnóstico declara base ativa antes dos filtros');
const cancelled=calc([row(1,'Receita',null,true,{cancelado:true})]);assert.equal(cancelled.d.invalidAmounts.length,0);assert.equal(cancelled.c.quality.invalidAmounts.length,0);assert.equal(cancelled.g.invalidAmounts.length,0);assert.equal(cancelled.p.invalid.length,0);
const missing=calc([row(1,'Receita',null),row(2,'Receita','')]);assert.equal(missing.d.income.length,0);assert.equal(missing.d.invalidAmounts.length,2);
const qcode=read('analise_financeira.js'),qenv={head:()=>'',esc:String,readStamp:'fictício',planRecord:null};vm.createContext(qenv);vm.runInContext(qcode.slice(qcode.indexOf('function quality('),qcode.indexOf('const schemas=')),qenv);
assert(qenv.quality(missing.c).includes('Base ativa carregada, antes dos filtros.'));
let nativeChannels=0,compiledScripts=0;
if(process.argv.includes('--native-input')){
 const payload=JSON.parse(fs.readFileSync(0,'utf8'));
 for(const channel of payload.channels){
  const alerts=[],e={window:{PFAnalysisMath:C},alert:v=>alerts.push(v),corrigirCamposLancamento:()=>{},gerarIdTexto:(p,v)=>p+':'+v};vm.createContext(e);
  vm.runInContext(channel.functions.join('\n'),e,{filename:channel.name,timeout:3000});
  for(const value of invalid){const original={id:1,tipo:'Receita',valor:value},normalized=e.normalizarTransacoes([original]);assert.equal(normalized[0].valor,null,'Carga preserva desconhecido, não zero');assert(Object.is(original.valor,value));assert.equal(e.normalizarTransacoes(normalized)[0].valor,null);assert.equal(e.validarValorLancamento(value),false);assert.equal(e.formatarMoeda(value),'Não informado');}
  for(const value of [0,'0','0.00',100,'100.50']){assert.equal(e.normalizarTransacoes([{id:1,tipo:'Receita',valor:value}])[0].valor,Number(value));assert.equal(e.validarValorLancamento(value),true);}
  assert.equal(e.validarValorLancamento(-10),false,'Restrição anterior do formulário preservada');
  assert.equal(e.normalizarTransacoes([{id:1,tipo:'Despesa',valor:-10}])[0].valor,-10,'Ajuste negativo já cadastrado preservado');
  assert(e.formatarMoeda(0).includes('0,00'));assert.equal(e.normalizarTransacoes([{id:1,tipo:'Receita',valor:0}])[0].valor,0,'Não reinterpretar zeros históricos');
  let writes=0;e.transacoes=[{id:1,tipo:'Receita',valor:100}];e.salvarLocalStorage=()=>writes++;e.renderTable=()=>{};
  e.document={getElementById:id=>({value:id==='valor'?e.formValue:'',focus(){}})};
  for(const value of invalid){e.formValue=value;e.salvarLancamento({preventDefault(){}});e.atualizarCampoInline(1,'valor',value);assert.equal(e.transacoes[0].valor,100,'Falha de validação não altera valor anterior');assert.equal(e.transacoes.length,1);assert.equal(writes,0,'Não grava zero ao rejeitar ausência');}
  nativeChannels++;
 }
 for(const [i,source] of payload.inlineScripts.entries()){new vm.Script(source,{filename:'canal-isolado-'+i});compiledScripts++;}
 assert.equal(nativeChannels,3);assert(compiledScripts>0);
}
const contract=JSON.parse(read('recursos_aprovados.json')).contratos_calculo.valores_ausentes;assert.equal(contract.funcao,'PFAnalysisMath.hasKnownAmount');
console.log(`PASS D-05: ${combinations} combinações; zero explícito, diagnóstico e composição; ${nativeChannels} canais de carga/formato/validação; ${compiledScripts} scripts compilados em memória.`);
