const fs=require('fs'), path=require('path'), vm=require('vm'), assert=require('assert/strict');
const fixture=require('./test_auditoria_protecao.cjs');
const root=process.argv[2] || path.resolve(__dirname,'..');
const key='planejamento_financeiro_banco_mestre_v1';
const backup='[{"id":17,"valor":10.15},{"id":21,"valor":2.4}]';

async function test(file){
 const html=fs.readFileSync(path.join(root,file),'utf8');
 const end='let transacoes = carregarTransacoes();';
 const part=html.slice(html.indexOf('function normalizarTransacoes(lista)'),html.indexOf(end)+end.length);
 assert(part.includes('function carregarTransacoes()'));
 const guard=html.split('\n').find(l=>l.includes('p.bindMemory(()=>transacoes'));
 const boot=html.split('<script id="pf-audit-protection-boot">')[1].split('</script>')[0];
 const prefix=file==='index.html'?'':file.includes('gemini')?'pfd:gemini-teste:v1:A:local:':'pfd:v1:A:local:';
 const k=prefix+key;
 function open(raw,old=null,denied=false){
  const {store,map,env,calls}=fixture();
  if(prefix){env.location.pathname='/'+file;env.pfdAssert=()=>'A';}
  if(raw!==null)store.setItem(k,raw);
  if(old!==null)store.setItem(prefix+'fixture',old);
  if(denied)env.Storage.prototype.getItem=function(q){if(q===k)throw Error('denied');return map.get(q)??null};
  vm.runInContext(boot,env);
  env.pfdLocal={getItem:q=>store.getItem(prefix+q),setItem:(q,v)=>store.setItem(prefix+q,v)};
  Object.assign(env,{CHAVE_BANCO_MESTRE:key,dadosPadraoCompletos:[],getChaveStorageAtual:()=>'fixture',
    corrigirCamposLancamento:()=>{},gerarIdTexto:()=>1});
  return {store,map,env,calls,load:()=>vm.runInContext(guard+'\n'+part+'\ntransacoes',env)};
 }
 for(const raw of ['','{incompleto','{}','null','[null]','[[]]','[1]','[{"id":1},{"id":1}]',null,backup]){
  const f=open(raw,raw===null?'{':backup,raw===backup);
  const original=[...f.map];
  assert.throws(f.load,/bloqueadas/);
  assert(f.env.PFAuditProtection.janelaBloqueada());
  assert.throws(()=>f.store.setItem(k,'[]'));
  assert.throws(()=>f.store.removeItem(k));
  assert.throws(()=>f.store.clear());
  await assert.rejects(f.env.fetch('https://example.invalid/rest/v1/planejamento_financeiro_sync',{method:'POST'}));
  assert.equal(f.calls.length,0);
  assert.deepEqual([...f.map],original);
 }
 const first=open(null);
 assert.equal(first.load().length,0);
 assert.equal(first.store.getItem(k),'[]');
 const empty=open(' [] ',backup);
 assert.equal(empty.load().length,0);
 assert.equal(empty.store.getItem(k),' [] ');
 for(const f of [open(null,backup),open(backup,'{')]){
  const rows=f.load();
  assert.equal(rows.length,2);
  assert.deepEqual(Array.from(rows,t=>t.id),[17,21]);
  assert.equal(rows.reduce((v,t)=>v+Math.round(t.valor*100),0),1255);
  assert(!f.env.PFAuditProtection.janelaBloqueada());
  assert.equal(f.calls.length,0);
  assert.equal(JSON.parse(f.store.getItem(k)).length,2);
 }
 console.log(file,'OK');
}
(async()=>{for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html'])await test(file)})();
