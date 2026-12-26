const fs=require('fs'),vm=require('vm');let harness=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
const checks=`
 const api=window.PFPersonalAnalysis,ledger=JSON.stringify(env.transacoes),intervals=timers.length;
 const set=async(current)=>{await store.change('A',p=>{p.goals=[{id:'r',name:'Reserva <teste>',account:'Todas',person:'Todas',date:'2026-11-01',kind:'reserve',current,target:1500000,deadline:'2027-12-01'}];return p;});await api.reloadPlanning();api.refresh();};
 api.showInvestments({source:'analysis'});click({paInnerArea:'investments',paInner:'investment-scenario'});click({paInnerArea:'accumulation',paInner:'reserve'});
 await set(350000);assert(root.innerHTML.includes('Saldo consolidado oficial'));assert(root.innerHTML.includes('3.500,00'));assert(root.innerHTML.includes('11.500,00'));assert(root.innerHTML.includes('Reserva &lt;teste&gt;'));assert(root.innerHTML.includes('Sem movimentos datados'));assert(root.innerHTML.includes('Reserva inicial separada'));assert(root.innerHTML.includes('Retiradas realizadas'));assert(!root.innerHTML.includes('data-reserve-movement'));
 await set(2000000);assert(root.innerHTML.includes('value="100"'));assert(root.innerHTML.includes('Excedente acima da meta'));assert(root.innerHTML.includes('5.000,00'));
 await set(400000);assert(root.innerHTML.includes('4.000,00'));await set(350000);assert(root.innerHTML.includes('3.500,00'));const position=JSON.stringify(await store.read('A'));api.refresh();api.refresh();assert.equal(JSON.stringify(await store.read('A')),position);assert.equal(timers.length,intervals);assert.equal(JSON.stringify(env.transacoes),ledger);
 await store.change('A',p=>{p.goals=[];return p;});await api.reloadPlanning();api.refresh();assert(root.innerHTML.includes('Cadastre ou selecione a reserva no planejamento'));assert(!root.innerHTML.includes('Reserva &lt;teste&gt;'));
 console.log('PASS reserva '+(mobile?'mobile':'desktop')+': atualização pela fonte persistida, excedente/barra, ausência, escape, sem gravação pela análise nem novo timer.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+checks,{require,__dirname,console,process,setImmediate});
