/* 14-B: read the official shared expense criteria; never write entries or planning. */
(()=>{'use strict';
const C=window.PFAnalysisMath;if(!C)return;
const scopes=plan=>[...new Map((plan?.settings||[]).map(s=>[JSON.stringify([s.account,s.person]),{account:s.account,person:s.person}])).values()];
function lookup(plan,scope,row){const p=C.validatePlan(plan),f={account:scope.account,person:scope.person};return {...C.classification(row,C.settings(p,f)),essential:row.tipo==='Despesa'?C.classification(row,C.settings(p,f)).essential:'not_applicable'};}
function install(){
 const $=id=>document.getElementById(id),api=()=>window.PFPersonalAnalysis,owner=()=>{try{return api()?.authenticatedOwner?.()||null}catch{return null}};
 const specs=[{key:'entry',form:'formLancamento',modal:'modal',type:'tipo',rubric:'categoria',sub:'subItem',description:'descricao',visible:m=>!m.hidden&&!m.classList.contains('hidden')},{key:'quick',form:'formLancamentoRapidoV43',modal:'modalLancamentoRapidoV43',type:'v43Tipo',rubric:'v43Categoria',sub:'v43SubItem',description:'v43Descricao',visible:m=>m.classList.contains('aberto')&&m.getAttribute('aria-hidden')!=='true'}];
 const controllers=[];
 for(const spec of specs){
  const form=$(spec.form),modal=$(spec.modal),description=$(spec.description),rubric=$(spec.rubric),sub=$(spec.sub),type=$(spec.type);if(!form||!modal||!description||!rubric||!sub||!type||$('pfCriteria-'+spec.key))continue;
  const box=document.createElement('section');box.id='pfCriteria-'+spec.key;box.className='pf-entry-criteria';box.hidden=true;box.setAttribute('aria-label','Classificação de despesas');
  const make=(id,labelText,items)=>{const label=document.createElement('label'),title=document.createElement('span'),select=document.createElement('select');title.textContent=labelText;select.id=id;for(const [value,text]of items){const o=document.createElement('option');o.value=value;o.textContent=text;select.append(o)}label.append(title,select);box.append(label);return select;};
  const scope=make(box.id+'-scope','Escopo da classificação',[]),financial=make(box.id+'-financial','Natureza',[['unknown','Não classificado'],['financial','Financeiro'],['nonfinancial','Não financeiro'],['conflict','Classificação em conflito']]),essential=make(box.id+'-essential','Essencialidade',[['unknown','Não classificado'],['essential','Essencial'],['nonessential','Não essencial'],['conflict','Classificação em conflito'],['not_applicable','Não se aplica']]);
  financial.disabled=essential.disabled=true;const status=document.createElement('p');status.id=box.id+'-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');box.append(status);financial.setAttribute('aria-describedby',status.id);essential.setAttribute('aria-describedby',status.id);
  description.parentElement.before(box);
  let serial=0,boundOwner=null,signature='',choice='';
  const visible=()=>form.isConnected&&spec.visible(modal),snapshot=()=>JSON.stringify([owner(),type.value,rubric.value,sub.value,scope.value]);
  function message(text){status.textContent=text;}
  function clear(){serial++;signature='';choice='';boundOwner=null;scope.replaceChildren();financial.value=essential.value='unknown';box.hidden=true;message('');}
  function invalidate(){serial++;scope.replaceChildren();financial.value=essential.value='unknown';scope.disabled=true;box.hidden=false;message('Consultando a classificação cadastrada…');}
  async function refresh(){
   if(!visible()){clear();return}const who=owner();if(!who){clear();box.hidden=false;message('Confirme a conta para consultar as classificações.');return}
   if(boundOwner&&boundOwner!==who){clear()};boundOwner=who;const current=[type.value,rubric.value,sub.value],selected=choice;invalidate();const request=serial;
   try{
    if(!api()?.planningSnapshot)throw Error('Planejamento indisponível');
    const raw=await api().planningSnapshot();
    if(request!==serial||!visible()||owner()!==who||JSON.stringify(current)!==JSON.stringify([type.value,rubric.value,sub.value]))return;
    if(!raw)throw Error('Planejamento indisponível');const plan=C.validatePlan(raw),available=scopes(plan);scope.replaceChildren();
    const option=(value,text)=>{const o=document.createElement('option');o.value=value;o.textContent=text;scope.append(o)};
    option('','Selecione o escopo');for(const f of available)option(JSON.stringify([f.account,f.person]),f.account+' · '+f.person);
    const chosen=available.find(f=>JSON.stringify([f.account,f.person])===selected)||(available.length===1?available[0]:null);
    scope.value=chosen?JSON.stringify([chosen.account,chosen.person]):'';scope.disabled=!available.length;choice=scope.value;
    if(!chosen){financial.value='unknown';essential.value=type.value==='Despesa'?'unknown':'not_applicable';message(available.length?'Selecione a conta e a pessoa do padrão que deseja consultar.':'Nenhuma classificação cadastrada. Defina o padrão em Meu Planejamento Financeiro.');signature=snapshot();return}
    const result=lookup(plan,chosen,{tipo:type.value,categoria:rubric.value,subItem:sub.value});financial.value=result.financial;essential.value=result.essential;
    message('Padrão compartilhado do escopo selecionado. Para alterar, use Meu Planejamento Financeiro.');signature=snapshot();
   }catch{
    if(request!==serial||owner()!==who||!visible())return;scope.replaceChildren();scope.disabled=true;choice='';financial.value=essential.value='unknown';message('Não foi possível consultar o planejamento. Os dados do lançamento foram preservados.');signature='';
   }
  }
  function guard(){if(!visible()){if(boundOwner||!box.hidden)clear();return}if(!owner()||boundOwner&&owner()!==boundOwner){clear();refresh();return}if(signature!==snapshot())refresh();}
  form.addEventListener('change',e=>{if([type,rubric,sub,scope].includes(e.target)){if(e.target===scope)choice=scope.value;refresh()}});
  form.addEventListener('focusin',()=>{if(!boundOwner||signature!==snapshot())refresh()});
  form.addEventListener('reset',()=>{clear();queueMicrotask(refresh)});
  new MutationObserver(guard).observe(modal,{attributes:true,attributeFilter:['class','hidden','aria-hidden','style']});
  controllers.push({guard,refresh,clear});guard();
 }
 if(controllers.length){new MutationObserver(()=>controllers.forEach(c=>c.guard())).observe(document.body,{attributes:true,attributeFilter:['class']});window.addEventListener?.('focus',()=>controllers.forEach(c=>c.refresh()));window.addEventListener?.('pageshow',()=>controllers.forEach(c=>c.refresh()));window.addEventListener?.('pagehide',()=>controllers.forEach(c=>c.clear()));}
 try{const client=window.pfdClient||(typeof supabaseCliente!=='undefined'?supabaseCliente:null)||window.supabaseCliente;client?.auth?.onAuthStateChange?.(()=>queueMicrotask(()=>controllers.forEach(c=>c.guard())))}catch{}
 window.PFExpenseCriteria={lookup,scopes,refresh:()=>Promise.all(controllers.map(c=>c.refresh()))};
}
window.PFExpenseCriteria={lookup,scopes};
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install()}
})();
