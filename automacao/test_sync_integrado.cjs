const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
async function test(file){
 const html=fs.readFileSync(file,'utf8'),start=html.indexOf('        function pfInstanteNuvem('),end=html.indexOf('        async function sincronizarNuvemAoAbrir()',start);
 assert(start>=0&&end>start);
 const values=new Map(),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 const base={transacoes:[{id:1,valor:5}],lixeira:[],historico:[]};
 let local=structuredClone(base),row={payload:structuredClone(base),updated_at:'2026-01-02T00:00:00Z'},mode='offline',calls=0;
 const session={user:{id:'A'}},env={window:null,document:{addEventListener(){}},addEventListener(){},parent:{pfdUser:session.user},pfdAssert:()=> 'A',
 localStorage:storage,pfdLocal:storage,CHAVE_ULTIMA_SINCRONIZACAO:'known',CHAVE_ULTIMA_ALTERACAO_LOCAL:'edited',CHAVE_HISTORICO:'history',
 pfFilaEnvio:Promise.resolve(),pfEnviosPendentes:0,navigator:{},REST_SYNC_URL:'https://example.invalid',
 obterSessaoNuvem:async()=>session,obterHeadersRestNuvem:async()=>({}),atualizarStatusNuvem(){},
 carregarPacoteNuvem:async()=>{if(mode==='offline')throw Error('offline');return structuredClone(row)},
 coletarPacoteNuvem:()=>structuredClone(local),aplicarPacoteNuvem:p=>{local=structuredClone(p)},
 fetch:async(url,opts)=>{
  calls++;assert.equal(opts.method,'PATCH');assert(url.includes('updated_at=eq.'+encodeURIComponent(row.updated_at)));
  if(mode==='race')return {ok:true,json:async()=>[]};
  row=JSON.parse(opts.body);
  if(mode==='interrupt')throw Error('interrupted');
  if(mode==='edit')local.transacoes.push({id:5,valor:6});
  return {ok:true,json:async()=>[structuredClone(row)]};
 }};
 env.window=env;vm.runInNewContext(html.slice(start,end),env);
 if(require('path').basename(require('path').dirname(file))==='teste-gemini'){
  let reads=0;
  env.carregarPacoteNuvem=async()=>{reads++;return structuredClone(row)};
  await assert.rejects(env.salvarPacoteNuvem(),/bloqueado/);
  env.parent.PF_IA_DEMO=true;
  await env.pfSincronizarConta();
  assert.equal(reads,0);
  assert.equal(values.size,0);
  env.parent.PF_IA_DEMO=false;
  await env.pfSincronizarConta();
  assert.equal(reads,1);
  assert.equal(storage.getItem('known'),row.updated_at);
  await assert.rejects(env.salvarPacoteNuvem(),/bloqueado/);
  assert.equal(calls,0);
  console.log('PASS somente leitura e demonstração isolada',file);
  return;
 }
 assert(!html.includes('aplicarPacoteNuvem(remoto.payload)'));
 const readOriginal=env.carregarPacoteNuvem;
 let draft=false,rev=0;
 env.PFQuickDate={editing:()=>draft,revision:()=>rev};
 draft=true;await assert.rejects(env.pfSincronizarConta(),/edição/);
 draft=false;
 for(const race of ['open','cancel','token']){
  env.carregarPacoteNuvem=async()=>{
   if(race==='open')draft=true;
   if(race==='cancel')rev++;
   if(race==='token')storage.setItem('pf_alteracao_token','later');
   return structuredClone(row);
  };
  await assert.rejects(env.pfSincronizarConta(),/interrompida/);
  assert.equal(storage.getItem('known'),null);assert.equal(calls,0);
  draft=false;
 }
 storage.removeItem('pf_alteracao_token');env.carregarPacoteNuvem=readOriginal;
 const old='2026-01-01T00:00:00Z';storage.setItem('known',old);
 assert(env.pfSalvarBaseFinanceiraConfirmada(base,'A',old));
 local.transacoes.push({id:2,valor:10});row.payload.transacoes.push({id:3,valor:20});
 await assert.rejects(env.pfSincronizarConta(),/offline/);assert.equal(calls,0);
 mode='race';await assert.rejects(env.pfSincronizarConta(),/mudou/);
 assert.equal(storage.getItem('known'),old);assert.equal(local.transacoes.length,2);
 mode='interrupt';await assert.rejects(env.pfSincronizarConta(),/interrupted/);
 assert.equal(storage.getItem('known'),old);assert.equal(row.payload.transacoes.length,3);
 mode='online';await env.pfSincronizarConta();await env.pfSincronizarConta();
 assert.deepEqual(local.transacoes.map(t=>t.id).sort(),[1,2,3]);assert(!env.pfTemAlteracoesLocais());
 local.transacoes.push({id:4,valor:12});mode='edit';
 await assert.rejects(env.pfSincronizarConta(),/pendentes/);assert(env.pfTemAlteracoesLocais());
 assert.equal(local.transacoes.length,5);
 // Segundo aparelho independente, mesma conta e mesma nuvem simulada.
 const phoneMap=new Map(),phoneStore={getItem:k=>phoneMap.get(k)??null,setItem:(k,v)=>phoneMap.set(k,v),removeItem:k=>phoneMap.delete(k)};
 let phoneLocal=structuredClone(row.payload);
 const phone={...env,window:null,parent:{pfdUser:{id:'A'}},localStorage:phoneStore,pfdLocal:phoneStore,
  pfFilaEnvio:Promise.resolve(),pfEnviosPendentes:0,
  coletarPacoteNuvem:()=>structuredClone(phoneLocal),aplicarPacoteNuvem:p=>{phoneLocal=structuredClone(p)}};
 phone.window=phone;
 vm.runInNewContext(html.slice(start,end),phone);
 phoneStore.setItem('known',row.updated_at);
 assert(phone.pfSalvarBaseFinanceiraConfirmada(phoneLocal,'A',row.updated_at));
 const before=calls;
 phoneLocal.transacoes.push({id:6,valor:17});
 mode='offline';
 await assert.rejects(phone.pfSincronizarConta(),/offline/);
 mode='interrupt';
 await assert.rejects(phone.pfSincronizarConta(),/interrupted/);
 assert(phone.pfTemAlteracoesLocais());
 mode='online';
 await phone.pfSincronizarConta();
 await phone.pfSincronizarConta();
 assert.equal(calls,before+1);
 assert(!phone.pfTemAlteracoesLocais());
 await env.pfSincronizarConta();
 await phone.pfSincronizarConta();
 for(const data of [local,phoneLocal,row.payload]){
  assert.deepEqual(Array.from(data.transacoes,t=>t.id).sort(),[1,2,3,4,5,6]);
  assert.equal(data.transacoes.reduce((sum,t)=>sum+t.valor,0),70);
 }
 const snapshot=structuredClone(phoneLocal),known=phoneStore.getItem('known'),writes=calls;
 phone.carregarPacoteNuvem=async()=>({updated_at:old,payload:base});
 await assert.rejects(phone.pfSincronizarConta(),/desatualizada/);
 phone.carregarPacoteNuvem=async()=>({updated_at:known,payload:{}});
 await assert.rejects(phone.pfSincronizarConta(),/incompleta/);
 phone.carregarPacoteNuvem=async()=>{phone.parent.pfdUser.id='B';return structuredClone(row)};
 await assert.rejects(phone.pfSincronizarConta(),/conta mudou/);
 assert.deepEqual(phoneLocal,snapshot);
 phone.parent.pfdUser.id='A';
 phoneLocal.transacoes.push({id:7,valor:10});
 phone.carregarPacoteNuvem=env.carregarPacoteNuvem;
 phone.obterHeadersRestNuvem=async()=>{phone.parent.pfdUser.id='B';return {}};
 await assert.rejects(phone.pfSincronizarConta(),/conta mudou/);
 assert.equal(phoneStore.getItem('known'),known);
 assert.equal(phoneStore.getItem('pf_base_financeira_confirmada_B'),null);
 assert.equal(calls,writes);
 console.log('PASS',file);
}
(async()=>{for(const file of process.argv.slice(2))await test(file)})().catch(e=>{console.error(e);process.exitCode=1});
async function testarCentral(){
 const src=fs.readFileSync(__dirname+'/analise_financeira.js','utf8');
 const etapa=src.slice(src.indexOf('let sincronizandoTudo='),src.indexOf('function status(text){message=text;'));
 const passos=[],mensagens=[];
 let pendente=false;
 const modulo=nome=>({sync:async()=>{passos.push(nome);return {snapshot:nome}},confere:async s=>s===nome&&!pendente});
 const env={pfIdContaSync:()=> 'A',navigator:{onLine:true},status:t=>mensagens.push(t),
  pfSincronizarConta:async()=>passos.push('conta'),popularSelectsDinamicos(){},renderTable(){},atualizarPainelGerencial(){},atualizarInfoBanco(){},
  pfTemAlteracoesLocais:()=>false,pfEnviosPendentes:0,window:{PFPlanningCloudRuntime:modulo('plano'),PFReserveCloudRuntime:modulo('reserva'),PFClassificationCloudRuntime:modulo('classes'),PFPersonalAnalysis:{reloadPlanning:async()=>{}}}};
 vm.runInNewContext(etapa,env);
 await Promise.all([env.sincronizarTudo(),env.sincronizarTudo()]);
 assert.deepEqual(passos,['conta','plano','reserva','classes']);
 assert.equal(mensagens.at(-1),'Sincronizado');
 pendente=true;await env.sincronizarTudo();assert.match(mensagens.at(-1),/pendentes/);
 env.navigator.onLine=false;await env.sincronizarTudo();assert.equal(mensagens.at(-1),'Aguardando conexão');
 assert.equal(passos.length,8);
}
testarCentral().catch(e=>{console.error(e);process.exitCode=1});
