/* Shared month selection: session-only filters, no record or storage writes. */
(()=>{'use strict';
if(window.PFMonthSelection)return;
const valid=k=>/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(k||''),end=k=>new Date(Date.UTC(Number(k.slice(0,4)),Number(k.slice(5)),0,12)).toISOString().slice(0,10);
const list=f=>Array.isArray(f?.months)?[...new Set(f.months.filter(valid))].sort():null;
const contains=(f,d)=>!Array.isArray(f?.months)||list(f).includes(String(d||'').slice(0,7));
function selected(f,k){const a=list(f);return a?a.includes(k):f.from===k+'-01'&&f.to===end(k);}
function toggle(f,key){const year=Number(f.year||f.from?.slice(0,4));if(key==='year')return {...f,months:null,from:year+'-01-01',to:year+'-12-31'};if(!valid(key)||Number(key.slice(0,4))!==year)throw Error('Seleção de mês inválida.');const previous=list(f)||(valid(String(f.from||'').slice(0,7))&&selected(f,String(f.from).slice(0,7))?[f.from.slice(0,7)]:[]),a=previous.includes(key)?previous.filter(k=>k!==key):[...previous,key];a.sort();return {...f,months:a,from:a.length?a[0]+'-01':key+'-01',to:a.length?end(a.at(-1)):end(key)};}
const ordinal=k=>Number(k.slice(0,4))*12+Number(k.slice(5))-1;
function shift(k,n){const d=new Date(Date.UTC(Number(k.slice(0,4)),Number(k.slice(5))-1+n,1,12));return d.toISOString().slice(0,7);}
function prior(f,range){const a=list(f);return a?{...range,months:a.map(k=>shift(k,ordinal(range.from.slice(0,7))-ordinal(f.from.slice(0,7))))}:range;}
function count(f,from,to){const a=list(f);return a?a.filter(k=>k>=from.slice(0,7)&&k<=to.slice(0,7)).length:Math.max(0,ordinal(to.slice(0,7))-ordinal(from.slice(0,7))+1);}
const contiguous=f=>{const a=list(f);return !a||a.length>0&&a.every((k,i)=>!i||ordinal(k)===ordinal(a[i-1])+1);};
const intersects=(f,from,to)=>{const a=list(f);return !a||a.some(k=>k+'-01'<=to&&end(k)>=from);};
const note=f=>{const a=list(f);return a?'<p class="pf-month-selection-note"><span>Meses selecionados:</span> '+(a.length?a.join(' · '):'<span>Nenhum mês selecionado.</span>')+'</p>':'';};
const native=new Map();
function nativeFilter(id,toId=id==='gFrom'?'gTo':'filtroDataFim'){const from=document.getElementById(id)?.value||'',to=document.getElementById(toId)?.value||'',saved=native.get(id);if(saved&&(saved.from!==from||saved.to!==to))native.delete(id);return {...(native.get(id)||{}),from,to,year:Number(from.slice(0,4))};}
function nativeToggle(id,toId,key){const f=toggle(nativeFilter(id,toId),key);native.set(id,f);document.getElementById(id).value=f.from;document.getElementById(toId).value=f.to;return f;}
function clearNative(id){native.delete(id);}
function setNative(id,toId,f){if(Array.isArray(f.months))native.set(id,{...f,months:list(f)});else clearNative(id);}
window.PFMonthSelection={list,contains,selected,toggle,prior,count,contiguous,intersects,note,nativeFilter,nativeToggle,clearNative,setNative,nativeContains:(id,d)=>contains(nativeFilter(id),d),end};
})();
