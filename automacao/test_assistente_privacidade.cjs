const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
// Reuse the existing original-dialog test harness, not a second application mock.
const harness=fs.readFileSync(path.join(__dirname,'test_assistente_clareza.cjs'),'utf8').split('const flush=')[0];
const sandbox={require,__dirname,console,setTimeout,clearTimeout,AbortController,DOMException,URL,URLSearchParams,Intl,Date};vm.createContext(sandbox);vm.runInContext(harness+';factory=setup;',sandbox);const setup=sandbox.factory,flush=()=>new Promise(setImmediate);
(async()=>{for(const app of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const t=setup(app),$=id=>t.nodes.get(id),messages=$('pfIaMessages'),before=JSON.stringify(t.rows),state=()=>$('pfIaPrivacyStatus').textContent;
 assert(state().includes('Cálculo local'));assert.equal($('pfIaPrivacyDetails').open,false);assert($('pfIaRevoke').hidden);assert($('pfIaNotice').textContent.includes('sincronização em nuvem'));
 $('pfIaMode').value='gemini';$('pfIaMode').onchange();assert.equal($('pfIaPrivacyDetails').open,true);assert(!$('pfIaAccept').checked);assert(state().includes('não autorizado'));assert($('pfIaNotice').textContent.includes('10 consultas por conta e 30 no total por dia UTC'));
 t.chips[0].onclick();await t.submit();await flush();assert.equal(t.queries(),0);assert(messages.textContent.includes('Marque a autorização'));
 const authorize=()=>{$('pfIaAccept').checked=true;$('pfIaAccept').events.change();};authorize();assert.equal($('pfIaPrivacyDetails').open,false);assert.equal(state(),'Gemini autorizado');assert.equal($('pfIaRevoke').hidden,false);
 $('pfIaPrivacyDetails').open=true;assert.equal(t.queries(),0);$('pfIaPrivacyDetails').open=false;
 let args;t.setQuery(async a=>{args=a;return 'RESPOSTA AUTORIZADA';});$('pfIaQuestion').value='Faça um resumo';t.submit();await flush();await flush();assert.equal(t.queries(),1);assert(messages.textContent.includes('RESPOSTA AUTORIZADA'));
 assert.deepEqual(Object.keys(args).sort(),['baseUrl','ownerId','publicKey','question','session','signal','summary']);assert.equal(JSON.stringify(args.summary),JSON.stringify(t.ctx.window.PFAssistenteCore.summarize(t.rows,$('pfIaMonth').value)));
 // Expanding details or revoking must never issue a request.
 $('pfIaRevoke').onclick();assert(!$('pfIaAccept').checked);assert(state().includes('não autorizado'));assert($('pfIaPrivacyDetails').open);assert($('pfIaAccept').focused);assert.equal(t.queries(),1);
 $('pfIaQuestion').value='Outra pergunta';t.submit();await flush();assert.equal(t.queries(),1);
 // Revoke before the session resolves: there must be no request afterwards.
 authorize();let finishSession;t.ctx.obterSessaoNuvem=()=>new Promise(resolve=>finishSession=resolve);$('pfIaQuestion').value='Pendente na sessão';t.submit();await flush();$('pfIaRevoke').onclick();finishSession({user:{id:'teste'},access_token:'token-ficticio'});await flush();await flush();assert.equal(t.queries(),1);assert(!$('pfIaSend').disabled);
 // Revoke after the request starts: abort and reject even an uncooperative late reply.
 t.ctx.obterSessaoNuvem=async()=>({user:{id:'teste'},access_token:'token-ficticio'});authorize();let finishReply,signal;t.setQuery(a=>{signal=a.signal;return new Promise(resolve=>finishReply=resolve);});$('pfIaQuestion').value='Pendente no provedor';t.submit();await flush();assert.equal(t.queries(),2);$('pfIaRevoke').onclick();assert(signal.aborted);finishReply('RESPOSTA REVOGADA');await flush();await flush();assert(!messages.textContent.includes('RESPOSTA REVOGADA'));assert(!$('pfIaSend').disabled);
 // Unchecking in expanded terms has the same effect as the explicit revoke button.
 authorize();$('pfIaAccept').checked=false;$('pfIaAccept').events.change();assert(state().includes('não autorizado'));assert($('pfIaPrivacyDetails').open);
 authorize();$('pfIaPeriodMode').value='range';$('pfIaPeriodMode').onchange();assert(!$('pfIaAccept').checked);assert(state().includes('não autorizado'));
 authorize();$('pfIaClear').onclick();assert(!$('pfIaAccept').checked);assert(state().includes('não autorizado'));
 authorize();$('pfIaClose').onclick();assert(!$('pfIaAccept').checked);assert(state().includes('não autorizado'));
 authorize();t.auth('SIGNED_OUT',null);assert(!$('pfIaAccept').checked);assert(state().includes('não autorizado'));
 $('pfIaMode').value='local';$('pfIaMode').onchange();assert.equal($('pfIaPrivacyDetails').open,false);assert($('pfIaRevoke').hidden);assert($('pfIaRevocationInfo').hidden);assert(state().includes('Cálculo local'));assert.equal(JSON.stringify(t.rows),before);
 console.log('PASS IA-06.2 '+app+': termos/estado, autorização explícita, detalhes sem envio, payload original, revogação antes/depois do envio, aborto/resposta tardia, resets e dados intactos.');
}})().catch(e=>{console.error(e);process.exitCode=1});
