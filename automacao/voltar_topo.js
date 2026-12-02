/* One return-to-top control for document and independently scrolling sections. */
(()=>{'use strict';
if(window.PFBackToTop)return;
const SIZE=36,GAP=12,THRESHOLD=24;
let button,target=null,frame=0,dirty=true,obstacles=[];
const root=()=>document.scrollingElement||document.documentElement;
const isRoot=n=>n===document||n===window||n===document.documentElement||n===document.body||n===root();
const visible=n=>n?.isConnected&&n.getClientRects().length>0&&getComputedStyle(n).visibility!=='hidden';
const rect=n=>isRoot(n)?{left:0,top:0,right:document.documentElement.clientWidth,bottom:window.innerHeight}:n.getBoundingClientRect();
const scrollable=n=>n&&n.scrollHeight>n.clientHeight+1&&(isRoot(n)||/auto|scroll|overlay/.test(getComputedStyle(n).overflowY));
const intersects=(a,b)=>a.left<b.right+6&&a.right>b.left-6&&a.top<b.bottom+6&&a.bottom>b.top-6;
function focusTarget(){if(document.activeElement!==button)return;const n=isRoot(target)?document.body:target;if(!n?.focus)return;const old=n.getAttribute('tabindex');if(old===null)n.setAttribute('tabindex','-1');n.focus({preventScroll:true});if(old===null)n.removeAttribute('tabindex');}
function hide(){if(!button.hidden){focusTarget();button.hidden=true;}}
function collect(){
 const set=new Set();
 for(const n of document.querySelectorAll('button,a,[role="button"],footer,nav,dialog,[aria-modal="true"],.fixed,.sticky')){
  if(n===button||button.contains(n)||!visible(n))continue;
  for(let e=n;e&&e!==document.body;e=e.parentElement){const pos=getComputedStyle(e).position;if(pos==='fixed'||pos==='sticky'){set.add(e);break;}}
 }
 obstacles=[...set];dirty=false;
}
function update(){
 frame=0;if(!target||!visible(target)||!scrollable(target)||target.scrollTop<THRESHOLD){hide();return;}
 const modal=[...document.querySelectorAll('dialog[open],[aria-modal="true"]')].filter(visible).pop();
 if(modal&&!modal.contains(target)&&target!==modal){hide();return;}
 const host=target.closest?.('dialog[open]')||document.body;if(button.parentElement!==host)host.append(button);
 const viewport={left:0,top:0,right:document.documentElement.clientWidth,bottom:window.innerHeight};
 if(window.visualViewport){viewport.left=visualViewport.offsetLeft;viewport.top=visualViewport.offsetTop;viewport.right=viewport.left+visualViewport.width;viewport.bottom=viewport.top+visualViewport.height;}
 const r=rect(target),bounds={left:Math.max(r.left,viewport.left)+GAP,top:Math.max(r.top,viewport.top)+GAP,right:Math.min(r.right,viewport.right)-GAP,bottom:Math.min(r.bottom,viewport.bottom)-GAP};
 if(bounds.right-bounds.left<SIZE||bounds.bottom-bounds.top<SIZE){hide();return;}
 if(dirty)collect();
 const blocked=obstacles.filter(n=>visible(n)&&n!==host&&!n.contains(target)&&!n.contains(button)).map(n=>n.getBoundingClientRect());
 // Keep the rightmost available column; move above footers, menus and assistant controls.
 let box=null;
 for(let x=bounds.right-SIZE;x>=bounds.left&&!box;x-=SIZE+GAP){
  let y=bounds.bottom-SIZE;
  for(let tries=0;tries<=blocked.length&&y>=bounds.top;tries++){
   const candidate={left:x,right:x+SIZE,top:y,bottom:y+SIZE},hits=blocked.filter(b=>intersects(candidate,b));
   if(!hits.length){box=candidate;break;}y=Math.min(...hits.map(b=>b.top))-GAP-SIZE;
  }
 }
 if(!box){hide();return;}
 button.style.left=Math.round(box.left)+'px';button.style.top=Math.round(box.top)+'px';button.hidden=false;
}
function schedule(){if(!frame)frame=requestAnimationFrame(update);}
function scrolled(e){const n=isRoot(e.target)?root():e.target;if(n===button||!scrollable(n))return;target=n;schedule();}
function start(){
 if(document.getElementById('pfBackToTop'))return;
 button=document.createElement('button');button.id='pfBackToTop';button.type='button';button.hidden=true;button.textContent='↑';button.title='Voltar ao topo';button.setAttribute('aria-label','Voltar ao topo');document.body.append(button);
 button.addEventListener('click',()=>{if(!target)return;target.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
 document.addEventListener('scroll',scrolled,{capture:true,passive:true});window.addEventListener('resize',()=>{dirty=true;schedule();},{passive:true});
 window.visualViewport?.addEventListener('resize',()=>{dirty=true;schedule();},{passive:true});window.visualViewport?.addEventListener('scroll',schedule,{passive:true});
 new MutationObserver(records=>{if(records.every(r=>r.target===button||button.contains(r.target)||(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].every(n=>n===button))))return;dirty=true;schedule();}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','open','style','aria-hidden','aria-modal']});
}
window.PFBackToTop={version:1};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
