/* IA-06.1: rearrange the existing dialog, without recreating fields or conversation. */
(()=>{'use strict';
function install(){
 const $=id=>document.getElementById(id),dialog=$('pfIaDialog'),messages=$('pfIaMessages'),close=$('pfIaClose');
 if(!dialog||!messages||!close||$('pfIaContent'))return;
 const shell=dialog.querySelector('.ia-shell'),header=dialog.querySelector('header'),footer=dialog.querySelector('.ia-footer');
 const controls=dialog.querySelector('.ia-controls'),notice=$('pfIaNotice'),consent=$('pfIaConsent'),chips=dialog.querySelector('.ia-chips');
 if(!shell||!header||!footer||!controls||!notice||!consent||!chips)return;
 const content=document.createElement('div');content.id='pfIaContent';content.tabIndex=0;content.setAttribute('role','region');
 shell.insertBefore(content,footer);content.append(controls,...($('pfIaPrivacy')?[$('pfIaPrivacy')]:[notice,consent]),chips,messages);
 const actions=document.createElement('div');actions.className='ia-header-actions';
 const maximize=document.createElement('button');maximize.id='pfIaMaximize';maximize.type='button';maximize.className='ia-size-toggle';
 header.append(actions);actions.append(maximize,close);
 let expanded=false;
 const tr=s=>window.PFI18n?.translate?.(s)||s;
 function labels(){const label=expanded?'Restaurar assistente':'Maximizar assistente';maximize.textContent=expanded?'▣':'⛶';maximize.setAttribute('aria-label',tr(label));maximize.title=tr(label);maximize.setAttribute('aria-pressed',String(expanded));content.setAttribute('aria-label',tr('Área de consultas e respostas'));}
 function fit(){
  const v=window.visualViewport,w=Math.max(1,v?.width||window.innerWidth),h=Math.max(1,v?.height||window.innerHeight);
  const compact=w<=820||Boolean(window.matchMedia?.('(pointer:coarse)')?.matches),gap=expanded?(compact?4:8):(compact?8:16);
  const width=Math.max(1,compact||expanded?w-gap*2:Math.min(900,w-gap*2));
  const height=Math.max(1,compact?h-gap*2:Math.min(expanded?Infinity:780,h*.9));
  for(const [key,value] of Object.entries({width,height,left:(v?.offsetLeft||0)+(w-width)/2,top:(v?.offsetTop||0)+(h-height)/2}))dialog.style.setProperty('--pf-ia-layout-'+key,value+'px');
  dialog.dataset.compact=String(compact);dialog.dataset.short=String(h<560);dialog.dataset.maximized=String(expanded);
 }
 maximize.addEventListener('click',()=>{expanded=!expanded;labels();fit();});
 // Existing handlers still own sending, consent, close, cancellation and account changes.
 new MutationObserver(records=>{
  if(dialog.open&&records.some(r=>Array.from(r.addedNodes||[]).some(n=>n.nodeType===1&&n.tagName==='ARTICLE')))requestAnimationFrame(()=>{if(dialog.open)content.scrollTop=content.scrollHeight;});
 }).observe(messages,{childList:true});
 window.visualViewport?.addEventListener('resize',fit);window.visualViewport?.addEventListener('scroll',fit);window.addEventListener('resize',fit);
 window.addEventListener('pf-language-change',labels);dialog.addEventListener('toggle',fit);
 labels();fit();window.PFAssistantWindow={fit,isMaximized:()=>expanded};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
