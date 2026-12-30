// E09.02–03. Executar sobre uma geração oficial em pasta vazia.
// Simula somente os recursos públicos do PWA. Não lê armazenamento do navegador.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
assert(process.argv[2],'Informe a pasta gerada por automacao/gerar.py');
const root=path.resolve(process.argv[2]);
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const version=JSON.parse(read('version.json')).version;
assert.match(version,/^V\d+\.\d+\.\d+$/);
const key=version.toLowerCase().replaceAll('.','-');
for(const [dir,channel] of [['','pessoal'],['distribuicao/','distribuicao']]){
 const info=JSON.parse(read(dir+'version.json'));
 assert.equal(info.channel,channel);assert.equal(info.version,version);
 assert.match(read(dir+(dir?'conta.js':'index.html')),/serviceWorker\.register\(['"]\.\/service-worker\.js['"]/);
}
for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=read(file);
 assert.deepEqual(Array.from(html.matchAll(/const CURRENT_VERSION='([^']+)';/g),m=>m[1]),[version],file);
 for(const id of ['pf-quick-tools-script','pf-personal-reports-script','pf-graphics-overview-script']){
  assert.equal(html.split('<script id="'+id+'">').length,2,file+' '+id);
 }
 console.log('PASS',file,version);
}
assert(!fs.existsSync(path.join(root,'teste-gemini/service-worker.js')));
for(const file of ['index.html','app.html','conta.js'])assert.doesNotMatch(read('teste-gemini/'+file),/serviceWorker\.register\(/);

async function checkWorker(file,expected,assets){
 const base=path.dirname(file),scope=new URL('https://example.invalid/site/'+(base==='.'?'':base+'/'));
 const handlers={},saved=new Map(),url=k=>new URL(k.url||k,scope).href;
 const cache={
  async addAll(items){
   for(const item of items){
    const u=new URL(item,scope);
    assert(u.href.startsWith(scope.href));
    const name=u.href.slice(scope.href.length)||'index.html';
    assert(assets.includes(name),file+' incluiu '+name);
    assert(fs.statSync(path.join(root,base,name)).size>0,name);
    saved.set(u.href,name);
   }
  },
  async match(k){return saved.get(url(k))}
 };
 const caches={async open(name){assert.equal(name,expected);return cache},match:cache.match};
 const self={registration:{scope:scope.href},location:scope,navigator:{},async skipWaiting(){},addEventListener(type,fn){handlers[type]=fn}};
 vm.runInNewContext(read(file),{self,URL,caches,fetch:async()=>{throw Error('offline simulado')}},{filename:file});
 let install;
 handlers.install({waitUntil:p=>{install=p}});await install;
 assert.deepEqual([...new Set(saved.values())].sort(),[...assets].sort());
 function request(name,method='GET'){
  let response;
  handlers.fetch({request:{url:url(name),method,mode:'navigate'},respondWith:p=>{response=p}});
  return response;
 }
 for(const name of base==='.'?['index.html']:['index.html','app.html']){
  assert.equal(await request(name),name,file+' sem retorno offline de '+name);
 }
 assert.equal(request('index.html','POST'),undefined);
 assert.equal(request('https://fixture.supabase.co/rest/v1/fixture'),undefined);
 if(file!=='sw.js')await assert.rejects(request('version.json'),/offline simulado/);
 console.log('PASS',file,expected,saved.size,'entradas públicas, navegação offline simulada');
}
(async()=>{
 const assets=['index.html','graficos.html','manifest.webmanifest','icon-192.png','icon-512.png'];
 await checkWorker('service-worker.js','planejamento-financeiro-'+key,assets);
 await checkWorker('sw.js','planejamento-financeiro-'+key+'shell',assets);
 await checkWorker('distribuicao/service-worker.js','pf-distribuicao-'+key,[...assets,'app.html','conta.js','isolamento.js']);
})().catch(error=>{console.error(error);process.exitCode=1});
