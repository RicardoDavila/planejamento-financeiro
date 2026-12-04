const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const folder=process.argv[2],source=fs.readFileSync(__dirname+'/reserva_emergencia.js','utf8');
const memory=()=>{const data=new Map();return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}};
function context(html,store=memory()){
 const ctx={window:{parent:{pfdUser:{id:'A'}},pfdAssert(){}},localStorage:store,pfdLocal:store,console,crypto:{randomUUID:()=>Math.random().toString()},protecaoAutenticada:true,CHAVE_ULTIMA_ALTERACAO_LOCAL:'changed',CHAVE_ULTIMA_SINCRONIZACAO:'synced',CHAVE_BANCO_MESTRE:'bank',CHAVE_DATA_ABERTURA:'opening',CHAVE_LIXEIRA:'trash',CHAVE_HISTORICO:'history',DATA_ABERTURA_PROJETO:'2026-01-01',transacoes:[{id:1,tipo:'Receita',valor:200}],normalizarTransacoes:v=>v,getChaveStorageAtual:()=> 'monthly',obterTabelasReferencia:()=>[],obterLixeira:()=>[],obterHistorico:()=>[],pfGuardarCatalogoReferencias(){},agendarSincronizacaoNuvem(){ctx.scheduled=(ctx.scheduled||0)+1},pfIdContaSync:()=>ctx.window.parent.pfdUser.id,pfMesmaVersao:(a,b)=>a===b};
 vm.createContext(ctx);
 vm.runInContext(html.slice(html.indexOf('        function coletarPacoteNuvem()'),html.indexOf('        async function carregarPacoteNuvem()')),ctx);
 // Actual synchronization comparator + confirmed baseline from generated app.
 const a=html.indexOf('        function pfCanonicoSync('),b=html.indexOf('        async function pfConfirmarCopiasIguais',a);
 if(a>=0&&b>a)vm.runInContext(html.slice(a,b),ctx);
 const c=html.indexOf('        function pfSalvarBaseFinanceiraConfirmada('),d=html.indexOf('        function pfDetalheFalhaLoginNuvem(',c);
 if(c>=0&&d>c)vm.runInContext(html.slice(c,d),ctx);
 const m=html.match(/<script id="pf-dashboard-script-reserve">([\s\S]*?)<\/script>/);assert(m,'shared module in generated channel');vm.runInContext(m[1],ctx);return ctx;
}
for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(folder,file),'utf8'),store=memory(),desktop=context(html,store),api=desktop.window.PFEmergencyReserve,ledger=JSON.stringify(desktop.transacoes);
 assert.equal(api.read(),null);api.save(123456,9);assert.equal(api.read().reserve,123456);assert.equal(desktop.scheduled,1);assert.equal(context(html,store).window.PFEmergencyReserve.read().months,9,'reopen');
 const packet=desktop.coletarPacoteNuvem();assert.equal(packet.reserva_emergencia.reserve,123456);assert.equal(JSON.stringify(packet.transacoes),ledger);
 if(typeof desktop.pfSalvarBaseFinanceiraConfirmada==='function'){desktop.pfSalvarBaseFinanceiraConfirmada(packet,'A','v1');store.setItem('synced','v1');assert.equal(desktop.pfLerBaseFinanceiraConfirmada().financeiro.reserva_emergencia.months,9);}else assert.equal(file,'teste-gemini/app.html');
 const phone=context(html);phone.aplicarPacoteNuvem(packet);assert.equal(phone.window.PFEmergencyReserve.read().reserve,123456);if(desktop.pfDadosFinanceirosIguais)assert(desktop.pfDadosFinanceirosIguais(packet,phone.coletarPacoteNuvem()));
 phone.window.PFEmergencyReserve.save(0,12);if(desktop.pfDadosFinanceirosIguais)assert(!desktop.pfDadosFinanceirosIguais(packet,phone.coletarPacoteNuvem()),'reserve changes must not be ignored');desktop.aplicarPacoteNuvem(phone.coletarPacoteNuvem());assert.equal(api.read().reserve,0);assert.equal(api.read().months,12);
 const legacy={...packet};delete legacy.reserva_emergencia;desktop.aplicarPacoteNuvem(legacy);assert.equal(api.read().reserve,0,'old packet without field cannot erase local preference');
 const before=JSON.stringify(desktop.transacoes);assert.throws(()=>desktop.aplicarPacoteNuvem({...packet,reserva_emergencia:{reserve:-1,months:6}}));assert.equal(JSON.stringify(desktop.transacoes),before);
 for(const [amount,months] of [[NaN,6],[-1,6],[1,0],[1,37],[Infinity,6],[1,1.2]])assert.throws(()=>api.save(amount,months));
 api.save(null,7);assert.equal(api.read().reserve,null);assert.equal(api.read().months,7);desktop.window.parent.pfdUser.id='B';assert.equal(api.read(),null);api.save(900,3);desktop.window.parent.pfdUser.id='A';assert.equal(api.read().months,7);
 desktop.protecaoAutenticada=false;assert.throws(()=>api.save(1,6));desktop.protecaoAutenticada=true;desktop.window.pfdAssert=()=>{throw Error('blocked')};assert.throws(()=>api.save(1,6));assert.equal(api.read().months,7);
 assert.equal(JSON.stringify(desktop.transacoes),ledger,'no ledger or balance mutation');console.log('PASS reserva '+file+': persistência, isolamento, PC/celular, zero/vazio, confirmação e conflitos preservados.');
}
// Real Dashboard rendering and form handler, with the shared store.
const nodes={},timers=[];class El{constructor(id=''){this.id=id;this.hidden=false;this.value='';this.classList={contains:()=>false};this.dataset={};this.events={};}set innerHTML(html){this.html=html;for(const m of html.matchAll(/id="([^"]+)"/g))nodes[m[1]]=new El(m[1])}get innerHTML(){return this.html||''}setAttribute(){}before(el){nodes[el.id]=el}append(el){nodes[el.id]=el}addEventListener(t,f){this.events[t]=f}close(){}querySelector(){return null}}
for(const id of ['layout-workspace','painelGerencial','desktop-person'])nodes[id]=new El(id);nodes['desktop-person'].value='PF';
const html=fs.readFileSync(path.join(folder,'index.html'),'utf8'),env=context(html),body=new El();Object.assign(env,{document:{readyState:'complete',body,getElementById:id=>nodes[id],createElement:()=>new El()},matchMedia:()=>({matches:false}),MutationObserver:class{observe(){}},setInterval:fn=>timers.push(fn),obterDataLocalISO:()=> '2026-02-20',FormData:class{constructor(t){this.values=t.values}get(k){return this.values[k]??null}}});
vm.runInContext(fs.readFileSync(__dirname+'/dashboard_revisao.js','utf8'),env);vm.runInContext(fs.readFileSync(__dirname+'/dashboard_pessoal.js','utf8'),env);env.window.PFPersonalDashboard.show(true);
const root=nodes.pfPersonalDashboard,original=JSON.stringify(env.transacoes);root.events.submit({preventDefault(){},target:{id:'pdp-reserve-form',values:{reserve:'1200',months:'6'}}});assert(root.innerHTML.includes('Cobertura não calculada: sem gastos essenciais'));assert(!root.innerHTML.split('data-pdp-metric="Reserva de emergência"')[1].split('</article>')[0].includes('Não informada'));assert(root.innerHTML.includes('1.200,00'));assert.equal(JSON.stringify(env.transacoes),original);
env.transacoes=[{id:2,tipo:'Despesa',valor:200,vencimento:'2026-02-10',status:'Pendente',categoria:'Moradia',tipoPessoa:'PF'}];env.window.PFPersonalDashboard.refresh();assert(root.innerHTML.includes('6 meses cobertos'));assert(root.innerHTML.includes('1.200,00'));assert(root.innerHTML.includes('Média mensal dos gastos essenciais cadastrados'));
root.events.submit({preventDefault(){},target:{id:'pdp-reserve-form',values:{reserve:'0',months:'12'}}});assert(root.innerHTML.includes('0 meses cobertos'));assert.equal(env.window.PFEmergencyReserve.read().reserve,0);
env.transacoes=[];env.window.PFPersonalDashboard.refresh();assert(root.innerHTML.includes('Cobertura não calculada'));assert(!root.innerHTML.includes('NaN'));assert(root.innerHTML.includes('name="months" type="number" min="1" max="36" value="12"'));
console.log('PASS Dashboard real: formulário, indicador sem essenciais, despesas cadastradas pendentes, cobertura/meta e zero.');
