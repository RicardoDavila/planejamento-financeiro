const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),clone=v=>JSON.parse(JSON.stringify(v));let seed=0;
const env={window:{},document:{readyState:'loading',addEventListener(){}},crypto:{randomUUID:()=> 'id-'+(++seed)}};vm.createContext(env);for(const name of ['analise_financeira_core.js','planejamento_pessoal_store.js','classificacao_despesas_formulario.js'])vm.runInContext(read(name),env);const C=env.window.PFAnalysisMath,S=env.window.PFPlanningStore,K=env.window.PFExpenseCriteria,scope={account:'Todas',person:'Todas'};
const initial=C.defaultPlan();initial.settings=[{...scope,id:'cfg',savingTarget:17,reserveMonths:6,essentialRubrics:['Casa'],coveredMonths:['2026-11'],reserveGoalId:'r',reserveReconciliation:{goalId:'r',legacyReserve:200000,legacyMonths:6},classifications:[{rubric:'Casa',subItem:'',financial:'nonfinancial',essential:'unknown'}]}];initial.goals=[{...scope,id:'r',name:'Reserva',kind:'reserve',date:'2026-12-01',current:200000,target:400000,deadline:'2027-12-01'}];
const rows=[{id:1,tipo:'Despesa',categoria:'Casa',subItem:'Mercado',valor:100,vencimento:'2026-11-01',dataPg:'2026-11-01',status:'Pago',user_id:'A'},{id:2,tipo:'Despesa',categoria:'Casa',subItem:'Outro',valor:70,status:'Pendente',user_id:'A'},{id:3,tipo:'Despesa',categoria:'Casa',subItem:'Mercado',valor:50,status:'Pago',user_id:'B'}];let who='A',permit=true,accept=true,prompts=[],financialWrites=0;
const ui=read('analise_financeira.js');
assert(!ui.includes('saveEntryClassification'));
assert(!ui.includes('name="essentialRubrics"'));
(async()=>{
 const store=S.memory(),before=JSON.stringify(rows);
 await store.change('A',()=>initial);
 await store.change('A',p=>{p.settings[0].savingTarget=20;return p});
 const saved=(await store.read('A')).data;
 assert.equal(JSON.stringify(saved.settings[0].classifications),JSON.stringify(initial.settings[0].classifications));
 assert.equal(saved.settings[0].savingTarget,20);
 assert.equal(await store.read('B'),null);
 assert.equal(JSON.stringify(rows),before);console.log('PASS 14-C API: regras inativas preservadas e contas isoladas');
})().catch(e=>{console.error(e);process.exitCode=1});
