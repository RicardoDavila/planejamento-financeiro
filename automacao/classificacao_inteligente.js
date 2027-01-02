/* IA-04: reuse the original full entry form on desktop/mobile. No persistence or requests. */
(()=>{'use strict';const C=window.PFEntryClassifier;if(!C)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),tr=s=>window.PFI18n?.translate(s)||s,label=s=>'<span>'+esc(tr(s))+'</span>',user=s=>'<span data-pf-i18n-skip>'+esc(s)+'</span>';
function install(){const $=id=>document.getElementById(id),form=$('formLancamento'),modal=$('modal'),description=$('descricao'),category=$('categoria'),subItem=$('subItem'),type=$('tipo'),edit=$('editId');if(!form||!modal||!description||!category||!subItem||!type||$('pfEntrySuggestion'))return;
 const box=document.createElement('section');box.id='pfEntrySuggestion';box.className='pf-entry-suggest';box.hidden=true;box.setAttribute('aria-labelledby','pfEntrySuggestionTitle');description.parentElement.after(box);
 let boundOwner=null,result=null,descriptionResult=null,descriptionRequest='',request='',message='',view='',mode='idle',applying=false;
 const owner=()=>{try{return window.PFPersonalAnalysis?.sessionOwner?.()||null;}catch{return null;}};
 const closed=()=>!form.isConnected||modal.hidden||modal.classList.contains('hidden');
 const visible=()=>!closed()&&(!form.getClientRects||form.getClientRects().length>0)&&!form.closest?.('[hidden]');
 const options=el=>Array.from(el.options||[],o=>String(o.value)),key=()=>JSON.stringify([dueDate(),description.value,type.value,edit?.value||'',category.value,subItem.value]);
 const rows=who=>typeof transacoes!=='undefined'&&Array.isArray(transacoes)?transacoes.filter(t=>!t?.user_id||String(t.user_id)===String(who)):[];
 const dueDate=()=>$('vencimento')?.value||'';
 const eligible=who=>C.officeEnabled(rows(who))&&type.value==='Despesa'&&!edit?.value;
 const history=who=>eligible(who)?C.officeHistory(rows(who),dueDate(),type.value,edit?.value):rows(who);
 const ruleFor=who=>eligible(who)?C.officeRule(description.value,dueDate(),type.value,edit?.value):null;
 function clear(){result=null;descriptionResult=null;descriptionRequest='';request='';message='';}
 function render(state='idle'){
  mode=state;const display=JSON.stringify([dueDate(),description.value,state,result,descriptionResult,message]);if(display===view&&!box.hidden)return;view=display;box.hidden=false;
  let html='<h3 id="pfEntrySuggestionTitle">'+label('Sugestões de descrição, rubrica e subitem')+'</h3><p class="pf-entry-note">'+label('Usa o histórico carregado da conta atual e o mesmo tipo de lançamento, sem limitar aos filtros da página. Nada é salvo automaticamente.')+'</p>';
  if(state==='locked'){box.innerHTML=html+'<p role="status">'+label('As sugestões ficam disponíveis após confirmar a conta e desbloquear a visualização dos dados. O preenchimento manual continua disponível.')+'</p>';return;}
  if(state==='blocked'){box.innerHTML=html+'<p role="status">'+label('A conta mudou. Feche e reabra o formulário antes de consultar sugestões.')+'</p>';return;}
  html+='<p id="pfEntryDescriptionHelp">'+label('Ao digitar pelo menos duas letras, consulte descrições já usadas. Em novos lançamentos, uma descrição igual completa o cadastro pelo histórico. Confira os campos antes de salvar.')+'</p><button type="button" data-entry-action="descriptions">'+label('Buscar descrições')+'</button>';
  if(descriptionResult){html+='<div class="pf-entry-descriptions" aria-live="polite"><h4>'+label('Descrições do histórico')+'</h4>';
   if(!descriptionResult.suggestions.length)html+='<p>'+label('Nenhuma descrição semelhante encontrada. Você pode manter ou escrever uma nova descrição.')+'</p>';
   descriptionResult.suggestions.forEach((s,i)=>{const id='pfEntryDescription'+i,action='pfEntryDescriptionUse'+i;html+='<article class="pf-entry-candidate"><h4 id="'+id+'">'+user(s.description)+'</h4><p>'+(s.rule?label('Empresa · Nova sede desde 01/01/2027'):label('Ocorrências no histórico:')+' '+s.count+' · '+label(s.match==='similar'?'Semelhança aproximada; confira o texto.':'Texto já utilizado; confira antes de usar.'))+'</p><button type="button" data-entry-action="description-use" data-entry-index="'+i+'" aria-labelledby="'+action+' '+id+'"><span id="'+action+'">'+label('Usar descrição')+'</span></button></article>';});
   if(descriptionResult.omitted)html+='<p>'+label('Há outras descrições. Digite mais letras para refinar a busca.')+'</p>';html+='</div>';
  }
  html+='<div class="pf-entry-actions"><button type="button" data-entry-action="find">'+label('Buscar sugestão')+'</button><button type="button" data-entry-action="correct">'+label('Corrigir manualmente')+'</button><button type="button" data-entry-action="ignore">'+label('Ignorar sugestão')+'</button></div><p role="status" aria-live="polite">'+label(message||'Digite uma descrição e busque uma sugestão. Os campos atuais serão preservados até você escolher usar uma classificação.')+'</p>';
  if(result){html+='<p>'+label(result.mode==='exact'?'Descrição igual após normalização.':result.mode==='similar'?'Descrições semelhantes por palavras em comum.':'Sem correspondência suficiente no histórico.')+' '+label('Referências consideradas:')+' '+result.matchedCount+'</p>';
   if(result.ambiguous)html+='<p class="pf-entry-warning">'+label('O histórico tem classificações divergentes. Nenhuma opção foi escolhida automaticamente; confira a origem antes de usar.')+'</p>';
   result.suggestions.forEach((s,i)=>{const heading='pfEntryCandidate'+i,action='pfEntryUse'+i;html+='<article class="pf-entry-candidate"><h4 id="'+heading+'">'+user(s.category)+' / '+(s.subItem?user(s.subItem):label('Sem sub-item'))+'</h4><p>'+label('Ocorrências de apoio:')+' '+s.count+' · '+label(s.count===1?'Apenas uma referência; evidência limitada.':'Frequência observada, não probabilidade de acerto.')+'</p><details><summary>'+label('Ver origem da sugestão')+'</summary><ul>'+s.sources.map(src=>'<li>'+user(src.description)+' · '+user(src.category)+' / '+(src.subItem?user(src.subItem):label('Sem sub-item'))+'</li>').join('')+'</ul><p>'+label('Mostra até três descrições distintas por alternativa. Não usa valores, observações ou dados de outras contas.')+'</p></details><button type="button" data-entry-action="use" data-entry-index="'+i+'" aria-labelledby="'+action+' '+heading+'"><span id="'+action+'">'+label('Usar sugestão')+'</span></button></article>';});
   if(result.omittedPairs)html+='<p>'+label('Outras combinações não exibidas:')+' '+result.omittedPairs+' · '+label('Informe uma descrição mais específica ou classifique manualmente.')+'</p>';
   if(result.unavailableCount)html+='<p>'+label('Referências ausentes ou ambíguas no cadastro atual, não sugeridas:')+' '+result.unavailableCount+'</p>';
  }
  if(eligible(boundOwner)){
   const matches=C.officeReview(rows(boundOwner),dueDate(),description.value,type.value,edit?.value);
   if(matches.length)html+='<p class="pf-entry-warning">'+label('Confira possíveis obrigações já cadastradas. IPTU integral e parcelas podem se referir ao mesmo imposto.')+'</p><ul>'+matches.map(t=>'<li>'+user(t.descricao)+' · '+user(t.vencimento)+' · '+user(t.status||'')+'</li>').join('')+'</ul>';
   html+='<details><summary>'+label('Escritório · vigência das sugestões')+'</summary><p>'+label('Até 31/12/2026 vale o histórico. A partir de 01/01/2027, use Empresa para IPTU Escritório, Parcelamento IPTU Escritório I ou II e Condomínio Escritório. Nenhuma cobrança é gerada. Confira os compromissos antigos antes de salvar.')+'</p></details>';
  }
  html+='<details><summary>'+label('Como a sugestão funciona')+'</summary><p>'+label('Compara apenas descrições e classificações anteriores. Ignora acentos, maiúsculas e pontuação; na semelhança por palavras, ignora termos comuns e números isolados. Isso pode reunir descrições de contextos diferentes: sempre confira.')+'</p><p>'+label('Descrições iguais têm prioridade. Sem igualdade, exige coincidência de pelo menos dois termos e similaridade mínima de dois terços; uma palavra isolada só corresponde à mesma palavra isolada.')+'</p><p>'+label('Não inventa rubricas ou subitens, não aprende com o rascunho e não altera lançamentos anteriores. O registro editado não serve como sua própria referência.')+'</p><p>'+label('Usar preenche o rascunho e mantém as regras originais dos campos, inclusive escolhas manuais de PF/PJ. Confira os dados e salve pelo botão original do formulário.')+'</p></details>';
  box.innerHTML=html;
 }
 function guard(){if(closed()){boundOwner=null;clear();view='';box.hidden=true;box.innerHTML='';return false;}const who=owner();if(!visible()){clear();view='';box.hidden=true;box.innerHTML='';return false;}if(!who){clear();render('locked');return false;}if(boundOwner===null)boundOwner=who;if(boundOwner!==who){clear();render('blocked');return false;}if(result&&request!==key()||descriptionResult&&descriptionRequest!==key()){clear();message='Os campos mudaram. Busque novamente antes de usar uma sugestão.';render();}else if(!result&&!descriptionResult&&(view===''||['locked','blocked'].includes(mode)))render();return true;}
 function calculateDescriptions(who){return (eligible(who)?C.officeOptions:C.descriptions)(rows(who),{due:dueDate(),description:description.value,type:type.value,editId:edit?.value||''});}
 function findDescriptions(){if(!guard())return;const who=owner();try{const next=calculateDescriptions(who);if(owner()!==who||boundOwner!==who){guard();return;}clear();descriptionResult=next;descriptionRequest=key();message=next.suggestions.some(s=>s.rule)?'Confira a vigência e a obrigação antes de salvar.':'As descrições vêm do histórico. Nada será substituído sem sua escolha.';render('descriptions');}catch{clear();message='Não foi possível consultar as sugestões. O formulário continua disponível para preenchimento manual.';render();}}
 function useDescription(index){if(!guard()||!descriptionResult)return;const who=owner(),candidate=descriptionResult.suggestions[index];if(!candidate)return;try{const current=calculateDescriptions(who);if(owner()!==who||boundOwner!==who){guard();return;}if(descriptionRequest!==key()||JSON.stringify(current)!==JSON.stringify(descriptionResult)){clear();message='O histórico ou as referências mudaram. Busque novamente antes de usar uma sugestão.';render();return;}applying=true;try{description.value=candidate.description;description.dispatchEvent(new Event('input',{bubbles:true}));description.dispatchEvent(new Event('change',{bubbles:true}));}finally{applying=false;}if(auto.size){description.focus();return;}clear();message='Descrição preenchida no rascunho. Rubrica e subitem não foram alterados. Confira os dados antes de salvar.';render('description-accepted');description.focus();}catch{clear();message='Não foi possível aplicar a sugestão. Confira os campos e classifique manualmente.';render();}}
 function calculate(who){return C.suggest(history(who),{description:description.value,type:type.value,editId:edit?.value||'',categories:options(category),subItems:options(subItem)});}
 function find(){if(!guard())return;if(ruleFor(owner())){fillHistory();return;}const who=owner();try{const next=calculate(who);if(owner()!==who||boundOwner!==who){guard();return;}result=next;request=key();message=next.mode==='short'?'Informe uma descrição de até 500 caracteres com palavras informativas.':next.suggestions.length?'Confira as alternativas e a origem. Usar apenas preenche o rascunho.':'Nenhuma sugestão segura foi encontrada. Mantenha os campos atuais ou classifique manualmente.';render('results');}catch{clear();message='Não foi possível consultar as sugestões. O formulário continua disponível para preenchimento manual.';render();}}
 function use(index){if(!guard()||!result)return;const who=owner(),candidate=result.suggestions[index];if(!candidate)return;
  if(request!==key()){clear();message='Os campos mudaram. Busque novamente antes de usar uma sugestão.';render();return;}
  try{const current=calculate(who);if(owner()!==who||boundOwner!==who){guard();return;}if(JSON.stringify(current.suggestions)!==JSON.stringify(result.suggestions)||!options(category).includes(candidate.category)||!options(subItem).includes(candidate.subItem)){clear();message='O histórico ou as referências mudaram. Busque novamente antes de usar uma sugestão.';render();return;}
   const before={category:category.value,subItem:subItem.value};applying=true;try{category.value=candidate.category;category.dispatchEvent(new Event('change',{bubbles:true}));if(!options(subItem).includes(candidate.subItem))throw Error();subItem.value=candidate.subItem;subItem.dispatchEvent(new Event('change',{bubbles:true}));if(category.value!==candidate.category||subItem.value!==candidate.subItem)throw Error();}catch{category.value=before.category;category.dispatchEvent(new Event('change',{bubbles:true}));subItem.value=before.subItem;subItem.dispatchEvent(new Event('change',{bubbles:true}));throw Error();}finally{applying=false;}
   clear();message='Classificação preenchida no rascunho. Nada foi salvo; revise e use o botão original para salvar.';render('accepted');category.focus();
  }catch{clear();message='Não foi possível aplicar a sugestão. Confira os campos e classifique manualmente.';render();}
 }
 box.addEventListener('click',e=>{const b=e.target.closest?.('[data-entry-action]');if(!b||!guard())return;const action=b.dataset.entryAction;if(action==='descriptions')findDescriptions();else if(action==='description-use')useDescription(Number(b.dataset.entryIndex));else if(action==='find')find();else if(action==='use')use(Number(b.dataset.entryIndex));else if(action==='ignore'){clear();message='Sugestão ignorada. Os campos e os registros não foram alterados.';render('ignored');}else if(action==='correct'){const wasDescription=mode==='descriptions'||mode==='description-accepted';clear();message=wasDescription?'Edite a descrição no campo original. Nada foi salvo.':'Escolha a rubrica e o subitem nos campos originais. Nada foi aplicado ou salvo.';render('manual');(wasDescription?description:category).focus();}});
 const manual=new Set(),auto=new Map();
 let filling=false;
 const norm=v=>String(v??'').trim().replace(/\s+/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function put(id,value){
  const el=$(id);
  if(!el||manual.has(id)||value==null||el.options&&!options(el).includes(String(value)))return;
  if(!auto.has(id))auto.set(id,el.value);
  el.value=String(value);
  el.dispatchEvent(new Event('change',{bubbles:true}));
 }
 function fillHistory(){
  if(filling||edit?.value||!guard())return;
  filling=true;
  try{
   for(const [id,value] of auto)put(id,value);
   auto.clear();
   const name=norm(description.value),due=$('vencimento')?.value;
   if(name.length<2||name==='sem descricao')return;
   const list=history(boundOwner).filter(t=>norm(t.descricao)===name&&t.vencimento&&(!due||t.vencimento<=due)
    &&(!manual.has('tipo')||type.value===t.tipo)
    &&(!manual.has('categoria')||category.value===t.categoria)
    &&(!manual.has('subItem')||subItem.value===t.subItem)
    &&(!manual.has('desktop-edit-person')||$('desktop-edit-person').value===t.tipoPessoa))
    .sort((a,b)=>String(b.vencimento).localeCompare(String(a.vencimento))||Number(b.id)-Number(a.id));
   const rule=ruleFor(boundOwner);
   if(rule){
    const cat=options(category).find(v=>norm(v)===norm(rule.category));
    if(cat)put('categoria',cat);
    if(cat&&category.value===cat)put('subItem',options(subItem).find(v=>norm(v)===norm(rule.subItem)));
    clear();message='Nova sede desde 01/01/2027. Confira a obrigação, a parcela e o valor antes de salvar.';render();return;
   }
   if(!list.length)return;
   const last=list[0];
   if(list.some(t=>t.tipo!==last.tipo||t.tipoPessoa&&last.tipoPessoa&&t.tipoPessoa!==last.tipoPessoa)){
    clear();message='Há mais de um histórico. Escolha o tipo e a pessoa para completar.';render();return;
   }
   put('tipo',last.tipo);
   put('categoria',last.categoria);
   if(category.value===last.categoria)put('subItem',last.subItem);
   put('desktop-edit-person',last.tipoPessoa);
   if(Number(last.valor)>0)put('valor',Number(last.valor).toFixed(2));
   put('observacao',last.observacao||'');
   if(!manual.has('vencimento')&&due){
    const [y,m]=due.split('-').map(Number);
    const day=Math.min(Number(last.vencimento.slice(8,10)),new Date(y,m,0).getDate());
    if(day)put('vencimento',due.slice(0,8)+String(day).padStart(2,'0'));
   }
   if(!manual.has('status')&&!$('dataPg')?.value)window.verificarStatusAutomaticoModal?.();
   clear();message='Dados do histórico preenchidos. Confira vencimento, valor e rubrica antes de salvar.';render();
  }finally{filling=false;}
 }
 function track(e){
  if(filling||edit?.value)return;
  const id=e.target.id;
  if(id!=='descricao'&&id){manual.add(id);auto.delete(id);}
  if(e.type==='change'&&['vencimento','descricao','desktop-edit-person','tipo','categoria','subItem'].includes(id))fillHistory();
 }
 form.addEventListener('change',track);
 form.addEventListener('input',e=>{track(e);if(e.target===description&&!applying&&!filling)fillHistory();});
 form.addEventListener('reset',()=>{manual.clear();auto.clear();});
 function changed(e){if(filling||applying||![$('vencimento'),description,type,category,subItem,edit].includes(e.target))return;if(!guard())return;if(result||request||descriptionResult){clear();message='Os campos mudaram. Busque novamente antes de usar uma sugestão.';render();}if(e.target===description&&e.type==='input')findDescriptions();}
 form.addEventListener('input',changed);form.addEventListener('change',changed);form.addEventListener('reset',()=>{boundOwner=owner();clear();view='';});
 new MutationObserver(guard).observe(modal,{attributes:true,attributeFilter:['class','hidden','style']});new MutationObserver(guard).observe(document.body,{attributes:true,attributeFilter:['class']});window.addEventListener?.('focus',guard);setInterval(guard,500);guard();
 window.PFEntryClassification={clear(){clear();view='';guard();}};
}
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();}
})();
