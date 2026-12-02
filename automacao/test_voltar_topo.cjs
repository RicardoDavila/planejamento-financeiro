const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=fs.readFileSync(__dirname+'/voltar_topo.js','utf8');
function fixture(){
 const listeners={},queue=[],clicks={},nodes=[];let reduced=false;
 class Node{constructor(r={left:0,top:0,right:800,bottom:600}){this.r=r;this.isConnected=true;this.scrollHeight=1500;this.clientHeight=600;this.scrollTop=0;this.style={};this.attrs={};this.pos='static';this.overflow='auto';this.children=[];nodes.push(this);}getBoundingClientRect(){return this.r;}getClientRects(){return this.isConnected?[this.r]:[];}contains(n){return n===this||this.children.some(c=>c.contains(n));}append(n){this.children.push(n);n.parentElement=this;}getAttribute(k){return this.attrs[k]??null;}setAttribute(k,v){this.attrs[k]=v;}removeAttribute(k){delete this.attrs[k];}addEventListener(k,f){clicks[k]=f;}closest(){return this.dialog||null;}focus(){doc.activeElement=this;}scrollTo(o){this.lastScroll=o;this.scrollTop=o.top;listeners.scroll({target:this});}}
 const root=new Node(),body=new Node();root.clientWidth=800;root.append(body);
 const doc={scrollingElement:root,documentElement:root,body,readyState:'complete',createElement:()=>new Node(),getElementById:()=>body.children.find(n=>n.id==='pfBackToTop'),querySelectorAll:s=>s.includes('dialog[open]')&&!s.includes('button,')?nodes.filter(n=>n.modal):nodes.filter(n=>n.blocker),addEventListener:(k,f)=>listeners[k]=f};
 const c={document:doc,innerHeight:600,addEventListener:(k,f)=>listeners[k]=f,getComputedStyle:n=>({visibility:'visible',overflowY:n.overflow,position:n.pos}),requestAnimationFrame:f=>{queue.push(f);return queue.length;},MutationObserver:class{constructor(f){this.f=f;}observe(){}},matchMedia:()=>({matches:reduced})};c.window=c;vm.createContext(c);vm.runInContext(source,c);const button=doc.getElementById();const flush=()=>{while(queue.length)queue.shift()();};
 return {c,doc,root,body,button,Node,flush,scroll(n,top){n.scrollTop=top;listeners.scroll({target:n});flush();},click(){clicks.click();flush();},reduce(){reduced=true;},resize(){listeners.resize();flush();}};
}
{
 const f=fixture();assert.equal(f.button.hidden,true);assert.equal(f.button.textContent,'↑');assert.equal(f.button.attrs['aria-label'],'Voltar ao topo');f.scroll(f.root,10);assert(f.button.hidden);f.scroll(f.root,100);assert(!f.button.hidden);assert.equal(f.button.style.left,'752px');assert.equal(f.button.style.top,'552px');f.click();assert.equal(f.root.lastScroll.behavior,'smooth');assert(f.button.hidden);
 f.scroll(f.root,200);f.reduce();f.click();assert.equal(f.root.lastScroll.behavior,'auto');vm.runInContext(source,f.c);assert.equal(f.body.children.filter(n=>n.id==='pfBackToTop').length,1);
}
{
 const f=fixture(),pane=new f.Node({left:400,top:50,right:800,bottom:550});pane.clientHeight=500;f.body.append(pane);f.scroll(pane,200);assert.equal(f.button.style.top,'502px');f.click();assert.equal(pane.lastScroll.top,0);assert.equal(f.root.scrollTop,0);
 pane.scrollHeight=500;f.scroll(pane,0);assert(f.button.hidden);
}
{
 const f=fixture(),nav=new f.Node({left:0,top:530,right:800,bottom:600}),assistant=new f.Node({left:740,top:470,right:800,bottom:525});for(const n of [nav,assistant]){n.blocker=true;n.pos='fixed';f.body.append(n);}f.scroll(f.root,200);assert(Number.parseInt(f.button.style.top)+36<470);assert(Number.parseInt(f.button.style.left)+36<=800);
 const modal=new f.Node();modal.modal=true;f.body.append(modal);f.resize();assert(f.button.hidden);const pane=new f.Node({left:100,top:100,right:700,bottom:500});pane.dialog=modal;modal.append(pane);f.scroll(pane,100);assert.equal(f.button.parentElement,modal);assert(!f.button.hidden);f.doc.activeElement=f.button;f.click();assert.equal(f.doc.activeElement,pane);pane.isConnected=false;f.resize();assert(f.button.hidden);
}
console.log('PASS: one component, scroll threshold, page/pane targets, smooth/reduced motion, nested modal, focus and collision avoidance.');
