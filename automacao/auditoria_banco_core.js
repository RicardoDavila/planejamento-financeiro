/* 04-A2: current-snapshot audit. Pure rules; no repair, storage or synchronization. */
(()=>{'use strict';const C=window.PFAnalysisMath;if(!C)return;
const rules={duplicates:'Duplicidades',blank:'Campos em branco',dates:'Datas e status',integrity:'Integridade'},rank={suggestion:1,attention:2,error:3},fold=C.fold;
const text=v=>v==null?'':typeof v==='string'||typeof v==='number'||typeof v==='boolean'?String(v):'[estrutura inválida]';
const idKey=t=>t&&['number','string'].includes(typeof t.id)&&!(typeof t.id==='number'&&!Number.isFinite(t.id))?String(t.id).trim():'';
const known=t=>t&&['number','string'].includes(typeof t.valor)&&C.hasKnownAmount(t);
const publicRow=(t,line)=>({line,id:text(t?.id),description:text(t?.descricao),type:text(t?.tipo),rubric:text(t?.categoria),subItem:text(t?.subItem),originalValue:text(t?.valor),due:text(t?.vencimento),paid:text(t?.dataPg),status:text(t?.status)});
const variantKey=v=>fold(v).replace(/\s+/g,' ').trim();
function referenceInventory(input,catalog){
 const result=[];for(const [field,names]of [['categoria',catalog.rubrics],['subItem',catalog.subItems]])if(names){
  const uses=new Set(input.filter(t=>t&&typeof t[field]==='string').map(t=>t[field].trim())),counts=new Map(),variants=new Map();
  for(const name of names){counts.set(name,(counts.get(name)||0)+1);const key=variantKey(name),set=variants.get(key)||new Set();set.add(name);variants.set(key,set);}
  for(const [name,count]of counts){if(count>1)result.push({field,kind:'Nome repetido no catálogo',names:[name],count});if(!uses.has(name))result.push({field,kind:'Sem uso nesta base; pode ser cadastro para uso futuro',names:[name],count:0});}
  for(const names of variants.values())if(names.size>1)result.push({field,kind:'Variações de espaços, maiúsculas ou acentuação; conferir',names:[...names],count:names.size});
 }return result;
}
const groups={duplicates:'Duplicidades',blank:'Campos em branco',financial:'Divergências financeiras',dates:'Datas e status',categories:'Rubricas e Sub-Itens',text:'Padronização de textos',integrity:'Integridade',cloud:'Comparação com a nuvem',history:'Histórico de correções'};
function metadata(raw,kind){
 if(typeof raw!=='string')return {state:'unavailable',message:kind==='history'?'Histórico local não disponível.':'Catálogo não disponível; vínculos não foram conferidos.'};
 try{const v=JSON.parse(raw);if(kind==='history'){
  if(!Array.isArray(v)||v.some(x=>!x||typeof x!=='object'||typeof x.acao!=='string'||typeof x.data!=='string'||!/^\d{4}-\d{2}-\d{2}T/.test(x.data)||!C.valid(x.data.slice(0,10))||!Number.isFinite(Date.parse(x.data))))throw Error();
  return {state:'partial',count:v.length,message:'Histórico local disponível: '+v.length+' eventos. Retenção limitada; não comprova todas as correções nem permite desfazer.'};
 }if(!v||typeof v!=='object'||Array.isArray(v)||!['rubricas','subItens'].every(k=>Array.isArray(v[k])&&v[k].every(x=>typeof x==='string'&&x.trim())))throw Error();
 return {state:'partial',message:'Nomes conferidos no catálogo local. O catálogo não comprova o vínculo entre Rubrica e Sub-Item.',rubrics:v.rubricas,subItems:v.subItens};
 }catch{return {state:'invalid',message:kind==='history'?'Histórico local inválido; não foi tratado como vazio.':'Catálogo local inválido; não foi tratado como vazio.'};}
}
function analyze(input,today,context={}){if(!Array.isArray(input)||typeof today!=='string'||!C.valid(today))throw Error('A auditoria exige uma lista válida e uma data de referência.');const comparisons=[],variants=new Map(),issues=[],severity=new Array(input.length).fill(0),ids=new Map(),similar=new Map(),catalog=metadata(context.catalogRaw,'catalog'),history=metadata(context.historyRaw,'history');
 const add=(i,rule,level,reason,suggestion,group=rule)=>{severity[i]=Math.max(severity[i],rank[level]);const t=input[i]||{};issues.push({line:i+1,id:text(t.id),description:text(t.descricao),type:text(t.tipo),rubric:text(t.categoria),subItem:text(t.subItem),value:known(t)?C.amount(t)/100:null,originalValue:text(t.valor),due:text(t.vencimento),paid:text(t.dataPg),status:text(t.status),rule,group,severity:level,reason,suggestion});return issues[issues.length-1];};
 input.forEach((t,i)=>{if(!t||typeof t!=='object'||Array.isArray(t)){add(i,'integrity','error','Registro sem estrutura válida.','Revisar a origem do registro; nenhuma alteração foi aplicada.');return;}
  const id=idKey(t);if(!id)add(i,'integrity','error','ID ausente ou inválido.','Revisar o identificador no cadastro original.');else{const group=ids.get(id)||[];group.push(i);ids.set(id,group);}
  if(!['Receita','Despesa','Investimentos'].includes(t.tipo))add(i,'integrity','error','Tipo de lançamento ausente ou não reconhecido.','Conferir o tipo no cadastro original.');
  if(!text(t.descricao).trim())add(i,'blank','attention','Descrição não informada.','Conferir se deseja descrever este lançamento.');
  if(!text(t.categoria).trim())add(i,'blank','suggestion','Rubrica não informada; o cadastro permite ausência.','Classificar no lançamento se necessário; não é uma correção automática.');
  for(const field of ['descricao','categoria','subItem','status'])if(t[field]!=null&&typeof t[field]!=='string')add(i,'integrity','attention','Campo de texto com estrutura inesperada: '+field+'.','Revisar o campo original sem converter automaticamente.');
  if(!known(t))add(i,'integrity','error','Valor ausente ou inválido; não foi convertido em zero.','Conferir o valor original.','financial');
  if(known(t)&&typeof t.valor==='number'&&Math.abs(t.valor*100-Math.round(t.valor*100))>0.000001)add(i,'integrity','attention','Valor numérico com mais de dois decimais.','Conferir a precisão original; não foi arredondado nem corrigido.','financial');
  for(const field of ['descricao','categoria','subItem'])if(typeof t[field]==='string'&&t[field]!==t[field].normalize('NFC').trim().replace(/\s+/g,' '))add(i,'integrity','suggestion','Espaços ou composição Unicode a revisar: '+field+'.','Diferença de apresentação pode ser intencional; nenhuma padronização foi aplicada.','text');
  if(typeof t.subItem==='string'&&t.subItem.trim()&&!text(t.categoria).trim())add(i,'integrity','attention','Sub-Item informado sem Rubrica.','Conferir o contexto no cadastro; os campos continuam opcionais.','categories');
  for(const [field,names] of [['categoria',catalog.rubrics],['subItem',catalog.subItems]])if(names&&typeof t[field]==='string'&&t[field].trim()&&!names.includes(t[field].trim()))add(i,'integrity','suggestion','Nome não localizado no catálogo local: '+field+'.','Pode ser um cadastro legítimo ou catálogo desatualizado; conferir sem substituir automaticamente.','categories');
  if(!C.valid(text(t.vencimento)))add(i,'dates','error','Vencimento ausente ou inválido.','Conferir a data no cadastro original.');
  const hasDate=t.dataPg!==undefined&&t.dataPg!==null&&t.dataPg!=='',validDate=C.valid(text(t.dataPg)),paidByStatus=C.paid({...t,status:text(t.status),dataPg:''});
  if(hasDate&&!validDate)add(i,'dates','error','Data de pagamento/recebimento inválida.','Conferir a data; não presumir quitação.');
  if(!hasDate&&paidByStatus)add(i,'dates','attention','Status de quitação sem data efetiva.','Conferir a data; o realizado confirmado não deve ser presumido.');
  if(validDate&&t.dataPg>today)add(i,'dates','attention','Liquidação com data futura válida.','Conferir a intenção; não integra o realizado confirmado antes da data.');
  const pending=['pendente','nao recebido','vencido','a vencer','a fazer'];
  if(validDate&&pending.includes(fold(text(t.status))))add(i,'dates','attention','Data de liquidação informada com status pendente.','Conferir a combinação de data e status no registro original.');
  if(!text(t.status).trim())add(i,'blank','attention','Status não informado.','Revisar sem presumir pago ou pendente.');
  else if(!paidByStatus&&!pending.includes(fold(text(t.status)))&&!fold(text(t.status)).includes('parcial'))add(i,'dates','attention','Status fora dos rótulos usuais.','Revisar o significado sem reclassificar automaticamente.');
  try{C.validateExpenseProfile(t.classificacaoDespesa)}catch{add(i,'integrity','error','Classificação de despesa inválida ou incompatível.');}
  try{C.validateIndividual(t.classificacaoIndividual)}catch{add(i,'integrity','error','Classificação individual inválida ou incompatível.','Conferir a versão do aplicativo e o cadastro original.');}
  if(window.PFQuickDate?.partial?.({...t,status:text(t.status)}))add(i,'integrity','attention','Registro possui informação de liquidação parcial.','Usar o editor completo; não aplicar baixa ou correção automática.');
  for(const field of ['descricao','categoria','subItem'])if(typeof t[field]==='string'&&t[field].trim()){
   const scope=[C.person({...t,tipoPessoa:text(t.tipoPessoa)}),C.account(t),field];if(field==='subItem')scope.push(variantKey(text(t.categoria)));if(field==='descricao')scope.push(text(t.tipo),variantKey(text(t.categoria)),variantKey(text(t.subItem)));
   const key=JSON.stringify([...scope,variantKey(t[field])]),bucket=variants.get(key)||{field,names:new Set(),lines:[]};bucket.names.add(t[field]);bucket.lines.push(i);variants.set(key,bucket);
  }
  if(id&&known(t)&&C.valid(text(t.vencimento))){const signature=JSON.stringify([C.person({...t,tipoPessoa:text(t.tipoPessoa)}),C.account(t),t.tipo,text(t.categoria),text(t.subItem),text(t.descricao).normalize('NFC').trim(),C.amount(t),t.vencimento,text(t.dataPg)]),group=similar.get(signature)||[];group.push(i);similar.set(signature,group);}
 });
 for(const indexes of ids.values())if(indexes.length>1){const comparison=comparisons.push({kind:'ID repetido',lines:indexes.map(i=>i+1)})-1;for(const i of indexes)add(i,'duplicates','error','ID repetido em '+indexes.length+' linhas da análise.','Conferir todas as versões; não escolher, excluir ou sobrescrever uma delas automaticamente.').comparison=comparison;}
 for(const indexes of similar.values())if(new Set(indexes.map(i=>idKey(input[i]))).size>1){const comparison=comparisons.push({kind:'Conteúdo semelhante',lines:indexes.map(i=>i+1)})-1;for(const i of indexes)add(i,'duplicates','attention','Conteúdo semelhante em registros com IDs distintos.','Pode ser legítimo. Conferir os registros antes de considerar duplicidade.').comparison=comparison;}
 for(const bucket of variants.values())if(bucket.names.size>1)for(const i of bucket.lines)add(i,'integrity','suggestion','Variações de espaços, maiúsculas ou acentuação observadas: '+bucket.field+'.','Conferir os nomes existentes; nenhuma grafia foi escolhida automaticamente.',bucket.field==='descricao'?'text':'categories');
 const summary={analyzed:input.length,withoutIssues:severity.filter(v=>v===0).length,errors:severity.filter(v=>v===3).length,review:severity.filter(v=>v===1||v===2).length,distinctIds:ids.size,missingIds:input.filter(t=>!idKey(t)).length,occurrences:issues.length};
 const byRule=Object.fromEntries(Object.keys(rules).map(rule=>[rule,issues.filter(x=>x.rule===rule).length]));const byGroup=Object.fromEntries(Object.keys(groups).map(k=>[k,['cloud','history'].includes(k)?null:issues.filter(x=>x.group===k).length]));const coverage=Object.fromEntries(Object.keys(groups).map(k=>[k,{state:'checked',message:'Verificações locais desta fotografia; ausência de ocorrências não garante ausência de erros.'}]));coverage.categories={state:catalog.state,message:catalog.message};coverage.financial={state:'partial',message:'Validade e precisão dos valores; não reconcilia extratos, saldos ou pagamentos parciais.'};coverage.cloud={state:'notConsulted',message:'Use Comparar com a nuvem — somente leitura. A seleção deste grupo não consulta o servidor.'};coverage.history=history;issues.forEach((x,i)=>x.issueIndex=i);return {summary,byRule,byGroup,coverage,issues,comparisons,referenceReview:referenceInventory(input,catalog)};
}
function select(report,{rule='all',group='all',severity='all',search=''}={}){const query=fold(text(search)).replace(/\s+/g,' ').trim();return report.issues.filter(item=>(rule==='all'||item.rule===rule)&&(group==='all'||item.group===group)&&(severity==='all'||item.severity===severity)&&fold([item.line,item.id,item.description,item.type,item.rubric,item.subItem,item.status,item.reason,item.decision?.label||''].join(' ')).replace(/\s+/g,' ').includes(query));}
const comparisonFields=['descricao','tipo','categoria','subItem','valor','vencimento','dataPg','status','tipoPessoa','contaBancaria','conta','bankAccount','classificacaoIndividual','classificacaoDespesa'];
function compare(local,remote){
 if(!Array.isArray(local)||!Array.isArray(remote))throw Error('As duas cópias precisam conter listas válidas.');
 const invalid=[],maps=[local,remote].map((rows,side)=>{const m=new Map();rows.forEach((t,i)=>{const id=idKey(t);if(!t||typeof t!=='object'||Array.isArray(t)||!id){invalid.push({side:side?'Nuvem':'Local',line:i+1,id:'',reason:'Registro ou ID inválido'});return;}const group=m.get(id)||[];group.push({t,line:i+1});m.set(id,group)});return m;}),ambiguous=new Set();
 for(const [side,m]of maps.entries())for(const [id,group]of m)if(group.length!==1){ambiguous.add(id);invalid.push({side:side?'Nuvem':'Local',id,line:group[0].line,reason:'ID repetido; comparação deste ID bloqueada'});}
 function value(t,k){if(!(k in t))return 'Ausente';const v=t[k];if(k==='classificacaoDespesa')return JSON.stringify(C.validateExpenseProfile(v));if(v===null)return 'null';if(k==='classificacaoIndividual'){const c=C.validateIndividual(v);return JSON.stringify({version:c.version,financial:c.financial,essential:c.essential});}if(['contaBancaria','conta','bankAccount'].includes(k)&&v&&typeof v==='object'&&!Array.isArray(v)&&typeof v.nome==='string')return JSON.stringify({nome:v.nome});if(!['string','number','boolean'].includes(typeof v))throw Error('Campo com estrutura inválida');return JSON.stringify(v);}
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
 C.validateIndividual(before.classificacaoIndividual);C.validateExpenseProfile(before.classificacaoDespesa);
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
 function fresh(who,s){const now=read(who);if(now.raw!==s.raw||now.token!==s.token||now.catalogRaw!==s.catalogRaw||now.historyRaw!==s.historyRaw||now.trashRaw!==s.trashRaw||now.decisionRaw!==s.decisionRaw){const e=Error('O banco mudou. Reanalise antes de continuar.');e.code='PF_AUDIT_STALE';throw e;}}
 async function run(){if(running)throw Error('Aguarde a análise em andamento.');running=true;cloudSnapshot=null;const ticket=++epoch,who=io.owner();try{await guard(who);const source=read(who);let rows;try{rows=JSON.parse(source.raw)}catch{throw Error('Não foi possível ler o JSON do banco. Análise indisponível, sem gravação.');}if(!Array.isArray(rows))throw Error('O banco não contém uma lista válida.');if(rows.some(t=>t?.user_id&&text(t.user_id)!==who))throw Error('A fotografia contém registros de outra conta. A análise foi bloqueada.');const hash=await io.hash(source.raw);if(typeof hash!=='string'||!/^[a-f0-9]{64}$/i.test(hash))throw Error('Identificação da fotografia inválida.');await guard(who);if(ticket!==epoch)throw Error('Análise cancelada.');fresh(who,source);let report=analyze(rows,io.today(),source);if(window.PFAuditDecisions){report=await window.PFAuditDecisions.annotate(report,rows,{...source,owner:who},io.hash);await guard(who);if(ticket!==epoch)throw Error('Análise cancelada.');}fresh(who,source);snapshot={...source,owner:who,report,reference:hash,createdAt:io.now(),epoch:ticket};return JSON.parse(JSON.stringify({reference:hash,createdAt:snapshot.createdAt,...report}));}finally{running=false;}}
 async function view(query={}){const s=snapshot;if(!s)throw Error('Execute uma análise antes de consultar ou exportar.');await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Análise cancelada.');fresh(s.owner,s);return JSON.parse(JSON.stringify({reference:s.reference,createdAt:s.createdAt,...s.report,filtered:select(s.report,query)}));}
 async function historyView(){
  const s=snapshot;await view();if(snapshot!==s)throw Error('Análise cancelada.');
  const result={reference:s.reference,createdAt:s.createdAt,financial:{state:'missing',rows:[]},decisions:{state:'missing',rows:[]}};
  if(s.historyRaw!==null&&s.historyRaw!==undefined){try{const rows=JSON.parse(s.historyRaw);if(!Array.isArray(rows)||rows.some(r=>!r||typeof r!=='object'||Array.isArray(r)||['data','acao','detalhes'].some(k=>r[k]!==undefined&&typeof r[k]!=='string')||r.id!==undefined&&r.id!==null&&!['string','number'].includes(typeof r.id)))throw Error();result.financial={state:'available',rows:rows.map(r=>({data:r.data||'',acao:r.acao||'',id:r.id??'',detalhes:r.detalhes||''}))};}catch{result.financial.state='invalid';}}
  if(s.decisionRaw!==null&&s.decisionRaw!==undefined){try{if(!window.PFAuditDecisions)throw Error();const store=window.PFAuditDecisions.read(s.decisionRaw,s.owner);result.decisions={state:'available',rows:store.events.map(e=>({data:e.at,acao:window.PFAuditDecisions.labels[e.action],id:e.id,detalhes:'Decisão local; referência '+e.fingerprint}))};}catch{result.decisions.state='invalid';}}
  return result;
 }
 async function suspects(index,offset=0){
  const s=snapshot;await view();if(snapshot!==s)throw Error('Análise cancelada.');
  if(!Number.isInteger(index)||!s.report.comparisons[index])throw Error('Comparação não encontrada.');const group=s.report.comparisons[index];
  if(!Number.isInteger(offset)||offset<0||offset>=group.lines.length-1)throw Error('Página de comparação inválida.');
  const rows=JSON.parse(s.raw);return {kind:group.kind,total:group.lines.length,pages:group.lines.length-1,offset,records:[group.lines[0],group.lines[offset+1]].map(line=>publicRow(rows[line-1],line))};
 }
 async function openEditor(line){
  const s=snapshot;await view();if(snapshot!==s)throw Error('Análise cancelada.');
  const rows=JSON.parse(s.raw);if(!Number.isInteger(line)||line<1||line>rows.length)throw Error('Lançamento não encontrado.');
  const row=rows[line-1],id=idKey(row);if(!id||rows.filter(t=>idKey(t)===id).length!==1)throw Error('ID ausente ou repetido. Resolva a identidade antes de editar.');
  if(typeof io.openEditor!=='function')throw Error('Editor completo indisponível nesta janela.');fresh(s.owner,s);io.openEditor(JSON.parse(JSON.stringify(row)),s.raw);return {opened:true};
 }
 async function undoPreview(candidate){
  const s=snapshot;if(!s)throw Error('Analise o banco antes de desfazer.');await view();if(typeof io.lastOperation!=='function'||!window.PFAuditMutation)throw Error('Desfazer indisponível.');
  const backup=await io.lastOperation();await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Prévia cancelada.');fresh(s.owner,s);const j=backup?.operation,request=candidate||{kind:'undo',operationId:j?.id};
  const plan=window.PFAuditMutation.build(JSON.parse(s.raw),request,{previous:j});
  for(const [suffix,value]of [['pf_alteracao_token',s.token],['planejamento_financeiro_historico_v1',s.historyRaw],['planejamento_financeiro_lixeira_v1',s.trashRaw]]){const key=j.keys.find(k=>k.endsWith(suffix));if(key&&value!==undefined&&j.after[key]!==value)throw Error('O estado mudou após a operação. Desfazer bloqueado.');}
  const fields=t=>t?{id:text(t.id),descricao:text(t.descricao),categoria:text(t.categoria),subItem:text(t.subItem),valor:known(t)?C.amount(t)/100:null,classificacaoIndividual:t.classificacaoIndividual===undefined?'Ausente':'Presente'}:null;
  return {simulation:true,canApply:false,reference:s.reference,count:1,kind:'undo',before:fields(plan.before),after:fields(plan.after),request:{kind:'undo',operationId:j.id,id:plan.id}};
 }
 async function decisionPreview(request){const s=snapshot;if(!s||!window.PFAuditDecisions)throw Error('Analise a ocorrência antes de registrar uma decisão.');await view();const D=window.PFAuditDecisions,rows=JSON.parse(s.raw),entry=await D.prepare(rows,s.report,request,s,io.hash),before=D.current(D.read(s.decisionRaw,s.owner),entry),action=({keep:'keep',ignore:'ignore',clearDecision:'clear'})[request.kind];if(!action)throw Error('Decisão não permitida.');await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Prévia cancelada.');fresh(s.owner,s);const row=rows[s.report.issues[request.issueIndex].line-1],fields={id:text(row.id),descricao:text(row.descricao),categoria:text(row.categoria),subItem:text(row.subItem),valor:known(row)?C.amount(row)/100:null,classificacaoIndividual:row.classificacaoIndividual===undefined?'Ausente':'Presente'};return {simulation:true,canApply:false,reference:s.reference,count:1,kind:request.kind,before:fields,after:{...fields},decision:{reason:entry.reason,before:before.label,after:D.labels[action]},decisionFingerprint:entry.fingerprint};}
 async function preview(input){
  const request=JSON.parse(JSON.stringify(input)),s=snapshot;
  if(request.kind==='undo')return undoPreview(request);
  if(['keep','ignore','clearDecision'].includes(request.kind)&&Number.isInteger(request.issueIndex)&&window.PFAuditDecisions)return decisionPreview(request);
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
 async function decide(input,isCurrent){const request=JSON.parse(JSON.stringify(input)),s=snapshot;if(!s)throw Error('Analise antes de registrar a decisão.');const p=await decisionPreview(request);if(request.decisionFingerprint!==p.decisionFingerprint||snapshot!==s||isCurrent?.()!==true)throw Error('Prévia alterada ou cancelada.');if(typeof io.commitDecision!=='function')throw Error('Registro de decisões indisponível.');const r=await io.commitDecision({owner:s.owner,raw:s.raw,token:s.token,request,isCurrent:()=>snapshot===s&&s.epoch===epoch&&isCurrent()===true});if(r?.confirmed){epoch++;snapshot=null;cloudSnapshot=null;}return r;}
 async function correct(input,isCurrent){const request=JSON.parse(JSON.stringify(input)),s=snapshot;if(!s)throw Error('Execute a análise e confira a prévia antes de corrigir.');await preview(request);if(snapshot!==s||typeof isCurrent!=='function'||isCurrent()!==true)throw Error('Prévia alterada ou cancelada.');if(typeof io.commit!=='function')throw Error('Correção real indisponível.');const result=await io.commit({request,owner:s.owner,raw:s.raw,token:s.token,isCurrent:()=>snapshot===s&&s.epoch===epoch&&isCurrent()===true});if(result?.confirmed){epoch++;snapshot=null;cloudSnapshot=null;}return result;}
 async function compareCloud(){if(running)throw Error('Aguarde a operação em andamento.');const s=snapshot;if(!s)throw Error('Analise o banco local antes de comparar.');running=true;cloudSnapshot=null;try{await view();if(typeof io.readCloud!=='function')throw Error('Consulta da nuvem indisponível.');const remote=await io.readCloud(s.owner);await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Comparação cancelada.');fresh(s.owner,s);if(remote===null)return {available:false,message:'Não há cópia cadastrada na nuvem. Isso não foi tratado como banco vazio.'};if(!remote||!remote.payload||!Array.isArray(remote.payload.transacoes)||typeof remote.updated_at!=='string'||!/^\d{4}-\d{2}-\d{2}T/.test(remote.updated_at)||!C.valid(remote.updated_at.slice(0,10))||!Number.isFinite(Date.parse(remote.updated_at)))throw Error('Cópia da nuvem inválida; comparação indisponível.');const rows=remote.payload.transacoes;if(rows.some(t=>t?.user_id&&text(t.user_id)!==s.owner))throw Error('A cópia contém registros de outra conta.');const result=compare(JSON.parse(s.raw),rows),remoteReference=await io.hash(JSON.stringify(result));if(typeof remoteReference!=='string'||!/^[a-f0-9]{64}$/i.test(remoteReference))throw Error('Referência da comparação inválida.');await guard(s.owner);if(snapshot!==s||s.epoch!==epoch)throw Error('Comparação cancelada.');fresh(s.owner,s);cloudSnapshot={available:true,createdAt:io.now(),remoteUpdatedAt:remote.updated_at,localReference:s.reference,remoteReference,...result};return JSON.parse(JSON.stringify(cloudSnapshot));}finally{running=false;}}
 async function cloudView(){if(!cloudSnapshot)throw Error('Execute uma comparação antes de exportar.');const c=cloudSnapshot;await view();if(c!==cloudSnapshot)throw Error('Comparação cancelada.');return JSON.parse(JSON.stringify(c));}
 return {analyze:run,view,historyView,suspects,openEditor,preview,undoPreview,decide,correct,compareCloud,cloudView,clear(){epoch++;snapshot=null;cloudSnapshot=null;}};
}
function table(report){const header=['Gravidade','Regra','Linha na análise','ID','Descrição','Tipo','Rubrica','Sub-Item','Valor','Valor original','Vencimento','Data de pagamento','Status','Motivo','Sugestão','Decisão local','Data da decisão'];return [header,...report.issues.map(x=>[({error:'Erro',attention:'Atenção',suggestion:'Sugestão'})[x.severity],groups[x.group]||rules[x.rule],x.line,x.id,x.description,x.type,x.rubric,x.subItem,x.value===null?'Não informado':x.value,x.originalValue,x.due,x.paid,x.status,x.reason,x.suggestion,(report.decisionSummary?.state==='invalid'?'Decisão indisponível':x.decision?.label||'Sem decisão'),x.decision?.at||''])];}
window.PFReadAudit={analyze,select,create,compare,buildCorrection,table,rules,groups,text};
})();
