const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),env={window:{}};vm.createContext(env);vm.runInContext(read('analise_financeira_core.js'),env);vm.runInContext(read('dashboard_revisao.js'),env);
const C=env.window.PFAnalysisMath, fixture=JSON.parse(read('quadro_02d_base.json')), original=JSON.stringify(fixture);
for(const patch of [{},{person:'PF'},{person:'PJ'},{type:'Receita'},{type:'Despesa'},{search:'ausente'},{from:'2026-12-01',to:'2026-12-05'},{excludeTransfers:false}]){
 const f={...fixture.filter,...patch},m=C.model(fixture.rows,f,fixture.plan,fixture.today,{reserve:1,months:6}),notice=C.contractNotice(m.contracts),method=C.methodology(f,m.contracts);
 assert(!/Realizado confirmado por data efetiva;|Busca:|Média essencial:|Meses completos:|Cobertura atestada:|Reserva do planejamento:|Reserva informada no painel/.test(notice),'Global repeated block removed for every filter');
 assert(!notice.includes('Indicadores externos;'),'Transfer criteria only in methodology');
 assert.equal((method.match(/<summary>/g)||[]).length,1);assert(!/<details[^>]*\bopen(?:\s|=|>)/.test(method),'Methodology closed by default');
 assert(method.includes('Metodologia e leitura dos dados'));assert(method.includes('subtotal inferido'));assert(method.includes(m.contracts.transferMode));
 assert.equal(env.window.PFPersonalReview.methodology(f,m.contracts),method,'Dashboard reuses the shared component');
 if(m.contracts.reserve.conflict)assert(notice.includes('Conciliação pendente'));
 if(!m.contracts.financialComplete)assert(notice.includes('classificação incompleta'));
}
const inferred={...fixture.rows[0],dataPg:'',status:'Recebido',id:'<bad>',descricao:'<script>bad</script>'},info=C.consultation([inferred],fixture.filter,fixture.plan,fixture.today);
assert(C.contractNotice(info).includes('Inferido por status'));assert(!C.contractNotice(info).includes('<script>'));assert(C.contractNotice(info).includes('&lt;script&gt;'));
assert(!C.methodology({...fixture.filter,person:'<script>'},info).includes('<script>'));
assert.equal(JSON.stringify(fixture),original,'Presentation does not mutate financial inputs');
for(const n of ['dashboard_pessoal.js','analise_financeira.js']){const s=read(n);assert(s.includes('search-help'));assert(s.includes('Busca: descrição, Rubrica, Sub-Item, observação, cliente e fonte de receita.'));}
assert(read('analise_financeira.js').includes('C.methodology(filter,m.contracts)'));assert(read('dashboard_pessoal.js').includes('Review.methodology(filter,m.contracts)'));
console.log('PASS retirada: oito filtros de dezembro/2026, metodologia fechada e compartilhada, alertas, busca, escape e imutabilidade.');
