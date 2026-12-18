const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
const checks=`
 const api=window.PFPersonalAnalysis,scope={account:'Todas',person:'Todas'},date='2026-11-01';
 await store.change('A',p=>{p.settings=[{...scope,id:'settings',savingTarget:10,reserveMonths:6,essentialRubrics:[]}];p.openings=[{...scope,id:'opening',date,balance:12345}];p.budgets=[{...scope,id:'budget',month:'2026-11',rubric:'Moradia',limit:10000}];p.snapshots=[{...scope,id:'snapshot',date,assets:20000,liabilities:1000,invested:0,reason:'Fictício'}];p.debts=[{...scope,id:'debt',date,name:'Dívida fictícia',balance:1000,initial:null,installment:0,rate:0,months:1,firstDue:null}];p.quickWins=[{...scope,id:'action',name:'Ação fictícia',monthly:500}];return p;});await api.reloadPlanning();
 const original=JSON.stringify(await store.read('A')),financial=JSON.stringify(env.transacoes),query=root.querySelector.bind(root);
 root.querySelector=selector=>/^#pa-inner-card-planning-/.test(selector)&&root.innerHTML.includes('id="'+selector.slice(1)+'"')?{focus(){},scrollIntoView(){}}:query(selector);
 click({paPeriod:'2026-10'});const filter=JSON.stringify((await api.reportContext()).filter);
 const destinations=[['settings','quality'],['openings','cash'],['budgets','budget'],['snapshots','personal','personal:wealth'],['debts','personal','personal:debts'],['goals','personal','personal:goals'],['quickWins','investments','investments:investment-quick']];
 function check(kind,section,inner){assert.deepEqual(panels(),[section]);assert.equal((root.innerHTML.match(/data-pa-context-kind=/g)||[]).length,1);const start=root.innerHTML.indexOf('data-pa-context-kind="'+kind+'"');assert(start>=0);assert(root.innerHTML.indexOf('data-pa-form="'+kind+'"')>start,'Ficha no destino, não no corpo central');for(const key of destinations.map(x=>x[0]))assert.equal((root.innerHTML.match(new RegExp('data-pa-form="'+key+'"','g'))||[]).length,1,'Formulário único '+key);if(inner)assert(root.innerHTML.includes('data-pa-inner-panel="'+inner+'" role="region"'));}
 for(const [kind,section,inner]of destinations){click({paFormOpen:kind});check(kind,section,inner);assert.equal(JSON.stringify((await api.reportContext()).filter),filter);click({},s=>s==='[data-pa-context-close]');assert.deepEqual(panels(),[section]);assert(!root.innerHTML.includes('data-pa-context-kind='));assert.equal(JSON.stringify(await store.read('A')),original);}
 // O acesso antigo agora leva aos mesmos destinos, sem outra ficha ou outra store.
 for(const [kind,section,inner]of destinations){click({paOpen:'planning'});click({paInnerArea:'planning',paInner:kind});check(kind,section,inner);}
 assert.equal(JSON.stringify(await store.read('A')),original);assert.equal(JSON.stringify(env.transacoes),financial);env.protecaoAutenticada=false;timers[0]();assert(root.hidden);assert(!root.innerHTML.includes('Ação fictícia'));
 console.log('PASS fichas '+(mobile?'mobile':'desktop')+': sete destinos, atalhos antigos, sete formulários únicos, filtros, dados/revisão/histórico e banco preservados; bloqueio limpa campos.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+checks,{require,__dirname,console,process,setImmediate});
