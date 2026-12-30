const fs=require('fs'),vm=require('vm');let h=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
h=h.replace(" vm.runInContext(fs.readFileSync(path.join(__dirname,'analise_financeira.js'),'utf8'),env);", " env.FormData=class{constructor(f){this.v=f.values||{}}get(k){return this.v[k]??null}has(k){return Object.hasOwn(this.v,k)}*[Symbol.iterator](){yield*Object.entries(this.v)}};vm.runInContext(fs.readFileSync(path.join(__dirname,'analise_financeira.js'),'utf8'),env);");
h=h.replace('({dataset,matches})','({dataset,matches,setAttribute(){}})');
const checks=`
 const api=window.PFPersonalAnalysis,ledger=JSON.stringify(env.transacoes),record=JSON.stringify(await store.read('A'));
 click({paOpen:'cash'});let html=root.innerHTML;
 assert(html.includes('<form id="pa-filter-form">'));assert(html.includes('<div id="pa-filter-extra" hidden>'));
 assert.equal((html.match(/name="from"/g)||[]).length,1);assert.equal((html.match(/name="to"/g)||[]).length,1);
 assert(html.indexOf('name="to"')<html.indexOf('id="pa-filter-extra"'));assert(html.includes('<details data-pa-cash-options>'));
 for(const t of ['Agrupar por','Exibição do saldo','Saldo no início do período','Resultado do período','Saldo final calculado','Recebimentos atrasados','Saldo inicial não confirmado'])assert(html.includes(t),t);
 for(const value of ['daily','weekly','monthly','quarterly','semiannual','annual'])assert(html.includes('value="'+value+'"'));
 for(const value of ['daily','weekly','monthly']){root.events.change({target:{id:'pa-granularity',value}});assert.equal((await api.reportContext()).filter.granularity,value);}
 root.events.submit({preventDefault(){},target:{id:'pa-filter-form',values:{from:'2026-11-03',to:'2026-11-20',account:'Todas',person:'Todas',type:'Despesa',rubric:'',subItem:'',status:'',search:'',min:'',max:'',basis:'realizado',excludeTransfers:'on'}}});
 let c=await api.reportContext();assert.equal(c.filter.from,'2026-11-03');assert.equal(c.filter.to,'2026-11-20');assert.equal(c.filter.type,'Despesa');assert.equal(window.PFAnalysisMath.model(c.rows,c.filter,c.plan,c.today).current.expense,10000);
 click({paOpen:'summary'});assert(root.innerHTML.includes('<form id="pa-filter-form" hidden>'));assert(!root.innerHTML.includes('id="pa-filter-extra"'));click({paOpen:'cash'});assert.equal((await api.reportContext()).filter.type,'Despesa');
 const snapshot=JSON.stringify(c.filter);
 env.transacoes.push({id:3,tipo:'Despesa',valor:75,vencimento:'2026-11-18',status:'Pendente',tipoPessoa:'PF',categoria:'Conta em aberto'});
 click({paOpen:'cash'});
 const pay=root.innerHTML.match(/data-pa-pick="([0-9]+)"[^>]*aria-label="Ver contas · Contas a pagar no período"/);
 assert(pay);click({paPick:pay[1]});
 assert(root.innerHTML.includes('pa-detail'));assert(root.innerHTML.includes('Conta em aberto'));
 click({},s=>s==='[data-pa-close-detail]');
 assert.equal(JSON.stringify((await api.reportContext()).filter),snapshot);
 env.transacoes.pop();
 const extra={hidden:true},form={hidden:false,querySelector:s=>s==='#pa-filter-extra'?extra:null};nodes['pa-filter-form']=form;
 click({},s=>s==='[data-pa-advanced]');assert.equal(extra.hidden,false);assert.equal(form.hidden,false);click({},s=>s==='[data-pa-advanced]');assert.equal(extra.hidden,true);assert.equal(form.hidden,false);
 const options={open:true};root.querySelector=s=>s==='[data-pa-cash-options]'?options:null;root.events.change({target:{id:'pa-flow-type',value:'linhas'}});assert.equal(options.open,true);root.events.change({target:{id:'pa-line-mode',value:'cash'}});assert.equal((await api.reportContext()).filter.lineMode,'cash');
 assert.equal(JSON.stringify(env.transacoes),ledger);assert.equal(JSON.stringify(await store.read('A')),record);
 console.log('PASS16B '+(mobile?'mobile':'desktop')+': período único, filtros preservados ao navegar/aplicar/agrupar, avançado sem ocultar datas, opções preservadas e consulta sem escrita.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(h+checks,{require,__dirname,console,process,setImmediate});
