const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict');
const source=fs.readFileSync(path.join(__dirname,'indices_oficiais.js'),'utf8');
function setup(fetcher,storage={}){const calls=[],window={localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v}},env={window,Date,Intl,AbortController,setTimeout,clearTimeout,console,fetch:async(u,o)=>{calls.push({u,o});return fetcher(u,o);}};vm.createContext(env);vm.runInContext(source,env);return {api:window.PFOfficialRates,calls,storage,env};}
const reply=v=>({ok:true,text:async()=>JSON.stringify([{data:'01/12/2026',valor:String(v)}])});
const values={4389:13.65,1178:13.65,13522:4.63,195:.6699};
const fetcher=async u=>reply(values[/sgs\.(\d+)/.exec(u)[1]]);
function formFixture(){const inputs=Object.fromEntries(['cdi','selic','ipca','savings'].map(k=>[k,{value:'',name:k}]));let live=true;
const form={closest:()=>live?null:{},getClientRects:()=>live?[1]:[],querySelector:s=>inputs[/name="(.*?)"/.exec(s)?.[1]]||null};
const nodes=Object.fromEntries(['cdi','selic','ipca','savings'].map(k=>[k,{innerHTML:''}]));const status={textContent:''};
const root={querySelector:s=>s==='#pa-fixed-form'?form:s==='[data-pa-rates-status]'?status:nodes[/reference="(.*?)"/.exec(s)?.[1]]||null};
return {root,inputs,status,nodes,hide:()=>live=false,show:()=>live=true};}
const flush=()=>new Promise(setImmediate);
(async()=>{
const x=setup(fetcher),A=x.api,now=new Date('2026-12-02T12:00:00Z');
assert.equal(A.parse('cdi',[{data:'01/12/2026',valor:'13.65'}],now).value,13.65);
assert.equal(A.parse('ipca',[{data:'01/10/2026',valor:'4,63'}],now).value,4.63);
assert(Math.abs(A.parse('savings',[{data:'01/12/2026',valor:'0.6699'}],now).value-((1+.006699)**12-1)*100)<.000001);
for(const rows of [[],[{data:'31/02/2026',valor:'1'}],[{data:'01/12/2099',valor:'1'}],[{data:'01/12/2026',valor:'-1'}],[{data:'01/12/2026',valor:'Infinity'}],[{data:'01/12/2026',valor:'101'}],[{data:'01/12/2026',valor:0}]])assert.throws(()=>A.parse('cdi',rows,now));
assert.equal(A.day(new Date('2026-12-02T01:00:00Z')),'2026-12-01');
assert.equal(A.parse('cdi',[{data:'01/11/2026',valor:'12'},{data:'01/12/2026',valor:'13'},{data:'15/11/2026',valor:'11'}],now).value,13);
assert.equal(A.parse('savings',[{data:'01/12/2026',dataFim:'01/01/2027',valor:'0.6714'}],now).periodEnd,'2027-01-01');
assert.throws(()=>A.parse('savings',[{data:'01/12/2026',dataFim:'01/03/2027',valor:'0.6714'}],now));
await A.refresh();assert.equal(x.calls.length,4);await A.refresh();assert.equal(x.calls.length,4);
assert(x.calls.every(({u,o})=>u.startsWith('https://api.bcb.gov.br/')&&o.credentials==='omit'&&o.referrerPolicy==='no-referrer'&&o.cache==='no-store'&&o.method==='GET'&&!o.body));
const ctrl=A.createController(),f=formFixture();let invalidations=0;ctrl.mount(f.root,()=>invalidations++);assert.equal(f.inputs.cdi.value,'13.65');assert.equal(invalidations,1);
f.inputs.cdi.value='9';ctrl.edited(f.inputs.cdi);await A.refresh(true);ctrl.mount(f.root,()=>invalidations++);assert.equal(f.inputs.cdi.value,'9');assert(f.nodes.cdi.innerHTML.includes('Ajuste manual'));
f.inputs.ipca.value='';ctrl.edited(f.inputs.ipca);ctrl.mount(f.root,()=>invalidations++);assert.equal(f.inputs.ipca.value,'');
ctrl.action({hasAttribute:()=>false,dataset:{paRateRestore:'cdi'}},f.root,()=>invalidations++);assert.equal(f.inputs.cdi.value,'13.65');assert.equal(ctrl.snapshot().cdi.mode,'official');assert.equal(ctrl.snapshot().ipca.mode,'manual');
const snap=ctrl.snapshot();A.cache().refs.cdi.value=10;assert.equal(snap.cdi.value,13.65,'confirmed provenance must be a snapshot');
const reloaded=setup(fetcher,x.storage);assert.equal(reloaded.api.cache().refs.cdi.value,13.65);await reloaded.api.refresh();assert.equal(reloaded.calls.length,0);
const failed=setup(async()=>{throw Error('offline')},x.storage);await failed.api.refresh(true);assert.equal(failed.api.cache().refs.cdi.value,13.65);assert.equal(failed.api.cache().errors.length,4);
const afterFailure=setup(fetcher,failed.storage);assert.equal(afterFailure.api.cache().errors.length,4,'incomplete status survives reload');
const poisoned=setup(fetcher,{'pf-public-rate-references-v1':JSON.stringify({attempt:'2099-12-01',refs:{cdi:{value:99,original:13.65,referenceDate:'2026-12-01',fetchedAt:'2026-12-01T12:00:00Z'}}})});assert(!poisoned.api.cache().refs.cdi);assert.equal(poisoned.api.cache().attempt,'');
const resolves=[];const delayed=setup(async()=>new Promise(r=>resolves.push(()=>r(reply(10))))),cd=delayed.api.createController(),fd=formFixture();let touched=0;cd.mount(fd.root,()=>touched++);await flush();cd.reset();resolves.forEach(r=>r());await flush();assert.equal(touched,0);
// Four delayed requests: resolve every request, while preserving an edit made in flight.
const releases=[],d=setup(async()=>new Promise(r=>releases.push(()=>r(reply(5))))),c=d.api.createController(),ff=formFixture();c.mount(ff.root,()=>{});ff.inputs.cdi.value='8';c.edited(ff.inputs.cdi);releases.forEach(r=>r());await flush();assert.equal(ff.inputs.cdi.value,'8');assert.equal(ff.inputs.selic.value,'5');
const hidden=setup(fetcher),hc=hidden.api.createController(),hf=formFixture();hf.hide();hc.mount(hf.root,()=>{});await flush();assert.equal(hidden.calls.length,0,'do not fetch for hidden panels');
assert(!JSON.stringify(x.storage).includes('fixture-account'));assert(!source.includes('supabase'));assert(!source.includes('innerHTML=error'));
for(const lang of ['en','es']){const w={localStorage:{getItem:()=>lang}},ctx={window:w,document:{readyState:'loading',addEventListener(){}},console};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'idiomas.js'),'utf8'),ctx);for(const t of Object.values(A.texts).filter(t=>!(lang==='es'&&t==='Consulta')))assert.notEqual(w.PFI18n.translate(t),t,t);}
console.log('PASS Extra06: units, invalid/future data, 252/12-month series, savings compounding, daily cache, no credentials, manual/empty/in-flight overrides, restore, offline retention, cache validation, hidden panels, logout epoch, provenance, EN/ES.');
})().catch(e=>{console.error(e);process.exitCode=1;});
