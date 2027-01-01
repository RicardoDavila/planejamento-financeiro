/* 03-A / Anexo G: rascunho explícito; atualização, persistência e sincronização canônicas. */
(()=>{'use strict';const C=window.PFAnalysisMath;if(!C)return;let active=null,locked=false,revision=0;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),clone=v=>JSON.parse(JSON.stringify(v)),key=t=>String(t?.id??'').trim(),stable=v=>JSON.stringify(v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,JSON.parse(stable(v[k])??'null')])):Array.isArray(v)?v.map(x=>JSON.parse(stable(x)??'null')):v);
const store=()=>localStorage,master=()=>typeof CHAVE_BANCO_MESTRE==='string'?CHAVE_BANCO_MESTRE:null,today=()=>obterDataLocalISO();
function identity(){if(typeof protecaoAutenticada==='undefined'||!protecaoAutenticada||document.body.classList.contains('auth-pendente'))throw Error('Acesso expirado.');window.pfdAssert?.();const a=window.PFPersonalAnalysis;if(a?.authenticatedOwner){const id=a.authenticatedOwner();if(typeof id!=='string'||!id)throw Error('Identificando a conta. Tente novamente.');return id;}const id=window.pfdAssert?.()||a?.sessionOwner?.()||window.parent?.pfdUser?.id||window.pfdUser?.id||'local';return String(id);}
function parse(value){const s=String(value??'').trim();if(!s)return '';const m=s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/),iso=m?m[3]+'-'+m[2]+'-'+m[1]:s;if(!/^\d{4}-\d{2}-\d{2}$/.test(iso)||!C.valid(iso))throw Error('Informe uma data real no formato DD/MM/AAAA.');return iso;}
const format=value=>C.valid(value)?value.split('-').reverse().join('/'):'—';
function partial(t){return C.fold(t.status).includes('parcial')||['pagamentoParcial','recebimentoParcial','valorPago','valorRecebido','valorLiquidado','valorPendente','saldoPendente','pagamentos','recebimentos','baixas'].some(k=>Array.isArray(t[k])?t[k].length>0:typeof t[k]==='number'?t[k]!==0:Boolean(t[k]));}
function eligible(t){if(!C.isActiveRecord(t)||!['Receita','Despesa','Investimentos'].includes(t.tipo)||!C.hasKnownAmount(t)||typeof t.valor!=='number'||t.valor<0||partial(t))throw Error('Pagamento parcial ou registro ambíguo: use o editor completo.');if(!['','pago','recebido','pendente','nao recebido','vencido','a vencer','feito','a fazer'].includes(C.fold(t.status).trim()))throw Error('Status ambíguo: use o editor completo.');}
function row(id){const a=transacoes.filter(t=>key(t)===String(id).trim());if(a.length!==1||!key(a[0]))throw Error('ID ausente ou repetido. Confira o registro no editor completo.');return a[0];}
function mark(){const s=store(),m=master();if(!m)throw Error('Salvamento indisponível. Use o editor completo.');return JSON.stringify([s.getItem('pf_alteracao_token'),s.getItem(m)]);}
function begin(id){if(locked)throw Error('Gravação não confirmada. Recarregue a base antes de editar.');const owner=identity(),t=row(id);eligible(t);return {id:t.id,owner,before:clone(t),stamp:mark(),busy:false};}
function verify(d){if(identity()!==d.owner||stable(row(d.id))!==stable(d.before)||mark()!==d.stamp)throw Error('A base ou a sessão mudou. Use Conferir baixa antes de repetir.');eligible(row(d.id));}
function transactional(d,iso){const s=store(),backup=clone(transacoes),journal=new Map(),restore=[],queue=new Map();let recoveryFailed=false;
 function hook(name,fn){const own=Object.prototype.hasOwnProperty.call(s,name),target=own?s:Object.getPrototypeOf(s),descriptor=Object.getOwnPropertyDescriptor(target,name),original=s[name];if(!descriptor||!descriptor.configurable&&!descriptor.writable)throw Error('Salvamento indisponível. Use o editor completo.');Object.defineProperty(target,name,{...descriptor,value:fn(original)});restore.push(()=>Object.defineProperty(target,name,descriptor));return original;}
 let rawSet,rawRemove;
 try{
 rawSet=hook('setItem',original=>function(k,v){if(this===s&&!journal.has(String(k)))journal.set(String(k),s.getItem(k));return original.call(this,k,v);});
 rawRemove=hook('removeItem',original=>function(k){if(this===s&&!journal.has(String(k)))journal.set(String(k),s.getItem(k));return original.call(this,k);});
 for(const name of ['agendarSincronizacaoNuvem','popularSelectsDinamicos','renderTable','verificarContasVencendoHoje','atualizarPainelGerencial','atualizarInfoBanco']){const fn=window[name];if(typeof fn!=='function')continue;window[name]=function(...args){queue.set(name,{fn,args});};restore.push(()=>{window[name]=fn;});}
 const fn=window.atualizarCampoInline;if(typeof fn!=='function'||typeof window.registrarHistorico!=='function'||typeof window.agendarSincronizacaoNuvem!=='function')throw Error('Salvamento indisponível. Use o editor completo.');
 verify(d);const result=fn.call(window,d.id,'dataPg',iso);if(result&&typeof result.then==='function')throw Error('Salvamento assíncrono não compatível. Use o editor completo.');
 const after=row(d.id);if(after.dataPg!==iso||after.id!==d.before.id)throw Error('Gravação não confirmada.');for(const k of Object.keys(d.before))if(!['dataPg','status','idStatus'].includes(k)&&stable(after[k])!==stable(d.before[k]))throw Error('Outro campo foi alterado. Use o editor completo.');
 const persisted=JSON.parse(s.getItem(master())||'null'),matches=Array.isArray(persisted)?persisted.filter(t=>key(t)===key(after)):[];if(!journal.has(master())||matches.length!==1||stable(matches[0])!==stable(after))throw Error('Gravação não confirmada.');
 window.registrarHistorico('ALTERAÇÃO DT PG',after.id,JSON.stringify({antes:{dataPg:d.before.dataPg??'',status:d.before.status??''},depois:{dataPg:after.dataPg,status:after.status}}));
 }catch(error){transacoes=backup;for(const [k,v]of [...journal].reverse()){try{if(s.getItem(k)===v)continue;if(v===null)(rawRemove||s.removeItem).call(s,k);else(rawSet||s.setItem).call(s,k,v);}catch{recoveryFailed=true;}}if(recoveryFailed){locked=true;throw Error('Falha na recuperação local. Gravação não confirmada; interrompa a edição e confira sua base.');}throw error;}
 finally{restore.reverse().forEach(fn=>fn());}
 return queue;
}
function save(d,value){if(d.busy)throw Error('Salvamento em andamento.');verify(d);const iso=parse(value);if(iso===(d.before.dataPg||''))return {changed:false,queue:new Map()};if(!iso&&!window.confirm('Limpar a data e retornar o lançamento ao estado pendente?'))return {changed:false,canceled:true,queue:new Map()};if(iso>today()&&!window.confirm('A data é futura e não integrará o realizado confirmado até esse dia. Salvar mesmo assim?'))return {changed:false,canceled:true,queue:new Map()};verify(d);d.busy=true;try{return {changed:true,queue:transactional(d,iso)};}finally{d.busy=false;}}
function report(text){let el=document.getElementById('pf-pay-status');if(!el){el=document.createElement('p');el.id='pf-pay-status';el.setAttribute('role','status');document.getElementById('tabelaLancamentosWrapper')?.before(el);}el.textContent=text;}
function close(){if(!active)return;const a=active;active=null;if(a.cell?.isConnected)a.cell.innerHTML=a.original;}
function flush(result){for(const [name,{fn,args}]of result.queue){if(name==='agendarSincronizacaoNuvem')continue;try{fn.apply(window,args);}catch{report('Data salva; reabra a lista para atualizar a apresentação.');}}const sync=result.queue.get('agendarSincronizacaoNuvem');if(sync){try{sync.fn.apply(window,sync.args);}catch{report('Data salva neste dispositivo; sincronização pendente.');}}try{window.PFPersonalDashboard?.refresh?.();window.PFPersonalAnalysis?.refresh?.();}catch{report('Data salva; reabra a lista para atualizar a apresentação.');}}
function decorate(){const body=document.getElementById('tabelaCorpo');if(!body)return;for(const cell of body.querySelectorAll('[data-pf-pay-cell]')){if(active?.cell===cell)continue;try{const t=row(cell.dataset.pfPayCell);cell.innerHTML='<input type="date" class="pf-pay-open" data-pf-pay-id="'+esc(t.id)+'" aria-label="Data de pagamento" value="'+esc(t.dataPg||'')+'"><span class="pf-pay-print" data-pf-i18n-skip>'+format(t.dataPg)+'</span>';}catch{cell.textContent='ID não confirmado';}}}
function open(input){const cell=input.closest('[data-pf-pay-cell]');if(active?.cell===cell)return;if(!cell||!cell.closest('#tabelaCorpo'))return;close();const draft=begin(input.dataset.pfPayId);revision++;active={draft,cell,input,original:cell.innerHTML};cell.insertAdjacentHTML('beforeend','<div class="pf-pay-editor" role="group" aria-label="Confirmar data de pagamento"><div><button type="button" data-pay-today>Hoje</button><button type="button" data-pay-save>Salvar</button><button type="button" data-pay-cancel>Cancelar</button><button type="button" data-pay-check>Conferir baixa</button></div><p data-pay-error role="alert"></p></div>');}
// Consulta independente do rascunho. Nenhuma gravação nem confirmação de sincronização.
async function inspectDate(d){
 const who=identity();
 if(d.owner!==who||typeof pfIdContaSync!=='function'||pfIdContaSync()!==who||who==='local')throw Error('Confirme a conta da nuvem.');
 const raw=store().getItem(master());
 const remote=await carregarPacoteNuvem();
 if(identity()!==who||pfIdContaSync()!==who||raw!==store().getItem(master()))throw Error('A conta ou o banco mudou durante a consulta.');
 if(!remote?.payload)throw Error('Cópia da nuvem indisponível.');
 pfValidarLeituraSync(remote,who);
 function describe(rows){
  const found=Array.isArray(rows)?rows.filter(t=>key(t)===key(d.before)):[];
  if(found.length!==1)return 'registro ausente ou repetido';
  const t=found[0];
  if(t.valor!==d.before.valor||t.tipo!==d.before.tipo||t.vencimento!==d.before.vencimento)return 'dados divergentes';
  if(partial(t)||!C.isActiveRecord(t))return 'conferir situação';
  if(!t.dataPg)return C.paid(t)?'quitado sem data':'sem data de pagamento';
  return C.valid(t.dataPg)&&C.paid(t)?format(t.dataPg):'data ou situação inconsistente';
 }
 return 'Neste dispositivo: '+describe(JSON.parse(raw))+'. Na nuvem: '+describe(remote.payload.transacoes)+'.';
}
async function inspectActive(){
 const a=active;if(!a)return;
 const msg=a.cell.querySelector('[data-pay-error]');
 msg.textContent='Consultando…';
 try{const result=await inspectDate(a.draft);if(active===a)msg.textContent=result;}
 catch{if(active===a)msg.textContent='Consulta indisponível. Confira a conta e a conexão. Nenhuma alteração realizada.';}
}
function submit(){const a=active;if(!a)return;try{if(a.input.validity?.badInput)throw Error('Informe uma data real no formato DD/MM/AAAA.');const result=save(a.draft,a.input.value);if(result.canceled)return;close();report(result.changed?'Data salva neste dispositivo; sincronização pelo fluxo existente.':'Nenhuma alteração na data.');flush(result);decorate();}catch(e){a.cell.querySelector('[data-pay-error]').textContent=e.message;}}
function install(){const body=document.getElementById('tabelaCorpo');if(!body)return;const original=window.renderTable;if(typeof original==='function')window.renderTable=function(...args){if(active&&!active.draft.busy)close();const r=original.apply(this,args);decorate();return r;};decorate();
 document.addEventListener('focusin',e=>{const input=e.target.closest?.('input[data-pf-pay-id]');if(!input)return;try{open(input);}catch(error){report(error.message);input.blur();}});
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.closest('.pf-pay-editor'))return;try{if(b.hasAttribute('data-pay-check'))inspectActive();else if(b.hasAttribute('data-pay-cancel'))close();else if(b.hasAttribute('data-pay-today'))active.input.value=today();else if(b.hasAttribute('data-pay-save'))submit();}catch(error){report(error.message);}});
 document.addEventListener('keydown',e=>{if(!active||e.target.closest('[data-pf-pay-cell]')!==active.cell)return;if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Enter'){e.preventDefault();submit();}});
 window.addEventListener('storage',e=>{
  if(!active)return;
  if(e.key===null||e.key===master()||e.key==='pf_alteracao_token'){
   active.cell.querySelector('[data-pay-error]').textContent='A base mudou. Confira a baixa antes de editar novamente.';
  }
 });window.addEventListener('pagehide',()=>close());new MutationObserver(()=>{if(!active)return;try{if(!active.cell.isConnected||identity()!==active.draft.owner)close();}catch{close();}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
}
window.PFQuickDate={editing:()=>!!active,revision:()=>revision,inspectDate,parse,format,partial,begin,save,flush,cancel:close};if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();}
})();
