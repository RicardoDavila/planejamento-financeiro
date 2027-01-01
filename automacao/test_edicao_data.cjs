const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),html=fs.readFileSync(__dirname+'/../index.html','utf8');
const extract=(from,to)=>html.slice(html.indexOf(from),html.indexOf(to,html.indexOf(from)+from.length));
function fixture(frame=false){let owner='cloud-A',serial=0;const metrics={sync:0,render:0},values=new Map(),events={};let fail=null;
 class Storage{getItem(k){return values.get(String(k))??null;}setItem(k,v){if(fail===k){fail=null;throw Error('quota de teste');}values.set(String(k),String(v));}removeItem(k){values.delete(String(k));}}
 const storage=new Storage(),rows=[{id:1,tipo:'Receita',valor:123.45,vencimento:'2026-12-15',dataPg:'',status:'Não Recebido',categoria:'Receita',subItem:'X',observacao:'Preservar',tipoPessoa:'PJ',conta:'Conta fictícia',meta:{futuro:[1,2]}},{id:2,tipo:'Despesa',valor:10,vencimento:'2026-12-09',dataPg:'',status:'Vencido',categoria:'Casa',observacao:'Despesa',idStatus:'STA:Vencido'}];
 const env={console,JSON,Date,Map,Set,structuredClone,localStorage:storage,transacoes:structuredClone(rows),CHAVE_BANCO_MESTRE:'master',CHAVE_ULTIMA_ALTERACAO_LOCAL:'timestamp',CHAVE_HISTORICO:'history',crypto:{randomUUID:()=>String(++serial)},protecaoAutenticada:true,document:{readyState:'loading',body:{classList:{contains:()=>false}},addEventListener:(name,fn)=>{(events[name]??=[]).push(fn);}},obterDataLocalISO:()=> '2026-12-10',getChaveStorageAtual:()=> 'month',normalizarTransacoes:structuredClone,corrigirCamposLancamento(){},gerarIdTexto:(a,b)=>a+':'+b,corrigirOrtografiaLancamento:v=>v,confirm:()=>true,popularSelectsDinamicos(){},renderTable(){metrics.render++;},verificarContasVencendoHoje(){},agendarSincronizacaoNuvem(){metrics.sync++;}};
 env.window=env;env.parent=env;env.PFPersonalAnalysis={authenticatedOwner:()=>owner};env.obterHistorico=()=>JSON.parse((frame?env.pfdLocal:storage).getItem('history')||'[]');
 if(frame){const prefix='cloud-A:';env.pfdAssert=()=>{if(owner!=='cloud-A')throw Error('Sessão alterada');return owner;};env.pfdLocal={getItem:k=>{env.pfdAssert();return storage.getItem(prefix+k);},setItem:(k,v)=>{env.pfdAssert();storage.setItem(prefix+k,v);},removeItem:k=>{env.pfdAssert();storage.removeItem(prefix+k);}};}
 const current=frame?env.pfdLocal:storage;current.setItem('master',JSON.stringify(env.transacoes));current.setItem('month',JSON.stringify(env.transacoes));current.setItem('pf_alteracao_token','original');current.setItem('timestamp','original');
 vm.createContext(env);vm.runInContext(read('analise_financeira_core.js'),env);
 const sources=[extract('function normalizarTransacoes(', '// O banco mestre é a fonte principal'),extract('function atualizarCampoInline(', 'function escaparHtmlMobile('),extract('function atualizarStatusDespesasAutomaticamente(', '// Aplica a regra ao banco'),extract('function salvarLocalStorage(', 'function sincronizarRecarregarDados('),extract('function registrarHistorico(', 'function obterLixeira(')];
 for(let code of sources){if(frame)code=code.replaceAll('localStorage','pfdLocal');vm.runInContext(code,env);}
 env.transacoes=env.normalizarTransacoes(env.transacoes);current.setItem('master',JSON.stringify(env.transacoes));current.setItem('month',JSON.stringify(env.transacoes));
 vm.runInContext(frame?read('edicao_data_pagamento.js').replaceAll('localStorage','pfdLocal'):read('edicao_data_pagamento.js'),env);
 return {env,events,Q:env.PFQuickDate,metrics,values,current,fail:k=>{fail=frame?'cloud-A:'+k:k;},owner:id=>{owner=id;}};
}
(async()=>{
 for(const frame of [false,true]){
  const {env,Q,current}=fixture(frame),d=Q.begin(2),snapshot=current.getItem('master');
  const copy=JSON.parse(snapshot);
  env.pfIdContaSync=()=>d.owner;env.pfValidarLeituraSync=()=>{};
  env.carregarPacoteNuvem=async()=>({payload:{transacoes:copy}});
  assert.match(await Q.inspectDate(d),/sem data de pagamento/);
  const paid=copy.find(t=>t.id===2);paid.status='Pago';paid.dataPg='2026-12-10';
  assert.match(await Q.inspectDate(d),/Na nuvem: 10.12.2026/);
  assert.equal(current.getItem('master'),snapshot);
  env.pfIdContaSync=()=>'other';await assert.rejects(Q.inspectDate(d),/conta/);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
for(const frame of [false,true]){
 const {env,Q,metrics,current}=fixture(frame),before=structuredClone(env.transacoes[0]);assert.equal(Q.parse('29/02/2024'),'2024-02-29');for(const date of ['29/02/2025','31/04/2026','20/13/2026','2026-02-31'])assert.throws(()=>Q.parse(date));
 const d=Q.begin('1');assert.equal(current.getItem('pf_alteracao_token'),'original');assert.equal(JSON.stringify(env.transacoes[0]),JSON.stringify(before));const result=Q.save(d,'10/12/2026');assert(result.changed);assert.equal(env.transacoes[0].status,'Recebido');assert.equal(env.transacoes[0].id,1);for(const k of Object.keys(before))if(!['dataPg','status','idStatus'].includes(k))assert.deepEqual(env.transacoes[0][k],before[k]);assert.equal(metrics.sync,0);assert.equal(metrics.render,0);assert.equal(JSON.parse(current.getItem('master'))[0].dataPg,'2026-12-10');const history=JSON.parse(current.getItem('history'));assert.equal(history.length,1);assert.equal(JSON.parse(history[0].detalhes).antes.dataPg,'');assert.equal(JSON.parse(history[0].detalhes).depois.status,'Recebido');Q.flush(result);assert.equal(metrics.sync,1);assert.equal(metrics.render,1);assert.throws(()=>Q.save(d,'11/12/2026'));
 const same=Q.save(Q.begin(1),'10/12/2026');assert(!same.changed);assert.equal(JSON.parse(current.getItem('history')).length,1);
 env.confirm=()=>false;const declined=Q.save(Q.begin(1),'');assert(declined.canceled);assert.equal(env.transacoes[0].dataPg,'2026-12-10');env.confirm=()=>true;Q.flush(Q.save(Q.begin(1),''));assert.equal(env.transacoes[0].status,'Não Recebido');
 Q.flush(Q.save(Q.begin(2),'2026-12-10'));assert.equal(env.transacoes[1].status,'Pago');Q.flush(Q.save(Q.begin(2),''));assert.equal(env.transacoes[1].status,'Vencido');
 env.confirm=()=>false;assert(Q.save(Q.begin(1),'2026-12-20').canceled);env.confirm=()=>true;Q.flush(Q.save(Q.begin(1),'2026-12-20'));assert.equal(env.PFAnalysisMath.settlement(env.transacoes[0],'2026-12-10'),'future');
 const changed=Q.begin(2);env.transacoes[1].observacao='Outra aba';assert.throws(()=>Q.save(changed,'2026-12-08'));assert.equal(env.transacoes[1].observacao,'Outra aba');
 const stale=Q.begin(2);current.setItem('pf_alteracao_token','external');assert.throws(()=>Q.save(stale,'2026-12-08'));
 env.transacoes[1].valorPago=5;assert.throws(()=>Q.begin(2));delete env.transacoes[1].valorPago;env.transacoes.push({...env.transacoes[1]});assert.throws(()=>Q.begin(2));env.transacoes.pop();
 env.protecaoAutenticada=false;assert.throws(()=>Q.begin(1));
}
for(const key of ['master','month','timestamp','pf_alteracao_token','history'])for(const frame of [false,true]){
 const {env,Q,values,current,metrics,fail}=fixture(frame),before=JSON.stringify(env.transacoes),persisted=JSON.stringify([...values]);fail(key);assert.throws(()=>Q.save(Q.begin(1),'10/12/2026'));assert.equal(JSON.stringify(env.transacoes),before,key);assert.equal(JSON.stringify([...values]),persisted,key);assert.equal(metrics.sync,0);assert.equal(metrics.render,0);assert.equal(current.getItem('pf_alteracao_token'),'original');
}
{
 const {env,Q,owner,current}=fixture(),d=Q.begin(1);owner('cloud-B');assert.throws(()=>Q.save(d,'10/12/2026'));assert.equal(current.getItem('pf_alteracao_token'),'original');
}
console.log('PASS 03-A: atualizador/persistência/histórico reais; nuvem/local e namespace de iframe, datas, confirmação, status, metadados, conflito, parcial, privacidade, 10 falhas de armazenamento com recuperação e sincronização somente após commit.');

// Campo sempre visível: o foco não substitui o input nem exige botão Editar.
for(const frame of [false,true]){
 const {env,events,current}=fixture(frame),nodes={},cell={dataset:{pfPayCell:'1'},isConnected:true,fields:null,html:''},body={querySelectorAll:()=>[cell]},wrapper={before:el=>{nodes[el.id]=el;}};
 function input(value){return {value,dataset:{pfPayId:'1'},validity:{badInput:false},closest:s=>s==='input[data-pf-pay-id]'||s==='[data-pf-pay-cell]'?s==='[data-pf-pay-cell]'?cell:this:null,blur(){}};}
 Object.defineProperty(cell,'innerHTML',{get(){return this.html;},set(v){this.html=v;const m=v.match(/value="([^"]*)"/);this.fields={input:input(m?.[1]||'')};this.fields.input.closest=s=>s==='input[data-pf-pay-id]'?this.fields.input:s==='[data-pf-pay-cell]'?cell:null;}});
 cell.closest=s=>s==='#tabelaCorpo'?body:null;cell.querySelector=s=>s==='[data-pay-error]'?cell.fields.error:s==='input'?cell.fields.input:null;cell.insertAdjacentHTML=(where,v)=>{assert.equal(where,'beforeend');cell.html+=v;cell.fields.error={textContent:''};};
 nodes.tabelaCorpo=body;nodes.tabelaLancamentosWrapper=wrapper;env.document.getElementById=id=>nodes[id];env.document.createElement=()=>({textContent:'',setAttribute(){}});env.addEventListener=(n,f)=>{(events[n]??=[]).push(f);};env.MutationObserver=class{observe(){}};
 for(const fn of events.DOMContentLoaded)fn();assert(cell.innerHTML.includes('<input type="date"'));assert(!cell.innerHTML.includes('Editar data'));const original=current.getItem('master');
 const focus=()=>{const field=cell.fields.input;for(const fn of events.focusin)fn({target:field});assert.strictEqual(cell.fields.input,field,'foco não pode trocar o campo que está sendo digitado');return field;};
 const click=name=>{const b={hasAttribute:n=>n===name,closest:s=>s==='.pf-pay-editor'?cell:null};for(const fn of events.click)fn({target:{closest:s=>s==='button'?b:null}});};
 let field=focus();field.value='2026-12-09';assert.equal(current.getItem('master'),original);assert.equal((events.change||[]).length,0);assert.equal((events.blur||[]).length,0);
 click('data-pay-today');assert.equal(field.value,'2026-12-10');assert.equal(current.getItem('master'),original);click('data-pay-cancel');assert.equal(cell.fields.input.value,'');assert.equal(current.getItem('master'),original);
 field=focus();field.validity.badInput=true;field.value='';click('data-pay-save');assert(cell.fields.error.textContent.includes('data real'));assert.equal(current.getItem('master'),original);
 for(const fn of events.keydown)fn({target:field,key:'Escape',preventDefault(){}});assert.equal(current.getItem('master'),original);
 field=focus();field.value='2026-12-10';for(const fn of events.keydown)fn({target:field,key:'Enter',preventDefault(){}});assert.equal(JSON.parse(current.getItem('master'))[0].dataPg,'2026-12-10');assert.equal(cell.fields.input.value,'2026-12-10');assert(!cell.innerHTML.includes('pf-pay-editor'));
 field=focus();field.value='2026-12-20';assert(cell.innerHTML.includes('pf-pay-print'));assert(cell.innerHTML.includes('10/12/2026'));assert.equal(JSON.parse(current.getItem('master'))[0].dataPg,'2026-12-10');click('data-pay-cancel');assert.equal(cell.fields.input.value,'2026-12-10');
}
console.log('PASS campo direto: input nativo sempre visível, foco preserva o mesmo campo, digitação/calendário/Hoje sem gravação, Enter/Salvar explícitos, vazio e incompleto distintos, Cancelar/Esc e data salva na impressão.');
