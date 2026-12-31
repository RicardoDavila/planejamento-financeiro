const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),clone=v=>JSON.parse(JSON.stringify(v));let serial=0;
const env={window:{},crypto:{randomUUID:()=> 'id-'+(++serial)}};vm.createContext(env);for(const n of ['analise_financeira_core.js','planejamento_pessoal_store.js','reserva_nuvem_core.js'])vm.runInContext(read(n),env);
const C=env.window.PFAnalysisMath,S=env.window.PFPlanningStore,X=env.window.PFReserveCloud;
const goal=(id='r',current=200000,kind='reserve')=>({id,account:'Todas',person:'Todas',name:kind==='reserve'?'Reserva':'Outro objetivo',date:'2026-12-01',kind,current,target:400000,deadline:'2027-12-31'});
function plan(reserve=true){const p=C.defaultPlan();p.goals=[goal('other',10000,'goal'),...(reserve?[goal()]:[])];p.settings=[{id:'cfg',account:'Todas',person:'Todas',savingTarget:18,reserveMonths:6,essentialRubrics:['Casa'],classifications:[{rubric:'Casa',subItem:'',financial:'nonfinancial',essential:'essential'}],coveredMonths:['2026-11'],reserveGoalId:reserve?'r':'',reserveReconciliation:reserve?{goalId:'r',legacyReserve:200000,legacyMonths:6}:null}];return p}
const cloud={value:null,version:0,fail:false,readHook:null,writeHook:null};
async function device(p=plan()){const store=S.memory();await store.change('A',()=>p);let user='A',blocked=false;const io={store,owner:()=>user,allowed:()=>!blocked,readRemote:async()=>{const result={envelope:clone(cloud.value),version:cloud.version};if(cloud.readHook){const fn=cloud.readHook;cloud.readHook=null;await fn()}return result;},writeRemote:async(who,remote,next)=>{if(cloud.fail)throw Error('offline');if(cloud.writeHook){const fn=cloud.writeHook;cloud.writeHook=null;await fn()}if(remote.version!==cloud.version)throw Error('CAS conflict');cloud.value=clone(next);cloud.version++;return clone(next)}};return {store,engine:X.create(io),io,setUser:v=>user=v,block:v=>blocked=v};}
const record=d=>d.store.read('A'),amount=async d=>(await record(d)).data.goals.find(g=>g.kind==='reserve')?.current,edit=(d,value)=>d.store.change('A',p=>{p.goals.find(g=>g.kind==='reserve').current=value;return p});
(async()=>{
 const pc=await device(),cell=await device(plan(false));const untouched=clone((await record(cell)).data),source=clone((await record(pc)).data);assert(!JSON.stringify(X.extract(source)).includes('Outro objetivo'));assert.equal(JSON.stringify(source),JSON.stringify((await record(pc)).data));
 assert.equal((await pc.engine.sync()).kind,'sent');assert.equal(cloud.value.data.scopes[0].goals[0].current,200000);assert.equal((await cell.engine.sync()).kind,'received');assert.equal(await amount(cell),200000);let got=(await record(cell)).data;assert.equal(got.settings[0].savingTarget,18);assert.equal(got.settings[0].essentialRubrics[0],'Casa');assert.equal(got.goals.find(g=>g.id==='other').current,10000);assert.equal(got.settings[0].reserveReconciliation.goalId,'r');
 assert.equal((await cell.engine.sync()).kind,'equal');const firstToken=(await record(pc)).reserveSync.token;await edit(pc,250000);assert.equal((await record(pc)).reserveSync.token,firstToken,'Regular edits preserve sync base');await pc.engine.sync();await cell.engine.sync();assert.equal(await amount(cell),250000);
 await edit(pc,260000);await edit(cell,270000);await pc.engine.sync();let conflict;await assert.rejects(()=>cell.engine.sync(),e=>{conflict=e;return e.code==='PF_RESERVE_CONFLICT'});assert.equal(await amount(cell),270000);assert.equal(cloud.value.data.scopes[0].goals[0].current,260000);const copies=await cell.engine.backups();assert(copies.some(b=>b.local.scopes[0]?.goals[0]?.current===270000&&b.remote?.scopes[0]?.goals[0]?.current===260000));
 // A stale conflict decision cannot replace a newer remote copy.
 await edit(pc,265000);await pc.engine.sync();const old={remoteToken:conflict.comparison.remoteToken,localSignature:conflict.comparison.localSignature};await assert.rejects(()=>cell.engine.sync({resolution:'pull',expected:old}),e=>{conflict=e;return e.code==='PF_RESERVE_CONFLICT'});assert.equal(await amount(cell),270000);const fresh={remoteToken:conflict.comparison.remoteToken,localSignature:conflict.comparison.localSignature};await cell.engine.sync({resolution:'pull',expected:fresh});assert.equal(await amount(cell),265000);await cell.engine.restore();assert.equal(await amount(cell),270000);
 // Network failure does not acknowledge local edits.
 const beforeToken=(await record(cell)).reserveSync.token;cloud.fail=true;await assert.rejects(()=>cell.engine.sync(),/offline/);assert.equal((await record(cell)).reserveSync.token,beforeToken);assert.equal(await amount(cell),270000);cloud.fail=false;await cell.engine.sync();await pc.engine.sync();assert.equal(await amount(pc),270000);
 // Local edits made while sending remain dirty against the sent snapshot.
 await edit(pc,280000);cloud.writeHook=()=>edit(pc,285000);await pc.engine.sync();assert.equal(await amount(pc),285000);assert.equal((await record(pc)).reserveSync.base.scopes[0].goals[0].current,280000);await pc.engine.sync();assert.equal(cloud.value.data.scopes[0].goals[0].current,285000);
 // Concurrent local receive edits cause CAS rejection, preserving the edit.
 cloud.readHook=()=>edit(cell,275000);await assert.rejects(()=>cell.engine.sync(),/planejamento mudou/);assert.equal(await amount(cell),275000);
 // Account switch after remote read cannot write into another owner's planning.
 cloud.readHook=async()=>cell.setUser('B');await assert.rejects(()=>cell.engine.sync(),/conta mudou/);assert.equal(await cell.store.read('B'),null);cell.setUser('A');
 // Malformed/foreign payloads never replace the local reserve.
 const saved=clone(cloud.value);cloud.value={version:1,owner:'B',token:'bad',data:saved.data};await assert.rejects(()=>pc.engine.sync(),/conta atual/);cloud.value={version:99,owner:'A',token:'bad',data:saved.data};await assert.rejects(()=>pc.engine.sync(),/incompatível/);cloud.value=saved;
 // Old clients losing the new field cannot silently clear the official reserve.
 cloud.value=null;cloud.version++;let missing;await assert.rejects(()=>pc.engine.sync(),e=>{missing=e;return e.code==='PF_RESERVE_CONFLICT'});assert.equal(await amount(pc),285000);const missingExpected={remoteToken:missing.comparison.remoteToken,localSignature:missing.comparison.localSignature};await assert.rejects(()=>pc.engine.sync({resolution:'pull',expected:missingExpected}),/cópia válida/);await pc.engine.sync({resolution:'push',expected:missingExpected});assert.equal(cloud.value.data.scopes[0].goals[0].current,285000);
 // A genuinely empty cloud snapshot propagates an intentional reserve deletion, preserving other records.
 const clean=await device(plan(false));await clean.engine.sync(); // First-use empty local receives, does not clear the cloud.
 await clean.store.change('A',p=>{p.goals=p.goals.filter(g=>g.kind!=='reserve');p.settings[0].reserveGoalId='';p.settings[0].reserveReconciliation=null;return p});await clean.engine.sync();await pc.engine.sync();assert.equal(await amount(pc),undefined);assert.equal((await record(pc)).data.goals.find(g=>g.id==='other').current,10000);
 const snapshot=X.extract(plan());assert.throws(()=>X.normalize({...snapshot,version:2}));const collision=plan(false);collision.goals[0].id='r';assert.throws(()=>X.merge(collision,snapshot),/repetido/);
 // A failed local transaction after cloud acknowledgement never reports success.
 await edit(clean,1).catch(()=>{});const failDevice=await device(plan());cloud.value=null;cloud.version++;let calls=0;const original=failDevice.io.store.change;failDevice.io.store.change=function(...args){calls++;if(calls===2)throw Error('quota');return original.apply(this,args)};await assert.rejects(()=>failDevice.engine.sync(),/quota/);assert.equal((await record(failDevice)).reserveSync.token,null);assert.equal(await amount(failDevice),200000);
 console.log('PASS reserva nuvem: PC/celular, fonte única, CAS, bases preservadas, offline, duas edições, decisões obsoletas, backups/restauração, troca de conta, payload inválido, campo removido, exclusão e falha de confirmação.');
})().catch(e=>{console.error(e);process.exitCode=1});

{
 const example=plan();
 example.settings[0].reserveManualTarget=1800000;
 example.settings[0].reservePreviousTarget=1500000;
 const imported=X.merge(plan(),X.extract(example));
 assert.equal(imported.settings[0].reserveManualTarget,1800000);
 assert.equal(imported.settings[0].reservePreviousTarget,1500000);
 example.settings[0].reserveManualTarget=null;
 assert.equal(X.merge(imported,X.extract(example)).settings[0].reserveManualTarget,null);
}
