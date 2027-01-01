const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
const nodes=new Map(),observed=[],handlers={};let authOwner='A',plan,delayed=null,reads=0;
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.value='';this.hidden=false;this.isConnected=true;this.events={};this.attrs={};this.textContent='';this.classes=new Set();this.classList={contains:k=>this.classes.has(k),add:k=>this.classes.add(k),remove:k=>this.classes.delete(k)};this.parentElement={before:el=>{this.insertedBefore=el}}}
 set id(v){this._id=v;nodes.set(v,this)}get id(){return this._id||''}
 setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}
 append(...a){this.children.push(...a)}replaceChildren(...a){this.children=a;this.value=''}
 addEventListener(k,f){(this.events[k]??=[]).push(f)}emit(k,target=this){const e={target,defaultPrevented:false,preventDefault(){this.defaultPrevented=true},stopImmediatePropagation(){this.stopped=true}};for(const f of this.events[k]||[])f(e);return e}
}
for(const id of ['formLancamento','modal','tipo','categoria','subItem','descricao','formLancamentoRapidoV43','modalLancamentoRapidoV43','v43Tipo','v43Categoria','v43SubItem','v43Descricao']){const e=new El();e.id=id}
const $=id=>nodes.get(id),env={window:{PFPersonalAnalysis:{authenticatedOwner:()=>authOwner,planningSnapshot:async()=>{reads++;if(delayed)return await delayed;return structuredClone(plan)}},addEventListener:(k,f)=>handlers[k]=f},document:{readyState:'complete',getElementById:$,createElement:t=>new El(t),body:new El()},MutationObserver:class{constructor(f){this.f=f}observe(target){observed.push({target,f:this.f})}},queueMicrotask,console};
vm.createContext(env);vm.runInContext(read('analise_financeira_core.js'),env);const C=env.window.PFAnalysisMath;
plan=C.defaultPlan();plan.settings=[{id:'all',account:'Todas',person:'Todas',savingTarget:10,reserveMonths:6,essentialRubrics:[],classifications:[{rubric:'Casa',subItem:'',financial:'nonfinancial',essential:'essential'},{rubric:'Casa',subItem:'Lazer',financial:'nonfinancial',essential:'nonessential'}]}];
const original=JSON.stringify(plan);$('tipo').value='Despesa';$('categoria').value='Casa';$('subItem').value='Lazer';$('modalLancamentoRapidoV43').setAttribute('aria-hidden','true');
vm.runInContext(read('classificacao_despesas_formulario.js'),env);const flush=()=>new Promise(setImmediate),trigger=id=>{for(const o of observed)if(o.target===$(id))o.f()};
(async()=>{
 await flush();const B='pfCriteria-entry',Q='pfCriteria-quick';assert.equal($(B+'-financial').value,'nonfinancial');assert.equal($(B+'-essential').value,'nonessential');assert(!$(B+'-financial').disabled&&!$(B+'-essential').disabled);assert.equal($('descricao').insertedBefore,$(B));assert($(Q).hidden);
 $('subItem').value='Outro';$('formLancamento').emit('change',$('subItem'));await flush();assert.equal($(B+'-essential').value,'essential','Rubric inherited when Sub-Item has no override');
 $('categoria').value='Sem regra';$('formLancamento').emit('change',$('categoria'));await flush();assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-essential').value,'unknown');
 $('tipo').value='Receita';$('formLancamento').emit('change',$('tipo'));await flush();assert.equal($(B+'-essential').value,'not_applicable');
 assert.equal(JSON.stringify(plan),original,'No pattern edits during form consultation');
 // User edits and explicitly saves the shared pattern inside the entry form.
 let writes=0,cancelSave=false,failSave=false;env.window.PFPersonalAnalysis.saveEntryClassification=async req=>{if(cancelSave)return {canceled:true};if(failSave)throw Error('quota');assert(req.isCurrent());const prepared=env.window.PFExpenseCriteria.prepare(plan,req.scope,req.row,req.values,'new-cfg');plan=prepared.plan;writes++;return {changed:true}};
 $('tipo').value='Despesa';$('categoria').value='Casa';$('subItem').value='Outro';$('formLancamento').emit('change',$('tipo'));await flush();
 $(B+'-essential').value='nonessential';$('formLancamento').emit('change',$(B+'-essential'));assert(!$(B+'-save').disabled);assert($('formLancamento').emit('submit').defaultPrevented,'Financial submission cannot silently discard a classification draft');
 await env.window.PFExpenseCriteria.refreshAfterSync();assert.equal($(B+'-essential').value,'nonessential');assert($(B+'-status').textContent.includes('rascunho foi preservado'));assert($('formLancamento').emit('submit').defaultPrevented);
 $(B+'-save').emit('click');await flush();assert.equal(writes,1);assert.equal(plan.settings[0].classifications.find(v=>v.subItem==='Outro').essential,'nonessential');assert.equal(plan.settings[0].classifications.find(v=>v.subItem==='Outro').financial,'unknown');assert(!$('formLancamento').emit('submit').defaultPrevented,'Original financial submit is free after explicit classification save');
 $(B+'-essential').value='essential';$('formLancamento').emit('change',$(B+'-essential'));$(B+'-discard').emit('click');await flush();assert.equal(writes,1);assert.equal($(B+'-essential').value,'nonessential');
 cancelSave=true;$(B+'-essential').value='essential';$('formLancamento').emit('change',$(B+'-essential'));$(B+'-save').emit('click');await flush();assert.equal(writes,1);assert($('formLancamento').emit('submit').defaultPrevented);cancelSave=false;
 failSave=true;$(B+'-save').emit('click');await flush();assert.equal(writes,1);assert($(B+'-status').textContent.includes('quota'));failSave=false;$(B+'-discard').emit('click');await flush();

 plan.settings.push({...structuredClone(plan.settings[0]),id:'pj',account:'Empresa',person:'PJ',classifications:[{rubric:'Casa',subItem:'',financial:'financial',essential:'nonessential'}]});
 $('modal').classList.add('hidden');trigger('modal');$('modal').classList.remove('hidden');$('tipo').value='Despesa';$('categoria').value='Casa';trigger('modal');await flush();assert.equal($(B+'-scope').value,'','Ambiguous scope requires explicit choice');assert.equal($(B+'-financial').value,'unknown');
 $(B+'-scope').value=JSON.stringify(['Empresa','PJ']);$('formLancamento').emit('change',$(B+'-scope'));await flush();assert.equal($(B+'-financial').value,'financial');assert.equal($(B+'-essential').value,'nonessential');
 // Delayed reads must not fill a different form selection, owner or a closed modal.
 let release;delayed=new Promise(r=>release=r);$('subItem').value='Lazer';$('formLancamento').emit('change',$('subItem'));assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-scope').children.length,0);
 authOwner='B';release(structuredClone(plan));await flush();assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-scope').children.length,0);delayed=null;trigger('modal');await flush();assert.equal($(B+'-scope').value,'','Other owner does not inherit scope choice');
 authOwner=null;trigger('modal');assert.equal($(B+'-financial').value,'unknown');assert.equal($(B+'-scope').children.length,0);
 authOwner='A';plan.settings=plan.settings.slice(0,1);$('modal').classList.add('hidden');trigger('modal');$('v43Tipo').value='Despesa';$('v43Categoria').value='Casa';$('v43SubItem').value='Lazer';$('modalLancamentoRapidoV43').classList.add('aberto');$('modalLancamentoRapidoV43').setAttribute('aria-hidden','false');trigger('modalLancamentoRapidoV43');await flush();assert.equal($(Q+'-essential').value,'nonessential');assert.equal($('v43Descricao').insertedBefore,$(Q));
 plan={invalid:true};await env.window.PFExpenseCriteria.refresh();assert.equal($(Q+'-financial').value,'unknown');assert($(Q+'-status').textContent.includes('Não foi possível'));
 plan=C.defaultPlan();await env.window.PFExpenseCriteria.refresh();assert.equal($(Q+'-financial').value,'unknown');assert($(Q+'-status').textContent.includes('Defina o padrão aqui'));
 const general={account:'Todas',person:'Todas'},pj={account:'Todas',person:'PJ'};
 const pick=env.window.PFExpenseCriteria.preferredScope;
 assert.equal(pick(C.defaultPlan(),[general,pj],'Todas','PJ','Empresa','Honorários'),pj);
 assert.equal(pick(C.defaultPlan(),[general,pj],'Todas','PF','Empresa','Honorários'),general);
 // No additional write path, timer, network client or form field submitted to the legacy saver.
 const code=read('classificacao_despesas_formulario.js');assert(!/setInterval|setTimeout|localStorage|indexedDB|\.change\(|\.upsert\(|fetch\(/.test(code));assert(!code.includes('.name='));assert(reads>0);
 console.log('PASS 14-B: Novo/Editar e Rápido, fonte oficial, Sub-Item, herança, ausência, receita, escopo exato, escolha ambígua, resposta tardia, conta/bloqueio e consulta sem gravação automática e editor habilitado.');
})().catch(e=>{console.error(e);process.exitCode=1});
