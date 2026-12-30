/* Ferramentas financeiras. Uma instância por aplicativo, sem escrita no cadastro. */
(()=>{
'use strict';
function install(){
 const $=id=>document.getElementById(id),body=document.body;
 const calendar=$('modalCalendarioFinanceiro'),calc=$('modalCalculadora'),display=$('calcDisplay');
 if(!calendar||!calc||!display||$('pfQuickTools'))return;
 const dock=document.createElement('div');
 dock.id='pfQuickTools';dock.className='no-print';dock.hidden=true;
 const views=new Set(['dashboard','entries','cadastro','new','charts','analysis','tools']);
 function allowed(){
  try{
   if(typeof protecaoAutenticada==='undefined'||protecaoAutenticada!==true||body.classList.contains('auth-pendente'))return false;
   window.pfdAssert?.();return true;
  }catch{return false;}
 }
 const visible=n=>!!n?.getClientRects().length;
 const eligible=()=>views.has(body.dataset.pfDashView)||body.classList.contains('pf-mobile-layout')||
  visible($('formLancamento'))||visible($('pfBankAudit'))||visible($('pfAnalysisPage'));
 const protectedPanel=()=>$('painelGerencial')?.classList.contains('pf-painel-oculto');
 const isCal=()=>calendar.classList.contains('aberto'),isCalc=()=>!calc.classList.contains('hidden');
 function button(label,icon){
  const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);
  const i=document.createElement('i');i.className='fa-solid fa-'+icon;i.setAttribute('aria-hidden','true');b.append(i);return b;
 }
 const calKey=button('Calendário financeiro','calendar-days'),calcKey=button('Calculadora','calculator');
 for(const [b,modal] of [[calKey,calendar],[calcKey,calc]]){
  b.setAttribute('aria-controls',modal.id);b.setAttribute('aria-haspopup','dialog');dock.append(b);
 }
 body.append(dock);
 // Mesmos símbolos dos cartões quando a fonte de ícones não estiver disponível.
 function checkIcons(){
  if(document.fonts&&[...document.fonts].some(f=>f.family.includes('Font Awesome')&&f.status==='loaded'))return;
  for(const [key,symbol] of [[calKey,'📅'],[calcKey,'🧮']]){
   const icon=key.firstElementChild;icon.className='';icon.textContent=symbol;
  }
 }
 if(document.fonts)document.fonts.ready.then(checkIcons);
 const copy=button('Copiar resultado','copy'),status=document.createElement('span');
 copy.id='pfCopyResult';copy.className='no-print';copy.append(' Copiar resultado');
 status.id='pfCopyStatus';status.className='no-print';status.setAttribute('role','status');
 display.after(copy,status);
 let origin=null,active=null,attempt=0;
 function clear(){attempt++;if(status.textContent)status.textContent='';}
 copy.onclick=async()=>{
  if(!allowed()||!isCalc())return;
  const value=display.value,token=++attempt;
  try{
   await navigator.clipboard.writeText(value);
   if(token===attempt&&allowed()&&isCalc()&&value===display.value)status.textContent='Resultado copiado';
  }catch{
   if(token!==attempt||!allowed()||!isCalc()||value!==display.value)return;
   display.focus({preventScroll:true});display.select();
   status.textContent='Resultado selecionado. Use a opção Copiar.';
  }
 };
 function refresh(){
  const ok=allowed(),privateView=protectedPanel();
  if((!ok||privateView)&&isCal()){
   window.fecharCalendarioFinanceiro();
   $('cal45Grid').replaceChildren();$('cal45Detail').replaceChildren();
  }
  if(!ok&&isCalc())window.fecharCalculadora();
  const opened=isCal()||isCalc();
  dock.hidden=!ok||opened||!eligible()||!!$('pfIaDialog')?.open;
  calKey.hidden=!!privateView;
  if(!isCalc())clear();
  if(active&&!opened){
   active=null;
   if(ok&&origin?.isConnected&&visible(origin))origin.focus({preventScroll:true});
   origin=null;
  }
 }
 function open(b,modal,fn){
  refresh();if(dock.hidden||b.hidden||typeof fn!=='function')return;
  if(!origin||!origin.isConnected)origin=b;
  fn();
  active=modal;
  refresh();
  if(modal===calendar)calendar.querySelector('button[onclick*="fecharCalendarioFinanceiro"]')?.focus({preventScroll:true});
 }
 for(const b of [calKey,calcKey])b.addEventListener('pointerdown',()=>{
  const el=document.activeElement;origin=el&&el!==body&&!dock.contains(el)?el:b;
 });
 calKey.onclick=()=>open(calKey,calendar,window.abrirCalendarioFinanceiro);
 calcKey.onclick=()=>open(calcKey,calc,window.abrirCalculadora);
 calc.addEventListener('click',e=>{if(e.target.closest('[data-calc]'))clear();});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&active&&(isCal()||isCalc())){
   e.preventDefault();e.stopImmediatePropagation();
   if(active===calendar)window.fecharCalendarioFinanceiro();else window.fecharCalculadora();
   return;
  }
  if(isCalc()&&!e.ctrlKey&&!e.metaKey&&/^(?:[0-9,.+*/%=c-]|Backspace|Enter)$/i.test(e.key))clear();
 },true);
 const watch=new MutationObserver(refresh);
 for(const el of [body,calendar,calc,$('painelGerencial'),$('pfIaDialog'),$('formLancamento')?.closest('.fixed')]){
  if(el)watch.observe(el,{attributes:true,attributeFilter:['class','data-pf-dash-view','open','hidden','aria-hidden']});
 }
 document.addEventListener('click',()=>requestAnimationFrame(refresh),true);
 window.addEventListener('pageshow',refresh);refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
