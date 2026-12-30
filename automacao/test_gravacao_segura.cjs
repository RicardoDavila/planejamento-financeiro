'use strict';
const assert=require('assert/strict');
const {fixture,master,row}=require('./test_auditoria_coordenacao.cjs');
const open=(channel,map)=>fixture(channel,map,{site:process.argv[2]});

async function test(channel){
 for(const mode of ['quota','silenciosa','apos']){
  for(let pos=1;pos<=4;pos++){
   const f=open(channel),before=new Map(f.map),rows=f.getRows();
   const original=f.store.setItem;
   let calls=0;
   f.store.setItem=function(k,v){
    if(++calls!==pos)return original.call(this,k,v);
    if(mode==='silenciosa')return;
    if(mode==='apos')original.call(this,k,v);
    throw Error('Quota simulada');
   };
   f.setRows([row(1,123.45)]);
   assert.throws(()=>f.env.salvarLocalStorage(),/Quota|confirmada/);
   assert.deepEqual(f.map,before);
   assert.deepEqual(f.getRows(),rows);
   assert.equal(f.metrics.sync,0);
   const next=open(channel,f.map);
   assert.deepEqual(next.getRows(),rows);
   next.setRows([row(1,123.45)]);
   next.env.salvarLocalStorage();
   assert.equal(next.metrics.sync,1);
   assert.equal(JSON.parse(next.get(master))[0].valor,123.45);
  }
 }
 for(const conflict of [true,false]){
  const f=open(channel),original=f.store.setItem,external=JSON.stringify([row(9,999)]);
  let calls=0;
  f.store.setItem=function(k,v){
   if(++calls>=2){
    if(conflict)f.map.set(f.prefix+master,external);
    throw Error('Quota simulada');
   }
   return original.call(this,k,v);
  };
  f.setRows([row(1,100)]);
  assert.throws(()=>f.env.salvarLocalStorage(),/Quota/);
  assert(f.env.PFAuditProtection.janelaBloqueada());
  if(conflict)assert.equal(f.get(master),external);
  assert.equal(f.metrics.sync,0);
  await assert.rejects(f.env.fetch('https://example.invalid/rest/v1/planejamento_financeiro_sync',{method:'POST'}));
  assert.throws(()=>original.call(f.store,f.prefix+master,'[]'));
 }
 console.log(channel,'14 cenários de gravação OK');
}
(async()=>{for(const channel of ['index.html','distribuicao/app.html','teste-gemini/app.html'])await test(channel)})();
