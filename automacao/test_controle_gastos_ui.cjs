const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
harness=harness.replace("if(s==='header.bar')","if(s.startsWith('#pa-inner-card-'))return this.innerHTML.includes('id=\"'+s.slice(1)+'\"')?{focus(){},scrollIntoView(){}}:null;if(s==='header.bar')");
const checks=`
 const api=window.PFPersonalAnalysis,original=JSON.stringify(await store.read('A')),financial=JSON.stringify(env.transacoes),filter=JSON.stringify((await api.reportContext()).filter);
 click({paOpen:'budget'});assert.deepEqual(panels(),['budget']);assert(root.innerHTML.includes('Controle dos Meus Gastos'));assert.equal((root.innerHTML.match(/data-pa-inner-area="budget"/g)||[]).length,6);
 const visible=()=>[...root.innerHTML.matchAll(/data-pa-inner-panel="budget:([^\"]+)" role="region"[^>]*>/g)].filter(m=>!m[0].includes(' hidden')).map(m=>m[1]);assert.deepEqual(visible(),[]);
 for(const key of ['summary','comparison','categories','adjust','tips','pending']){click({paInnerArea:'budget',paInner:key});assert.deepEqual(visible(),[key]);assert(root.innerHTML.includes('aria-controls="pa-inner-content-budget-'+key+'" aria-expanded="true"'));if(key==='adjust'){assert.equal((root.innerHTML.match(/data-pa-form="budgets"/g)||[]).length,1);assert(root.innerHTML.includes('data-pa-context-kind="budgets"'));}if(key==='comparison')assert(root.innerHTML.includes('Gasto realizado não é limite de orçamento'));assert.equal(JSON.stringify(await store.read('A')),original);assert.equal(JSON.stringify(env.transacoes),financial);assert.equal(JSON.stringify((await api.reportContext()).filter),filter);click({paInnerClose:'budget'});assert.deepEqual(visible(),[]);}
 click({paFormOpen:'budgets'});assert.deepEqual(panels(),['budget']);assert.deepEqual(visible(),['adjust']);assert.equal((root.innerHTML.match(/data-pa-form="budgets"/g)||[]).length,1);click({},s=>s==='[data-pa-context-close]');
 assert.equal(JSON.stringify(await store.read('A')),original);assert.equal(JSON.stringify(env.transacoes),financial);const stable=root.innerHTML;timers[0]();assert.equal(root.innerHTML,stable);env.protecaoAutenticada=false;timers[0]();assert(root.hidden);assert.equal(root.innerHTML,'');
 console.log('PASS Controle layout '+(mobile?'mobile':'desktop')+': seis cards, um painel por vez, retornos, formulário central único, filtros/dados/revisão intactos, estabilidade e bloqueio.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+checks,{require,__dirname,console,process,setImmediate});
