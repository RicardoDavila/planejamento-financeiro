const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync(path.join(__dirname,'test_assistente_clareza.cjs'),'utf8').split('const flush=')[0];
const sandbox={require,__dirname,console,setTimeout,clearTimeout,AbortController,DOMException,URL,URLSearchParams,Intl,Date};vm.createContext(sandbox);vm.runInContext(harness+';factory=setup;',sandbox);const setup=sandbox.factory,flush=()=>new Promise(setImmediate);
(async()=>{for(const app of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const t=setup(app),$=id=>t.nodes.get(id),api=t.ctx.window.PFAssistantResponses,core=t.ctx.window.PFAssistenteCore,before=JSON.stringify(t.rows),submit=async()=>{t.submit();await flush();await flush();};
 const model=api.model(core,{rows:t.rows,month:'2026-11',question:'Resumo'});assert.equal(model.income,10000);assert.equal(model.expense,5000);assert.equal(model.balance,5000);assert.equal(model.received,10000);assert.equal(model.paid,5000);assert.equal(model.commitment,50);assert.equal(model.categories[0].share,100);
 const missing=api.model(core,{rows:[],month:'2026-11',question:'Resumo'});assert.equal(missing.commitment,null);assert(missing.notices[0].includes('Dados insuficientes'));
 const annual=api.model(core,{rows:t.rows,month:'2026-11',question:'Mostre a evolução anual'});assert.equal(annual.expense,6000);assert.equal(annual.period,'01/01/2026 – 31/12/2026');
 $('pfIaQuestion').value='Quanto gastei?';await submit();const article=$('pfIaMessages').children.at(-1);assert(article.find(n=>n.className==='ia-answer-kpis'));assert(article.find(n=>n.className==='ia-answer-categories'));assert(article.textContent.includes('50,00%'));
 const actions=article.find(n=>n.className==='ia-answer-actions');let clipboard;t.ctx.window.navigator={clipboard:{writeText:async value=>{clipboard=value;}}};await actions.children[0].onclick();assert(clipboard.includes('Receitas previstas'));assert(clipboard.includes('R$'));assert(article.textContent.includes('Resposta copiada'));
 // Report only uses escaped snapshots and native print, never HTML from provider/user values.
 let printed='',printedCount=0,closed=false;t.ctx.window.open=()=>({document:{open(){},write:s=>printed=s,close(){}},focus(){},print(){printedCount++;},close(){closed=true;}});
 actions.children[1].onclick();assert.equal(printedCount,1);assert(printed.startsWith('<!doctype html>'));assert(printed.includes('size:A4'));assert(printed.includes('Receitas previstas'));
 const hostile={model:{...model,categories:[{name:'<script>evil()</script>',value:100,share:1}]},answer:'<img src=x onerror=alert(1)> & <script>evil()</script>',question:'</p><script>evil()</script>',by:'Gemini'};
 const safe=api.printable(hostile,core);assert(!safe.includes('<script>'));assert(!safe.includes('<img'));assert(safe.includes('&lt;script&gt;'));assert(safe.includes('&amp;'));
 const langEnv={window:{localStorage:{getItem:()=> 'en'}},document:{readyState:'loading',addEventListener(){}},console};vm.createContext(langEnv);vm.runInContext(fs.readFileSync(path.join(__dirname,'idiomas.js'),'utf8'),langEnv);t.ctx.window.PFI18n=langEnv.window.PFI18n;
 const english=api.printable({...hostile,model:{...model,categories:[{name:'Receitas',value:100,share:1}]}},core);assert(english.includes('Planned expenses'));assert(english.includes('Received income'));assert(english.includes('<th>Receitas</th>'));
 delete t.ctx.window.PFI18n;
 $('pfIaClear').onclick();assert(closed);clipboard='unchanged';await actions.children[0].onclick();assert.equal(clipboard,'unchanged');
 // Clipboard failure offers a selectable plain-text fallback, not a false success.
 $('pfIaQuestion').value='Resumo';await submit();let reply=$('pfIaMessages').children.at(-1),buttons=reply.find(n=>n.className==='ia-answer-actions').children;t.ctx.window.navigator={};await buttons[0].onclick();assert(reply.find(n=>n.className==='ia-answer-copy'));assert(reply.textContent.includes('Não foi possível copiar automaticamente'));
 t.ctx.window.open=()=>null;buttons[1].onclick();assert(reply.textContent.includes('Permita a janela'));
 $('pfIaMode').value='gemini';$('pfIaMode').onchange();const authorize=()=>{$('pfIaAccept').checked=true;$('pfIaAccept').events.change();};authorize();
 let finish;t.setQuery(()=>new Promise(resolve=>finish=resolve));$('pfIaQuestion').value='Resumo';t.submit();t.submit();await flush();assert.equal(t.queries(),1);assert.equal($('pfIaMessages')['aria-busy'],'true');finish('Interpretação <script> não executável');await flush();await flush();assert.equal($('pfIaMessages')['aria-busy'],'false');assert($('pfIaUsage').textContent.includes('1. Cota diária'));
 reply=$('pfIaMessages').children.at(-1);assert(reply.find(n=>n.className==='ia-answer-kpis'));assert(reply.textContent.includes('Os indicadores acima são cálculos locais'));assert(reply.textContent.includes('<script>'));
 // Server-reported 429 blocks further submissions across clear/period/mode; no invented quota.
 t.setQuery(async()=>{const error=new Error('Limite no servidor');error.status=429;error.retryAt=Date.now()+60000;throw error;});$('pfIaQuestion').value='Resumo';await submit();assert.equal(t.queries(),2);assert($('pfIaSend').disabled);assert($('pfIaUsage').textContent.includes('bloqueados'));assert(!$('pfIaLocalFallback').hidden);assert(!$('pfIaUsageRetry').hidden);
 $('pfIaQuestion').value='Outra';await submit();assert.equal(t.queries(),2);$('pfIaClear').onclick();assert($('pfIaSend').disabled);
 $('pfIaLocalFallback').onclick();assert.equal($('pfIaMode').value,'local');assert(!$('pfIaSend').disabled);await submit();assert.equal(t.queries(),2);
 $('pfIaMode').value='gemini';$('pfIaMode').onchange();assert($('pfIaSend').disabled);$('pfIaUsageRetry').onclick();assert(!$('pfIaSend').disabled);assert.equal(t.queries(),2);
 authorize();t.ctx.window.navigator={onLine:false};$('pfIaQuestion').value='Resumo';await submit();assert.equal(t.queries(),2);assert($('pfIaMessages').textContent.includes('Sem conexão'));
 t.ctx.window.navigator={onLine:true};t.setQuery(async()=>{throw new TypeError('Failed to fetch');});await submit();assert.equal(t.queries(),3);assert($('pfIaMessages').textContent.includes('Não foi possível conectar'));
 t.auth('SIGNED_IN',{user:{id:'outro'}});assert($('pfIaUsage').textContent.includes('0. Cota diária'));assert.equal($('pfIaMessages').children.length,0);
 assert.equal(JSON.stringify(t.rows),before);
 // Exercise real transport with a fake fetch: status and Retry-After survive even malformed JSON.
 const transport=t.source.match(/<script id="pf-gemini-transport">([\s\S]*?)<\/script>/)[1];vm.runInContext(transport,t.ctx);
 const args={question:'Resumo',summary:core.summarize(t.rows,'2026-11'),session:{access_token:'ficticio',user:{id:'conta'}},ownerId:'conta',baseUrl:'https://example.invalid',publicKey:'publica'};
 let sent;await assert.rejects(t.ctx.window.PFGemini.query({...args,fetcher:async(_u,request)=>{sent=JSON.parse(request.body);return {ok:false,status:429,headers:{get:()=> '60'},json:async()=>({error:'Quota'})};}}),e=>e.status===429&&e.retryAt>Date.now());
 assert.deepEqual(Object.keys(sent).sort(),['pergunta','resumo']);assert(!JSON.stringify(sent).includes('<img'));assert(!JSON.stringify(sent).includes('Mercado'));
 await assert.rejects(t.ctx.window.PFGemini.query({...args,fetcher:async()=>({ok:false,status:429,headers:{get:()=>null},json:async()=>{throw Error('invalid')}})}),e=>e.status===429);
 console.log('PASS IA-06.4 '+app+': totais aprovados, contexto/centavos, cópia real/fallback, PDF escapado, bloqueio de exportação antiga, processamento, concorrência,429/Retry-After/offline/rede, sessão e payload preservado.');
}})().catch(e=>{console.error(e);process.exitCode=1});
