/* 04-A2: current-snapshot audit. Pure rules; no repair, storage or synchronization. */
(()=>{'use strict';const C=window.PFAnalysisMath;if(!C)return;
const rules={duplicates:'Duplicidades',blank:'Campos em branco',dates:'Datas e status',integrity:'Integridade'},rank={suggestion:1,attention:2,error:3},fold=C.fold;
const text=v=>v==null?'':typeof v==='string'||typeof v==='number'||typeof v==='boolean'?String(v):'[estrutura inválida]';
const idKey=t=>t&&['number','string'].includes(typeof t.id)&&!(typeof t.id==='number'&&!Number.isFinite(t.id))?String(t.id).trim():'';
const known=t=>t&&['number','string'].includes(typeof t.valor)&&C.hasKnownAmount(t);
function analyze(input,today){if(!Array.isArray(input)||typeof today!=='string'||!C.valid(today))throw Error('A auditoria exige uma lista válida e uma data de referência.');const issues=[],severity=new Array(input.length).fill(0),ids=new Map(),similar=new Map();
 const add=(i,rule,level,reason,suggestion)=>{severity[i]=Math.max(severity[i],rank[level]);const t=input[i]||{};issues.push({line:i+1,id:text(t.id),description:text(t.descricao),type:text(t.tipo),rubric:text(t.categoria),subItem:text(t.subItem),value:known(t)?C.amount(t)/100:null,originalValue:text(t.valor),due:text(t.vencimento),paid:text(t.dataPg),status:text(t.status),rule,severity:level,reason,suggestion});};
 input.forEach((t,i)=>{if(!t||typeof t!=='object'||Array.isArray(t)){add(i,'integrity','error','Registro sem estrutura válida.','Revisar a origem do registro; nenhuma alteração foi aplicada.');return;}
  const id=idKey(t);if(!id)add(i,'integrity','error','ID ausente ou inválido.','Revisar o identificador no cadastro original.');else{const group=ids.get(id)||[];group.push(i);ids.set(id,group);}
  if(!['Receita','Despesa','Investimentos'].includes(t.tipo))add(i,'integrity','error','Tipo de lançamento ausente ou não reconhecido.','Conferir o tipo no cadastro original.');
  if(!text(t.descricao).trim())add(i,'blank','attention','Descrição não informada.','Conferir se deseja descrever este lançamento.');
  if(!text(t.categoria).trim())add(i,'blank','suggestion','Rubrica não informada; o cadastro permite ausência.','Classificar no lançamento se necessário; não é uma correção automática.');
  for(const field of ['descricao','categoria','subItem','status'])if(t[field]!=null&&typeof t[field]!=='string')add(i,'integrity','attention','Campo de texto com estrutura inesperada: '+field+'.','Revisar o campo original sem converter automaticamente.');
  if(!known(t))add(i,'integrity','error','Valor ausente ou inválido; não foi convertido em zero.','Conferir o valor original.');
  if(!C.valid(text(t.vencimento)))add(i,'dates','error','Vencimento ausente ou inválido.','Conferir a data no cadastro original.');
  const hasDate=t.dataPg!==undefined&&t.dataPg!==null&&t.dataPg!=='',validDate=C.valid(text(t.dataPg)),paidByStatus=C.paid({...t,status:text(t.status),dataPg:''});
  if(hasDate&&!validDate)add(i,'dates','error','Data de pagamento/recebimento inválida.','Conferir a data; não presumir quitação.');
  if(!hasDate&&paidByStatus)add(i,'dates','attention','Status de quitação sem data efetiva.','Conferir a data; o realizado confirmado não deve ser presumido.');
  if(validDate&&t.dataPg>today)add(i,'dates','attention','Liquidação com data futura válida.','Conferir a intenção; não integra o realizado confirmado antes da data.');
  const pending=['pendente','nao recebido','vencido','a vencer','a fazer'];
  if(validDate&&pending.includes(fold(text(t.status))))add(i,'dates','attention','Data de liquidação informada com status pendente.','Conferir a combinação de data e status no registro original.');
  if(!text(t.status).trim())add(i,'blank','attention','Status não informado.','Revisar sem presumir pago ou pendente.');
  else if(!paidByStatus&&!pending.includes(fold(text(t.status)))&&!fold(text(t.status)).includes('parcial'))add(i,'dates','attention','Status fora dos rótulos usuais.','Revisar o significado sem reclassificar automaticamente.');
  try{C.validateIndividual(t.classificacaoIndividual)}catch{add(i,'integrity','error','Classificação individual inválida ou incompatível.','Conferir a versão do aplicativo e o cadastro original.');}
  if(window.PFQuickDate?.partial?.({...t,status:text(t.status)}))add(i,'integrity','attention','Registro possui informação de liquidação parcial.','Usar o editor completo; não aplicar baixa ou correção automática.');
  if(id&&known(t)&&C.valid(text(t.vencimento))){const signature=JSON.stringify([C.person({...t,tipoPessoa:text(t.tipoPessoa)}),C.account(t),t.tipo,text(t.categoria),text(t.subItem),text(t.descricao).normalize('NFC').trim(),C.amount(t),t.vencimento,text(t.dataPg)]),group=similar.get(signature)||[];group.push(i);similar.set(signature,group);}
 });
 for(const indexes of ids.values())if(indexes.length>1)for(const i of indexes)add(i,'duplicates','error','ID repetido em '+indexes.length+' linhas da análise.','Conferir todas as versões; não escolher, excluir ou sobrescrever uma delas automaticamente.');
 for(const indexes of similar.values())if(new Set(indexes.map(i=>idKey(input[i]))).size>1)for(const i of indexes)add(i,'duplicates','attention','Conteúdo semelhante em registros com IDs distintos.','Pode ser legítimo. Conferir os registros antes de considerar duplicidade.');
 const summary={analyzed:input.length,withoutIssues:severity.filter(v=>v===0).length,errors:severity.filter(v=>v===3).length,review:severity.filter(v=>v===1||v===2).length,distinctIds:ids.size,missingIds:input.filter(t=>!idKey(t)).length,occurrences:issues.length};
 const byRule=Object.fromEntries(Object.keys(rules).map(rule=>[rule,issues.filter(x=>x.rule===rule).length]));return {summary,byRule,issues};
}
function select(report,{rule='all',severity='all',search=''}={}){const query=fold(text(search)).replace(/\s+/g,' ').trim();return report.issues.filter(item=>(rule==='all'||item.rule===rule)&&(severity==='all'||item.severity===severity)&&fold([item.line,item.id,item.description,item.type,item.rubric,item.subItem,item.status,item.reason].join(' ')).replace(/\s+/g,' ').includes(query));}
const comparisonFields=['descricao','tipo','categoria','subItem','valor','vencimento','dataPg','status','tipoPessoa','contaBancaria','conta','bankAccount','classificacaoIndividual'];
function compare(local,remote){
 if(!Array.isArray(local)||!Array.isArray(remote))throw Error('As duas cópias precisam conter listas válidas.');
 const invalid=[],maps=[local,remote].map((rows,side)=>{const m=new Map();rows.forEach((t,i)=>{const id=idKey(t);if(!t||typeof t!=='object'||Array.isArray(t)||!id){invalid.push({side:side?'Nuvem':'Local',line:i+1,id:'',reason:'Registro ou ID inválido'});return;}const group=m.get(id)||[];group.push({t,line:i+1});m.set(id,group)});return m;}),ambiguous=new Set();
 for(const [side,m]of maps.entries())for(const [id,group]of m)if(group.length!==1){ambiguous.add(id);invalid.push({side:side?'Nuvem':'Local',id,line:group[0].line,reason:'ID repetido; comparação deste ID bloqueada'});}
 function value(t,k){if(!(k in t))return 'Ausente';const v=t[k];if(v===null)return 'null';if(k==='classificacaoIndividual'){const c=C.validateIndividual(v);return JSON.stringify({version:c.version,financial:c.financial,essential:c.essential});}if(['contaBancaria','conta','bankAccount'].includes(k)&&v&&typeof v==='object'&&!Array.isArray(v)&&typeof v.nome==='string')return JSON.stringify({nome:v.nome});if(!['string','number','boolean'].includes(typeof v))throw Error('Campo com estrutura inválida');return JSON.stringify(v);}
 const normalized=maps.map((m,side)=>{const out=new Map();for(const [id,g]of m)if(!ambiguous.has(id)){try{out.set(id,Object.fromEntries(comparisonFields.map(k=>[k,value(g[0].t,k)])))}catch{ambiguous.add(id);invalid.push({side:side?'Nuvem':'Local',id,line:g[0].line,reason:'Campo ou classificação com estrutura inválida'});}}return out;});
 const items=[];let same=0,changed=0,onlyLocal=0,onlyCloud=0;
 for(const id of new Set([...maps[0].keys(),...maps[1].keys()])){if(ambiguous.has(id))continue;const a=normalized[0].get(id),b=normalized[1].get(id);if(!a||!b){const kind=a?'Somente local':'Somente nuvem';if(a)onlyLocal++;else onlyCloud++;items.push({id,kind,field:'Registro',local:a?'Presente':'Ausente',cloud:b?'Presente':'Ausente'});continue;}const diff=comparisonFields.filter(k=>a[k]!==b[k]);if(!diff.length)same++;else{changed++;for(const k of diff)items.push({id,kind:'Campos diferentes',field:k,local:a[k],cloud:b[k]});}}
 return {summary:{local:local.length,cloud:remote.length,same,changed,onlyLocal,onlyCloud,uncomparable:invalid.length},items,invalid,fields:comparisonFields};
}
function buildCorrection(rows,request,derive,normalizeText){
 if(!Array.isArray(rows)||request?.kind!=='edit')throw Error('Somente correção individual de campos é permitida.');
 const id=text(request.id).trim(),matches=rows.filter(t=>idKey(t)===id);if(!id||matches.length!==1)throw Error('ID ausente ou repetido.');
 const before=matches[0],patch=request.patch,allowed=['descricao','categoria','subItem','valor'];
 if(!patch||typeof patch!=='object'||Array.isArray(patch)||!Object.keys(patch).length||Object.keys(patch).some(k=>!allowed.includes(k)))throw Error('Campos não permitidos.');
 C.validateIndividual(before.classificacaoIndividual);
 const after=JSON.parse(JSON.stringify(before));for(const field of Object.keys(patch)){
  if(field==='valor'){const v=patch[field];if(typeof v!=='number'||!C.hasKnownAmount({valor:v})||Math.abs(v*100-Math.round(v*100))>0.000001)throw Error('Informe um valor válido com até dois decimais.');if(window.PFQuickDate?.partial?.({...before,status:text(before.status)}))throw Error('Liquidação parcial: use o editor completo para revisar o valor.');after.valor=v;}
  else{if(typeof patch[field]!=='string')throw Error('Texto inválido.');let v=patch[field].trim();if(normalizeText)v=normalizeText(v);if(typeof v!=='string')throw Error('Normalização de texto indisponível.');after[field]=v||(field==='descricao'?'Sem descrição':field==='categoria'?'GERAL':'Geral');}
 }
 const context=['categoria','subItem'].some(k=>after[k]!==before[k]);if(context&&before.classificacaoIndividual!==undefined&&!['preserve','clear'].includes(request.exceptionPolicy))throw Error('Escolha manter ou retirar a classificação individual.');if(context&&request.exceptionPolicy==='clear')delete after.classificacaoIndividual;
 for(const [field,prefix,idField]of [['descricao','DSC','idDescricao'],['categoria','RUB','idRubrica'],['subItem','SUB','idSubItem']])if(field in patch&&derive){const v=derive(prefix,after[field]);if(typeof v!=='string'||!v)throw Error('Identificador relacional indisponível.');after[idField]=v;}
 const next=rows.map(t=>t===before?after:t);return {id,before,after,rows:next,changed:JSON.stringify(before)!==JSON.stringify(after)};
}
function create(io){let snapshot=null,cloudSnapshot=null,epoch=0,running=false;
 const deny=message=>{const error=Error(message);error.code='PF_AUDIT_ACCESS';throw error;};
 const check=who=>{if(typeof who!=='string'||!who||!io.allowed()||io.owner()!==who)deny('A conta mudou ou foi bloqueada. Abra a auditoria novamente.');};
 async function guard(who){check(who);if(await io.isAdmin()!==true)deny('Auditoria disponível somente para Administrador.');check(who);}
 function read(who){check(who);const source=io.read();if(typeof source?.raw!=='string')throw Error('Banco mestre indisponível. A ausência não foi tratada como banco vazio.');return source;}
 function fresh(who,s){const now=read(who);if(now.raw!==s.raw||now.token!==s.token){const e=Error('O banco mudou. Reanalise antes de continuar.');e.code='PF_AUDIT_STALE';throw e;}}
 async function run(){if(running)throw Error('Aguarde a análise em andamento.');running=true;cloudSnapshot=null;const ticket=++epoch,who=io.owner();try{await guard(who);const source=read(who);let rows;try{rows=JSON.parse(source.raw)}catch{throw Error('Não foi possível ler o JSON do banco. Análise indisponível, sem gravação.');}if(!Array.isArray(rows))throw Error('O banco não contém uma lista válida.');if(rows.some(t=>t?.user_id&&text(t.user_id)!==who))throw Error('A fotografia contém registros de outra conta. A análise foi bloqueada.');const hash=await io.hash(source.raw);if(typeof hash!=='string'||!/^[a-f0-9]{64}$/i.test(hash))throw Error('Identificação da fotografia inválida.');await guard(who);if(ticket!==epoch)throw Error('Análise cancelada.');fresh(who,source);const report=analyze(rows,io.today());fresh(who,source);snapshot={...source,owner:who,report,reference:hash,createdAt:io.now(),epoch:ticket};return JSON.parse(JSON.stringify({reference:hash,createdAt:snapshot.createdAt,...report}));}finally{running=false;}}
 async function view(query={}){const s=snapshot;if(!s)throw Error('Execute uma análise antes de consultar ou exportar.');await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Análise cancelada.');fresh(s.owner,s);return JSON.parse(JSON.stringify({reference:s.reference,createdAt:s.createdAt,...s.report,filtered:select(s.report,query)}));}
 async function preview(input){
  const request=JSON.parse(JSON.stringify(input)),s=snapshot;
  if(!s)throw Error('Execute uma análise antes de simular.');
  await view();if(snapshot!==s)throw Error('Análise cancelada.');
  const rows=JSON.parse(s.raw),id=text(request.id).trim(),matches=rows.filter(t=>idKey(t)===id);
  if(!id||matches.length!==1)throw Error('ID ausente ou repetido. A prévia exige um ID único.');
  if(!['edit','delete','keep','ignore'].includes(request.kind))throw Error('Operação indisponível.');
  const before=matches[0],after={...before},patch=request.patch||{};
  if(request.kind==='edit'){
   if(!Object.keys(patch).length||Object.keys(patch).some(k=>!['descricao','categoria','subItem','valor'].includes(k)))throw Error('Campos não permitidos na prévia.');
   for(const k of ['descricao','categoria','subItem'])if(k in patch&&typeof patch[k]!=='string')throw Error('Texto inválido.');
   if('valor' in patch&&(typeof patch.valor!=='number'||!C.hasKnownAmount({valor:patch.valor})||Math.abs(patch.valor*100-Math.round(patch.valor*100))>0.000001))throw Error('Informe um valor numérico válido.');
   if('valor' in patch&&window.PFQuickDate?.partial?.({...before,status:text(before.status)}))throw Error('Liquidação parcial: use o editor completo para revisar o valor.');
   const context=['categoria','subItem'].some(k=>k in patch&&patch[k]!==before[k]);
   if(context&&before.classificacaoIndividual!==undefined&&!['preserve','clear'].includes(request.exceptionPolicy))throw Error('Escolha manter ou retirar a classificação individual nesta simulação.');
   Object.assign(after,patch);if(context&&request.exceptionPolicy==='clear')delete after.classificacaoIndividual;
  }else if(Object.keys(patch).length)throw Error('Campos incompatíveis com a operação.');
  if(request.kind==='edit'){const plan=buildCorrection(rows,request,io.derive,io.normalizeText);Object.assign(after,plan.after);if(!('classificacaoIndividual'in plan.after))delete after.classificacaoIndividual;}
  const fields=t=>({id:idKey(t),descricao:text(t.descricao),categoria:text(t.categoria),subItem:text(t.subItem),valor:known(t)?C.amount(t)/100:null,classificacaoIndividual:t.classificacaoIndividual===undefined?'Ausente':'Presente'});
  await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Análise cancelada.');fresh(s.owner,s);
  return {simulation:true,canApply:false,reference:s.reference,count:1,kind:request.kind,before:fields(before),after:request.kind==='delete'?null:fields(after)};
 }
 async function correct(input,isCurrent){const request=JSON.parse(JSON.stringify(input)),s=snapshot;if(!s)throw Error('Execute a análise e confira a prévia antes de corrigir.');await preview(request);if(snapshot!==s||typeof isCurrent!=='function'||isCurrent()!==true)throw Error('Prévia alterada ou cancelada.');if(typeof io.commit!=='function')throw Error('Correção real indisponível.');const result=await io.commit({request,owner:s.owner,raw:s.raw,token:s.token,isCurrent:()=>snapshot===s&&s.epoch===epoch&&isCurrent()===true});if(result?.confirmed){epoch++;snapshot=null;cloudSnapshot=null;}return result;}
 async function compareCloud(){if(running)throw Error('Aguarde a operação em andamento.');const s=snapshot;if(!s)throw Error('Analise o banco local antes de comparar.');running=true;cloudSnapshot=null;try{await view();if(typeof io.readCloud!=='function')throw Error('Consulta da nuvem indisponível.');const remote=await io.readCloud(s.owner);await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Comparação cancelada.');fresh(s.owner,s);if(remote===null)return {available:false,message:'Não há cópia cadastrada na nuvem. Isso não foi tratado como banco vazio.'};if(!remote||!remote.payload||!Array.isArray(remote.payload.transacoes)||typeof remote.updated_at!=='string'||!/^\d{4}-\d{2}-\d{2}T/.test(remote.updated_at)||!C.valid(remote.updated_at.slice(0,10))||!Number.isFinite(Date.parse(remote.updated_at)))throw Error('Cópia da nuvem inválida; comparação indisponível.');const rows=remote.payload.transacoes;if(rows.some(t=>t?.user_id&&text(t.user_id)!==s.owner))throw Error('A cópia contém registros de outra conta.');const result=compare(JSON.parse(s.raw),rows),remoteReference=await io.hash(JSON.stringify(result));if(typeof remoteReference!=='string'||!/^[a-f0-9]{64}$/i.test(remoteReference))throw Error('Referência da comparação inválida.');await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Comparação cancelada.');fresh(s.owner,s);cloudSnapshot={available:true,createdAt:io.now(),remoteUpdatedAt:remote.updated_at,localReference:s.reference,remoteReference,...result};return JSON.parse(JSON.stringify(cloudSnapshot));}finally{running=false;}}
 async function cloudView(){if(!cloudSnapshot)throw Error('Execute uma comparação antes de exportar.');const c=cloudSnapshot;await view();if(c!==cloudSnapshot)throw Error('Comparação cancelada.');return JSON.parse(JSON.stringify(c));}
 return {analyze:run,view,preview,correct,compareCloud,cloudView,clear(){epoch++;snapshot=null;cloudSnapshot=null;}};
}
function table(report){const header=['Gravidade','Regra','Linha na análise','ID','Descrição','Tipo','Rubrica','Sub-Item','Valor','Valor original','Vencimento','Data de pagamento','Status','Motivo','Sugestão'];return [header,...report.issues.map(x=>[({error:'Erro',attention:'Atenção',suggestion:'Sugestão'})[x.severity],rules[x.rule],x.line,x.id,x.description,x.type,x.rubric,x.subItem,x.value===null?'Não informado':x.value,x.originalValue,x.due,x.paid,x.status,x.reason,x.suggestion])];}
window.PFReadAudit={analyze,select,create,compare,buildCorrection,table,rules,text};
})();
