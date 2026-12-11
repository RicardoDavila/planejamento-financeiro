const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
const nodes=new Map(),observed=[],handlers={};let authOwner='A',plan,delayed=null,reads=0;
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.value='';this.hidden=false;this.isConnected=true;this.events={};this.attrs={};this.textContent='';this.classes=new Set();this.classList={contains:k=>this.classes.has(k),add:k=>this.classes.add(k),remove:k=>this.classes.delete(k)};this.parentElement={before:el=>{this.insertedBefore=el}}}
 set id(v){this._id=v;nodes.set(v,this)}get id(){return this._id||''}
 setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}
 append(...a){this.children.push(...a)}replaceChildren(...a){this.children=a;this.value=''}
 addEventListener(k,f){(this.events[k]??=[]).push(f)}emit(k,target=this){for(const f of this.events[k]||[])f({target})}
}
for(const id of ['formLancamento','modal','tipo','categoria','subItem','descricao','formLancamentoRapidoV43','modalLancamentoRapidoV43','v43Tipo','v43Categoria','v43SubItem','v43Descricao']){const e=new El();e.id=id}
const $=id=>nodes.get(id),env={window:{PFPersonalAnalysis:{authenticatedOwner:()=>authOwner,planningSnapshot:async()=>{reads++;if(delayed)return await delayed;return structuredClone(plan)}},addEventListener:(k,f)=>handlers[k]=f},document:{readyState:'complete',getElementById:$,createElement:t=>new El(t),body:new El()},MutationObserver:class{constructor(f){this.f=f}observe(target){observed.push({target,f:this.f})}},queueMicrotask,console};
vm.createContext(env);vm.runInContext(read('analise_financeira_core.js'),env);const C=env.window.PFAnalysisMath;
plan=C.defaultPlan();plan.settings=[{id:'all',account:'Todas',person:'Todas',savingTarget:10,reserveMonths:6,essentialRubrics:[],classifications:[{rubric:'Casa',subItem:'',financial:'nonfinancial',essential:'essential'},{rubric:'Casa',subItem:'Lazer',financial:'nonfinancial',essential:'nonessential'}]}];
const original=JSON.stringify(plan);$('tipo').value='Despesa';$('categoria').value='Casa';$('subItem').value='Lazer';$('modalLancamentoRapidoV43').setAttribute('aria-hidden','true');
vm.runInContext(read('classificacao_despesas_formulario.js'),env);const flush=()=>new Promise(setImmediate),trigger=id=>{for(const o of observed)if(o.target===$(id))o.f()};
(async()=>{
 await flush();const B='pfCriteria-entry',Q='pfCriteria-quick';assert.equal($(B+'-financial').value,'nonfinancial');assert.equal($(B+'-essential').value,'nonessential');assert($(B+'-financial').disabled&&$(B+'-essential').disabled);assert.equal($('descricao').insertedBefore,$(B));assert($(Q).hidden);
 $('subItem').value='Outro';$('formLancamento').emit('change',$('subItem'));await flush();assert.equal($(B+'-essential').value,'essential','Rubric inherited when Sub-Item has no override');
 $('categoria').value='Sem regra';$('formLancamento').emit('change',$('categoria'));await flush();assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-essential').value,'unknown');
 $('tipo').value='Receita';$('formLancamento').emit('change',$('tipo'));await flush();assert.equal($(B+'-essential').value,'not_applicable');
 assert.equal(JSON.stringify(plan),original,'No pattern edits during form consultation');
 plan.settings.push({...structuredClone(plan.settings[0]),id:'pj',account:'Empresa',person:'PJ',classifications:[{rubric:'Casa',subItem:'',financial:'financial',essential:'nonessential'}]});
 $('modal').classList.add('hidden');trigger('modal');$('modal').classList.remove('hidden');$('tipo').value='Despesa';$('categoria').value='Casa';trigger('modal');await flush();assert.equal($(B+'-scope').value,'','Ambiguous scope requires explicit choice');assert.equal($(B+'-financial').value,'unknown');
 $(B+'-scope').value=JSON.stringify(['Empresa','PJ']);$('formLancamento').emit('change',$(B+'-scope'));await flush();assert.equal($(B+'-financial').value,'financial');assert.equal($(B+'-essential').value,'nonessential');
 // Delayed reads must not fill a different form selection, owner or a closed modal.
 let release;delayed=new Promise(r=>release=r);$('subItem').value='Lazer';$('formLancamento').emit('change',$('subItem'));assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-scope').children.length,0);
 authOwner='B';release(structuredClone(plan));await flush();assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-scope').children.length,0);delayed=null;trigger('modal');await flush();assert.equal($(B+'-scope').value,'','Other owner does not inherit scope choice');
 authOwner=null;trigger('modal');assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-scope').children.length,0);
 authOwner='A';plan.settings=plan.settings.slice(0,1);$('modal').classList.add('hidden');trigger('modal');$('v43Tipo').value='Despesa';$('v43Categoria').value='Casa';$('v43SubItem').value='Lazer';$('modalLancamentoRapidoV43').classList.add('aberto');$('modalLancamentoRapidoV43').setAttribute('aria-hidden','false');trigger('modalLancamentoRapidoV43');await flush();assert.equal($(Q+'-essential').value,'nonessential');assert.equal($('v43Descricao').insertedBefore,$(Q));
 plan={invalid:true};await env.window.PFExpenseCriteria.refresh();assert.equal($(Q+'-financial').value,'unknown');assert($(Q+'-status').textContent.includes('Não foi possível'));
 plan=C.defaultPlan();await env.window.PFExpenseCriteria.refresh();assert.equal($(Q+'-financial').value,'unknown');assert($(Q+'-status').textContent.includes('Nenhuma classificação'));
 // No additional write path, timer, network client or form field submitted to the legacy saver.
 const code=read('classificacao_despesas_formulario.js');assert(!/setInterval|setTimeout|localStorage|indexedDB|\.change\(|\.upsert\(|fetch\(/.test(code));assert(!code.includes('.name='));assert(reads>0);
 console.log('PASS 14-B: Novo/Editar e Rápido, fonte oficial, Sub-Item, herança, ausência, receita, escopo exato, escolha ambígua, resposta tardia, conta/bloqueio e leitura sem gravação.');
})().catch(e=>{console.error(e);process.exitCode=1});
