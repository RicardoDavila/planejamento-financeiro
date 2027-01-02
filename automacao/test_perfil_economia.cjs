const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),env={window:{},console};vm.createContext(env);
for(const name of ['meses_multiplos.js','analise_financeira_core.js','quadro_integrado.js','quadro_consulta.js','recorrencia_previa.js','recorrencia_mensal_core.js','auditoria_banco_core.js'])vm.runInContext(read(name),env);
const C=env.window.PFAnalysisMath,plain=v=>JSON.parse(JSON.stringify(v)),plan=C.defaultPlan(),today='2026-12-12',filter={from:'2026-11-01',to:'2026-11-30',months:null,account:'Todas',person:'Todas',basis:'realizado',dateMode:'efetiva',auto:{}},profile=(behavior,subscription='no')=>({version:1,behavior,subscription});
const row=(id,valor,behavior,essential='nonessential',financial='nonfinancial',subscription='no')=>({id,tipo:'Despesa',valor,categoria:'Casa',subItem:financial==='financial'?'Juros':'Serviço',descricao:'Despesa '+id,vencimento:'2026-11-10',dataPg:'2026-11-10',status:'Pago',tipoPessoa:'PF',classificacaoDespesa:profile(behavior,subscription),classificacaoIndividual:{version:1,financial,essential}});
const rows=[row(1,3300,'variable','nonessential','nonfinancial','yes'),row(2,1200,'fixed','essential','nonfinancial','yes'),row(3,200,'variable','essential'),row(4,100,'variable','nonessential','financial')],before=JSON.stringify(rows),e=C.economy(rows,filter,plan,today);
const clean=rows.map(({classificacaoIndividual,classificacaoDespesa,...r})=>r);
for(const data of [rows,clean,rows.map(r=>({...r,recorrente:true,classificacaoDespesa:null}))]){
 const result=C.economy(data,filter,plan,today);
 assert.equal(result.total,480000);assert.equal(result.paid,480000);
 for(const key of ['fixed','variable','subscriptions','financial'])assert(!(key in result));
 assert.equal(result.simulation.base,null);
 const q=env.window.PFIntegratedOverview.build(data,filter,today,plan,{owner:'A'});
 assert.equal(q.groups[1].metrics.actual.value,480000);
 assert(!q.supplemental.some(g=>g.id==='02.4'));
}
assert.equal(JSON.stringify(rows),before);
const A=env.window.PFReadAudit,changed=plain(rows);changed[0].classificacaoDespesa.behavior='fixed';const compared=A.compare(rows,changed);assert.equal(compared.summary.changed,1);assert(compared.items.some(f=>f.field==='classificacaoDespesa'));for(const bad of [null,{version:99}]){const corrupt=plain(rows);corrupt[0].classificacaoDespesa=bad;assert(!A.analyze(corrupt,today).issues.some(i=>i.reason.includes('Classificação de despesa inválida')));assert.equal(A.compare(rows,corrupt).invalid.length,1);}
