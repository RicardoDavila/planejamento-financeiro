const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
function run(coarse,integrated=false){
 const nodes={},timers=[],focus=[];let writes=0;
 class E{constructor(id=''){this.id=id;this.dataset={};this.hidden=false;this.events={};this.classList={contains:()=>false};}setAttribute(k,v){this[k]=v;}addEventListener(k,v){this.events[k]=v;}before(n){nodes[n.id]=n;}append(n){nodes[n.id]=n;}focus(){focus.push(this.id);}scrollIntoView(){}close(){this.open=false;}contains(){return false;}querySelector(){return null;}querySelectorAll(s){return s==='[data-pdp-panel]'?this.panels||[]:s==='[data-pdp-open]'?this.cards||[]:[];}set innerHTML(html){this.html=html;if(this.id==='pdp-detail'){nodes['pdp-detail-close']=new E('pdp-detail-close');return;}if(this.id!=='pfPersonalDashboard')return;writes++;this.panels=[...html.matchAll(/data-pdp-panel="([a-z0-9]+)"[^>]+?( hidden)?>/g)].map(m=>{const n=new E('pdp-section-'+m[1]);n.dataset.pdpPanel=m[1];n.hidden=!!m[2];nodes[n.id]=n;nodes['pdp-heading-'+m[1]]=new E('pdp-heading-'+m[1]);return n;});this.cards=[...html.matchAll(/id="pdp-card-([a-z0-9]+)"/g)].map(m=>{const n=new E('pdp-card-'+m[1]);n.dataset.pdpOpen=m[1];n['aria-expanded']='false';nodes[n.id]=n;return n;});nodes['pdp-overview']=new E('pdp-overview');}get innerHTML(){return this.html||'';}}
 const body=new E('body');body.dataset={pfDashView:'home'};nodes['layout-workspace']=new E('layout-workspace');nodes.painelGerencial=new E('painelGerencial');nodes.pfMobileShell=new E('pfMobileShell');nodes.pfMobileShell.html='shell-original';
 const financial=[{id:1,tipo:'Receita',valor:1000,vencimento:'2026-11-01',dataPg:'2026-11-01',status:'Recebido',categoria:'Trabalho',tipoPessoa:'PF',descricao:'Cliente A'},{id:2,tipo:'Despesa',valor:250,vencimento:'2026-11-05',dataPg:'2026-11-05',status:'Pago',categoria:'Moradia',tipoPessoa:'PF',descricao:'Aluguel'},{id:3,tipo:'Receita',valor:100,vencimento:'2026-11-07',status:'Pendente',categoria:'Trabalho',tipoPessoa:'PF',descricao:'Cliente B'}];
 const window={parent:{pfdUser:{id:'A'}}},env={window,document:{readyState:'complete',body,getElementById:id=>nodes[id]||null,createElement:()=>new E()},matchMedia:()=>({matches:coarse}),MutationObserver:class{observe(){}},setInterval:fn=>timers.push(fn),protecaoAutenticada:true,obterDataLocalISO:()=> '2026-11-29',transacoes:financial,console};vm.createContext(env);
 if(integrated){env.document.addEventListener=()=>{};env.document.readyState='loading';}
 vm.runInContext(read('analise_financeira_core.js'),env);vm.runInContext(read('dashboard_revisao.js'),env);if(integrated){
  for(const file of ['relatorios_pessoais.js','quadro_integrado.js','quadro_consulta.js'])vm.runInContext(read(file),env);
  env.document.readyState='complete';
 }
 const dashboardTimer=timers.length;
 vm.runInContext(read('dashboard_pessoal.js'),env);
 if(coarse){assert(!window.PFPersonalDashboard);assert(!nodes.pfPersonalDashboard);assert.equal(nodes.pfMobileShell.innerHTML,'shell-original');return;}
 window.PFPersonalDashboard.show(true);const root=nodes.pfPersonalDashboard,visible=()=>root.panels.filter(n=>!n.hidden).map(n=>n.dataset.pdpPanel),click=(selector,node)=>root.events.click({target:{closest:s=>s===selector?node:null}});
 assert(root.innerHTML.includes('Configurar gastos essenciais'));
 assert(root.innerHTML.includes('Configure seus gastos essenciais para calcular a meta.'));
 let openedSettings;
 const oldAnalysis=window.PFPersonalAnalysis;
 window.PFPersonalAnalysis={showEssentialSettings:(who,scope)=>{openedSettings={who,scope}}};
 click('[data-pdp-essential]',{});
 assert.equal(openedSettings.who,'A');
 assert(openedSettings.scope.from&&openedSettings.scope.to);
 window.PFPersonalAnalysis=oldAnalysis;
 assert.equal(root.cards.length,10);assert.deepEqual(visible(),[]);assert(root.innerHTML.indexOf('pdp-alert')<root.innerHTML.indexOf('id="pdp-overview"'));assert(root.innerHTML.indexOf('pdp-overview')<root.innerHTML.indexOf('id="pdp-section-1"'));
 click('[data-pdp-open]',nodes['pdp-card-ledger']);assert.deepEqual(visible(),['ledger']);assert(root.innerHTML.includes('data-pdp-ledger-group="02.1"'));
 if(integrated){
  const html=root.innerHTML;
  const groupsHtml=[...html.matchAll(/<section class="pdp-navigation-group"[^>]*>([\s\S]*?)<\/section>/g)];
  const pairs=groupsHtml.map(m=>[...m[1].matchAll(/data-pdp-open="([^"]+)"/g)].map(c=>c[1]));
  assert.deepEqual(pairs,[['1','ledger'],['2','9'],['3','6'],['4','5'],['7','8']]);
  const positions=[[0,0,2],[2,0,2],[0,1],[0,2],[1,1],[1,2],[2,1],[2,2],[3,1],[3,2]];
  root.cards.forEach((c,i)=>{
   const [left,top,width=1]=positions[i];
   c.getBoundingClientRect=()=>({left:left*100,top:top*80,width:width*100,height:70});
  });
  for(const [from,key,to] of [['1','ArrowRight','ledger'],['3','ArrowDown','6'],['6','ArrowRight','5'],['7','ArrowUp','ledger'],['8','ArrowRight','9'],['9','End','8']]){
   root.events.keydown({key,target:{closest:()=>nodes['pdp-card-'+from]},preventDefault(){}});
   assert.equal(focus.at(-1),'pdp-card-'+to);
  }
  const links=[...html.matchAll(/data-pdp-open="([^"]+)"[^>]*aria-controls="([^"]+)"/g)];
  assert.equal(new Set(links.map(m=>m[1])).size,10);
  for(const [,id,target] of links){
   assert.equal(target,'pdp-section-'+id);
   assert(html.includes('id="'+target+'"'));
  }
  const groups=[...html.matchAll(/data-pdp-ledger-group="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(groups,Array.from({length:9},(_,i)=>'02.'+(i+1)));
  const picks=[...html.matchAll(/data-ledger-pick="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(picks).size,picks.length);
  for(const group of groups)assert(picks.some(k=>k.startsWith(group+':')),group);
  const ctx={...window.PFPersonalDashboard.reportContext(),key:'dashboard'};
  const api=window.PFLedgerConsult, {ledger}=api.calculate(ctx,'period');
  for(const key of picks){
   const detail=api.detail(ledger,key,ctx);
   assert(detail&&!detail.includes('Indicador não disponível neste recorte.'),key);
  }
  assert(html.includes('data-ledger-print="print"'));
  console.log('PASS E07.01:',links.length,'cards,',groups.length,'grupos e',picks.length,'detalhes no cenário fictício.');
  assert(html.includes('data-ledger-mode="bank"'));
  assert(html.includes('data-ledger-print="pdf"'));
 }
 const before=JSON.stringify(financial),context=JSON.stringify(window.PFPersonalDashboard.reportContext()),initialWrites=writes;
 for(let n=1;n<=9;n++){click('[data-pdp-open]',nodes['pdp-card-'+n]);assert.deepEqual(visible(),[String(n)]);assert.equal(nodes['pdp-card-'+n]['aria-expanded'],'true');assert.equal(focus.at(-1),'pdp-heading-'+n);}
 assert.equal(writes,initialWrites,'section navigation must not rebuild DOM or recalculate');click('[data-pdp-close-section]',{});assert.deepEqual(visible(),[]);assert.equal(focus.at(-1),'pdp-card-9');assert.equal(JSON.stringify(window.PFPersonalDashboard.reportContext()),context);assert.equal(JSON.stringify(financial),before);
 let prevented=false;root.events.keydown({key:'Home',target:{closest:s=>s==='[data-pdp-open]'?nodes['pdp-card-9']:null},preventDefault(){prevented=true;}});assert(prevented);assert.equal(focus.at(-1),'pdp-card-1');
 click('[data-pdp-open]',nodes['pdp-card-3']);root.events.change({target:{name:'',id:'',dataset:{pdpType:'1'},value:'colunas',matches:s=>s==='[data-pdp-type]'}});assert(root.innerHTML.includes('value="colunas" selected'));assert.deepEqual(visible(),['3']);
 env.protecaoAutenticada=false;timers[dashboardTimer]();assert(!root.innerHTML.includes('data-pdp-open'));assert.equal(JSON.stringify(financial),before);
}
run(false);run(true);run(false,true);
for(const locale of ['en','es']){const env={window:{localStorage:{getItem:()=>locale}},document:{readyState:'loading',addEventListener(){}},console};vm.createContext(env);vm.runInContext(read('idiomas.js'),env);for(const text of ['Visão geral','Saúde financeira','Fluxo de caixa','Receitas e despesas','Custos e reserva','Resumo Executivo do Período','Saúde Financeira Pessoal — Indicadores','Receitas × Despesas','Composição da Despesa Paga','Concentração de Renda por Cliente','Evolução do Saldo Acumulado','Custo Financeiro — Valores Identificados','Reserva de Emergência — Progresso','Perspectiva Pessoal','Voltar à visão geral'])assert.notEqual(env.window.PFI18n.translate(text),text,text+' / '+locale);}
console.log('PASS40: ten ordered panels with integrated overview, alerts above grid, single selection, no navigation rerender, focus/keyboard, filters, chart selection, data/lock, translations and unchanged mobile/touch guard.');

// Rev6 04.4 — o indicador, o autofiltro e o relatório usam os mesmos recebíveis.
{
 const ui=read('dashboard_pessoal.js'),reports=read('relatorios_pessoais.js'),env={window:{}};
 vm.createContext(env);
 for(const name of ['analise_financeira_core','dashboard_pessoal','dashboard_revisao'])vm.runInContext(read(name+'.js'),env);
 const {PFPersonalMath:D,PFPersonalReview:R,PFAnalysisMath:C}=env.window;
 const today='2026-12-15',f={from:'2026-12-01',to:'2026-12-31',person:'PF'};
 const data=[14,15,16,17,18,19,32,20].map((day,i)=>({id:i+1,valor:100*(i+1),tipo:'Receita',status:'Pendente',tipoPessoa:'PF',vencimento:'2026-12-'+day,descricao:'Linha '+(i+1)}));
 data[3].status='Recebido';data[4].tipo='Despesa';data[5].tipoPessoa='PJ';data[5].valor=50;data[7].vencimento='2027-01-20';
 const m=D.model(data,f,today),a=R.analyze(m,f,today);
 assert.deepEqual([a.overdueTotal,a.dueTodayTotal,a.futureTotal,m.pendingTotal],[10000,20000,30000,60000]);
 assert.equal(a.invalidDates.length,1);
 assert(R.receivables(m,a).includes('Receitas a receber — detalhamento'));
 assert.equal(D.model(data,{...f,person:'PJ'},today).pendingTotal,5000);
 assert.equal(D.model(data,{...f,overdue:true},today).pendingTotal,10000);
 assert.equal(D.model([],f,today).pendingTotal,0);
 const box={dataset:{}};
 Object.assign(env,{filtered:m,base:()=>data,fold:s=>s.toLowerCase(),esc:String,cash:String,cents:t=>100*t.valor,revealed:()=>true,$:()=>null,document:{createElement:()=>box}});
 vm.runInContext(ui.slice(ui.indexOf('function metricDetail('),ui.indexOf('function detail('))+
 reports.slice(reports.indexOf('function reportRows('),reports.indexOf('function automaticAnalysis(')),env);
 env.metricDetail('Receitas a receber',{closest:()=>null,after(){}});
 assert(box.innerHTML.includes('Autofiltro: Receitas a receber'));
 assert.deepEqual(box.innerHTML.match(/Linha \d/g),['Linha 1','Linha 2','Linha 3']);
 const report=env.reportRows({page:'dashboard',isPaid:C.paid,today},m,{status:'all'});
 assert.deepEqual(Array.from(report.pending.filter(t=>t.tipo==='Receita'),t=>t.id),[1,2,3]);
 assert(ui.includes("metric('Receitas a receber',cash(m.pendingTotal),'Total de receitas ainda não recebidas'"));
}
