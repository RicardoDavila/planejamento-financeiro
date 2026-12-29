const fs=require('fs'),vm=require('vm');let h=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
const checks=`
 const api=window.PFPersonalAnalysis,scope={account:'Todas',person:'Todas'};
 await store.change('A',p=>{p.openings=[{...scope,id:'old',date:'2026-01-01',balance:10000},{...scope,id:'current',date:'2026-03-01',balance:45678},{account:'Outra',person:'PF',id:'other',date:'2026-10-01',balance:999999}];return p;});await api.reloadPlanning();
 const frozen=JSON.stringify(await store.read('A')),financial=JSON.stringify(env.transacoes);
 click({paOpen:'cash'});assert(root.innerHTML.includes('Saldo inicial cadastrado: R$'));assert(root.innerHTML.includes('456,78'));assert(root.innerHTML.includes('Data: 01/03/2026'));assert(root.innerHTML.includes('data-pa-opening-id="current"'));assert(!root.innerHTML.includes('Padrão não salvo;'));
 for(const text of ['Saldo no início do período','Receitas recebidas','Total de saídas','Saldo final calculado','Consultar ou editar saldo de abertura','O saldo dos períodos seguintes é calculado automaticamente pelo aplicativo.'])assert(root.innerHTML.includes(text),text);
 const box={open:false,scrollIntoView(){}},date={name:'date',type:'date',value:'',focus(){}},balance={name:'balance',type:'number',value:'',focus(){}},form={dataset:{},elements:[date,balance],closest:()=>box,reset(){date.value='';balance.value=''},querySelector(s){return s.includes('month')?null:s.includes('balance')?balance:date}},query=root.querySelector.bind(root);
 root.querySelector=s=>s==='[data-pa-form="openings"]'?form:query(s);
 click({paFormOpen:'openings',paOpeningId:'current'});assert.equal(form.dataset.editId,'current');assert.equal(date.value,'2026-03-01');assert.equal(balance.value,456.78);assert.equal(JSON.stringify(await store.read('A')),frozen);assert.equal(JSON.stringify(env.transacoes),financial);
 click({},s=>s==='[data-pa-context-close]');assert.equal(JSON.stringify(await store.read('A')),frozen);
 await store.change('A',p=>{p.openings=[];return p});await api.reloadPlanning();click({paOpen:'cash'});const empty=JSON.stringify(await store.read('A'));assert(root.innerHTML.includes('Padrão não salvo; nenhum saldo cadastrado nesta conta/pessoa.'));assert(root.innerHTML.includes('Saldo inicial cadastrado: R$'));assert(!root.innerHTML.includes('data-pa-opening-id='));
 click({paFormOpen:'openings'});assert.equal(balance.value,'0');assert.equal(date.value,'2026-11-29');assert.equal(form.dataset.editId,'');assert.equal(JSON.stringify(await store.read('A')),empty);assert.equal(JSON.stringify(env.transacoes),financial);
 console.log('PASS114 '+(mobile?'mobile':'desktop')+': data/valor e ID existentes, editor preenchido sem gravação, fechamento sem alteração, rótulos e zero somente como padrão não salvo.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
const source=fs.readFileSync(__dirname+'/analise_financeira.js','utf8'),core=fs.readFileSync(__dirname+'/analise_financeira_core.js','utf8'),assert=require('assert/strict');
const e={window:{}};vm.createContext(e);vm.runInContext(core,e);e.C=e.window.PFAnalysisMath;e.filter={account:'Todas',person:'Todas'};e.plan={openings:[{id:'a',account:'Todas',person:'Todas',date:'2026-01-01',balance:10000},{id:'z',account:'Todas',person:'Todas',date:'2026-03-01',balance:0},{id:'other',account:'Outra',person:'PF',date:'2026-04-01',balance:555}]};
vm.runInContext(source.slice(source.indexOf('function cashOpeningRecord('),source.indexOf('function cashCards(')),e);const frozen=JSON.stringify(e.plan);
assert.equal(e.cashOpeningRecord({openRecord:{id:'a'}}).id,'a');assert.equal(e.cashOpeningRecord({openRecord:null}).id,'z');assert.equal(e.cashOpeningRecord({}).balance,0);e.filter={account:'Outra',person:'PF'};assert.equal(e.cashOpeningRecord({}).balance,555);e.filter={account:'Ausente',person:'PF'};assert.equal(e.cashOpeningRecord({}),null);assert.equal(JSON.stringify(e.plan),frozen);
vm.runInNewContext(h+checks,{require,__dirname,console,process,setImmediate});
