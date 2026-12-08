const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const env={window:{}};vm.createContext(env);
for(const name of ['meses_multiplos.js','analise_financeira_core.js','dashboard_revisao.js','dashboard_pessoal.js','graficos_visao_geral.js','resumo_periodo.js'])
 vm.runInContext(read(name),env,{filename:name,timeout:3000});
const C=env.window.PFAnalysisMath,D=env.window.PFPersonalMath,R=env.window.PFPersonalReview,G=env.window.PFGraphicsMath,P=env.window.PFPeriodReport;
const today='2026-12-08',f={from:'2026-12-01',to:'2026-12-31',person:'Todas',basis:'realizado',dateMode:'efetiva',auto:{}};
const row=(dataPg,status,extra={})=>({id:1,tipo:'Receita',valor:100,vencimento:'2026-12-02',dataPg,status,categoria:'Trabalho',subItem:'Salário',descricao:'Receita fictícia',tipoPessoa:'PF',...extra});
const noDates=[undefined,null,'',' ','inválida','2026-02-30','2026-13-01','2026-02-29'];
const pendingStatuses=['Pendente','Não Recebido','Vencido','A Vencer','A receber'];
let matrix=0;
for(const invalid of noDates)for(const status of pendingStatuses){
 const rows=[row(invalid,status)],before=JSON.stringify(rows),d=D.model(rows,f,today),a=R.analyze(d,f,today),c=C.model(rows,{...f,account:'Todas'},C.defaultPlan(),today),g=G.model(rows,f,today);
 const p=P.data({rows,filter:f,today},{from:f.from,to:f.to,granularity:'monthly',status:'all',type:'',accounts:[],compare:false});
 assert.equal(d.r,0,`${String(invalid)}/${status}: não recebido`);
 assert.equal(d.pendingTotal,10000);assert.equal(d.plannedIncome,10000);assert.equal(d.income.length,0);assert.equal(d.pending.length,1);
 assert.equal(d.monthly.reduce((s,m)=>s+m.r,0),0);assert.equal(d.clients.length,0);
 assert.equal(c.real.income,0);assert.equal(g.revenue,0);assert.equal(p.metrics.received,0);assert.equal(p.metrics.receivable,10000);
 assert.equal(a.missingPayment.length,0,'Pendente não pode ser rotulado como recebido sem data');
 assert.equal(a.conflicts.length,0,'Texto inválido não comprova conflito pagamento/status');
 assert.equal(a.invalidDates.length,invalid?1:0,'Data preenchida inválida continua visível na qualidade');
 assert.equal(a.overdueTotal,10000);assert.equal(JSON.stringify(rows),before);matrix++;
}
let legacy=0;
for(const date of noDates)for(const status of ['Pago','Recebido','Paga','Recebida','Liquidado','feito']){
 const rows=[row(date,status)],d=D.model(rows,f,today),a=R.analyze(d,f,today);
 assert.equal(d.r,0,'B04: status sem data não entra no confirmado');assert.equal(d.contracts.inferredTotals.income,10000,'Valor legado preservado no subtotal inferido');assert.equal(d.pendingTotal,0);assert.equal(a.missingPayment.length,1);assert.equal(a.conflicts.length,0);legacy++;
}
const valid=[row('2026-12-08','Pendente')],v=D.model(valid,f,today),audit=R.analyze(v,f,today);
assert.equal(v.r,10000);assert.equal(v.pendingTotal,0);assert.equal(audit.conflicts.length,1,'Data válida com status pendente continua sinalizada');
assert.equal(D.model([row('2026-12-20','Pendente')],f,today).r,0,'Corte futuro D-01 preservado');
const open=row('inválida','Pendente'),before=JSON.stringify(open);
assert.equal(D.model([open],{...f,rubric:'Outra'},today).pendingTotal,0);assert.equal(D.model([open],{...f,type:'Despesa'},today).pendingTotal,0);
assert.equal(D.model([open],{...f,subItem:'Outro'},today).r,0);assert.equal(D.model([open],{...f,person:'PJ'},today).pendingTotal,0);
assert.equal(D.model([open],{...f,search:'inexistente'},today).pendingTotal,0);assert.equal(JSON.stringify(open),before);
// D-03 é restrito a Receita: os outros tipos não mudam neste lote.
for(const tipo of ['Despesa','Investimentos']){
 const other=[row('inválida','Pendente',{tipo})],d=D.model(other,f,today),a=R.analyze(d,f,today);
 assert.equal(tipo==='Despesa'?d.d:d.inv,0);assert.equal(a.missingPayment.length,0);assert.equal(a.conflicts.length,0);
}
const contract=JSON.parse(read('recursos_aprovados.json')).contratos_calculo.receita_com_data_invalida;
assert.equal(contract.validacao_compartilhada,'PFAnalysisMath.valid');assert.equal(contract.teste,'automacao/test_recebimentos_data_invalida.cjs');
console.log(`PASS D-03: ${matrix} combinações pendentes conciliadas com análise/gráficos/relatório; ${legacy} valores inferidos separados do confirmado; qualidade, composição, filtros, futuro e outras categorias conferidos.`);
