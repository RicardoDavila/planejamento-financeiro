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
 const desktop=()=>!body.classList.contains('pf-mobile-layout')&&window.matchMedia('(min-width:901px) and (pointer:fine)').matches;
 const panels=[calendar,calc],positions=new Map();
 const opened=m=>m===calendar?isCal():isCalc();
 const clamp=(v,max)=>Math.max(8,Math.min(v,max-8));
 function move(m,x,y){
  const r=m.getBoundingClientRect();
  const left=clamp(x,document.documentElement.clientWidth-r.width),top=clamp(y,window.innerHeight-r.height);
  positions.set(m,{left,top});
  m.style.left=left+'px';m.style.top=top+'px';
 }
 function front(m){
  active=m;
  for(const panel of panels)panel.dataset.pfFront=String(m===panel);
 }
 function arrange(){
  const wide=desktop();
  const remaining=panels.find(opened);
  const restore=active&&!opened(active)&&remaining;
  if((!active||!opened(active))&&remaining)front(remaining);
  for(const panel of panels){
   const open=opened(panel);
   panel.dataset.pfFloating=String(wide&&open);
   panel.dataset.pfPaused=String(!wide&&open&&panel!==active);
   const modal=String(!wide);
   if(panel.getAttribute('aria-modal')!==modal)panel.setAttribute('aria-modal',modal);
   if(!open)positions.delete(panel);
   if(!wide||!open){
    panel.style.removeProperty('left');panel.style.removeProperty('top');
   }else if(positions.has(panel)){
    const pos=positions.get(panel);move(panel,pos.left,pos.top);
   }
  }
  if(restore)(remaining===calc?display:calendar.querySelector('button'))?.focus({preventScroll:true});
 }
 calendar.setAttribute('role','dialog');calendar.setAttribute('aria-labelledby','cal45Titulo');
 for(const panel of panels){
  const handle=panel===calendar?panel.querySelector('.cal45-head'):$('tituloCalculadora').parentElement.parentElement;
  handle.dataset.pfDrag='true';
  let drag=null;
  panel.addEventListener('focusin',()=>front(panel));
  panel.addEventListener('pointerdown',()=>front(panel),true);
  handle.addEventListener('pointerdown',e=>{
   if(!desktop()||e.button!==0||e.target.closest('button,a,input,select,textarea'))return;
   const r=panel.getBoundingClientRect();
   drag={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};
   handle.setPointerCapture(e.pointerId);e.preventDefault();
   if(!panel.contains(document.activeElement))(panel===calc?display:panel.querySelector('button'))?.focus({preventScroll:true});
  });
  handle.addEventListener('pointermove',e=>{
   if(drag&&drag.id===e.pointerId&&desktop())move(panel,e.clientX-drag.x,e.clientY-drag.y);
  });
  handle.addEventListener('lostpointercapture',()=>{drag=null;});
  panel.addEventListener('keydown',e=>{
   if(!desktop()||!e.altKey)return;
   const arrow={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];
   if(!arrow)return;
   const r=panel.getBoundingClientRect();e.preventDefault();move(panel,r.left+arrow[0],r.top+arrow[1]);
  });
 }
 // Testa apenas a faixa dos atalhos. Voltar ao topo já evita o próprio conjunto.
 let pending=0;
 function placeDock(){
  pending=0;
  if(dock.hidden||desktop()){dock.style.removeProperty('translate');dock.style.removeProperty('visibility');return;}
  const vp=window.visualViewport,h=vp?.height||window.innerHeight;
  const r=dock.getBoundingClientRect();
  const right=r.left-(parseFloat(dock.style.translate)||0);
  const base=window.innerHeight-parseFloat(getComputedStyle(dock).bottom)-r.height;
  const start=Math.min(base,h-r.height-8);
  const obstacles='button,a,input,textarea,select,[role="button"],[contenteditable="true"],nav,footer,header.bar,.sticky';
  let y=start,x=right;
  while(y>=8){
   let next=y,edge=x;
   const checked=new Set();
   for(const dx of [4,r.width/2,r.width-4]){
    for(let dy=4;dy<r.height;dy+=12){
     for(const el of document.elementsFromPoint(x+dx,y+dy)){
      if(checked.has(el)||dock.contains(el))continue;
      checked.add(el);
      // Uma célula pode ocupar a largura toda. Meça somente o texto monetário.
      if(el.matches?.('b,strong,span,td,.valor')&&/\d[.,]\d{2}\b/.test(el.textContent)){
       const range=document.createRange();range.selectNodeContents(el);
       for(const box of range.getClientRects()){
        if(box.left<x+r.width&&box.right>x&&box.bottom>y&&box.top<y+r.height)edge=Math.min(edge,box.left-r.width-6);
       }
      }
      const hit=el.closest(obstacles);
      if(!hit||dock.contains(hit)||hit.id==='pfBackToTop')continue;
      next=Math.min(next,hit.getBoundingClientRect().top-r.height-8);
     }
    }
   }
   if(next<y){y=next;x=right;continue;}
   if(edge<x&&edge>=Math.max(8,right-132)){x=edge;continue;}
   break;
  }
  dock.style.visibility=y<8?'hidden':'';
  const offset=Math.min(0,y-base);
  dock.style.translate=(x-right)+'px '+offset+'px';
 }
 function scheduleDock(){if(!pending&&!desktop())pending=requestAnimationFrame(placeDock);}
 document.addEventListener('scroll',scheduleDock,{capture:true,passive:true});
 window.addEventListener('resize',refresh);
 window.visualViewport?.addEventListener('resize',scheduleDock);
 window.visualViewport?.addEventListener('scroll',scheduleDock);
 function refresh(){
  const ok=allowed(),privateView=protectedPanel();
  if((!ok||privateView)&&isCal()){
   window.fecharCalendarioFinanceiro();
   $('cal45Grid').replaceChildren();$('cal45Detail').replaceChildren();
  }
  if(!ok&&isCalc())window.fecharCalculadora();
  const opened=isCal()||isCalc();
  arrange();
  dock.hidden=!ok||(!desktop()&&opened)||!eligible()||!!$('pfIaDialog')?.open;
  calKey.hidden=!!privateView;
  calKey.setAttribute('aria-expanded',String(isCal()));
  calcKey.setAttribute('aria-expanded',String(isCalc()));
  if(desktop())placeDock();else scheduleDock();
  if(!isCalc())clear();
  if(active&&!opened){
   active=null;
   if(ok&&origin?.isConnected&&visible(origin)&&(!document.activeElement||document.activeElement===body||panels.some(m=>m.contains(document.activeElement))))origin.focus({preventScroll:true});
   origin=null;
  }
 }
 function open(b,modal,fn){
  refresh();if(dock.hidden||b.hidden||typeof fn!=='function')return;
  if(!origin||!origin.isConnected)origin=b;
  if(!opened(modal))fn();
  front(modal);
  refresh();
  if(modal===calc)display.focus({preventScroll:true});
  else calendar.querySelector('button[onclick*="fecharCalendarioFinanceiro"]')?.focus({preventScroll:true});
 }
 for(const b of [calKey,calcKey])b.addEventListener('pointerdown',()=>{
  if(isCal()||isCalc())return;
  const el=document.activeElement;origin=el&&el!==body&&!dock.contains(el)?el:b;
 });
 calKey.onclick=()=>open(calKey,calendar,window.abrirCalendarioFinanceiro);
 calcKey.onclick=()=>open(calcKey,calc,window.abrirCalculadora);
 calc.addEventListener('click',e=>{if(e.target.closest('[data-calc]'))clear();});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&active&&opened(active)&&!$('pfIaDialog')?.open&&(!desktop()||active.contains(e.target)||dock.contains(e.target))){
   e.preventDefault();e.stopImmediatePropagation();
   if(active===calendar)window.fecharCalendarioFinanceiro();else window.fecharCalculadora();
   return;
  }
  if(isCalc()&&calc.contains(e.target)&&!e.ctrlKey&&!e.metaKey&&/^(?:[0-9,.+*/%=c-]|Backspace|Enter)$/i.test(e.key))clear();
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
