const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
(async()=>{
for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(process.argv[2]||path.join(__dirname,'..'),file),'utf8');
 const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
 const src=part('let codigoRecuperacaoAtual','const PBKDF2_ITERACOES')+part('function mostrarLoginAcesso()', 'function mostrarRecuperacaoSenha()')+part('function gerarCodigo6()', 'async function salvarConfiguracaoInterna()');
 assert(!src.includes('console.')&&!src.includes('.setItem('));
 let cfg={ativo:true,email:'teste@example.invalid',emailjsServiceId:'s',emailjsTemplateId:'t',emailjsPublicKey:'p'},now=1000,random=0,writes=0,last,msg='',fail=false,hold=false,release;
 const nodes={},get=id=>nodes[id]??={value:'',classList:{add(){},remove(){}},focus(){}};
 get('recoveryEmail').value=cfg.email;
 const emailjs={init(){},async send(s,t,data){last=data.passcode;if(fail)throw Error('privado');if(hold)await new Promise(r=>release=r)}};
 const storage={removeItem(k){assert.equal(k,'pf_codigo_recuperacao')}};
 const e={document:{getElementById:get},window:{emailjs},emailjs,sessionStorage:storage,pfdSession:storage,crypto:{getRandomValues(v){v[0]=++random}},Date:class extends Date{static now(){return now}},
 obterConfigProtecao:()=>({...cfg}),salvarConfigProtecao:c=>{writes++;cfg=c},criarCredencial:async()=>({hash:'novo',salt:'teste'}),mensagemAuth:(id,s)=>msg=s};
 vm.runInNewContext(src,e);
 const send=e.enviarCodigoRecuperacao,submit=code=>{get('recoveryCode').value=code;get('recoveryNewPassword').value=get('recoveryConfirmPassword').value='teste123';return e.redefinirSenhaComCodigo()};
 fail=true;await send();assert(!msg.includes('privado'));await submit(last);assert.equal(writes,0);
 fail=false;await send();now+=600000;await submit(last);assert.match(msg,/expirado/);
 await send();for(let i=0;i<5;i++)await submit('000000');assert.match(msg,/Limite/);await submit(last);
 await send();cfg.alteradoEm='mudou';await submit(last);assert.equal(writes,0);
 await send();e.mostrarLoginAcesso();await submit(last);assert.equal(writes,0);
 hold=true;const first=send(),old=last;hold=false;await send();release();await first;await submit(old);assert.equal(writes,0);
 await Promise.all([submit(last),submit(last)]);assert.equal(writes,1);assert.match(msg,/Senha redefinida/);
 await submit(last);assert.equal(writes,1);
 console.log('PASS 05.1',file);
}
})().catch(err=>{console.error(err);process.exitCode=1});
