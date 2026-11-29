const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
class Element{
 constructor(tag='div',id='',className=''){this.tagName=tag.toUpperCase();this.nodeType=1;this.id=id;this.className=className;this.children=[];this.dataset={};this.events={};this.attrs={};this.style={values:{},setProperty:(k,v)=>this.style.values[k]=v};this.scrollHeight=5000;this.scrollTop=0;}
 append(...nodes){for(const n of nodes){if(n.parent)n.parent.children=n.parent.children.filter(c=>c!==n);n.parent=this;this.children.push(n);}}
 insertBefore(n,ref){const i=this.children.indexOf(ref);assert(i>=0);if(n.parent)n.parent.children=n.parent.children.filter(c=>c!==n);n.parent=this;this.children.splice(i,0,n);}
 setAttribute(k,v){this.attrs[k]=v;}addEventListener(k,fn){this.events[k]=fn;}
 find(fn){for(const n of this.children){if(fn(n))return n;const found=n.find(fn);if(found)return found;}return null;}
 querySelector(q){return this.find(n=>q.startsWith('.')?n.className.split(' ').includes(q.slice(1)):n.tagName===q.toUpperCase());}
}
const root=new Element('body'),dialog=new Element('dialog','pfIaDialog'),shell=new Element('div','','ia-shell'),header=new Element('header'),title=new Element('div'),close=new Element('button','pfIaClose'),controls=new Element('div','','ia-controls'),notice=new Element('div','pfIaNotice'),consent=new Element('div','pfIaConsent'),chips=new Element('div','','ia-chips'),messages=new Element('div','pfIaMessages'),footer=new Element('div','','ia-footer'),question=new Element('input','pfIaQuestion'),accept=new Element('input','pfIaAccept'),mode=new Element('select','pfIaMode');
root.append(dialog);dialog.append(shell);shell.append(header,controls,notice,consent,chips,messages,footer);header.append(title,close);footer.append(question);consent.append(accept);controls.append(mode);dialog.open=true;question.value='Pergunta preservada';accept.checked=true;mode.value='gemini';const reply=new Element('article');reply.textContent='Conversa preservada';messages.append(reply);let closes=0;close.onclick=()=>closes++;
const observers=[],events={},vvEvents={};const w={innerWidth:1366,innerHeight:900,visualViewport:{width:1366,height:900,offsetLeft:0,offsetTop:0,addEventListener:(k,fn)=>vvEvents[k]=fn},addEventListener:(k,fn)=>events[k]=fn,matchMedia:()=>({matches:false})};
const env={window:w,document:{readyState:'complete',getElementById:id=>root.find(n=>n.id===id),createElement:tag=>new Element(tag)},MutationObserver:class{constructor(fn){this.fn=fn;observers.push(this)}observe(node){this.node=node}},requestAnimationFrame:fn=>fn()};
vm.createContext(env);vm.runInContext(fs.readFileSync(path.join(__dirname,'assistente_janela.js'),'utf8'),env);
const get=id=>env.document.getElementById(id),content=get('pfIaContent'),max=get('pfIaMaximize'),dim=k=>parseFloat(dialog.style.values['--pf-ia-layout-'+k]);
assert.deepEqual(content.children,[controls,notice,consent,chips,messages]);assert.equal(messages.children[0],reply);assert.equal(close.parent,max.parent);assert.equal(dim('width'),900);assert(dim('height')<=810);assert.equal(dialog.dataset.compact,'false');
max.events.click();assert.equal(w.PFAssistantWindow.isMaximized(),true);assert.equal(max.attrs['aria-pressed'],'true');assert(dim('width')>900);assert(dim('height')<=810);assert.equal(max.attrs['aria-label'],'Restaurar assistente');
assert.equal(question.value,'Pergunta preservada');assert(accept.checked);assert.equal(mode.value,'gemini');assert.equal(messages.children[0],reply);assert.equal(closes,0);
max.events.click();assert.equal(dim('width'),900);assert.equal(max.attrs['aria-label'],'Maximizar assistente');
Object.assign(w.visualViewport,{width:390,height:844});vvEvents.resize();assert.equal(dialog.dataset.compact,'true');assert.equal(dim('width'),374);assert.equal(dim('height'),828);
Object.assign(w.visualViewport,{height:360,offsetTop:120});vvEvents.resize();assert.equal(dialog.dataset.short,'true');assert.equal(dim('height'),344);assert.equal(dim('top'),128);assert(dim('top')+dim('height')<=480);
const observer=observers.find(o=>o.node===messages);observer.fn([{addedNodes:[reply]}]);assert.equal(content.scrollTop,5000);content.scrollTop=100;dialog.open=false;observer.fn([{addedNodes:[reply]}]);assert.equal(content.scrollTop,100);
w.PFI18n={translate:s=>'EN '+s};events['pf-language-change']();assert.equal(max.attrs['aria-label'],'EN Maximizar assistente');assert.equal(content.attrs['aria-label'],'EN Área de consultas e respostas');
close.onclick();assert.equal(closes,1);assert.equal(question.value,'Pergunta preservada');assert(accept.checked);
vm.runInContext(fs.readFileSync(path.join(__dirname,'assistente_janela.js'),'utf8'),env);assert.equal(content.parent.children.filter(n=>n.id==='pfIaContent').length,1);
console.log('PASS IA-06.1: mesmos nós/handlers, conversa/pergunta/modo/consentimento intactos, maximizar/restaurar, viewport/teclado/offset, rolagem central, idioma e instalação única.');
