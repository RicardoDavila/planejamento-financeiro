const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
harness=harness.replace('async function run(mobile){','async function run(mobile){ const docClicks=[];').replace('addEventListener(){}','addEventListener(k,f){if(k===\'click\')docClicks.push(f);}');
harness=harness.replace("if(mobile)nodes.pfAnalysisMobile.onclick();else window.PFPersonalAnalysis.show();","window.PFPersonalAnalysis.showSynchronization();");
const checks=`
 const api=window.PFPersonalAnalysis;let financialCalls=0;env.sincronizarAgoraNuvem=()=>financialCalls++;
 const unchanged=JSON.stringify(await store.read('A'));let navigationFocus=0;const rootQuery=root.querySelector.bind(root);root.querySelector=s=>s==='#pa-inner-content-personal-manage'?{focus(){navigationFocus++},scrollIntoView(){}}:rootQuery(s);
 api.showSynchronization();assert.equal(navigationFocus,1);timers[0]();assert.equal(navigationFocus,1,'Rotina estável não rouba o foco novamente');
 assert.deepEqual(panels(),['personal']);
 assert(root.innerHTML.includes('data-pa-inner-panel="personal:manage" role="region" aria-label="Gestão do planejamento" tabindex="-1">'));
 for(const selector of ['data-planning-cloud','data-reserve-cloud','data-classification-cloud'])assert.equal((root.innerHTML.match(new RegExp(selector+'[ >]','g'))||[]).length,1,selector+' deve ter uma única instância');
 assert(root.innerHTML.includes('<details class="pa-card"><summary>Reserva, classificações e recuperação</summary>'));
 for(const control of ['data-pa-export','data-pa-restore','data-reserve-backups','data-reserve-restore','data-classification-backups','data-classification-restore','data-planning-resolve="push" hidden','data-reserve-resolve="pull" hidden'])assert(root.innerHTML.includes(control),control);
 assert.equal(financialCalls,0,'Abrir a central não sincroniza dados');
 click({},s=>s==='[data-pa-finance-sync]');assert.equal(financialCalls,1,'Ação explícita chama o gravador financeiro original uma vez');
 api.showAnalysis();let cloudClosed=0;env.fecharConfiguracaoNuvem=()=>cloudClosed++;let prevented=0,stopped=0;const event={target:{closest:s=>s==='button[onclick*="sincronizarAgoraNuvem("]'?{}:null},preventDefault(){prevented++},stopImmediatePropagation(){stopped++}};
 for(const listener of docClicks)listener(event);
 assert.equal(cloudClosed,1);assert.equal(prevented,1);assert.equal(stopped,1);assert.deepEqual(panels(),['personal']);assert.equal(financialCalls,1,'Atalho antigo abre a central, sem envio implícito');
 assert.equal(JSON.stringify(await store.read('A')),unchanged);assert.equal(JSON.stringify(env.transacoes),before);
 env.protecaoAutenticada=false;timers[0]();api.showSynchronization();assert(root.hidden);assert(!root.innerHTML.includes('Meta'));
 console.log('PASS central '+(mobile?'mobile':'desktop')+': atalho abre gestão sem gravação, confirmações separadas, cópias/decisões preservadas, detalhes fechados, bloqueio e fontes intactas.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+checks,{require,__dirname,console,process,setImmediate});
