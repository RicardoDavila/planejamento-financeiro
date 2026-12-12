/* 14-D1: read-only classification search, isolated from financial/global filters. */
(()=>{'use strict';
const fold=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim();
function matches(item,{mode='all',search=''}={}){return (mode==='all'||item.state===mode)&&fold(item.query).includes(fold(search));}
window.PFClassificationBrowser={matches};if(typeof document==='undefined')return;
function install(){const states=new Map();let currentOwner=null;
 const owner=()=>{try{return window.PFPersonalAnalysis?.authenticatedOwner?.()||null}catch{return null}};
 function session(){const who=owner();if(who!==currentOwner){states.clear();currentOwner=who;for(const box of document.querySelectorAll('[data-pa-classification-browser]')){const select=box.querySelector('[data-pa-classification-filter]'),search=box.querySelector('[data-pa-classification-search]');if(select)select.value='all';if(search)search.value='';}}return who;}
 function apply(box,remember=false){const who=session();if(!who)return;const select=box.querySelector('[data-pa-classification-filter]'),search=box.querySelector('[data-pa-classification-search]');if(!select||!search)return;const key=box.dataset.paClassificationContext||'',previous=states.get(key);if(!remember&&!previous){select.value='all';search.value='';}if(!remember&&previous){if(select.value!==previous.mode)select.value=previous.mode;if(search.value!==previous.search)search.value=previous.search;}const state={mode:['all','pending','complete'].includes(select.value)?select.value:'all',search:search.value};states.set(key,state);
  const rows=[...box.querySelectorAll('[data-pa-classification-view]')];let count=0;for(const row of rows){const show=matches({state:row.dataset.paClassificationState,query:row.dataset.paClassificationQuery},state);if(row.hidden===show)row.hidden=!show;if(show)count++;}
  const counter=box.querySelector('[data-pa-classification-count]'),empty=box.querySelector('[data-pa-classification-empty]');if(counter){const text='Exibindo '+count+' de '+rows.length+' padrões (Rubrica/Sub-Item).';const stamp=count+':'+rows.length;if(counter.dataset.paClassificationCount!==stamp){counter.textContent=text;counter.dataset.paClassificationCount=stamp;}}if(empty&&empty.hidden!==(count>0))empty.hidden=count>0;
 }
 function refresh(){if(!session())return;for(const box of document.querySelectorAll('[data-pa-classification-browser]'))apply(box);}
 for(const event of ['input','change'])document.addEventListener(event,e=>{if(!e.target.matches?.('[data-pa-classification-filter],[data-pa-classification-search]'))return;const box=e.target.closest('[data-pa-classification-browser]');if(box)apply(box,true);});
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches?.('[data-pa-classification-search]'))e.preventDefault();},true);
 // Writes are idempotent so observing rebuilt planning cards cannot create a render loop.
 new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});window.addEventListener?.('pagehide',()=>{states.clear();currentOwner=null});window.PFClassificationBrowser.refresh=refresh;refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
