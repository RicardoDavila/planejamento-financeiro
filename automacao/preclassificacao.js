/* Pré-classificação: plano puro e aplicação pelo diário protegido já existente. */
(()=>{'use strict';
const clone=v=>JSON.parse(JSON.stringify(v)),canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v,same=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
const fail=message=>{throw Error(message)},id=t=>t&&['string','number'].includes(typeof t.id)&&!(typeof t.id==='number'&&!Number.isSafeInteger(t.id))?String(t.id).trim():'';
function index(rows){if(!Array.isArray(rows)||!rows.length||rows.length>100000)fail('Lista de classificação inválida.');const map=new Map();for(const t of rows){const k=id(t);if(!k||map.has(k))fail('ID ausente ou duplicado. Nenhuma classificação foi aplicada.');window.PFAnalysisMath.validateExpenseProfile(t.classificacaoDespesa);map.set(k,t);}return map;}
const withoutProfile=t=>Object.fromEntries(Object.entries(t).filter(([k])=>k!=='classificacaoDespesa'));
function build(rows,request,context={}){
 const d=request?.document,m=d?.pf_preclassificacao;if(request?.kind!=='preclassify'||m?.version!==1||m.format!=='pf-preclassification-patch-v1')fail('Arquivo de classificação incompatível.');
 const live=index(rows),before=index(m.expected),after=index(d.transacoes);if(live.size!==before.size||before.size!==after.size)fail('A quantidade de lançamentos mudou. Gere uma nova conferência.');
 const next=clone(rows),updates=new Map();let authorized=0;
 for(const [key,old]of before){const target=after.get(key),current=live.get(key);if(!target||!current||!same(withoutProfile(old),withoutProfile(target)))fail('O arquivo tenta alterar campos fora da classificação.');if(!same(withoutProfile(current),withoutProfile(old)))fail('O banco mudou desde a conferência. Nenhuma classificação foi aplicada.');
  for(const row of [old,target,current])if(row.user_id&&String(row.user_id)!==context.owner)fail('Lançamento de outra conta.');
  const changed=!same(old.classificacaoDespesa??null,target.classificacaoDespesa??null);
  if(!changed){if(!same(current,old))fail('Uma classificação manual mudou desde a conferência.');continue;}
  authorized++;
  if(old.tipo!=='Despesa'||!target.classificacaoDespesa||!['monthly','annual','temporary','eventual'].includes(target.classificacaoDespesa.frequency))fail('Proposta de despesa inválida.');
  const validated=window.PFAnalysisMath.validateExpenseProfile(target.classificacaoDespesa);if(!same(validated,target.classificacaoDespesa))fail('Perfil contém campos não autorizados.');
  if(!same(current.classificacaoDespesa??null,old.classificacaoDespesa??null)&&!same(current.classificacaoDespesa,target.classificacaoDespesa))fail('Uma classificação manual mudou. Refaça a conferência antes de substituir.');
  if(!same(current.classificacaoDespesa,target.classificacaoDespesa))updates.set(key,clone(target.classificacaoDespesa));
 }
 if(!Number.isInteger(m.authorizedCount)||authorized!==m.authorizedCount||authorized<=0)fail('Contagem de classificações não corresponde ao arquivo autorizado.');
 for(const t of next)if(updates.has(id(t)))t.classificacaoDespesa=updates.get(id(t));
 return {kind:'preclassify',id:'lote-classificacao',before:{id:'lote-classificacao'},after:{id:'lote-classificacao'},rows:next,changed:updates.size>0,updated:updates.size};
}
function install(){
 const original=window.executarRestauracaoBackup;if(typeof original!=='function')return;let busy=false;
 window.executarRestauracaoBackup=function(input,...args){
  if(!input||!Object.hasOwn(input,'pf_preclassificacao'))return original.call(this,input,...args);
  if(busy){window.alert('Aguarde a aplicação da classificação.');return;}
  busy=true;
  return (async()=>{try{
   window.pfdAssert?.();const who=window.PFPersonalAnalysis?.authenticatedOwner?.();if(!who)fail('Confirme a conta antes de aplicar a classificação.');
   if(!window.PFAuditProtection?.commitCorrection)fail('Atualize o aplicativo antes de aplicar a classificação.');
   window.validarBackup(input);const document=clone(input);if(!Array.isArray(document.pf_preclassificacao?.expected))fail('A base de conferência está ausente.');
   // Normalização oficial em cópias; nenhuma restauração do banco ou dos catálogos.
   document.pf_preclassificacao.expected=window.normalizarTransacoes(document.pf_preclassificacao.expected);document.transacoes=window.normalizarTransacoes(document.transacoes);
   const s=localStorage,raw=s.getItem(CHAVE_BANCO_MESTRE),token=s.getItem('pf_alteracao_token'),request={kind:'preclassify',document};
   if(!same(JSON.parse(raw),transacoes))fail('A memória difere do banco salvo. Reabra o aplicativo.');
   const plan=build(JSON.parse(raw),request,{owner:who});if(!plan.changed){window.alert('As classificações deste arquivo já estão aplicadas.');return;}
   if(!window.confirm('Aplicar a classificação da planilha em '+plan.updated+' despesas? Valores, datas, status e demais campos serão preservados.'))return;
   const result=await window.PFAuditProtection.commitCorrection({owner:who,raw,token,request,isCurrent:()=>window.PFPersonalAnalysis?.authenticatedOwner?.()===who&&s.getItem(CHAVE_BANCO_MESTRE)===raw&&s.getItem('pf_alteracao_token')===token});
   if(!result.confirmed)fail('A aplicação não foi confirmada.');
   window.PFIndividualCriteria?.refresh?.();window.PFPersonalAnalysis?.refresh?.();window.PFPersonalDashboard?.refresh?.();
   window.alert('Classificação aplicada: '+plan.updated+' despesas. Cópias antes/depois disponíveis em Auditoria do banco → Baixar backup da última correção. Confira a sincronização nos dois aparelhos.');
  }catch(error){window.alert('Classificação não aplicada: '+error.message);}finally{busy=false;}})();
 };
}
window.PFPreclassification={build};
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();}
})();
