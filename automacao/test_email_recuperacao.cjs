const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
(async()=>{
for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(process.argv[2]||path.join(__dirname,'..'),file),'utf8').replaceAll('\r','');
 const extract=name=>{
  const start=html.indexOf('function '+name+'(');
  assert(start>0);
  return html.slice(html.lastIndexOf('\n',start),html.indexOf('\n        }',start)+10);
 };
 const nodes={},get=id=>nodes[id]??={value:'',classList:{add(){},remove(){}}};
 let accept=false,asked=0,saved=[],msg='',nativeValid=true;
 const env={window:{},document:{getElementById:get,body:get('body'),createElement:()=>({validity:{valid:nativeValid}})},
 confirm:text=>{asked++;assert(text.includes('ana+teste@example.com'));return accept},
 mensagemAuth:(id,m)=>msg=m,criarCredencial:async()=>({salt:'local',hash:'local'}),validarSenha:async()=>true,
 obterConfigProtecao:()=>({...saved.at(-1)}),salvarConfigProtecao:c=>saved.push({...c}),iniciarAplicacao(){}};
 vm.runInNewContext(['emailRecuperacaoValido','confirmarEmailRecuperacao','salvarConfiguracaoSeguranca','salvarConfiguracaoInterna'].map(extract).join('\n'),env);
 const input=get('configRecoveryEmail');
 get('configPassword').value=get('configPasswordConfirm').value='ficticia';
 for(const email of ['a@@b.com','a..b@x.com','a@local','@exemplo.com','.a@x.com','a@x.']){
  input.value=email;await env.salvarConfiguracaoSeguranca();assert(msg.includes('Confira'));
 }
 nativeValid=false;input.value='a b@x.com';await env.salvarConfiguracaoSeguranca();nativeValid=true;
 assert.equal(asked,0);
 input.value=' Ana+Teste@Example.COM ';await env.salvarConfiguracaoSeguranca();assert.equal(saved.length,0);
 accept=true;await env.salvarConfiguracaoSeguranca();assert.equal(saved[0].email,'ana+teste@example.com');
 const edit=get('configInternaEmail');edit.value=saved[0].email;
 await env.salvarConfiguracaoInterna();assert.equal(asked,2);
 saved.at(-1).email='outro@example.com';accept=false;await env.salvarConfiguracaoInterna();
 assert.equal(saved.length,2);assert.equal(saved.at(-1).email,'outro@example.com');
 accept=true;await env.salvarConfiguracaoInterna();assert.equal(saved.at(-1).email,edit.value);
 edit.value='a@@x.com';await env.salvarConfiguracaoInterna();assert.equal(saved.length,3);assert.equal(asked,4);
 console.log('PASS 05.2',file);
}
})().catch(e=>{console.error(e);process.exitCode=1});