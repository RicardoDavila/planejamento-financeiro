const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
harness=harness.replace("if(s==='header.bar')","if(s.startsWith('#pa-inner-card-'))return this.innerHTML.includes('id=\"'+s.slice(1)+'\"')?{focus(){},scrollIntoView(){}}:null;if(s==='header.bar')");
const checks=`
 const api=window.PFPersonalAnalysis,original=JSON.stringify(await store.read('A')),ledgerBefore=JSON.stringify(env.transacoes),filterBefore=JSON.stringify((await api.reportContext()).filter);
 click({paOpen:'investments'});click({paInnerArea:'investments',paInner:'investment-quick'});
 assert.equal((root.innerHTML.match(/data-pa-inner-area="economy"/g)||[]).length,5);
 assert(!root.innerHTML.includes('id="pa-quick-savings-form"'));assert(!root.innerHTML.includes('name="quick0"'));
 for(const key of ['summary','spending','comparison','simulation','suggestions']){click({paInnerArea:'economy',paInner:key});assert(root.innerHTML.includes('data-pa-inner-panel="economy:'+key+'" role="region"'));assert(root.innerHTML.includes('aria-controls="pa-inner-content-economy-'+key+'" aria-expanded="true"'));assert.equal(JSON.stringify((await api.reportContext()).filter),filterBefore);}
 click({paEconomyRubric:'0'});assert(root.innerHTML.includes('id="pa-economy-detail"'));assert.equal(JSON.stringify((await api.reportContext()).filter),filterBefore);click({},s=>s==='[data-pa-economy-close]');assert(!root.innerHTML.includes('id="pa-economy-detail"'));
 root.events.input({target:{id:'pa-economy-percent',value:'30'}});click({paInnerArea:'economy',paInner:'summary'});assert(root.innerHTML.includes('value="30" aria-label="Redução hipotética de despesas variáveis"'));assert(root.innerHTML.includes('30,00%'));
 assert.equal((root.innerHTML.match(/id="pa-scenario-form"/g)||[]).length,1);assert.equal((root.innerHTML.match(/data-pa-form="quickWins"/g)||[]).length,1);assert.equal(JSON.stringify(await store.read('A')),original);assert.equal(JSON.stringify(env.transacoes),ledgerBefore);
 const stable=root.innerHTML;timers[0]();assert.equal(root.innerHTML,stable);env.protecaoAutenticada=false;timers[0]();assert(root.hidden);assert.equal(root.innerHTML,'');
 console.log('PASS Economia UI '+(mobile?'mobile':'desktop')+': cinco cards, três campos retirados, drilldown/filtros, percentual, cenários e store intactos, privacidade.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+checks,{require,__dirname,console,process,setImmediate});
for(const language of ['en','es']){const w={localStorage:{getItem:()=>language}},ctx={window:w,document:{readyState:'loading',addEventListener(){}},console};vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/idiomas.js','utf8'),ctx);for(const label of ['Resumo das despesas','Onde estou gastando mais?','Comparação com o período anterior','Quanto posso economizar?','Sugestões para economizar','Base variável elegível','Despesas variáveis após redução'])assertTranslated(w,label);}
function assertTranslated(w,label){if(w.PFI18n.translate(label)===label)throw Error('Tradução ausente: '+label);}
