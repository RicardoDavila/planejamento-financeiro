const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
let harness=fs.readFileSync(__dirname+'/test_cards_39.cjs','utf8').split(' const ctx=await')[0];
harness=harness.replace("querySelector(s){if(s==='header.bar')",`querySelector(s){if(s.startsWith('#pa-inner-')){const id=s.slice(1);return this.innerHTML.includes('id="'+id+'"')?{focus(){focus.push(id)},scrollIntoView(){}}:null;}if(s==='header.bar')`);
const checks=`
 const contextBefore=(await window.PFPersonalAnalysis.reportContext()).filter;
 const expected={planning:['settings','openings','budgets','snapshots','debts','goals','quickWins'],personal:['wealth','debts','goals','savings','guide','manage'],investments:['investment-quick','investment-scenario','investment-priorities','fixed-income','guide-link']};
 const active=area=>[...root.innerHTML.matchAll(/data-pa-inner-panel="([^"]+)"[^>]*?tabindex="-1"( hidden)?>/g)].filter(m=>!m[2]&&m[1].startsWith(area+':')).map(m=>m[1].slice(area.length+1));
 for(const [area,keys]of Object.entries(expected)){
  click({paOpen:area});if(area!=='planning')click({paInnerClose:area});assert.deepEqual(active(area),[]);assert.equal((root.innerHTML.match(new RegExp('data-pa-inner-area="'+area+'"','g'))||[]).length,keys.length,area);
  for(const key of keys){if(area==='planning')click({paOpen:area});click({paInnerArea:area,paInner:key});if(area==='planning'){assert(root.innerHTML.includes('data-pa-context-kind="'+key+'"'));assert.equal((root.innerHTML.match(new RegExp('data-pa-form="'+key+'"','g'))||[]).length,1);}else{assert.deepEqual(active(area),[key],area+':'+key);assert(root.innerHTML.includes('aria-controls="pa-inner-content-'+area+'-'+key+'" aria-expanded="true"'));assert(focus.includes('pa-inner-content-'+area+'-'+key));}assert.deepEqual((await window.PFPersonalAnalysis.reportContext()).filter,contextBefore);}
  if(area!=='planning'){click({paInnerClose:area});assert.deepEqual(active(area),[]);assert(focus.includes('pa-inner-card-'+area+'-'+keys.at(-1)));}
 }
 assert.equal((root.innerHTML.match(/data-pa-open=/g)||[]).length,9);for(const id of ['pa-scenario-form','pa-fixed-form','pa-guide-form'])assert.equal((root.innerHTML.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 for(const kind of expected.planning)assert(root.innerHTML.includes('data-pa-form="'+kind+'"'),kind);assert(root.innerHTML.includes('Meta &lt;script&gt;'));assert(!root.innerHTML.includes('Meta <script>'));
 const stable=root.innerHTML;timers[0]();assert.equal(root.innerHTML,stable);assert.equal(JSON.stringify(env.transacoes),before);assert.equal(JSON.stringify(await store.read('A')),saved);
 env.protecaoAutenticada=false;timers[0]();assert(root.hidden);assert(!root.innerHTML.includes('Meta'));
 console.log('EXTRA01 '+(mobile?'mobile':'desktop')+' PASS:7/6/5 nested cards, one open per area, keyboard-native buttons/aria/focus, filters, original forms once, no data/store changes, stable sync and lock.');
}
(async()=>{await run(false);await run(true)})().catch(e=>{console.error(e);process.exitCode=1});`;
vm.runInNewContext(harness+checks,{require,__dirname,__filename,console,process,setImmediate},{filename:__filename});

for(const language of ['en','es']){const w={localStorage:{getItem:()=>language}},ctx={window:w,document:{readyState:'loading',addEventListener(){}},console};vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/idiomas.js','utf8'),ctx);for(const label of ['↑ Voltar aos cards','Dívidas e compromissos','Metas e categorias essenciais','Simulador de Renda Fixa','Gestão do planejamento'])assert.notEqual(w.PFI18n.translate(label),label,label);}
