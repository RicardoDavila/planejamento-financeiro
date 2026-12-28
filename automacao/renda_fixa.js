/* Cenários hipotéticos locais; referências públicas opcionais, sem gravação de investimentos. */
(()=>{'use strict';
const products=[['cdi100','100% do CDI','#00D7E8'],['cdi120','120% do CDI','#57B6FF'],['selic','Tesouro Selic','#32D6A2'],['ipca','Tesouro IPCA+','#B49AFF'],['fixed','Prefixado','#F277CD'],['savings','Poupança','#FFD166']];
const fields=[['cdi','CDI hipotético (% ao ano)'],['selic','Selic hipotética (% ao ano)'],['ipca','Inflação IPCA hipotética (% ao ano; exigida no IPCA+)'],['spread','Juro real do IPCA+ (% ao ano)'],['fixed','Prefixado hipotético (% ao ano)'],['savings','Poupança hipotética (% efetivo ao ano)']];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cash=v=>v==null?'Não informado':(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const pct=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:4})+'%';
function number(value,optional=false){if(value==null||String(value).trim()===''){if(optional)return null;throw Error('Preencha os valores obrigatórios; zero deve ser informado explicitamente.');}const n=Number(value);if(!Number.isFinite(n)||n<0)throw Error('Informe valores válidos e não negativos.');return n;}
function read(data){
 const chosen=products.map(p=>p[0]).filter(id=>(data.products||[]).includes(id));if(!chosen.length)throw Error('Selecione pelo menos um cenário de renda fixa.');
 const initial=Math.round(number(data.initial)*100),deposit=Math.round(number(data.deposit)*100),months=number(data.months);
 if(![initial,deposit].every(v=>Number.isSafeInteger(v)&&v<=100000000000)||!Number.isInteger(months)||months<1||months>600)throw Error('Confira os valores e informe um prazo inteiro de 1 a 600 meses.');
 const needed=new Set(chosen.flatMap(id=>id.startsWith('cdi')?['cdi']:id==='ipca'?['ipca','spread']:[id]));
 const rates={};for(const [key]of fields){rates[key]=number(data[key],!needed.has(key));if(rates[key]!==null&&rates[key]>100)throw Error('Informe taxas anuais entre 0% e 100%.');}
 return {initial,deposit,months,chosen,rates};
}
function annualRate(id,rates){
 if(id==='cdi100'||id==='cdi120'){
  // Hipótese explícita: 252 períodos úteis iguais, sem calendário ou cotação diária.
  const ratio=id==='cdi100'?1:1.2;
  return Math.expm1(252*Math.log1p(Math.expm1(Math.log1p(rates.cdi/100)/252)*ratio))*100;
 }
 if(id==='ipca')return ((1+rates.ipca/100)*(1+rates.spread/100)-1)*100;
 return rates[id];
}
function point(config,id,months,core){const annual=annualRate(id,config.rates),monthly=Math.expm1(Math.log1p(annual/100)/12)*100,result=core.futureValue(config.initial,config.deposit,months,monthly);if(!result)throw Error('O cenário ultrapassa os limites de cálculo. Reduza valores, taxas ou prazo.');const real=config.rates.ipca===null?null:Math.round(result.value/Math.pow(1+config.rates.ipca/100,months/12));if(real!==null&&!Number.isSafeInteger(real))throw Error('O cenário ultrapassa os limites de cálculo. Reduza valores, taxas ou prazo.');return {...result,real,annual,monthly};}
function calculate(data,core){const config=read(data);return {config,rows:config.chosen.map(id=>({id,...point(config,id,config.months,core)}))};}
function create(){
 let draft=null,result=null,chart='linhas',view='',focusResult=false,customFunds=new Set();const refs=window.PFOfficialRates?.createController();
 const initialDraft=()=>({initial:'0',deposit:'0',months:'12',products:products.map(p=>p[0]),...Object.fromEntries(fields.map(([k])=>[k,'']))});
 function formData(form){const f=new FormData(form),values=Object.fromEntries(f);delete values.confirm;return {...values,products:f.getAll('product')};}
 function capture(root){const f=root?.querySelector('#pa-fixed-form');if(f)draft=formData(f);}
 function reset(){refs?.reset();draft=null;result=null;chart='linhas';view='';focusResult=false;customFunds.clear();}
 function invalidate(root){result=null;const n=root.querySelector('#pa-fixed-results');if(n)n.innerHTML='<p role="status">Valores ou taxas alterados. Clique em Calcular para atualizar o resultado.</p>';}
 function input(event,root){const form=event.target.closest?.('#pa-fixed-form');if(!form)return false;refs?.edited(event.target);if(['initial','deposit'].includes(event.target.name))customFunds.add(event.target.name);invalidate(root);draft=formData(form);paintSummary(root);return true;}
 function submit(form,core,root){draft=formData(form);result=null;selectView('result',root,false);try{result=calculate(draft,core);result.references=refs?.snapshot();result.calculatedAt=new Date().toISOString();focusResult=true;}catch(error){const n=root?.querySelector('#pa-fixed-results');if(n)n.innerHTML='<p role="alert">'+esc(error.message)+'</p>';throw error;}}
 function validatePrint(root){
  if(!result)throw Error('Calcule a renda fixa com os valores atuais antes de imprimir.');
  const form=root?.querySelector('#pa-fixed-form');
  try{if(form&&JSON.stringify(read(formData(form)))!==JSON.stringify(result.config))throw Error('Valores ou taxas alterados. Clique em Calcular para atualizar o resultado.');}
  catch(error){invalidate(root);throw error;}
  return true;
 }
 function invalid(event,root){if(!event.target.closest?.('#pa-fixed-form'))return false;invalidate(root);if(fields.some(([key])=>key===event.target.name))selectView('adjust',root,false);return true;}
 function change(event){if(event.target.id!=='pa-fixed-chart')return false;chart=['linhas','areas','colunas'].includes(event.target.value)?event.target.value:'linhas';return true;}
 function referencesChanged(root){const f=root.querySelector('#pa-fixed-form');if(!f)return;capture(root);invalidate(root);}
 function mount(root){refs?.mount(root,()=>referencesChanged(root),()=>paintSummary(root));paintSummary(root);if(focusResult){focusResult=false;root.querySelector('#pa-fixed-panel-result')?.focus?.({preventScroll:true});root.querySelector('#pa-fixed-panel-result')?.scrollIntoView?.({behavior:'smooth',block:'start'});}}
 function preset(button,root){if(Object.hasOwn(button.dataset,'paFixedPanel')){selectView(button.dataset.paFixedPanel,root);return true;}if(refs?.action(button,root,()=>referencesChanged(root)))return true;if(!button.dataset.paFixedMonths)return false;const f=root.querySelector('#pa-fixed-form');if(!f)return false;f.querySelector('[name="months"]').value=button.dataset.paFixedMonths;draft=formData(f);invalidate(root);return true;}
 function summaryData(data){
 const value=k=>{const v=data[k];if(v==null||String(v).trim()==='')return null;const n=Number(v);return Number.isFinite(n)&&n>=0&&n<=100?n:null;};
 return products.map(([id])=>{
  const keys=id.startsWith('cdi')?['cdi']:id==='ipca'?['ipca','spread']:[id],rates=Object.fromEntries(keys.map(k=>[k,value(k)])),missing=keys.some(k=>rates[k]===null);
  let text='Taxa não informada';
  if(id==='ipca')text=(rates.ipca===null?'IPCA não informado':pct(rates.ipca)+' ao ano (IPCA histórico)')+' + '+(rates.spread===null?'juro real não informado':pct(rates.spread)+' ao ano (juro real)');
  else if(!missing)text=pct(annualRate(id,rates))+' ao ano'+(id==='selic'?' (referência; não é taxa de compra)':'');
  const states=keys.map(k=>['spread','fixed'].includes(k)?{mode:value(k)===null?'missing':'manual',stale:false}:refs?.status?.(k)||{mode:value(k)===null?'missing':'manual',stale:false});
  const status=missing?'Indisponível':states.some(x=>x.mode==='manual')?'Personalizada':states.some(x=>x.stale)?'Referência anterior; confira a data':'Referência consultada';
  return {id,text,status};
 });
 }
 function fundText(key){return customFunds.has(key)?'Valor personalizado apenas nesta simulação.':key==='initial'?'Capital livre para investir não cadastrado; zero é uma hipótese editável.':'Aporte mensal para investimentos não cadastrado; zero é uma hipótese editável.';}
 function paintSummary(root){
  const form=root?.querySelector('#pa-fixed-form');if(!form)return;
  const data=Object.fromEntries(fields.map(([k])=>[k,form.querySelector('[name="'+k+'"]')?.value??draft?.[k]??'']));
  for(const row of summaryData(data)){const n=root.querySelector('[data-pa-fixed-rate="'+row.id+'"]');if(n)n.textContent=row.text+' · '+row.status;}
  const stamp=root.querySelector('[data-pa-fixed-updated]');if(stamp)stamp.textContent=refs?.summary?.()||'Referências ainda não disponíveis.';
  for(const k of ['initial','deposit']){const n=root.querySelector('[data-pa-fixed-funding="'+k+'"]');if(n)n.textContent=fundText(k);}
 }
 const productCards=d=>'<fieldset><legend>Cenários para comparar</legend><div class="pa-grid3" style="width:100%">'+summaryData(d).map(row=>{const [id,label]=products.find(p=>p[0]===row.id);return '<label class="pa-card pa-check" style="align-items:flex-start;cursor:pointer"><input type="checkbox" name="product" value="'+id+'"'+(d.products.includes(id)?' checked':'')+'><span style="display:flex;flex-wrap:wrap;gap:8px;min-width:0;overflow-wrap:anywhere"><strong>'+label+'</strong><span data-pa-fixed-rate="'+id+'" aria-live="polite">'+esc(row.text+' · '+row.status)+'</span></span></label>';}).join('')+'</div></fieldset><p class="pa-note" data-pa-fixed-updated style="grid-column:1/-1">'+esc(refs?.summary?.()||'Referências ainda não disponíveis.')+'</p>';
 function selectView(next,root,focus=true){
 view=['adjust','refresh','result','info'].includes(next)?next:'';
 for(const n of root?.querySelectorAll('[data-pa-fixed-pane]')||[])n.hidden=n.dataset.paFixedPane!==view;
 for(const n of root?.querySelectorAll('[data-pa-fixed-panel]')||[])if(n.dataset.paFixedPanel)n.setAttribute('aria-expanded',String(n.dataset.paFixedPanel===view));
 const target=root?.querySelector(view?'#pa-fixed-panel-'+view:'#pa-fixed-cards');if(focus){target?.focus?.({preventScroll:true});target?.scrollIntoView?.({behavior:'smooth',block:'start'});}
 }
 const cards=()=>'<div id="pa-fixed-cards" class="pa-section-grid pa-inner-grid" role="group" aria-label="Consultas e ajustes da renda fixa" tabindex="-1" style="grid-column:1/-1">'+[['adjust','🛠️','Ajustar taxas'],['refresh','🔄','Atualizar taxas'],['result','📊','Resultado da simulação'],['info','ℹ️','Informações sobre os cálculos']].map(([id,icon,title])=>'<button type="button" class="pa-card pa-section-card" data-pa-fixed-panel="'+id+'" aria-controls="pa-fixed-panel-'+id+'" aria-expanded="'+(view===id)+'"><span aria-hidden="true">'+icon+'</span><strong>'+title+'</strong></button>').join('')+'</div>';
 const openPanel=(id,title)=>'<div id="pa-fixed-panel-'+id+'" class="pa-inner-panel" data-pa-fixed-pane="'+id+'" role="region" aria-label="'+title+'" tabindex="-1" style="grid-column:1/-1"'+(view===id?'':' hidden')+'><div class="pa-inner-return"><button type="button" data-pa-fixed-panel="">↑ Voltar aos cards</button></div><h3>'+title+'</h3>';
 const resultColumns=['Cenário','Taxa efetiva anual estimada','Total aportado','Valor futuro bruto','Rendimento bruto','Poder de compra estimado'];
 const resultCell=(value,label)=>'<td><span class="pa-fixed-cell-label">'+esc(label)+'</span>'+value+'</td>';
 const responsiveTables='<style>.pa-fixed-cell-label{display:none}@media screen and (max-width:580px){#pa-fixed-results table,#pa-fixed-results tbody{display:block;width:100%}#pa-fixed-results thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#pa-fixed-results tbody tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:12px 0;border-bottom:1px solid var(--pa-line)}#pa-fixed-results tbody th[scope="row"]{grid-column:1/-1;text-align:left;color:var(--pa-ink)!important;background:var(--pa-card)!important;font-size:12px;line-height:1.4}#pa-fixed-results tbody td{display:flex;flex-direction:column;gap:5px;padding:6px;min-width:0;white-space:normal;font-size:12px;overflow-wrap:break-word}#pa-fixed-results .pa-fixed-cell-label{display:block;font-size:11px;color:var(--pa-muted)}}</style>';
 function section({head,plot,core}){
 const d=draft||initialDraft(),input=(key,label,options='')=>'<label>'+label+'<input name="'+key+'" type="number" min="0" step="'+(fields.some(([k])=>k===key)?'any':'0.01')+'" '+options+' value="'+esc(d[key])+'"></label>';
 let html='<section id="pa-fixed-income" data-pa-section="fixed-income">'+head(4,'🏦 Simulador de Renda Fixa','fixed-income')+responsiveTables+'<article class="pa-card"><p>Simulação hipotética de valores brutos, sem desconto de impostos e custos. Rendimentos não garantidos. Independente do período dos lançamentos; não grava dados financeiros.</p>'+'<form id="pa-fixed-form" class="pa-form-grid">'+'<div>'+input('initial','Valor inicial para investir (R$)','max="1000000000" required')+'<small class="pa-note" data-pa-fixed-funding="initial">'+fundText('initial')+'</small></div><div>'+input('deposit','Aporte mensal de renda fixa (R$)','max="1000000000" required')+'<small class="pa-note" data-pa-fixed-funding="deposit">'+fundText('deposit')+'</small></div>'+'<p class="pa-note" style="grid-column:1/-1">Aportes reais dependem de Receita Recebida e da disponibilidade financeira. Ajustes aqui não alteram o planejamento.</p><label>Prazo da renda fixa (meses)<input name="months" type="number" min="1" max="600" step="1" required value="'+esc(d.months)+'"></label><div class="pa-tools">'+[[12,'1 ano'],[24,'2 anos'],[60,'5 anos'],[120,'10 anos'],[240,'20 anos']].map(([n,label])=>'<button type="button" data-pa-fixed-months="'+n+'">'+label+'</button>').join('')+'</div>'+productCards(d)+cards()+openPanel('adjust','Ajustar taxas')+'<div class="pa-grid3">'+fields.map(([key,label])=>'<div class="pa-rate-field">'+input(key,label,'max="100"')+(refs?.field(key)||'')+'</div>').join('')+'</div></div>'+openPanel('refresh','Atualizar taxas')+(refs?.markup()||'<p>Referências oficiais indisponíveis neste contexto. Informe as taxas manualmente.</p>')+'</div>'+openPanel('info','Informações sobre os cálculos')+'<div class="pa-fixed-premises"><strong>Premissas desta comparação</strong><ul><li>Taxas efetivas anuais constantes, convertidas em taxas mensais equivalentes. Aportes no fim de cada mês.</li><li>CDI: hipótese de 252 períodos úteis iguais por ano. 120% incide sobre a taxa diária equivalente, não sobre o capital. Sem calendário real de dias úteis.</li><li>IPCA+: composição multiplicativa da inflação com o juro real. Poupança: informe uma taxa efetiva hipotética; a regra legal de remuneração não é calculada.</li><li>Valores brutos: impostos, taxas e custos não descontados. Não há estimativa líquida. Não modela oscilação de preço, resgate antecipado, risco de crédito ou liquidez.</li><li>IPCA preenchido também desconta a inflação do valor futuro para mostrar poder de compra estimado em reais de hoje. Campo vazio não significa inflação zero.</li></ul></div></div><button type="submit">Calcular</button></form>'+openPanel('result','Resultado da simulação')+'<div id="pa-fixed-results">';
 if(!result)html+='<p role="status">Preencha os aportes, selecione os cenários e informe as taxas necessárias. Zero deve ser digitado explicitamente.</p>';
 else{
 const cfg=result.config,selected=products.filter(p=>cfg.chosen.includes(p[0])),value=r=>r.real;
 html+='<p><span>Simulação calculada em</span>: '+esc(new Date(result.calculatedAt).toLocaleString('pt-BR'))+'</p><p>'+esc([...new Set([fundText('initial'),fundText('deposit')])].join(' '))+'</p>'+(refs?.resultHTML(result.references)||'')+'<h3>Comparação bruta de renda fixa</h3><p>Aporte inicial: '+cash(cfg.initial)+' · Aporte mensal: '+cash(cfg.deposit)+' · <span>Prazo da renda fixa (meses)</span>: '+cfg.months+'.</p><p><strong>Taxas anuais usadas</strong></p><ul>'+fields.filter(([k])=>cfg.rates[k]!==null).map(([k,label])=>'<li><span>'+label+'</span>: <strong>'+pct(cfg.rates[k])+'</strong></li>').join('')+'</ul><p>Valores nominais brutos; impostos e custos não descontados. '+(cfg.rates.ipca===null?'Inflação não informada: poder de compra não estimado.':'Poder de compra estimado com inflação anual constante: '+pct(cfg.rates.ipca)+'.')+'</p><label>Tipo de gráfico<select id="pa-fixed-chart">'+['linhas','areas','colunas'].map(type=>'<option value="'+type+'"'+(chart===type?' selected':'')+'>'+({linhas:'Linhas',areas:'Áreas',colunas:'Colunas'})[type]+'</option>').join('')+'</select></label>';
 const series=selected.map(([id,label,color])=>({label,color,values:Array.from({length:cfg.months},(_,i)=>({period:i+1,label:String(i+1),value:point(cfg,id,i+1,core).value}))}));
 html+='<p>A variação mensal inclui os aportes; não representa a taxa de rentabilidade do investimento.</p>'+plot(series,{mode:chart,id:'Renda fixa: valores brutos estimados por mês'})+'<div class="pa-legend">'+selected.map(([,label,color])=>'<span style="border-color:'+color+'">'+label+'</span>').join('')+'</div><div class="pa-tablewrap"><table><thead><tr>'+resultColumns.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+result.rows.map(r=>'<tr><th scope="row">'+products.find(p=>p[0]===r.id)[1]+'</th>'+[pct(r.annual),cash(r.deposits),cash(r.value),cash(r.interest),cash(value(r))].map((v,i)=>resultCell(v,resultColumns[i+1])).join('')+'</tr>').join('')+'</tbody></table></div>';
 html+='<details><summary>Premissas usadas no resultado</summary><ul><li>Taxas efetivas anuais constantes, convertidas em taxas mensais equivalentes. Aportes no fim de cada mês.</li><li>CDI: hipótese de 252 períodos úteis iguais por ano. 120% incide sobre a taxa diária equivalente, não sobre o capital. Sem calendário real de dias úteis.</li><li>IPCA+: composição multiplicativa da inflação com o juro real. Poupança: informe uma taxa efetiva hipotética; a regra legal de remuneração não é calculada.</li><li>Valores brutos: impostos, taxas e custos não descontados. Não há estimativa líquida. Não modela oscilação de preço, resgate antecipado, risco de crédito ou liquidez.</li><li>IPCA preenchido também desconta a inflação do valor futuro para mostrar poder de compra estimado em reais de hoje. Campo vazio não significa inflação zero.</li></ul></details><details><summary>Comparar os prazos de exemplo</summary><p>Mesmos aportes e taxas informados; valores futuros brutos. O prazo livre acima continua sendo o cenário principal.</p><div class="pa-tablewrap"><table><thead><tr><th>Cenário</th>'+[1,2,5,10,20].map(n=>'<th>'+n+(n===1?' ano':' anos')+'</th>').join('')+'</tr></thead><tbody>'+selected.map(([id,label])=>'<tr><th scope="row">'+label+'</th>'+[12,24,60,120,240].map(n=>{try{return resultCell(cash(point(cfg,id,n,core).value),String(n/12)+(n===12?' ano':' anos'));}catch{return resultCell('Fora do limite de cálculo',String(n/12)+(n===12?' ano':' anos'));}}).join('')+'</tr>').join('')+'</tbody></table></div></details><p class="pa-note">Resultados calculados com as premissas informadas acima. Não classificam uma alternativa como melhor: orçamento, dívidas, reserva, objetivos, liquidez e risco também precisam ser avaliados. Projeções educativas, sem garantia de resultados.</p>';
 }
 return html+'</div></div></article></section>';
 }
 return {capture,reset,input,invalid,submit,change,preset,section,mount,summaryData,validatePrint,snapshot:()=>draft?JSON.parse(JSON.stringify(draft)):null};
}
window.PFFixedIncome={products,fields,read,annualRate,point,calculate,create};
})();
