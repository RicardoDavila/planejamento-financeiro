const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync(path.join(__dirname,'test_assistente_clareza.cjs'),'utf8').split('const flush=')[0];
const sandbox={require,__dirname,console,setTimeout,clearTimeout,AbortController,DOMException,URL,URLSearchParams,Intl,Date};vm.createContext(sandbox);vm.runInContext(harness+';factory=setup;',sandbox);const setup=sandbox.factory,flush=()=>new Promise(setImmediate);
(async()=>{for(const app of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const t=setup(app),$=id=>t.nodes.get(id),core=t.ctx.window.PFAssistenteCore,api=t.ctx.window.PFAssistantQueries;
 const row=(date,value,type='Despesa',category='Casa',description='Conta')=>({vencimento:date,valor:value,tipo:type,categoria:category,descricao:description});
 const rows=[row('2025-12-31',9999),row('2026-01-01',100,'Receita'),row('2026-01-15',130),row('2026-10-05',100,'Receita','Renda'),row('2026-10-10',10),row('2026-11-05',200,'Receita','Renda'),row('2026-11-10',20),row('2026-11-15',0.03,'Despesa','Nova','<img src=x onerror=alert(1)>'),row('2026-12-05',300),row('2027-01-01',9999),row('2026-11-01',555,'Investimentos'),row('2026-11-01',-1),row('2026-11-01',NaN),row('',500)];
 const before=JSON.stringify(rows),now=new Date(2026,10,30),ask=q=>core.answer(q,rows,'2026-11',now);
 const languageSource=fs.readFileSync(path.join(__dirname,'idiomas.js'),'utf8').replace('const api={','const api={_node:applyNode,');
 const langWindow={PFAssistantQueries:api,localStorage:{getItem:()=> 'en'}},languageEnv={window:langWindow,document:{readyState:'loading',addEventListener(){}},console};vm.createContext(languageEnv);vm.runInContext(languageSource,languageEnv);
 const language=langWindow.PFI18n,canonicalReply=ask('Simular redução de 15%');
 const parent={dataset:{},parentElement:null,closest:()=>null,hasAttribute:()=>false},node={data:canonicalReply,parentElement:parent};
 language._node(node);assert(node.data.includes('Hypothetical scenario'));assert(node.data.includes('Reference expenses'));assert(!node.data.includes('Despesas de referência'));
 language.setLanguage('es',false);language._node(node);assert(node.data.includes('Escenario hipotético'));assert(node.data.includes('Gastos de referencia'));
 language.setLanguage('pt-BR',false);language._node(node);assert.equal(node.data,canonicalReply);
 assert(language.translate('Casa Privada: atual R$ 20,00; anterior R$ 0,00; diferença R$ 20,00; variação N/D — base anterior zero.','en').includes('Casa Privada: current R$ 20,00'));
 assert(language.translate('Casa Privada: atual R$ 20,00; anterior R$ 0,00; diferença R$ 20,00; variação N/D — base anterior zero.','en').includes('N/A — previous baseline zero'));
 for(const target of ['en','es'])for(const card of api.cards('gemini',true))assert(language.translate(card.question,target).length+22<=300,card.label+' '+target);
 let result=ask('Quais são as cinco maiores despesas?');assert(result.includes('20,00'));assert(result.includes('0,03'));assert(!result.includes('300,00'));assert(result.includes('<img src=x onerror=alert(1)>'));
 result=ask('Mostre as variações por rubrica');assert(result.includes('Rubricas de receitas'));assert(result.includes('Rubricas de despesas'));assert(result.includes('100,00%'));assert(result.includes('N/D — base anterior zero'));assert(result.includes('01/10/2026 – 31/10/2026'));
 result=ask('Quais meses tiveram saldo negativo?');assert(result.includes('2026-01:'));assert(result.includes('2026-12:'));assert(!result.includes('2026-11:'));assert(!result.includes('2025-12:'));assert(result.includes('previsões cadastradas'));
 result=ask('Mostre a evolução anual');assert(result.includes('2026-02: sem registros'));assert(result.includes('saldo previsto'));assert(!result.includes('9.999,00'));
 result=ask('Simule uma redução de 10% nas despesas do período');assert(result.includes('2,00'));assert(result.includes('18,03'));assert(result.includes('181,97'));assert(result.includes('nenhum lançamento'));
 assert(ask('Simular redução de 0%').includes('economia hipotética: R$\u00a00,00'));assert(ask('Simular redução de 100%').includes('novas despesas: R$\u00a00,00'));
 assert(ask('Simular redução de -2%').includes('entre 0% e 100%'));assert(ask('Simular redução de 101%').includes('entre 0% e 100%'));
 assert.equal(ask('Simular redução de 15 por cento'),ask('Simular redução de 15%'));
 assert(core.answer('Simular economia',[],'2026-11',now).includes('Dados insuficientes'));
 assert(core.answer('Mostre a evolução anual',[],'2026-11',now).includes('Dados insuficientes'));
 const range={start:'2026-10-20',end:'2026-11-10'},points=api.series(rows,range,now).points;assert.equal(points.length,2);assert.equal(points[0].summary.atual.quantidade,0);assert.equal(points[1].summary.atual.despesas,2000);assert.equal(points[1].summary.atual.receitas,20000);
 assert.throws(()=>api.series(rows,{start:'2000-01-01',end:'2026-12-31'},now),/dez anos/);
 const leap=api.series([row('2024-02-29',10)],'2024-02',now);assert.equal(leap.points[1].summary.atual.despesas,1000);assert.equal(leap.points[1].end,'2024-02-29');
 assert.equal(JSON.stringify(api.referencePeriod('Mostre a evolução anual','2026-11')),JSON.stringify({start:'2026-01-01',end:'2026-12-31'}));
 assert.equal(api.referencePeriod('Quanto gastei?','2026-11'),'2026-11');assert.equal(api.referencePeriod('Mostre a evolução anual',range),range);
 for(const q of ['What are the five largest expenses?','¿Cuáles son los cinco mayores gastos?','Show annual evolution','Muestra la evolución anual','Simulate a 15% reduction in expenses','Simula una reducción del 15% en los gastos'])assert(api.recognizes(q),q);
 // Every local card prepares exactly one question and never sends. Every query stays local.
 assert.equal(t.chips.length,14);assert.equal(new Set(t.chips.map(b=>b.dataset.q)).size,14);
 for(const b of t.chips){b.onclick();assert.equal($('pfIaQuestion').value,b.dataset.q);assert.equal(t.queries(),0);await t.submit();}
 assert.equal(t.queries(),0);assert.equal(t.nodes.get('pfIaQuickGrid').children.length,14);
 assert(!$('pfIaMessages').querySelector('.ia-welcome'));assert(t.chips.every(b=>b.tagName==='BUTTON'&&b.type==='button'));
 $('pfIaPeriodMode').value='range';$('pfIaPeriodMode').onchange();assert.equal(t.chips[2].dataset.q,'Compare com o período anterior');
 $('pfIaMode').value='gemini';$('pfIaMode').onchange();assert.equal(t.chips.length,8);assert(!$('pfIaAccept').checked);
 assert.equal(new Set(t.chips.map(b=>b.dataset.q)).size,8);assert(t.chips.every(b=>b.dataset.q.length<=300));
 for(const b of t.chips){b.onclick();b.onclick();assert.equal(t.queries(),0);await t.submit();assert.equal(t.queries(),0);}
 $('pfIaAccept').checked=true;$('pfIaAccept').events.change();let finish;t.setQuery(()=>new Promise(resolve=>finish=resolve));
 t.chips[0].onclick();t.submit();t.submit();await flush();assert.equal(t.queries(),1);t.chips[1].onclick();assert.equal(t.queries(),1);finish('OK');await flush();await flush();
 assert.equal(JSON.stringify(rows),before);assert.equal($('pfIaQuickGrid').children.length,8);
 console.log('PASS IA-06.3 '+app+': grade única 14/8, perguntas sem envio, uma requisição, números/centavos, rubricas separadas, anos/intervalos, ausências, cenários, idiomas e dados intactos.');
}})().catch(e=>{console.error(e);process.exitCode=1});
