const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
async function run(mobile){
 const nodes={},timers=[],focus=[];let body;
 class E{constructor(){this.dataset={};this.events={};this.hidden=false;this.classList={contains:k=>mobile&&k==='pf-mobile-layout',add(){},remove(){}};}set innerHTML(v){this.html=v;}get innerHTML(){return this.html||'';}setAttribute(){}addEventListener(k,f){this.events[k]=f;}querySelectorAll(){return [];}querySelector(s){if(s==='header.bar')return nodes.header;if(s==='.pf-mobile-mais-grid')return nodes.more;return null;}before(e){nodes[e.id]=e;e.parentElement=body;}append(e){nodes[e.id]=e;e.parentElement=this;}focus(){focus.push(this.id);} }
 body=new E();body.dataset.pfDashView='home';nodes['layout-workspace']=new E();nodes.pfMobileShell=new E();nodes.header=new E();nodes.pfMobileMaisPanel=new E();nodes.more=new E();
 let who='A';const window={PFAnalysisConfig:{owner:()=>who},PFDashboard:mobile?null:{show:v=>body.dataset.pfDashView=v}};
 const env={window,document:{readyState:'complete',body,getElementById:id=>nodes[id]||null,createElement:()=>new E(),addEventListener(){}},matchMedia:()=>({matches:mobile}),MutationObserver:class{observe(){}},setInterval:(f,ms)=>{if(ms===800)timers.push(f)},setTimeout:f=>f(),protecaoAutenticada:true,obterDataLocalISO:()=> '2026-11-29',transacoes:[{id:1,tipo:'Receita',valor:1000,vencimento:'2026-11-01',dataPg:'2026-11-01',status:'Recebido',tipoPessoa:'PF',categoria:'Renda'},{id:2,tipo:'Despesa',valor:100,vencimento:'2026-11-05',dataPg:'2026-11-05',status:'Pago',tipoPessoa:'PF',categoria:'Moradia'}],console};vm.createContext(env);
 for(const f of ['meses_multiplos.js','analise_financeira_core.js','planejamento_pessoal_store.js','dashboard_revisao.js','renda_fixa.js','assistente_planejamento.js','relatorios_pessoais.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),env);
 const doc=env.document;delete env.document;vm.runInContext(fs.readFileSync(path.join(__dirname,'dashboard_pessoal.js'),'utf8'),env);env.document=doc;
 assert(window.PFPersonalMath);assert(window.PFPersonalReview);assert(window.PFPersonalReports);
 const store=window.PFPlanningStore.memory();window.PFAnalysisConfig.store=store;const before=JSON.stringify(env.transacoes);
 await store.change('A',p=>{p.goals=[{id:'goal',account:'Todas',person:'Todas',date:'2026-11-01',name:'Meta <script>alert(1)</script>',kind:'goal',current:10000,target:20000,deadline:'2027-11-01'}];return p;});const saved=JSON.stringify(await store.read('A'));
 vm.runInContext(fs.readFileSync(path.join(__dirname,'analise_financeira.js'),'utf8'),env);assert(nodes.pfAnalysisMobile);assert(nodes.pfAnalysisMore);
 if(mobile)nodes.pfAnalysisMobile.onclick();else window.PFPersonalAnalysis.show();await new Promise(setImmediate);
 const root=nodes.pfAnalysisPage,keys=['summary','cash','budget','categories','insights','quality','planning','personal','investments'];
 const panels=()=>[...root.innerHTML.matchAll(/data-pa-panel="([^"]+)"[^>]*?tabindex="-1"( hidden)?>/g)].filter(m=>!m[2]).map(m=>m[1]);
 const click=(dataset,matches=()=>false)=>root.events.click({target:{closest:()=>({dataset,matches})}});
 const ctx=await window.PFPersonalAnalysis.reportContext();for(const kind of ['analysis','cash']){const report=window.PFPersonalReports.renderDocument(ctx,{kind,from:ctx.filter.from,to:ctx.filter.to,accounts:[],status:'all',type:'',graphs:true,details:true,granularity:'monthly'});assert(report.includes('900,00'));}
 assert.deepEqual(panels(),[]);assert.equal((root.innerHTML.match(/data-pa-open=/g)||[]).length,9);
 assert(root.innerHTML.indexOf('id="pa-overview"')<root.innerHTML.indexOf('id="pa-content-summary"'));
 click({paPeriod:'2026-10'});const period=(await window.PFPersonalAnalysis.reportContext()).filter;
 for(const key of keys){click({paOpen:key});assert.deepEqual(panels(),[key]);assert(root.innerHTML.includes('id="pa-card-'+key+'"'));assert.deepEqual((await window.PFPersonalAnalysis.reportContext()).filter,period);}
 click({},s=>s==='[data-pa-close-section]');assert.deepEqual(panels(),[]);
 assert(root.innerHTML.includes('Meta &lt;script&gt;'));assert(!root.innerHTML.includes('Meta <script>'));
 assert.equal((root.innerHTML.match(/id="pa-scenario-form"/g)||[]).length,1);assert(root.innerHTML.includes('id="pa-guide-form"'));assert(root.innerHTML.includes('data-pa-form="budgets"'));assert(root.innerHTML.includes('data-pa-form="snapshots"'));
 const html=root.innerHTML;timers[0]();assert.equal(root.innerHTML,html,'stable sync');
 assert.equal(JSON.stringify(env.transacoes),before);assert.equal(JSON.stringify(await store.read('A')),saved);
 env.protecaoAutenticada=false;timers[0]();assert(root.hidden);assert(!root.innerHTML.includes('Meta'));
 console.log('PASS39 '+(mobile?'mobile':'desktop')+': nine cards, one panel, filters, true mobile initialization/entry, escaped user data, existing calculators/forms, stable sync, ledger/store unchanged and lock.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});
