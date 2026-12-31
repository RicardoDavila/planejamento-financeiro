/* Etapa39: Análise compartilhada entre desktop e shell móvel. */
(function(){
/* Análise pessoal: funções puras em centavos; não acessam banco, armazenamento ou rede. */
(()=>{'use strict';
const valid=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!isNaN(Date.parse(s+'T12:00:00Z'))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s;
const iso=d=>d.toISOString().slice(0,10),date=s=>new Date(s+'T12:00:00Z'),add=(s,n)=>{const d=date(s);d.setUTCDate(d.getUTCDate()+n);return iso(d);},diff=(a,b)=>Math.round((date(b)-date(a))/86400000),fold=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const monthEnd=s=>iso(new Date(Date.UTC(Number(s.slice(0,4)),Number(s.slice(5,7)),0,12))),monthStart=s=>s.slice(0,7)+'-01';
function shiftMonths(s,n){const d=date(monthStart(s));d.setUTCMonth(d.getUTCMonth()+n);return iso(d).slice(0,7)+'-'+String(Math.min(Number(s.slice(8)),Number(monthEnd(iso(d)).slice(8)))).padStart(2,'0');}
const amount=t=>Math.round(Number(t.valor)*100),sum=a=>a.reduce((s,t)=>s+amount(t),0),paid=t=>valid(t.dataPg)||['pago','paga','pagamento','recebido','recebida','recebimento','liquidado','liquidada','feito'].includes(fold(t.status));
const day=t=>valid(t.dataPg)?t.dataPg:t.vencimento,person=t=>String(t.tipoPessoa||'Não classificado'),rubric=t=>String(t.categoria||'Sem rubrica');
const account=t=>{const v=t.contaBancaria??t.conta??t.bankAccount;return typeof v==='string'&&v.trim()?v.trim():v&&typeof v.nome==='string'&&v.nome.trim()?v.nome.trim():'Não informada';};
const transfer=t=>t.transferenciaInterna===true||['transferencia interna','transferencia entre contas'].includes(fold(t.natureza));
const defaultPlan=()=>({version:1,settings:[],openings:[],budgets:[],snapshots:[],debts:[],goals:[],quickWins:[],trash:[]});
// O escopo de conta das fichas permanece exato. Só as dívidas agregam pessoas.
function scopedDebts(rows,f){
 const person=f.person||'Todas',account=f.account||'Todas';
 return rows.filter(d=>d.account===account&&(person==='Todas'||d.person===person));
}
function debtSummary(rows){
 const known=rows.filter(d=>d.installment!=null);
 return {count:rows.length,balance:rows.length?rows.reduce((sum,d)=>sum+d.balance,0):null,
  installments:known.length?known.reduce((sum,d)=>sum+d.installment,0):null,
  missing:rows.length-known.length};
}
const scoped=(a,f)=>a.filter(r=>r.account===(f.account||'Todas')&&r.person===(f.person||'Todas'));
const settings=(plan,f)=>scoped(plan.settings||[],f)[0]||{savingTarget:10,reserveMonths:6,essentialRubrics:[]};
function text(v,max=200,required=false){if(typeof v!=='string'||v.length>max||required&&!v.trim())throw Error('Texto inválido no planejamento.');return v.trim();}
function number(v,{nullable=false,min=0,max=100000000000000,integer=true}={}){if(nullable&&v==null)return null;if(typeof v!=='number'||!Number.isFinite(v)||integer&&!Number.isSafeInteger(v)||v<min||v>max)throw Error('Valor inválido no planejamento.');return v;}
function checkedDate(v){if(!valid(v))throw Error('Data inválida no planejamento.');return v;}
/* Regras privadas, exatas e independentes das escolhas de cada lançamento. */
function validateExpenseRules(value){
 if(!value||value.version!==1||Object.keys(value).some(k=>!['version','rules'].includes(k))||!Array.isArray(value.rules)||value.rules.length>1000)throw Error('Arquivo de regras de despesas inválido.');
 const ids=new Set(),keys=new Set(),rules=value.rules.map(r=>{if(!r||Object.keys(r).some(k=>!['id','type','rubric','subItem','description','profile','person','defaultForPair'].includes(k))||r.type!=='Despesa')throw Error('Regra de despesa inválida.');const id=text(r.id,100,true),rubric=text(r.rubric,200,true).normalize('NFC'),subItem=text(r.subItem,200).normalize('NFC'),description=text(r.description,1000).normalize('NFC'),key=JSON.stringify([r.type,rubric,subItem,description,r.person||'',r.defaultForPair===true]);
 if(r.person!==undefined&&!['PF','PJ'].includes(r.person))throw Error('Pessoa da regra inválida.');
 if(r.defaultForPair!==undefined&&(r.defaultForPair!==true||description!==''))throw Error('O padrão de rubrica e subitem deve ter descrição vazia.');
 if(ids.has(id)||keys.has(key))throw Error('Há regras repetidas ou ambíguas.');ids.add(id);keys.add(key);const profile=validateExpenseProfile(r.profile);if(!profile||profile.manual||!['fixed','variable'].includes(profile.behavior)||!['yes','no'].includes(profile.subscription)||!['monthly','annual','temporary','eventual'].includes(profile.frequency)||JSON.stringify(Object.keys(r.profile).sort())!==JSON.stringify(['version','behavior','subscription','frequency'].sort()))throw Error('Perfil da regra inválido.');return {id,type:'Despesa',rubric,subItem,description,profile,...(r.person?{person:r.person}:{}),...(r.defaultForPair?{defaultForPair:true}:{})};});return {version:1,rules};
}
function expenseSuggestion(row,value){
 if(row?.tipo!=='Despesa'||row.classificacaoDespesa!==undefined||value===undefined)return null;
 const rules=validateExpenseRules(value).rules,norm=v=>String(v??'').normalize('NFC').trim(),rubric=norm(row.categoria),subItem=norm(row.subItem),description=norm(row.descricao),pair=rules.filter(r=>r.rubric===rubric&&r.subItem===subItem);
 const who=norm(row.tipoPessoa),known=who==='PF'||who==='PJ';
 const applicable=pair.filter(r=>!r.person||!known||r.person===who);
 const absent=v=>!v||v==='Sem descrição';
 const exact=applicable.filter(r=>!r.defaultForPair&&(absent(description)?absent(r.description):r.description===description));
 const candidates=exact.length?exact:applicable.filter(r=>r.defaultForPair);
 if(!known&&candidates.some(r=>r.person))return null;
 const specific=candidates.filter(r=>r.person===who);
 const matches=specific.length?specific:candidates;
 if(matches.length!==1)return null;
 // Uma descrição ausente não autoriza escolher entre regras específicas diferentes.
 if(absent(description)&&applicable.some(r=>!r.defaultForPair&&!absent(r.description)))return null;
 return {ruleId:matches[0].id,profile:JSON.parse(JSON.stringify(matches[0].profile))};
}
function validatePlan(input){if(!input||input.version!==1||input.transacoes)throw Error('Selecione um arquivo de planejamento pessoal versão 1; não um banco de lançamentos.');const p=defaultPlan(),ids=new Set();
 for(const kind of ['settings','openings','budgets','snapshots','debts','goals','quickWins']){if(!Array.isArray(input[kind])||input[kind].length>2000)throw Error('Lista inválida ou grande demais no planejamento.');p[kind]=input[kind].map(r=>{if(!r||typeof r!=='object')throw Error('Registro de planejamento inválido.');const id=text(r.id,100,true),key=kind+':'+id;if(ids.has(key))throw Error('Identificador repetido no planejamento.');ids.add(key);const b={id,account:text(r.account,200,true),person:text(r.person,30,true)};if(!['Todas','PF','PJ','Não classificado'].includes(b.person))throw Error('Tipo de pessoa inválido.');
 if(kind==='settings'){if(!Array.isArray(r.essentialRubrics)||r.essentialRubrics.length>300)throw Error('Categorias essenciais inválidas.');return {...b,savingTarget:number(r.savingTarget,{max:100,integer:false}),reserveMonths:number(r.reserveMonths,{min:1,max:60}),essentialRubrics:[...new Set(r.essentialRubrics.map(v=>text(v,200,true)))],...validateCriteria(r)};}
 if(kind==='openings')return {...b,date:checkedDate(r.date),balance:number(r.balance,{min:-100000000000000})};
 if(kind==='budgets'){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(r.month||''))throw Error('Mês de orçamento inválido.');return {...b,month:r.month,rubric:text(r.rubric,200,true),limit:number(r.limit)};}
 if(kind==='snapshots'){const assets=number(r.assets),invested=number(r.invested,{nullable:true});if(invested!=null&&invested>assets)throw Error('Investimentos já fazem parte dos ativos; confira os valores.');return {...b,date:checkedDate(r.date),assets,liabilities:number(r.liabilities),invested,reason:text(r.reason||'',1000)};}
 if(kind==='debts')return {...b,name:text(r.name,200,true),date:checkedDate(r.date),balance:number(r.balance),initial:number(r.initial,{nullable:true}),installment:number(r.installment,{nullable:true}),rate:number(r.rate,{nullable:true,max:100,integer:false}),months:number(r.months,{nullable:true,min:1,max:600}),firstDue:r.firstDue?checkedDate(r.firstDue):null};
 if(kind==='goals')return {...b,name:text(r.name,200,true),date:checkedDate(r.date),current:number(r.current),target:number(r.target,{min:1}),deadline:checkedDate(r.deadline),kind:r.kind==='reserve'?'reserve':'goal'};
 return {...b,name:text(r.name,200,true),monthly:number(r.monthly)};});}
 if(input.expenseRules!==undefined)p.expenseRules=validateExpenseRules(input.expenseRules);
 const unique=new Set();for(const [kind,keyer]of [['settings',r=>r.account+'|'+r.person],['budgets',r=>r.account+'|'+r.person+'|'+r.month+'|'+r.rubric],['openings',r=>r.account+'|'+r.person+'|'+r.date],['snapshots',r=>r.account+'|'+r.person+'|'+r.date]])for(const r of p[kind]){const key=kind+'|'+keyer(r);if(unique.has(key))throw Error('Há registros de planejamento duplicados para o mesmo escopo/data.');unique.add(key);}
 if(input.trash!=null){if(!Array.isArray(input.trash)||input.trash.length>2000)throw Error('Histórico de remoções inválido.');p.trash=input.trash.map(t=>{if(!t||!['openings','budgets','snapshots','debts','goals','quickWins'].includes(t.kind))throw Error('Item removido inválido.');const sample=defaultPlan();sample[t.kind]=[t.record];return {kind:t.kind,record:validatePlan(sample)[t.kind][0]};});}
 return p;
}
/* D-04: regra de ativos já usada pelo relatório por período, compartilhada sem editar a base. */
function isActiveRecord(t){return !!t&&t.deleted!==true&&t.excluido!==true&&t.cancelado!==true&&!/^(cancelad[oa]|excluid[oa]|deleted)$/.test(fold(t.status));}
function hasKnownAmount(t){return t!=null&&t.valor!==null&&t.valor!==undefined&&!(typeof t.valor==='string'&&t.valor.trim()==='')&&Number.isFinite(Number(t.valor))&&Number.isSafeInteger(amount(t));}

/* Contratos B04/B05/B10–B14: consulta pura, sem alterar lançamentos. */
const searchFields=['descricao','categoria','subItem','observacao','cliente','fonteReceita'];
const searchText=v=>fold(v).replace(/\s+/g,' ').trim();
function searchMatches(t,query){const q=searchText(query);return !q||searchFields.some(k=>searchText(t[k]).includes(q));}
function settlement(t,today){return valid(t.dataPg)?t.dataPg<=today?'confirmed':'future':paid(t)?'inferred':'pending';}
function basisDate(t,f){return f.basis==='previsto'||f.dateMode==='vencimento'?t.vencimento:day(t);}
function excludesTransfer(t,f){return transfer(t)&&(f.excludeTransfers===true||f.excludeTransfers!==false&&(!f.account||f.account==='Todas'));}
function validateCriteria(r){
 const extra={};
 for(const key of ['reserveManualTarget','reservePreviousTarget']){
  if(r[key]!==undefined)extra[key]=number(r[key],{nullable:true,min:1});
 }
 if(r.classifications!==undefined){if(!Array.isArray(r.classifications)||r.classifications.length>1000)throw Error('Classificações inválidas.');const seen=new Set();extra.classifications=r.classifications.map(v=>{const rubric=text(v.rubric,200,true),subItem=text(v.subItem??'',200),key=JSON.stringify([rubric,subItem]);if(seen.has(key))throw Error('Classificação repetida.');seen.add(key);if(!['financial','nonfinancial','unknown'].includes(v.financial)||!['essential','nonessential','unknown'].includes(v.essential))throw Error('Classificação inválida.');return {rubric,subItem,financial:v.financial,essential:v.essential};});}
 if(r.coveredMonths!==undefined){if(!Array.isArray(r.coveredMonths)||r.coveredMonths.length>1200||r.coveredMonths.some(m=>typeof m!=='string'||!/^\d{4}-(0[1-9]|1[0-2])$/.test(m)))throw Error('Cobertura mensal inválida.');extra.coveredMonths=[...new Set(r.coveredMonths)];}
 if(r.reserveGoalId!==undefined)extra.reserveGoalId=text(r.reserveGoalId,100);
 if(r.reserveReconciliation!==undefined){const v=r.reserveReconciliation;if(v===null)extra.reserveReconciliation=null;else{if(!v||typeof v!=='object')throw Error('Confirmação da reserva inválida.');extra.reserveReconciliation={goalId:text(v.goalId,100,true),legacyReserve:number(v.legacyReserve),legacyMonths:number(v.legacyMonths,{min:1,max:36})};}}

 return extra;
}
function validateIndividual(value){if(value===undefined)return null;if(!value||value.version!==1||!['inherit','unknown','financial','nonfinancial'].includes(value.financial)||!['inherit','unknown','essential','nonessential'].includes(value.essential))throw Error('Classificação individual inválida ou incompatível.');return {version:1,financial:value.financial,essential:value.essential};}
function classification(t,cfg={}){
 const rules=cfg.classifications||[],lookup=(sub,kind)=>{const values=[...new Set(rules.filter(v=>v.rubric===rubric(t)&&v.subItem===sub&&v[kind]!=='unknown').map(v=>v[kind]))];return values.length>1?'conflict':values[0]||'unknown';};
 const choose=kind=>{const sub=t.subItem?lookup(String(t.subItem),kind):'unknown';return sub!=='unknown'?sub:lookup('',kind);};
 const financial=choose('financial');let essential=choose('essential');if(essential==='unknown'&&(cfg.essentialRubrics||[]).includes(rubric(t)))essential='essential';
 let individual;try{individual=validateIndividual(t.classificacaoIndividual)}catch{return {financial:'unknown',essential:'unknown'}}
 return {financial:individual&&individual.financial!=='inherit'?individual.financial:financial,essential:t.tipo==='Despesa'&&individual&&individual.essential!=='inherit'?individual.essential:essential};
}
function essentialStats(base,f,cfg,today){
 const rows=base.filter(t=>accepts(t,f)&&t.tipo==='Despesa'&&settlement(t,today)==='confirmed'),months=[];
 for(let d=monthStart(f.from);d<=f.to&&months.length<1200;d=shiftMonths(d,1)){const end=monthEnd(d);if(d>=f.from&&end<=f.to&&end<today&&(window.PFMonthSelection?.contains(f,d.slice(0,7))??true))months.push(d.slice(0,7));}
 const selected=rows.filter(t=>months.includes(t.dataPg.slice(0,7))),essential=selected.filter(t=>classification(t,cfg).essential==='essential'),unknown=selected.filter(t=>!['essential','nonessential'].includes(classification(t,cfg).essential)),covered=months.filter(m=>(cfg.coveredMonths||[]).includes(m)),observed=months.filter(m=>selected.some(t=>t.dataPg.startsWith(m))),complete=months.length>0&&covered.length===months.length&&!unknown.length&&recordIdentity(base,selected).confirmed&&!['type','rubric','subItem','status','search','min','max'].some(k=>f[k]!==undefined&&f[k]!==null&&f[k]!=='')&&!Object.keys(f.auto||{}).some(k=>!['from','to'].includes(k));
 return {months,covered,unknown,rows:essential,total:sum(essential),confirmed:complete,monthly:complete?Math.round(sum(essential)/months.length):null,estimate:observed.length?Math.round(sum(essential)/observed.length):null,observed};
}
function reserveSelection(goals,id=''){const explicit=goals.find(g=>g.id===id)||null,selected=explicit||(goals.length===1?goals[0]:null);return {selected,multiple:goals.length>1&&!selected,stale:!!id&&!explicit&&!selected};}
function reserveBasis(base,f,cfg,today,stats){
 let source=stats;
 // Sem mês fechado no recorte atual, conferir os três meses anteriores.
 if(!stats.months.length&&f.from<=today&&today<=f.to&&(!f.months?.length||f.months.length===1&&f.months[0]===today.slice(0,7))){
  const start=monthStart(today);
  source=essentialStats(base,{...f,months:null,from:shiftMonths(start,-3),to:add(start,-1)},cfg,today);
 }
 const missing=source.months.filter(m=>!source.covered.includes(m)||!source.observed.includes(m));
 const incomplete=base.some(t=>!hasKnownAmount(t)&&t.tipo==='Despesa'&&valid(t.dataPg)&&source.months.includes(t.dataPg.slice(0,7))&&accepts({...t,valor:0},f));
 return {months:source.months,missing,unknown:source.unknown.length,incomplete,
  monthly:!missing.length&&!incomplete&&source.confirmed&&source.monthly>=0?source.monthly:null};
}
function reserveState(plan,f,today,stats,legacy=null){
 const cfg=settings(plan,f),asOf=f.to<today?f.to:today,goals=scoped(plan.goals||[],f).filter(g=>g.kind==='reserve'&&g.date<=asOf),selection=reserveSelection(goals,cfg.reserveGoalId),{selected,multiple,stale}=selection,reconciled=!!selected&&legacy?.reserve!=null&&cfg.reserveReconciliation?.goalId===selected.id&&cfg.reserveReconciliation?.legacyReserve===legacy.reserve&&cfg.reserveReconciliation?.legacyMonths===legacy.months,conflict=!!selected&&legacy?.reserve!=null&&!reconciled,current=selected?selected.current:null;
 const confirmed=!!selected&&!conflict&&!multiple&&!stale;
 const product=stats.monthly==null?null:stats.monthly*cfg.reserveMonths;
 const calculatedTarget=Number.isSafeInteger(product)&&product>=0?product:null;
 const manual=cfg.reserveManualTarget!=null,effectiveTarget=manual?cfg.reserveManualTarget:calculatedTarget;
 const comparable=confirmed&&current!=null&&effectiveTarget>0;
 return {months:cfg.reserveMonths,selected,goals,multiple,stale,conflict,reconciled,legacy:legacy?.reserve??null,current,target:selected?.target??null,
  basis:stats,manual,calculatedTarget,effectiveTarget,previousTarget:cfg.reservePreviousTarget??null,
  remaining:comparable?Math.max(0,effectiveTarget-current):null,progress:comparable?current/effectiveTarget*100:null,
  coverage:confirmed&&current!=null&&stats.monthly>0?current/stats.monthly:null,confirmed};

}
function consultation(base,f,plan,today,legacy=null){
 const cfg=settings(plan,f),scope=base.filter(t=>accepts(t,f)),inside=d=>valid(d)&&d>=f.from&&d<=f.to&&(window.PFMonthSelection?.contains(f,d)??true),inferred=scope.filter(t=>settlement(t,today)==='inferred'&&inside(t.vencimento)&&matches(t,f)),unassigned=scope.filter(t=>settlement(t,today)==='inferred'&&!valid(t.vencimento)),future=scope.filter(t=>settlement(t,today)==='future'&&(inside(t.vencimento)||inside(t.dataPg))),actual=scope.filter(t=>settlement(t,today)==='confirmed'&&inside(t.dataPg)&&matches(t,f)),expenses=actual.filter(t=>t.tipo==='Despesa'),financial=expenses.filter(t=>classification(t,cfg).financial==='financial'),unclassified=expenses.filter(t=>!['financial','nonfinancial'].includes(classification(t,cfg).financial)),essential=essentialStats(base,f,cfg,today),excluded=base.filter(t=>transfer(t)&&accepts(t,{...f,excludeTransfers:false})&&(inside(t.dataPg)||inside(t.vencimento)));
 return {actualTotals:totals(actual),informedTotals:totals([...actual,...inferred]),inferred,inferredTotals:totals(inferred),unassigned,future,financial,financialTotal:sum(financial),financialComplete:!unclassified.length&&recordIdentity(base,expenses).confirmed,unclassified,essential,reserve:reserveState(plan,f,today,reserveBasis(base,f,cfg,today,essential),legacy),excluded,excludedTotal:sum(excluded),transferMode:(f.excludeTransfers===true||f.excludeTransfers!==false&&(!f.account||f.account==='Todas'))?'Indicadores externos; transferências explícitas excluídas':'Movimentação incluindo transferências'};
}
function methodology(f,info){const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));return '<details class="pdp-card pa-card pdpx-method"><summary>ℹ️ Metodologia e leitura dos dados</summary><div class="pdpx-method-body"><p><b>Receita realizada:</b> somente recebimentos identificados. Contas a receber não entram no caixa realizado.</p><p><b>Datas:</b> os realizados usam a data de pagamento. Quando falta uma data válida, o valor fica no subtotal inferido por status e não integra o realizado confirmado. Pendências usam vencimento.</p><p><b>Resultado:</b> receitas recebidas menos despesas pagas e aportes pagos. O acumulado parte de zero no recorte; não equivale a saldo bancário conciliado.</p><p><b>Classificação:</b> PF/PJ segue o cadastro. Natureza financeira e essencialidade usam classificação explícita; ausência permanece não classificada. Transferências próprias explicitamente identificadas ficam fora do consolidado; candidatos por texto não são excluídos automaticamente.</p><p><b>Informações ausentes:</b> renda fixa garantida, saldo bancário, reserva disponível e saldo/taxa/prazo de dívidas não são presumidos. Não informado é diferente de zero.</p><p><b>Simulações:</b> taxa e aportes são hipóteses editáveis, sem garantia de rendimento. Não gravam nem alteram lançamentos.</p>'+(info?'<p>'+esc(info.transferMode)+'</p>':'')+'<p class="pdp-note">Recorte atual: '+esc(f.from)+' a '+esc(f.to)+' · Pessoa: '+esc(f.person)+'. Os indicadores acompanham os filtros selecionados.</p></div></details>'}
function contractNotice(info){
 if(!info)return '';const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=n=>(n/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),list=rows=>rows.map(t=>'<li data-pf-i18n-skip>ID '+esc(t.id)+' · '+esc(t.descricao||t.categoria)+' · '+money(amount(t))+' · '+esc(t.vencimento||'Sem vencimento')+'</li>').join('');
 let h='';
 if(info.inferred.length||info.unassigned.length)h+='<details><summary>Inferido por status, sem data efetiva</summary><p>Receitas: '+money(info.inferredTotals.income)+' · Despesas: '+money(info.inferredTotals.expense)+' · Aportes: '+money(info.inferredTotals.investment)+'. Soma para conferência; não integra realizado confirmado.</p><p>Total informado (confirmado + inferido): receitas '+money(info.informedTotals.income)+' · despesas '+money(info.informedTotals.expense)+' · aportes '+money(info.informedTotals.investment)+'. Não equivale a total confirmado.</p><ul>'+list(info.inferred)+list(info.unassigned)+'</ul></details>';
 if(info.excluded.length&&info.transferMode!=='Movimentação incluindo transferências')h+='<details><summary>Transferências próprias fora do consolidado</summary><p>'+info.excluded.length+' linhas · soma bruta para conferência '+money(info.excludedTotal)+'; não representa saldo transferido.</p><ul>'+list(info.excluded)+'</ul></details>';
 if(!info.financialComplete)h+='<p>Custo financeiro: classificação incompleta; subtotal explicitamente classificado '+money(info.financialTotal)+'.</p>';
 const r=info.reserve;if(r.multiple||r.stale)h+='<p>Reserva não selecionada — confira a ficha primária no planejamento.</p>';
 if(r.conflict)h+='<p>Conciliação pendente — reserva integrada Não confirmado. As duas fontes foram preservadas.</p>';
 return h?'<aside class="pf-contract-note">'+h+'</aside>':'';
}

function accepts(t,f){return isActiveRecord(t)&&['Receita','Despesa','Investimentos'].includes(t.tipo)&&hasKnownAmount(t)&&(!f.person||f.person==='Todas'||person(t)===f.person)&&(!f.account||f.account==='Todas'||account(t)===f.account)&&(!f.type||t.tipo===f.type)&&(!f.rubric||rubric(t)===f.rubric)&&(!f.subItem||String(t.subItem||'')===f.subItem)&&(!f.status||String(t.status||'')===f.status)&&searchMatches(t,f.search)&&(f.min==null||Number(t.valor)>=f.min)&&(f.max==null||Number(t.valor)<=f.max)&&!excludesTransfer(t,f);}
function matches(t,f){const a=f.auto||{},d=paid(t)?day(t):t.vencimento;return (!a.rubric||rubric(t)===a.rubric)&&(!a.from||valid(d)&&d>=a.from)&&(!a.to||valid(d)&&d<=a.to)&&(!a.type||t.tipo===a.type)&&(!a.types||a.types.includes(t.tipo));}
function chosen(base,f,today){return base.filter(t=>{const d=basisDate(t,f),a=f.auto||{};return accepts(t,f)&&(!a.rubric||rubric(t)===a.rubric)&&(!a.type||t.tipo===a.type)&&(!a.types||a.types.includes(t.tipo))&&(!a.from||d>=a.from)&&(!a.to||d<=a.to)&&valid(d)&&d>=f.from&&d<=f.to&&(window.PFMonthSelection?.contains(f,d)??true)&&(f.basis==='previsto'||f.basis==='fluxo'||f.basis==='informados'&&settlement(t,today)==='inferred'||settlement(t,today)==='confirmed');});}
/* D-01: apenas data efetiva futura; preserva o fallback legado quando falta data válida. */
function isFutureSettlement(t,today){return valid(t.dataPg)&&t.dataPg>today;}
/* D-06: conservar todas as versões; qualificar a seleção sem decidir qual valor é oficial. */
function recordIdentity(base,rows=base){
 const key=t=>String(t?.id??'').trim(),index=new Map(),selected=rows.filter(isActiveRecord),ids=new Set(selected.map(key).filter(Boolean));
 for(const t of base){if(!isActiveRecord(t))continue;const id=key(t);if(!id)continue;if(!index.has(id))index.set(id,[]);index.get(id).push(t);}
 const conflicts=[...ids].filter(id=>(index.get(id)?.length||0)>1).map(id=>({id,versions:index.get(id).slice()}));
 return {confirmed:conflicts.length===0,lineCount:selected.length,distinctCount:ids.size,conflicts};
}
function identityTotals(base,rows){const income=rows.filter(t=>t.tipo==='Receita'),expense=rows.filter(t=>t.tipo==='Despesa'),investment=rows.filter(t=>t.tipo==='Investimentos'),consumption=rows.filter(t=>['Receita','Despesa'].includes(t.tipo));return {income:recordIdentity(base,income),expense:recordIdentity(base,expense),investment:recordIdentity(base,investment),result:recordIdentity(base,rows),surplus:recordIdentity(base,consumption),saving:recordIdentity(base,consumption)};}
function identityNotice(state){
 if(!state||state.confirmed)return '';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=t=>hasKnownAmount(t)?(amount(t)/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'Não informado';
 return '<aside class="pf-identity-warning" role="status"><strong>Não confirmado</strong><p>Valores derivados das linhas, sem conciliação dos IDs.</p><p><span>Linhas da seleção</span>: '+state.lineCount+' · <span>IDs distintos</span>: '+state.distinctCount+'</p><details><summary>Conferir versões com IDs repetidos</summary><ul>'+state.conflicts.map(c=>'<li><strong data-pf-i18n-skip>ID '+esc(c.id)+'</strong><ul>'+c.versions.map(t=>'<li><span data-pf-i18n-skip>'+esc(t.tipo)+' · '+esc(t.descricao||t.categoria||'Não informado')+'</span> · <span>Valor</span>: <span data-pf-i18n-skip>'+esc(money(t))+'</span> · <span>Vencimento</span>: <span data-pf-i18n-skip>'+esc(t.vencimento||'Não informado')+'</span> · <span>Pagamento</span>: <span data-pf-i18n-skip>'+esc(t.dataPg||'Não informado')+'</span> · <span data-pf-i18n-skip>'+esc(t.status||'Não informado')+'</span></li>').join('')+'</ul></li>').join('')+'</ul></details></aside>';
}


/* Funções compartilhadas: posições de metas, taxas e agrupamentos de leitura. */
function goalStatus(g){if(!g||!Number.isSafeInteger(g.current)||g.current<0||!Number.isSafeInteger(g.target)||g.target<=0)return {gap:null,progress:null,excess:null,barPercent:null};const progress=g.current/g.target*100;return {gap:Math.max(0,g.target-g.current),progress,excess:Math.max(0,g.current-g.target),barPercent:Math.min(100,Math.max(0,progress))};}
function savingAfter(v){return Number.isSafeInteger(v.income)&&v.income>0&&Number.isSafeInteger(v.result)?v.result/v.income*100:null;}
const incomeSource=t=>String(t.cliente||t.fonteReceita||t.descricao||t.categoria||'Sem identificação');
function groupsBy(rows,key){const map=new Map();for(const t of rows){const label=key(t);if(!map.has(label))map.set(label,[]);map.get(label).push(t);}return [...map].map(([label,rows])=>({label,total:sum(rows),rows})).sort((a,b)=>b.total-a.total);}
function ledgerMeasure(base,rows,unknown=[]){const candidates=[...rows,...unknown],identity=recordIdentity(base,candidates),missingIds=candidates.filter(t=>!String(t.id??'').trim()).length,value=sum(rows);return {rows,unknownRows:unknown,value,identity,count:identity.distinctCount,lineCount:candidates.length,missingIds,unknownCount:unknown.length,confirmed:identity.confirmed&&!missingIds&&!unknown.length&&Number.isSafeInteger(value)};}
function financialKind(t,cfg){if(classification(t,cfg).financial!=='financial')return null;const kinds={juros:'interest',multa:'fine',multas:'fine','multa financeira':'fine','multas financeiras':'fine',tarifa:'fee',tarifas:'fee','tarifa bancaria':'fee','tarifas bancarias':'fee',encargo:'charge',encargos:'charge'};return kinds[fold(t.subItem).trim()]||kinds[fold(rubric(t)).trim()]||'other';}

/* 02-A: agrupamento de consulta que consome seleção, soma e identidade canônicas. */
function integratedLedger(base,f,today){
 if(!Array.isArray(base)||!valid(today)||!valid(f.from)||!valid(f.to)||f.from>f.to)return {available:false,reason:'Fonte ou período indisponível',groups:[]};
 const content=base.filter(t=>accepts(t,f)&&(!f.overdue||!paid(t)&&valid(t.vencimento)&&t.vencimento<today)),planned=chosen(content,{...f,basis:'previsto',dateMode:'efetiva'},today),actual=chosen(content,{...f,basis:'realizado',dateMode:'efetiva'},today),inside=d=>valid(d)&&d>=f.from&&d<=f.to&&(window.PFMonthSelection?.contains(f,d)??true);
 // Cópia só para consultar filtros não monetários; valor desconhecido nunca é somado como zero.
 const invalid=base.filter(t=>isActiveRecord(t)&&['Receita','Despesa','Investimentos'].includes(t.tipo)&&!hasKnownAmount(t)&&accepts({...t,valor:0},{...f,min:null,max:null})&&(inside(t.vencimento)||inside(t.dataPg))&&(!f.overdue||!paid(t)&&valid(t.vencimento)&&t.vencimento<today));
 const probes=new Map(invalid.map(t=>[{...t,valor:0},t])),unknownSelected=basis=>chosen([...probes.keys()],{...f,min:null,max:null,basis,dateMode:'efetiva'},today).map(t=>probes.get(t)),unknownPlanned=unknownSelected('previsto'),unknownActual=unknownSelected('realizado');
 const pack=(rows,unknown=[])=>ledgerMeasure(base,rows,unknown);
 const groups=['Receita','Despesa','Investimentos'].map((type,index)=>{const p=planned.filter(t=>t.tipo===type),a=actual.filter(t=>t.tipo===type),open=p.filter(t=>!paid(t)),inferred=p.filter(t=>settlement(t,today)==='inferred'),futureSettlement=content.filter(t=>t.tipo===type&&settlement(t,today)==='future'&&(inside(t.dataPg)||inside(t.vencimento))),up=unknownPlanned.filter(t=>t.tipo===type),ua=unknownActual.filter(t=>t.tipo===type),uo=up.filter(t=>!paid(t));
 return {id:'02.'+(index+1),type,metrics:{planned:pack(p,up),actual:pack(a,ua),open:pack(open,uo),overdue:pack(open.filter(t=>t.vencimento<today),uo.filter(t=>t.vencimento<today)),today:pack(open.filter(t=>t.vencimento===today),uo.filter(t=>t.vencimento===today)),future:pack(open.filter(t=>t.vencimento>today),uo.filter(t=>t.vencimento>today)),inferred:pack(inferred,up.filter(t=>settlement(t,today)==='inferred')),futureSettlement:pack(futureSettlement,invalid.filter(t=>t.tipo===type&&settlement(t,today)==='future'&&(inside(t.dataPg)||inside(t.vencimento))))}};});
 return {available:true,from:f.from,to:f.to,today,groups,invalid,identity:recordIdentity(base,content.filter(t=>planned.includes(t)||actual.includes(t)))};
}

/* E04.03.02: consulta pura sobre o quadro integrado e os limites centrais. */
function spendingData(base,f,plan,today){
 const effective={...f,auto:{...(f.auto||{})},from:f.auto?.from&&f.auto.from>f.from?f.auto.from:f.from,to:f.auto?.to&&f.auto.to<f.to?f.auto.to:f.to};
 const ledger=integratedLedger(base,effective,today);if(!ledger.available)return {available:false,reason:ledger.reason,categories:[]};
 const typeAllowed=type=>(!f.type||f.type===type)&&(!f.auto?.type||f.auto.type===type)&&(!f.auto?.types||f.auto.types.includes(type));
 const income=ledger.groups[0].metrics,expense=ledger.groups[1].metrics,partial=t=>window.PFQuickDate?.partial?window.PFQuickDate.partial(t):fold(t.status).includes('parcial')||['pagamentoParcial','recebimentoParcial','valorPago','valorRecebido','valorLiquidado','valorPendente','saldoPendente','pagamentos','recebimentos','baixas'].some(k=>Array.isArray(t[k])?t[k].length>0:typeof t[k]==='number'?t[k]!==0:Boolean(t[k]));
 const partialRows=[...new Set([...expense.planned.rows,...expense.actual.rows,...expense.planned.unknownRows,...expense.actual.unknownRows].filter(partial))],unconfirmedSettlements=[...expense.planned.rows,...expense.planned.unknownRows].filter(t=>['inferred','future'].includes(settlement(t,today))),invalidDateRows=base.filter(t=>accepts(hasKnownAmount(t)?t:{...t,valor:0},{...effective,auto:{},...(!hasKnownAmount(t)?{min:null,max:null}:{})})&&(!effective.auto.rubric||rubric(t)===effective.auto.rubric)&&!valid(t.vencimento)),invalidDates=invalidDateRows.filter(t=>t.tipo==='Despesa'),incomeInvalidDates=invalidDateRows.filter(t=>t.tipo==='Receita');
 const months=[];for(let m=monthStart(effective.from);m<=effective.to&&months.length<121;m=shiftMonths(m,1))if(window.PFMonthSelection?.contains(effective,m)??true)months.push(m.slice(0,7));
 const narrowed=Boolean(f.subItem||f.status||f.search||f.min!=null||f.max!=null),completeMonths=effective.from===monthStart(effective.from)&&effective.to===monthEnd(effective.to),compatible=completeMonths&&!narrowed&&months.length>0&&typeAllowed('Despesa');
 const budgets=scoped(plan.budgets||[],f).filter(b=>months.includes(b.month)&&(!f.rubric||f.rubric===b.rubric)&&(!f.auto?.rubric||f.auto.rubric===b.rubric)),labels=new Set([...expense.planned.rows,...expense.actual.rows,...expense.planned.unknownRows].map(rubric));for(const b of budgets)labels.add(b.rubric);
 const value=(measure,applicable=true,extra=true)=>({value:measure.value,confirmed:measure.confirmed&&extra,applicable,rows:measure.rows,unknownRows:measure.unknownRows}),safe=n=>Number.isSafeInteger(n)?n:null;
 const category=label=>{const measure=key=>ledgerMeasure(base,expense[key].rows.filter(t=>rubric(t)===label),expense[key].unknownRows.filter(t=>rubric(t)===label)),p=measure('planned'),a=measure('actual'),o=measure('open'),saved=budgets.filter(b=>b.rubric===label),covered=new Set(saved.map(b=>b.month)),coverage=months.length>0&&months.every(m=>covered.has(m)),subtotal=safe(saved.reduce((n,b)=>n+b.limit,0)),limit=compatible&&coverage?subtotal:null,ambiguous=partialRows.some(t=>rubric(t)===label)||unconfirmedSettlements.some(t=>rubric(t)===label),knownDates=!invalidDates.some(t=>rubric(t)===label);
  return {label,planned:value(p,typeAllowed('Despesa'),knownDates),paid:value(a,typeAllowed('Despesa'),!partialRows.some(t=>rubric(t)===label)),pending:value(o,typeAllowed('Despesa'),!ambiguous&&knownDates),overdue:ledgerMeasure(base,o.rows.filter(t=>t.vencimento<today)),dueToday:ledgerMeasure(base,o.rows.filter(t=>t.vencimento===today)),future:ledgerMeasure(base,o.rows.filter(t=>t.vencimento>today)),saved,registeredSubtotal:subtotal,limit,coverage,limitState:!saved.length?'absent':!compatible?'incompatible':!coverage?'partial':'confirmed',excess:limit!==null&&p.confirmed&&knownDates?safe(Math.max(0,p.value-limit)):null,remaining:limit!==null&&a.confirmed&&!partialRows.some(t=>rubric(t)===label)?safe(limit-a.value):null,budgetBalance:limit!==null&&p.confirmed&&knownDates?safe(limit-p.value):null,ratio:limit>0&&a.confirmed&&!partialRows.some(t=>rubric(t)===label)?a.value/limit*100:null};};
 const categories=[...labels].sort().map(category),allCovered=categories.length>0&&categories.every(c=>c.limitState==='confirmed'),registeredSubtotal=safe(budgets.reduce((n,b)=>n+b.limit,0)),limit=compatible&&allCovered?registeredSubtotal:null,planned=value(expense.planned,typeAllowed('Despesa'),!invalidDates.length),paidValue=value(expense.actual,typeAllowed('Despesa'),!partialRows.length),pending=value(expense.open,typeAllowed('Despesa'),!partialRows.length&&!unconfirmedSettlements.length&&!invalidDates.length),incomeValue=value(income.planned,typeAllowed('Receita'),!incomeInvalidDates.length);
 const notes=[];if(!completeMonths)notes.push('Recorte parcial: o limite mensal não foi rateado nem comparado.');if(narrowed)notes.push('Filtro de conteúdo: o limite integral não é comparável a este recorte.');if(categories.some(c=>c.limitState==='partial'||c.limitState==='absent')&&budgets.length)notes.push('Cobertura parcial dos limites: confira as rubricas e meses sem cadastro.');if(partialRows.length)notes.push('Há pagamentos parciais sem um saldo confirmado pelo modelo atual. Confira no editor completo.');if(unconfirmedSettlements.length)notes.push('Há baixas sem data confirmada ou datadas no futuro; o total ainda a pagar não está confirmado.');if(invalidDates.length)notes.push('Há despesas sem vencimento válido; o total previsto do período não está confirmado.');if(incomeInvalidDates.length)notes.push('Há receitas sem vencimento válido; o total previsto do período não está confirmado.');if(!typeAllowed('Receita')||!typeAllowed('Despesa'))notes.push('O filtro de Tipo exclui valores necessários; os indicadores correspondentes não se aplicam.');
 return {available:true,ledger,filter:effective,months,compatible,budgets,categories,income:incomeValue,planned,paid:paidValue,pending,limit,registeredSubtotal,limitState:!budgets.length?'absent':!compatible?'incompatible':!allCovered?'partial':'confirmed',uncovered:categories.filter(c=>!c.coverage).map(c=>c.label),surplus:incomeValue.applicable&&planned.applicable&&incomeValue.confirmed&&planned.confirmed?safe(incomeValue.value-planned.value):null,excess:limit!==null&&planned.confirmed?safe(Math.max(0,planned.value-limit)):null,remaining:limit!==null&&paidValue.confirmed?safe(limit-paidValue.value):null,budgetBalance:limit!==null&&planned.confirmed?safe(limit-planned.value):null,ratio:limit>0&&paidValue.confirmed?paidValue.value/limit*100:null,partialRows,unconfirmedSettlements,invalidDates,notes};
}
/* E04.03.03: referência sugerida não é limite salvo; o editor usa mês/rubrica completos. */
// Limites do planejamento são únicos por conta, pessoa, mês e rubrica.
function budgetCoverage(base,d){
 const index=new Map(d.budgets.map(b=>[JSON.stringify([b.month,b.rubric]),b]));
 const has=(m,r)=>index.has(JSON.stringify([m,r]));
 const missing=d.categories.flatMap(c=>d.months.filter(m=>!has(m,c.label)).map(month=>({month,rubric:c.label})));
 const registered=d.budgets.length?d.registeredSubtotal:null;
 const limit=d.compatible&&index.size===d.budgets.length?registered:null;
 function slice(measure,date,covered){
  const matches=t=>has(t[date].slice(0,7),rubric(t))===covered;
  const part=ledgerMeasure(base,measure.rows.filter(matches),measure.unknownRows.filter(matches));
  if(!measure.applicable||!part.confirmed||part.rows.some(t=>d.partialRows.includes(t)))return null;
  if(date==='vencimento'&&d.invalidDates.some(t=>d.months.some(m=>has(m,rubric(t))===covered)))return null;
  return part.value;
 }
 const planned=limit===null?null:slice(d.planned,'vencimento',true);
 const paidValue=limit===null?null:slice(d.paid,'dataPg',true);
 const safe=n=>Number.isSafeInteger(n)?n:null;
 const remaining=paidValue===null?null:safe(limit-paidValue);
 const ratio=limit>0&&paidValue!==null?paidValue/limit*100:null;
 const status=limit===null?'Orçamento não definido para este período':remaining===null?'Pagamento não confirmado':remaining<0?'Orçamento ultrapassado':remaining===0?'Limite atingido':ratio>=80?'Próximo do limite':'Dentro do orçamento';
 return {limit,registered,planned,paid:paidValue,remaining,ratio,status,missing,
  uncoveredPaid:d.compatible?slice(d.paid,'dataPg',false):null,
  uncoveredPlanned:d.compatible?slice(d.planned,'vencimento',false):null,
  excess:planned===null?null:safe(Math.max(0,planned-limit)),
  balance:planned===null?null:safe(limit-planned)};
}

function budgetDraft(base,f,plan,today,month){
 const start=month+'-01';
 if(!valid(start))throw Error('Escolha um mês válido.');
 const anchor=start<monthStart(today)?start:monthStart(today);
 const history=[-3,-2,-1].map(n=>shiftMonths(anchor,n).slice(0,7));
 const scope={account:f.account,person:f.person,type:'Despesa',excludeTransfers:f.excludeTransfers,rubric:f.auto?.rubric||f.rubric};
 const saved=scoped(plan.budgets,f).filter(b=>b.month===month&&(!scope.rubric||b.rubric===scope.rubric));
 const labels=new Set(saved.map(b=>b.rubric)),byLabel=new Map();
 for(const t of base){
  if(!accepts(hasKnownAmount(t)?t:{...t,valor:0},scope))continue;
  const label=rubric(t),date=valid(t.dataPg)&&t.dataPg<=today?t.dataPg.slice(0,7):null;
  if(valid(t.vencimento)&&t.vencimento.slice(0,7)===month||date===month)labels.add(label);
  if(!history.includes(date))continue;
  labels.add(label);
  if(!byLabel.has(label))byLabel.set(label,history.map(()=>[]));
  byLabel.get(label)[history.indexOf(date)].push(t);
 }
 const rows=[...labels].sort().map(label=>{
  const totals=history.map((m,i)=>{
   const items=byLabel.get(label)?.[i];
   if(!items?.length||items.some(t=>!hasKnownAmount(t)||window.PFQuickDate?.partial?.(t)))return null;
   const measured=ledgerMeasure(base,items);
   return measured.confirmed?measured.value:null;
  });
  const sum=totals.reduce((v,x)=>v+x,0);
  const average=totals.includes(null)||!Number.isSafeInteger(sum)||sum<0?null:Math.round(sum/3);
  const record=saved.find(b=>b.rubric===label);
  return {label,totals,average,record,initial:record?record.limit:average};
 });
 return {month,history,rows,account:f.account,person:f.person};
}
function applyBudgetBatch(plan,context,changes,id){
 const next=validatePlan(plan),seen=new Set();
 for(const change of changes){
  const {month,label,limit,previous}=change;
  const key=JSON.stringify([month,label]);
  if(seen.has(key)||!Number.isSafeInteger(limit)||limit<0)throw Error('Confira os valores e as rubricas repetidas.');
  seen.add(key);
  const current=scoped(next.budgets,context).find(b=>b.month===month&&b.rubric===label);
  if((current?.id??null)!==(previous?.id??null)||current?.limit!==previous?.limit)throw Error('Um limite mudou. Reabra o mês para conferir antes de salvar.');
  if(current)current.limit=limit;
  else next.budgets.push({id:id(),month,rubric:label,account:context.account,person:context.person,limit});
 }
 return validatePlan(next);
}
function spendingBudget(base,f,plan,today){
 const d=spendingData(base,f,plan,today);if(!d.available)return d;
 const reference=v=>v.applicable&&v.confirmed?v.value:null;
 return {...d,covered:budgetCoverage(base,d),reference:d.budgets.length?null:reference(d.planned),origin:d.budgets.length?(d.limitState==='confirmed'?'personalized':'partial'):'automatic',categories:d.categories.map(c=>({...c,reference:c.saved.length?null:reference(c.planned),origin:c.saved.length?'personalized':'automatic'}))};
}
function budgetEditorContext(base,f,plan,today,selected={}){
 const from=f.auto?.from&&f.auto.from>f.from?f.auto.from:f.from,to=f.auto?.to&&f.auto.to<f.to?f.auto.to:f.to,first=window.PFMonthSelection?.list(f)?.find(m=>m>=from.slice(0,7)&&m<=to.slice(0,7)),month=selected.month??first??from.slice(0,7),scope={...f,from:month+'-01',to:month+'-01',months:null,type:'Despesa',rubric:'',subItem:'',status:'',search:'',min:null,max:null,auto:{}};
 if(!valid(scope.from))return {month,rubric:selected.rubric||'',record:null,reference:null,valid:false};scope.to=monthEnd(scope.from);
 const candidates=[...new Set(base.filter(t=>accepts(t,scope)&&valid(t.vencimento)&&t.vencimento>=scope.from&&t.vencimento<=scope.to).map(rubric))],label=selected.rubric??(f.auto?.rubric||f.rubric|| (candidates.length===1?candidates[0]:''));
 const record=scoped(plan.budgets||[],f).find(b=>b.month===month&&b.rubric===label)||null;
 const d=spendingData(base,{...scope,rubric:label},plan,today);
 return {month,rubric:label,record,reference:label&&d.planned.applicable&&d.planned.confirmed?d.planned.value:null,valid:!!label};
}
/* E04.03.04: orientações locais; nenhuma projeção altera os registros. */
function spendingGuidance(base,f,plan,today,percent=10){
 const d=spendingBudget(base,f,plan,today),e=economy(base,f,plan,today,percent),tips=[];
 const status=d.excess===null?'Sem comparação confirmada':d.excess>0?'Acima do limite':d.limit>0&&d.planned.value>=d.limit*.8?'Próximo do limite':'Dentro do limite';
 const above=d.categories.filter(c=>c.excess>0).sort((a,b)=>b.excess-a.excess)[0],spare=d.categories.filter(c=>c.budgetBalance>0).sort((a,b)=>b.budgetBalance-a.budgetBalance)[0];
 if(d.excess>0||above)tips.push({title:'Revise os gastos acima do limite',value:above?.excess??d.excess,rubric:above?.label||'',target:'adjust',text:'Confira as despesas previstas antes de ajustar o limite ou decidir cortes.'});
 if(d.pending.applicable&&d.pending.confirmed&&d.pending.value>0)tips.push({title:'Confira as contas que ainda faltam pagar',value:d.pending.value,target:'pending',text:'Revise vencimentos e disponibilidade real. Contas futuras também fazem parte desse total.'});
 if(spare)tips.push({title:'Há sobra prevista em uma categoria',value:spare.budgetBalance,rubric:spare.label,target:'categories',text:'É limite menos despesas previstas, não dinheiro disponível na conta.'});
 const reserveReview=d.surplus!==null&&d.surplus>0;if(reserveReview)tips.push({title:'Confira a reserva antes de destinar a sobra',value:d.surplus,target:'reserve',text:'A sobra é prevista. Confira recebimentos e a reserva no planejamento; nenhum valor será transferido automaticamente.'});
 return {data:d,economy:e,status,nearPercent:80,tips:tips.slice(0,3),reserveReview};
}
/* E04.04.02: projeção somente leitura das fontes centrais. */
function diagnosisData(base,f,plan,today,legacy=null){
 const guidance=spendingGuidance(base,f,plan,today),original=guidance.data;if(!original.available)return {available:false};
 // Ausência de registros não comprova zero. Máscara apenas nesta projeção do diagnóstico.
 const d={...original,income:{...original.income},planned:{...original.planned}},observed=v=>v.rows.length+v.unknownRows.length>0;
 d.income.confirmed=d.income.confirmed&&observed(d.income);d.planned.confirmed=d.planned.confirmed&&observed(d.planned);
 if(!d.income.confirmed||!d.planned.confirmed)d.surplus=null;if(!d.planned.confirmed)d.excess=null;
 const allowed=type=>(!f.type||f.type===type)&&(!f.auto?.type||f.auto.type===type)&&(!f.auto?.types||f.auto.types.includes(type));
 const partial=t=>window.PFQuickDate?.partial?window.PFQuickDate.partial(t):fold(t.status).includes('parcial')||['pagamentoParcial','recebimentoParcial','valorPago','valorRecebido','valorLiquidado','valorPendente','saldoPendente','pagamentos','recebimentos','baixas'].some(k=>Array.isArray(t[k])?t[k].length>0:typeof t[k]==='number'?t[k]!==0:Boolean(t[k]));
 const inv=d.ledger.groups[2].metrics,rows=[...d.pending.rows,...inv.open.rows],unknown=[...d.pending.unknownRows,...inv.open.unknownRows],invalidInvestment=base.some(t=>t.tipo==='Investimentos'&&allowed('Investimentos')&&accepts(hasKnownAmount(t)?t:{...t,valor:0},{...d.filter,auto:{},...(!hasKnownAmount(t)?{min:null,max:null}:{})})&&(!f.auto?.rubric||rubric(t)===f.auto.rubric)&&!valid(t.vencimento));
 const investmentUncertain=inv.inferred.lineCount>0||inv.futureSettlement.lineCount>0||invalidInvestment||[...inv.planned.rows,...inv.actual.rows,...inv.planned.unknownRows,...inv.actual.unknownRows].some(partial),billsMeasure=ledgerMeasure(base,rows,unknown),bills={...billsMeasure,applicable:allowed('Despesa')||allowed('Investimentos'),confirmed:billsMeasure.confirmed&&d.pending.confirmed&&!investmentUncertain&&(d.planned.rows.length+d.planned.unknownRows.length+inv.planned.lineCount+inv.actual.lineCount>0)};
 for(const [key,test]of [['overdue',t=>t.vencimento<today],['today',t=>t.vencimento===today],['future',t=>t.vencimento>today]])bills[key]={...ledgerMeasure(base,rows.filter(test),unknown.filter(test)),applicable:bills.applicable,confirmed:bills.confirmed};
 const reserve=reserveState(plan,{account:f.account,person:f.person,from:today,to:today},today,{monthly:null},legacy),reserveGoal=reserve.confirmed?goalStatus(reserve.selected):goalStatus(null),reserveView={...reserve,...reserveGoal,sufficient:reserve.confirmed&&reserveGoal.gap!==null?reserveGoal.gap===0:null};
 const capacity={value:null,confirmed:false,applicable:true,months:d.months,reason:'Dados insuficientes',source:'Recebimentos menos despesas e aportes pagos, pela fonte central de caixa.'},content=!!(f.type||f.rubric||f.subItem||f.status||f.search||f.min!=null||f.max!=null||Object.keys(f.auto||{}).some(k=>!['from','to'].includes(k)));
 if(content){capacity.applicable=false;capacity.reason='O filtro exclui parte da base necessária para estimar a capacidade mensal.';}
 else if(!d.months.length||d.filter.from!==monthStart(d.filter.from)||d.filter.to!==monthEnd(d.filter.to)||d.months.some(m=>monthEnd(m+'-01')>=today))capacity.reason='Selecione somente meses completos e encerrados.';
 else if(d.months.some(m=>!(settings(plan,f).coveredMonths||[]).includes(m)))capacity.reason='A cobertura dos meses selecionados ainda não foi atestada no planejamento.';
 else{
  const samples=d.months.map(month=>{const sf={...f,from:month+'-01',to:monthEnd(month+'-01'),months:null,basis:'realizado',auto:{}},l=integratedLedger(base,sf,today),groups=l.groups.map(g=>g.metrics),actual=groups.flatMap(g=>g.actual.rows),invalidDate=base.some(t=>accepts(hasKnownAmount(t)?t:{...t,valor:0},sf)&&!valid(paid(t)?day(t):t.vencimento)),missing=groups.some(g=>!g.actual.confirmed||!g.planned.confirmed||g.inferred.lineCount||g.futureSettlement.lineCount)||actual.some(partial)||invalidDate,obligations=groups.slice(1).some(g=>g.open.lineCount),complete=groups[0].actual.lineCount>0&&groups[1].actual.lineCount>0&&!missing&&!obligations&&spendingData(base,sf,plan,today).planned.confirmed;return {month,complete,totals:totals(actual)};});
  capacity.samples=samples;
  if(samples.every(m=>m.complete)){const result=samples.reduce((n,m)=>n+m.totals.result,0),value=Math.round(result/samples.length);if(Number.isSafeInteger(result)&&Number.isSafeInteger(value)){capacity.value=value;capacity.confirmed=true;capacity.reason='Estimativa sobre meses completos atestados, com recebimentos e pagamentos confirmados. Não é garantia de disponibilidade.';}}
  else capacity.reason='Há meses sem receitas ou despesas confirmadas, saídas pendentes ou dados não confirmados.';
 }
 return {available:true,spending:d,spendingStatus:d.excess===null?'Sem comparação confirmada':guidance.status,bills,reserve:reserveView,capacity,situation:d.surplus===null?'Dados insuficientes':d.surplus>=0?'Suas receitas previstas cobrem suas despesas':'Suas despesas previstas superam suas receitas'};
}
/* E04.04.03: prioridades locais sobre projeções já calculadas, sem gravação. */
function diagnosisGuidance(z,preferences={}){
 const items=[],add=(id,priority,title,value,text,target,action,source,kind)=>items.push({id,priority,title,value,text,target,action,source,kind});
 if(z?.available){
  const d=z.spending,b=z.bills,r=z.reserve,c=z.capacity,positive=v=>Number.isSafeInteger(v)&&v>0;
  if(b.applicable&&b.confirmed){
   if(positive(b.overdue.value))add('overdue',10,'Confira as contas atrasadas',b.overdue.value,'Há contas vencidas ainda em aberto no recorte selecionado.','overdue','Ver contas atrasadas','Lançamentos pendentes por vencimento','Pendente');
   if(positive(b.today.value))add('today',15,'Confira os vencimentos de hoje',b.today.value,'Há contas que vencem hoje e ainda estão em aberto.','today','Ver vencimentos de hoje','Lançamentos pendentes por vencimento','Pendente');
  }
  if(d.income.applicable&&d.income.confirmed&&d.planned.applicable&&d.planned.confirmed&&Number.isSafeInteger(d.surplus)&&d.surplus<0)add('deficit',20,'Revise a falta prevista no período',d.surplus,'As despesas previstas superam as receitas previstas. Confira o fluxo antes de assumir novos compromissos.','summary','Conferir resumo financeiro','Receitas menos despesas previstas','Previsto');
  if(d.planned.applicable&&d.planned.confirmed&&Number.isSafeInteger(d.limit)&&positive(d.excess))add('excess',30,'Revise os gastos acima do limite',d.excess,'As despesas previstas superam o limite confirmado e compatível com o recorte.','budget','Conferir controle dos gastos','Orçamento central confirmado','Previsto');
  if(c.applicable&&c.confirmed&&Number.isSafeInteger(c.value)&&c.value<0&&d.surplus>=0)add('capacity-deficit',35,'Confira o déficit mensal após aportes pagos',c.value,'Recebimentos menos despesas e aportes pagos resultaram em déficit mensal na base atestada.','simulation','Conferir capacidade mensal','Resultado médio dos meses completos atestados','Estimado');
  if(r.confirmed&&positive(r.target)&&positive(r.gap))add('reserve',40,'Confira o valor que falta para a reserva',r.gap,'A reserva atual informada ainda não atingiu a meta cadastrada.'+(['anytime','before'].includes(preferences.liquidity)?' Você declarou necessidade de resgate antes do prazo; confira a liquidez da reserva.':''),'reserve','Conferir reserva no planejamento','Ficha principal e meta cadastrada','Posição informada');
  if(b.applicable&&b.confirmed&&positive(b.future.value))add('future',50,'Organize as contas futuras',b.future.value,'São compromissos em aberto por vencimento, não pagamentos realizados.','future','Ver contas futuras','Lançamentos pendentes por vencimento','Pendente');
  if(c.applicable&&positive(preferences.largeExpense))add('context-expense',60,'Confira a despesa futura declarada',preferences.largeExpense,'Valor informado por você nesta sessão. Confira o calendário antes de comprometer novos aportes; não foi descontado da capacidade.','cash','Conferir fluxo de caixa','Resposta opcional desta sessão','Hipótese de sessão');
  if(c.applicable&&c.confirmed&&Number.isSafeInteger(c.value)&&c.value>=0)add('capacity',70,c.value===0?'Confira o equilíbrio mensal':'Confira a capacidade mensal estimada',c.value,'Estimativa histórica após despesas e aportes pagos; não garante dinheiro disponível.'+(preferences.stability==='variable'?' Você declarou renda variável; confira também os meses de menor receita.':''),'simulation','Abrir simulação de aportes mensais','Resultado médio dos meses completos atestados','Estimado');
  if(d.planned.applicable&&d.limitState==='absent'&&d.planned.lineCount>0)add('limit',80,'Confira se deseja definir um limite',null,'Não há limite cadastrado para esta comparação; não é possível afirmar cumprimento de orçamento.','budget','Conferir controle dos gastos','Orçamento central','Dados insuficientes');
 }
 if(!items.length)add('quality',100,'Confira a base da análise',null,'Não há uma orientação quantitativa confirmada para este recorte. Confira cobertura, valores e critérios.','quality','Conferir dados e metodologia','Consulta local dos dados selecionados','Dados insuficientes');
 return {items:items.sort((a,b)=>a.priority-b.priority||a.id.localeCompare(b.id)).slice(0,3)};
}
/* E05.01 / Anexo C01: indicadores de leitura; cenário e fontes financeiras preservados. */
/* E05.01 / C02: somente leitura da posição consolidada canônica, sem migração. */
function accumulationReserve(reserve){
 const confirmed=!!reserve?.confirmed,g=confirmed?reserve.selected:null;
 const reason=confirmed?'Saldo consolidado oficial':reserve?.conflict?'Confira a conciliação da reserva':reserve?.multiple?'Selecione a ficha primária da reserva':reserve?.stale?'Confira a ficha primária selecionada':'Cadastre ou selecione a reserva no planejamento';
 return {confirmed,mode:'consolidated',reason,current:confirmed?reserve.current:null,target:confirmed?reserve.target:null,gap:confirmed?reserve.gap:null,progress:confirmed?reserve.progress:null,barPercent:confirmed?reserve.barPercent:null,excess:confirmed?reserve.excess:null,date:g?.date||null,name:g?.name||null,initial:null,additions:null,withdrawals:null,plannedDeposit:null,history:null,evolution:null,historyAvailable:false};
}
/* E05.01 / C03: projeção de cenário sem gravação. */
function accumulationScenarioSource(a){
 const initial=a.reserveDetails?.confirmed?a.reserveDetails.current:null,deposit=a.mean?.confirmed?a.mean.capacity:null;
 return {initial,deposit,initialOrigin:initial===null?'Sem reserva confirmada; zero é hipótese manual':'Reserva oficial consolidada',depositOrigin:deposit===null?'Escolha manual; sem base mensal confirmada':'Capacidade estimada antes dos aportes'};
}
function accumulationTarget(initial,deposit,target,rate=0){
 const no=reason=>({months:null,reason});
 if(!Number.isSafeInteger(target)||target<=0)return no('Meta positiva não informada');
 if(!Number.isSafeInteger(initial)||initial<0)return no('Saldo inicial não informado');
 if(initial>=target)return {months:0,reason:'Meta atingida'};
 if(!Number.isSafeInteger(deposit)||deposit<=0)return no('Sem previsão sem aporte positivo');
 if(!Number.isFinite(rate)||rate<0||rate>10)return no('Taxa inválida');
 if(rate===0){const months=Math.ceil((target-initial)/deposit);return months<=600?{months,reason:'Sem rendimento'}:no('Meta não atingida em 600 meses');}
 for(let n=1;n<=600;n++){const result=futureValue(initial,deposit,n,rate);if(!result)return no('Projeção excede o limite numérico');if(result.value>=target)return {months:n,reason:'Rendimento hipotético ao mês'};}
 return no('Meta não atingida em 600 meses');
}
function accumulationData(base,f,plan,today,diagnosis=null){
 const source=spendingData(base,f,plan,today);if(!source.available)return {available:false};
 const z=diagnosis||diagnosisData(base,f,plan,today),c=z.capacity,mean={confirmed:false,income:null,expense:null,difference:null,capacity:null,afterContributions:c.confirmed?c.value:null,count:0,months:[],reason:c.reason};
 // Mesmos meses e totais centrais já atestados: não criar outra seleção histórica.
 if(c.applicable&&c.confirmed&&c.samples?.length&&c.samples.every(s=>s.complete)){
  const n=c.samples.length,ir=c.samples.reduce((v,s)=>v+s.totals.income,0),er=c.samples.reduce((v,s)=>v+s.totals.expense,0),income=Math.round(ir/n),expense=Math.round(er/n),difference=income-expense;
  if([ir,er,income,expense,difference].every(Number.isSafeInteger))Object.assign(mean,{confirmed:true,income,expense,difference,capacity:Math.max(0,difference),count:n,months:c.samples.map(s=>s.month),reason:'Médias dos mesmos meses completos encerrados e atestados, com receitas e despesas confirmadas.'});
 }
 return {available:true,from:source.filter.from,to:source.filter.to,income:source.income,expense:source.planned,surplus:source.surplus,received:{...source.ledger.groups[0].metrics.actual,applicable:source.income.applicable},paid:source.paid,mean,reserve:z.reserve,reserveDetails:accumulationReserve(z.reserve),history:null,withdrawals:null,plannedDeposit:null,diagnosis:z};
}
function totals(rows){const income=sum(rows.filter(t=>t.tipo==='Receita')),expense=sum(rows.filter(t=>t.tipo==='Despesa')),investment=sum(rows.filter(t=>t.tipo==='Investimentos'));return {income,expense,investment,surplus:income-expense,result:income-expense-investment,saving:income>0?(income-expense)/income*100:null,rows};}
function previousRange(from,to,today,basis='realizado'){if(!valid(from)||!valid(to)||from>to)throw Error('Período inválido.');let n=0;if(from.endsWith('-01-01')&&to===from.slice(0,4)+'-12-31')n=12;else if(from.slice(8)==='01'&&to===monthEnd(to)){const span=(Number(to.slice(0,4))-Number(from.slice(0,4)))*12+Number(to.slice(5,7))-Number(from.slice(5,7))+1;if([1,3,6].includes(span))n=span;}
 let a,b;if(n){a=shiftMonths(from,-n);b=add(from,-1);}else{const days=diff(from,to)+1;a=add(from,-days);b=add(from,-1);}if(basis==='realizado'&&from<=today&&to>today){const elapsed=diff(from,today);b=add(a,Math.min(elapsed,diff(a,b)));}return {from:a,to:b,partial:basis==='realizado'&&from<=today&&to>today};}
function bucketBounds(s,kind){const year=Number(s.slice(0,4)),m=Number(s.slice(5,7));if(kind==='daily')return [s,s];if(kind==='weekly'){const d=(date(s).getUTCDay()+6)%7;return [add(s,-d),add(s,6-d)];}if(kind==='monthly')return [monthStart(s),monthEnd(s)];const size=kind==='quarterly'?3:kind==='semiannual'?6:12,start=year+'-'+String(Math.floor((m-1)/size)*size+1).padStart(2,'0')+'-01';return [start,add(shiftMonths(start,size),-1)];}
function cashFlow(rows,f,today,opening=null){const end=['previsto','fluxo','informados'].includes(f.basis)?f.to:f.to<today?f.to:today;if(end<f.from)return [];const out=[];let s=f.from,acc=0;while(s<=end&&out.length<4000){const [a,b]=bucketBounds(s,f.granularity||'monthly'),to=b<end?b:end,items=rows.filter(t=>{const d=basisDate(t,f);return d>=s&&d<=to;}),v=totals(items);acc+=v.result;out.push({...v,from:s,to,key:a,label:(f.granularity==='daily'?s.slice(8)+'/'+s.slice(5,7):f.granularity==='weekly'?s.slice(8)+'/'+s.slice(5,7)+'–'+to.slice(8)+'/'+to.slice(5,7):f.granularity==='quarterly'?'T'+(Math.floor((Number(s.slice(5,7))-1)/3)+1)+'/'+s.slice(0,4):f.granularity==='semiannual'?'S'+(Number(s.slice(5,7))<=6?1:2)+'/'+s.slice(0,4):f.granularity==='annual'?s.slice(0,4):s.slice(5,7)+'/'+s.slice(2,4)),cumulative:acc,cash:opening==null?null:opening+acc});s=add(to,1);}return out.filter(v=>window.PFMonthSelection?.intersects(f,v.from,v.to)??true);}
function groups(rows){return groupsBy(rows,rubric);}

function amortize(d){if(d.rate==null||d.installment==null||!valid(d.date))return {points:[],months:null,message:'Informe taxa mensal e parcela para estimar a quitação.'};if(d.balance===0)return {points:[{month:0,balance:0,interest:0,payment:0}],months:0,interest:0,message:'Saldo informado igual a zero.'};let balance=d.balance,totalInterest=0,points=[{month:0,balance,interest:0,payment:0}];const first=d.firstDue||shiftMonths(d.date,1);for(let n=1;n<=600;n++){const interest=Math.round(balance*d.rate/100);if(d.installment<=interest)return {points,months:null,message:'A parcela não supera os juros iniciais sob essa hipótese.'};const payment=Math.min(d.installment,balance+interest);balance=balance+interest-payment;totalInterest+=interest;points.push({month:n,date:shiftMonths(first,n-1),balance,interest,payment});if(balance===0)return {points,months:n,interest:totalInterest,message:'Taxa e parcela constantes; sem encargos extras nem novos saques.'};}return {points,months:null,message:'Não houve quitação dentro do limite de 600 meses simulado.'};}
function futureValue(initial,deposit,n,rate){if(![initial,deposit].every(v=>Number.isSafeInteger(v)&&v>=0)||!Number.isInteger(n)||n<1||n>600||!Number.isFinite(rate)||rate<0||rate>10)return null;const r=rate/100,value=r===0?initial+deposit*n:initial*Math.exp(n*Math.log1p(r))+deposit*Math.expm1(n*Math.log1p(r))/r;if(!Number.isSafeInteger(Math.round(value)))return null;return {value:Math.round(value),deposits:initial+deposit*n,interest:Math.round(value)-initial-deposit*n};}
function model(base,f,plan,today,legacy=null){if(!valid(f.from)||!valid(f.to)||f.from>f.to||diff(f.from,f.to)>3660||!valid(today))throw Error('Use um período válido de até dez anos.');f={...f,from:f.auto?.from&&f.auto.from>f.from?f.auto.from:f.from,to:f.auto?.to&&f.auto.to<f.to?f.auto.to:f.to};if(!valid(f.from)||!valid(f.to)||f.from>f.to)throw Error('O autofiltro não pertence ao período selecionado.');const priorAuto={...(f.auto||{})};delete priorAuto.from;delete priorAuto.to;const scope=base.filter(t=>accepts(t,{...f,auto:{}})),rows=chosen(base,f,today),current=totals(rows),priorRange=window.PFMonthSelection?.prior(f,previousRange(f.from,f.to,today,f.basis))||previousRange(f.from,f.to,today,f.basis),prior=totals(chosen(base,{...f,...priorRange,auto:priorAuto},today));
 const contracts=consultation(base,f,plan,today,legacy),realized=chosen(base,{...f,basis:'realizado'},today),real=totals(realized),categories=groups(rows.filter(t=>t.tipo==='Despesa')),cfg=settings(plan,f),asOf=f.to<today?f.to:today;
 const openRecord=scoped(plan.openings||[],f).filter(r=>r.date<=f.from).sort((a,b)=>b.date.localeCompare(a.date))[0];const hasContent=Boolean(f.type||f.rubric||f.subItem||f.status||f.search||f.min!=null||f.max!=null||Object.keys(f.auto||{}).some(k=>!['from','to'].includes(k))),excludedTransfers=base.filter(t=>transfer(t)&&accepts(t,{...f,excludeTransfers:false}));
 let opening=null;if((window.PFMonthSelection?.contiguous(f)??true)&&openRecord&&f.from<=today&&!hasContent&&(!f.excludeTransfers||!excludedTransfers.length)){const carry=base.filter(t=>accepts(t,{...f,excludeTransfers:false})&&paid(t)&&valid(day(t))&&day(t)>=openRecord.date&&day(t)<f.from&&day(t)<=today);opening=openRecord.balance+totals(carry).result;}
 const pending=scope.filter(t=>matches(t,f)&&!paid(t)&&valid(t.vencimento)&&t.vencimento>=f.from&&t.vencimento<=f.to&&(window.PFMonthSelection?.contains(f,t.vencimento)??true)),receivables=pending.filter(t=>t.tipo==='Receita'),overdue=receivables.filter(t=>t.vencimento<today),payables=pending.filter(t=>t.tipo!=='Receita');
 const allReal=scope.filter(t=>paid(t)&&valid(day(t))&&day(t)>=f.from&&day(t)<=asOf&&(window.PFMonthSelection?.contains(f,day(t))??true)),observed=allReal.map(day).sort(),meanMonths=observed.length?(window.PFMonthSelection?.count(f,observed[0],observed.at(-1))??((Number(observed.at(-1).slice(0,4))-Number(observed[0].slice(0,4)))*12+Number(observed.at(-1).slice(5,7))-Number(observed[0].slice(5,7))+1)):0;
 const closedMonths=[...new Set(allReal.map(t=>day(t).slice(0,7)))].filter(k=>k+'-01'>=f.from&&monthEnd(k+'-01')<today&&monthEnd(k+'-01')<=f.to),essential=contracts.essential.rows,essentialMonthly=contracts.essential.monthly;
 const budgets=scoped(plan.budgets||[],f).filter(b=>b.month>=f.from.slice(0,7)&&b.month<=f.to.slice(0,7)&&(window.PFMonthSelection?.contains(f,b.month)??true)).map(b=>{const items=realized.filter(t=>t.tipo==='Despesa'&&rubric(t)===b.rubric&&day(t).startsWith(b.month)),spent=sum(items),days=asOf.startsWith(b.month)?Number(asOf.slice(8)):null,distinct=new Set(items.map(day)).size,forecast=f.from<=b.month+'-01'&&!f.auto?.from&&!f.auto?.to&&days>=7&&distinct>=3&&today<=monthEnd(b.month+'-01')?Math.round(spent/days*Number(monthEnd(b.month+'-01').slice(8))):null;return {...b,spent,remaining:b.limit-spent,ratio:b.limit>0?spent/b.limit*100:null,forecast,rows:items};});
 const snapshots=scoped(plan.snapshots||[],f).filter(s=>s.date<=asOf).sort((a,b)=>a.date.localeCompare(b.date)),snapshot=snapshots.at(-1)||null,prevSnapshot=scoped(plan.snapshots||[],f).filter(s=>s.date<=priorRange.to&&s.date<=today).sort((a,b)=>a.date.localeCompare(b.date)).at(-1)||null;
 const debts=scopedDebts(plan.debts||[],f).filter(d=>d.date<=asOf).map(d=>({...d,progress:d.initial>0?(d.initial-d.balance)/d.initial*100:null,schedule:amortize(d)}));
 const goals=scoped(plan.goals||[],f).filter(g=>g.date<=asOf).map(g=>{const {gap,progress}=goalStatus(g),months= Math.max(1,(Number(g.deadline.slice(0,4))-Number(today.slice(0,4)))*12+Number(g.deadline.slice(5,7))-Number(today.slice(5,7)));return {...g,gap,progress,months,required:gap===0?0:g.deadline<today?null:Math.ceil(gap/months)};});
 const reserveGoals=goals.filter(g=>g.kind==='reserve'),reserve=contracts.reserve.confirmed?contracts.reserve.current:null,targetReserve=contracts.reserve.effectiveTarget,coverage=contracts.reserve.coverage,quick=scoped(plan.quickWins||[],f),quickTotal=quick.length?quick.reduce((n,q)=>n+q.monthly,0):null;
 const history=[];for(let i=2;i>=0;i--){const start=shiftMonths(monthStart(asOf),-i),end=monthEnd(start)<asOf?monthEnd(start):asOf,v=totals(chosen(base,{...f,months:null,from:start,to:end,basis:'realizado',auto:priorAuto},today));history.push({from:start,to:end,...v});}
 const invalid=scope.filter(t=>!valid(paid(t)?day(t):t.vencimento)),fallback=contracts.inferred,conflicts=scope.filter(t=>valid(t.dataPg)&&['pendente','vencido','nao recebido','a vencer','a receber'].includes(fold(t.status))),futurePaid=scope.filter(t=>paid(t)&&valid(day(t))&&day(t)>today),missingAccount=scope.filter(t=>account(t)==='Não informada');
 const ids=new Map();scope.forEach(t=>{const k=String(t.id??'');ids.set(k,(ids.get(k)||0)+1);});
 const insights=[];if(real.result<0)insights.push({title:'Saídas superaram as entradas no recorte',text:'Resultado de caixa negativo, incluindo os aportes pagos.',value:real.result,action:'out'});if(sum(overdue)>0)insights.push({title:'Recebíveis vencidos precisam de conferência',text:overdue.length+' registros em aberto por vencimento; não entram na receita realizada.',value:sum(overdue),action:'overdue'});if(prior.expense>0&&current.expense>prior.expense*1.1)insights.push({title:'Despesas aumentaram frente ao período anterior',text:'Variação de '+((current.expense/prior.expense-1)*100).toFixed(1)+'% no mesmo recorte de filtros.',value:current.expense-prior.expense,action:'expenses'});const negatives=history.filter(h=>h.result<0);if(negatives.length>=2)insights.push({title:'Caixa negativo em '+negatives.length+' dos últimos três meses',text:negatives.map(h=>h.from.slice(0,7)).join(', ')+'; o mês atual pode ser parcial.',value:negatives.reduce((n,h)=>n+h.result,0),action:'history'});if(real.saving!=null&&real.saving<cfg.savingTarget)insights.push({title:'Taxa de poupança abaixo da meta informada',text:'Realizado antes de aportes: '+real.saving.toFixed(1)+'%; meta '+cfg.savingTarget+'%.',value:null,action:'settings'});for(const b of budgets.filter(b=>b.spent>b.limit||b.ratio>=80))insights.push({title:b.rubric+(b.spent>b.limit?' ultrapassou o orçamento':' está próxima do limite'),text:b.month+'; uso '+(b.ratio==null?'não calculável':b.ratio.toFixed(1)+'%')+'.',value:b.remaining,action:'budget',rubric:b.rubric});if(categories[0]&&current.expense>0)insights.push({title:'Maior participação nas despesas: '+categories[0].label,text:(categories[0].total/current.expense*100).toFixed(1)+'% dos gastos filtrados. Revise os itens antes de definir cortes.',value:categories[0].total,action:'category',rubric:categories[0].label});
 return {contracts,identities:{current:identityTotals(base,rows),real:identityTotals(base,realized),prior:identityTotals(base,prior.rows),pending:recordIdentity(base,pending)},identity:recordIdentity(base,scope.filter(t=>rows.includes(t)||pending.includes(t))),current,real,prior,priorRange,rows,scope,realized,categories,opening,openRecord,flow:cashFlow(rows,f,today,opening),receivables,overdue,payables,pending,budgets,snapshots,snapshot,prevSnapshot,netWorth:snapshot?snapshot.assets-snapshot.liabilities:null,debts,debtTotal:debtSummary(debts).balance,goals,reserve,targetReserve,coverage,essentialMonthly,essential,meanMonths,monthlyIncome:!hasContent&&closedMonths.length?sum(allReal.filter(t=>t.tipo==='Receita'&&closedMonths.includes(day(t).slice(0,7))))/closedMonths.length:null,quick,quickTotal,cfg,insights,history,quality:{invalidAmounts:base.filter(t=>isActiveRecord(t)&&['Receita','Despesa','Investimentos'].includes(t.tipo)&&!hasKnownAmount(t)),invalid,fallback,conflicts,futurePaid,missingAccount,duplicateIds:[...recordIdentity(base,scope).conflicts.map(c=>[c.id,c.versions.length]),...[...ids].filter(([k])=>!k)],excludedTransfers},asOf};
}
/* IA-02: deterministic, local, read-only diagnostics. Callers supply their own filtered scope/date/paid rules. */
function expensePatterns({scope=[],rows=[],from,to,today,isPaid=paid,effective=day,includePending=false,parameters={}}={}){
 if(!valid(from)||!valid(to)||!valid(today)||from>to||diff(from,to)>3660)throw Error('Período inválido para o detector.');
 const p={minMonths:3,zLimit:3.5,minPercent:30,minDifference:5000,duplicateDays:3,...parameters};
 for(const [k,min,max,integer]of [['minMonths',3,12,true],['zLimit',1,10,false],['minPercent',0,500,false],['minDifference',0,10000000000,true],['duplicateDays',0,14,true]])if(!Number.isFinite(p[k])||p[k]<min||p[k]>max||integer&&!Number.isInteger(p[k]))throw Error('Parâmetros inválidos para o detector.');
 const median=a=>{const b=[...a].sort((x,y)=>x-y),n=b.length;return n?b[(n-1)>>1]+(b[n>>1]-b[(n-1)>>1])/2:null;};
 const stats=a=>{const mid=median(a),mad=mid===null?null:median(a.map(v=>Math.abs(v-mid)));return {median:mid,mad,mean:a.length?a.reduce((s,v,i)=>s+(v-s)/(i+1),0):null};};
 const sumSafe=a=>a.reduce((s,v)=>{if(!Number.isSafeInteger(s+v))throw Error('Valores excedem o limite seguro do detector.');return s+v;},0);
 const normalize=v=>fold(v).replace(/\s+/g,' ').trim(),end=includePending?to:(to<today?to:today),earliest=shiftMonths(monthStart(from),-36),last=add(to,p.duplicateDays),selected=new Set(rows),seen=new Set();
 const clean=[];const excluded={invalid:0,negative:0,future:0};
 for(const t of scope){if(seen.has(t)||t?.tipo!=='Despesa')continue;seen.add(t);const value=Number(t.valor)*100,n=amount(t),d=effective(t);if(t.valor==null||String(t.valor).trim()===''||!Number.isFinite(value)||!Number.isSafeInteger(n)||!valid(d)){if(selected.has(t))excluded.invalid++;continue;}if(n<0){if(selected.has(t))excluded.negative++;continue;}if(!includePending&&(!isPaid(t)||d>today)){if(selected.has(t)&&d>today)excluded.future++;continue;}if(d<earliest||d>last)continue;
  const description=String(t.descricao||''),key=JSON.stringify([rubric(t),String(t.subItem||''),normalize(description),account(t),person(t)]);
  clean.push({row:t,value:n,date:d,month:d.slice(0,7),rubric:rubric(t),description,key,index:clean.length,paid:!!isPaid(t),current:selected.has(t)&&d>=from&&d<=end});
 }
 const current=clean.filter(r=>r.current),categories=new Map(),items=new Map();
 for(const r of clean){if(!categories.has(r.rubric))categories.set(r.rubric,[]);categories.get(r.rubric).push(r);if(!items.has(r.key))items.set(r.key,[]);items.get(r.key).push(r);}
 const out={parameters:p,from,to,asOf:end,historyMonths:36,basis:includePending?'forecast':'realized',currentCount:current.length,excluded,monthly:[],individual:[],duplicates:[],insufficient:[],insufficientItems:0,seasonal:[],limited:false};
 const isOutlier=(value,s)=>{if(s.median===null||value<=s.median)return false;const delta=value-s.median,percent=s.median>0?delta/s.median*100:null;return delta>=p.minDifference&&(percent===null||percent>=p.minPercent)&&(s.mad===0||.67448975*delta/s.mad>p.zLimit);};
 const annualMatch=(value,month,prior)=>{if(value<=0)return false;return [12,24].every(n=>{const key=shiftMonths(month+'-01',-n).slice(0,7);return prior.some(r=>r.month===key&&r.value>0&&Math.abs(value-r.value)<=r.value*.2);});};
 const recurring=(records,historical)=>records.some(r=>r.row.recorrente===true)?'marked':new Set(historical.map(r=>r.month)).size>=2?'observed':'isolated';
 const months=[...new Set(current.map(r=>r.month))].sort();
 for(const month of months){const start=month+'-01',closed=monthEnd(start),full=from<=start&&end>=closed&&closed<today,historyStart=shiftMonths(start,-36);
  for(const [name,all]of categories){const part=all.filter(r=>r.current&&r.month===month);if(!part.length)continue;const historical=all.filter(r=>r.paid&&r.date>=historyStart&&r.date<start&&monthEnd(r.date)<today),byMonth=new Map();for(const r of historical){if(!byMonth.has(r.month))byMonth.set(r.month,[]);byMonth.get(r.month).push(r.value);}const h=[...byMonth].map(([key,values])=>({month:key,value:sumSafe(values)})).sort((a,b)=>a.month.localeCompare(b.month));
   const value=sumSafe(part.map(r=>r.value)),n=h.length,s=stats(h.map(r=>r.value)),base={rubric:name,month,value,...s,months:n,history:h,partial:!full,confidence:n<6||!full||includePending?'low':'moderate',recurrence:recurring(part,historical),records:part.map(r=>r.row)};
   if(n<p.minMonths){out.insufficient.push({rubric:name,month,months:n,required:p.minMonths});continue;}
   if(full&&annualMatch(value,month,h)){out.seasonal.push({kind:'monthly',rubric:name,month});continue;}
   if(isOutlier(value,s)){if(out.monthly.length<100)out.monthly.push({...base,percent:s.median>0?(value-s.median)/s.median*100:null,score:s.mad>0?.67448975*(value-s.median)/s.mad:null});else out.limited=true;}
  }
 }
 for(const r of current){if(!normalize(r.description))continue;const start=r.month+'-01',historyStart=shiftMonths(start,-36),prior=items.get(r.key).filter(h=>h.paid&&h.date>=historyStart&&h.date<start&&monthEnd(h.date)<today),months=new Set(prior.map(h=>h.month)).size;
  if(months<p.minMonths){out.insufficientItems++;continue;}const s=stats(prior.map(h=>h.value));
  if(annualMatch(r.value,r.month,prior)){if(out.seasonal.length<100)out.seasonal.push({kind:'individual',rubric:r.rubric,month:r.month});continue;}
  if(isOutlier(r.value,s)){if(out.individual.length<100)out.individual.push({rubric:r.rubric,description:r.description,date:r.date,value:r.value,...s,months,observations:prior.length,confidence:months<6||includePending?'low':'moderate',recurrence:recurring([r],prior),records:[r.row],history:prior.map(h=>({date:h.date,value:h.value}))});else out.limited=true;}
 }
 const duplicateGroups=new Map();for(const r of clean){if(r.value<=0||!normalize(r.description))continue;const key=r.key+'|'+r.value;if(!duplicateGroups.has(key))duplicateGroups.set(key,[]);duplicateGroups.get(key).push(r);}
 const pairs=new Set();duplicateScan:for(const list of duplicateGroups.values()){list.sort((a,b)=>a.date.localeCompare(b.date)||a.index-b.index);const targets=list.filter(r=>r.current);for(const a of targets){const lower=add(a.date,-p.duplicateDays),upper=add(a.date,p.duplicateDays);let lo=0,hi=list.length;while(lo<hi){const m=(lo+hi)>>1;if(list[m].date<lower)lo=m+1;else hi=m;}for(let j=lo;j<list.length&&list[j].date<=upper;j++){const b=list[j];if(a===b)continue;const key=[a.index,b.index].sort((x,y)=>x-y).join(':');if(pairs.has(key))continue;pairs.add(key);out.duplicates.push({rubric:a.rubric,description:a.description,value:a.value,days:Math.abs(diff(a.date,b.date)),records:[a.row,b.row],dates:[a.date,b.date]});if(out.duplicates.length>=100){out.limited=true;break duplicateScan;}}}}
 return out;
}

/* IA-03: local scenarios only. Never registers forecasts as financial transactions. */
function forecastReference(filter,today){if(!valid(filter.to)||!valid(today)||filter.auto?.to&&!valid(filter.auto.to))throw Error('Período inválido para a previsão.');const end=filter.auto?.to&&filter.auto.to<filter.to?filter.auto.to:filter.to;return end<today?end:today;}
function cashForecast({scope=[],anchor,today,includeEstimates=false,opening=null,isPaid=paid,effective=day}={}){
 if(!valid(anchor)||!valid(today)||anchor>today)throw Error('Data-base inválida para a previsão.');
 if(opening!==null&&!Number.isSafeInteger(opening))throw Error('Saldo inicial inválido para a previsão.');
 const from=add(anchor,1),to=add(anchor,90),historyTo=anchor===monthEnd(anchor)&&anchor<today?anchor:add(monthStart(anchor),-1),historyFrom=shiftMonths(monthStart(historyTo),-5),latestMonth=historyTo.slice(0,7);
 const med=a=>{const v=[...a].sort((a,b)=>a-b),i=(v.length-1)>>1;return v.length?v[i]+(v[v.length>>1]-v[i])/2:null;},norm=s=>fold(s).replace(/\s+/g,' ').trim();
 const key=t=>JSON.stringify([t.tipo,rubric(t),String(t.subItem||''),norm(t.descricao),account(t),person(t)]),bucket=t=>JSON.stringify([t.tipo,rubric(t),String(t.subItem||''),account(t),person(t)]);
 const normalized=[],invalid=[],cancelled=[],seen=new Set();
 for(const t of scope){if(!t||seen.has(t)||!['Receita','Despesa','Investimentos'].includes(t.tipo))continue;seen.add(t);
  if(t.deleted===true||t.excluido===true||t.cancelado===true||['cancelado','cancelada','excluido','excluida'].includes(norm(t.status))){cancelled.push(t);continue;}
  const settled=!!isPaid(t),date=settled?effective(t):t.vencimento,value=amount(t);
  if(t.valor==null||String(t.valor).trim()===''||!Number.isFinite(Number(t.valor))||!Number.isSafeInteger(value)||!valid(date)){invalid.push(t);continue;}
  normalized.push({row:t,type:t.tipo,value,date,settled,key:key(t),bucket:bucket(t),due:valid(t.vencimento)?t.vencimento:date});
 }
 const registered=normalized.filter(r=>r.date>=from&&r.date<=to).map(r=>({...r,origin:'registered'}));
 const overdue=normalized.filter(r=>!r.settled&&r.date<=anchor),history=normalized.filter(r=>r.settled&&r.value>0&&r.date>=historyFrom&&r.date<=historyTo);
 const groups=new Map();for(const r of history){if(!norm(r.row.descricao))continue;if(!groups.has(r.key))groups.set(r.key,[]);groups.get(r.key).push(r);}
 const fullIndex=new Map(),bucketIndex=new Map();for(const r of normalized){const month=r.due.slice(0,7);for(const [index,k]of [[fullIndex,r.key],[bucketIndex,r.bucket]]){const id=k+'|'+month;if(!index.has(id))index.set(id,[]);index.get(id).push(r);}}
 const patterns=[],excluded=[],estimates=[],replaced=[],ambiguous=[];
 for(const [key,all]of groups){const byMonth=new Map();for(const r of all){const month=r.date.slice(0,7);if(!byMonth.has(month))byMonth.set(month,[]);byMonth.get(month).push(r);}const sample=all.map(r=>r.value),value=Math.round(med(sample)),mad=med(sample.map(n=>Math.abs(n-med(sample)))),days=all.map(r=>Number(r.date.slice(8))),dayOfMonth=Math.round(med(days));
  const base={key,type:all[0].type,rubric:rubric(all[0].row),description:String(all[0].row.descricao),account:account(all[0].row),person:person(all[0].row),value,mad,months:byMonth.size,dayOfMonth,marked:all.some(r=>r.row.recorrente===true),history:all.map(r=>({date:r.date,value:r.value})),bucket:all[0].bucket};
  let reason=byMonth.size<3?'short':!byMonth.has(latestMonth)?'stale':![1,2].every(n=>byMonth.has(shiftMonths(historyTo,-n).slice(0,7)))?'gaps':[...byMonth.values()].some(v=>v.length!==1)?'frequency':Math.max(...days)-Math.min(...days)>7||mad/value>.25?'variable':'';
  if(reason){excluded.push({...base,reason});continue;}patterns.push(base);
  if(!includeEstimates)continue;
  for(let month=monthStart(from);month<=monthStart(to);month=shiftMonths(month,1)){
   const date=month.slice(0,7)+'-'+String(Math.min(dayOfMonth,Number(monthEnd(month).slice(8)))).padStart(2,'0');if(date<from||date>to)continue;
   const candidates=fullIndex.get(key+'|'+month.slice(0,7))||[],near=bucketIndex.get(base.bucket+'|'+month.slice(0,7))||[];
   if(candidates.length===1){const r=candidates[0];if(Math.abs(diff(date,r.due))<=7&&r.value>0&&Math.abs(r.value-value)<=value*.25){replaced.push({...base,date,record:r.row,registeredDate:r.date,settledBefore:r.settled&&r.date<=anchor});continue;}}
   if(candidates.length||near.length){ambiguous.push({...base,date,records:(candidates.length?candidates:near).map(r=>r.row)});continue;}
   estimates.push({...base,date,origin:'history',confidence:'low'});
  }
 }
 const asRows=events=>events.map(r=>{const t={tipo:r.type,valor:r.value/100,vencimento:r.date,dataPg:'',status:'Pendente'};if(amount(t)!==r.value)throw Error('Valor sem precisão segura para a previsão.');return t;});
 const checkedTotals=events=>{const v=totals(asRows(events));if(!Number.isSafeInteger(v.expense+v.investment))throw Error('Saídas excedem o limite seguro da previsão.');for(const k of ['income','expense','investment','result'])if(!Number.isSafeInteger(v[k]))throw Error('Valores excedem o limite seguro da previsão.');return {income:v.income,expense:v.expense,investment:v.investment,outflow:v.expense+v.investment,result:v.result};};
 const horizons=[30,60,90].map(days=>{const end=add(anchor,days),r=registered.filter(r=>r.date<=end),e=estimates.filter(r=>r.date<=end),known=checkedTotals(r),historical=checkedTotals(e),combined=checkedTotals([...r,...e]),cash=opening===null?null:opening+combined.result;if(cash!==null&&!Number.isSafeInteger(cash))throw Error('Saldo excede o limite seguro da previsão.');return {days,from,to:end,registered:known,estimated:historical,combined,cash,registeredCount:r.length,estimateCount:e.length};});
 const all=[...registered,...estimates];const flow=cashFlow(asRows(all),{from,to,basis:'previsto',granularity:'weekly'},today,opening);
 for(const p of flow)for(const key of ['income','expense','investment','result','cumulative','cash'])if(p[key]!==null&&!Number.isSafeInteger(p[key]))throw Error('Fluxo excede o limite seguro da previsão.');
 return {anchor,from,to,historyFrom,historyTo,includeEstimates,opening,registered,estimates,patterns,excluded,replaced,ambiguous,overdue,invalidCount:invalid.length,cancelledCount:cancelled.length,negativeCount:registered.filter(r=>r.value<0).length,horizons,flow};
}

/* E04.02: leitura das despesas e hipótese em centavos, sem gravação. */
function validateExpenseProfile(value){if(value===undefined)return null;if(!value||value.version!==1||!['unknown','fixed','variable'].includes(value.behavior)||!['unknown','yes','no'].includes(value.subscription))throw Error('Classificação de despesa inválida ou incompatível.');if(value.frequency!==undefined&&!['unknown','monthly','annual','temporary','eventual'].includes(value.frequency)||value.manual!==undefined&&value.manual!==true)throw Error('Classificação de despesa inválida ou incompatível.');return {version:1,behavior:value.behavior,subscription:value.subscription,...(value.frequency!==undefined?{frequency:value.frequency}:{}),...(value.manual===true?{manual:true}:{})};}
function expenseProfile(row){if(row?.tipo!=='Despesa')return {version:1,behavior:'unknown',subscription:'unknown'};try{return validateExpenseProfile(row.classificacaoDespesa)||{version:1,behavior:'unknown',subscription:'unknown'}}catch{return {version:1,behavior:'unknown',subscription:'unknown',invalid:true}}}
function economyReduction(base,percent=10){
 if(!Number.isFinite(percent)||percent<0||percent>30)throw Error('Use uma redução de 0% a 30%.');
 if(base===null)return {base:null,percent,saving:null,after:null};
 if(!Number.isSafeInteger(base)||base<0)throw Error('Base de redução inválida.');
 const saving=Math.round(base*percent/100);return {base,percent,saving,after:base-saving};
}
function economySelection(base,f,today){const rows=chosen(base,f,today).filter(t=>t.tipo==='Despesa'),probes=new Map(base.filter(t=>t.tipo==='Despesa'&&!hasKnownAmount(t)).map(t=>[{...t,valor:0},t])),unknown=chosen([...probes.keys()],{...f,min:null,max:null},today).map(t=>probes.get(t));return {rows,unknown};}
function economy(base,f,plan,today,percent=10){
 const reduction=economyReduction(null,percent),cfg=settings(plan,f),selected=economySelection(base,f,today),rows=selected.rows,unknown=selected.unknown,hasRows=rows.length+unknown.length>0,total=sum(rows),identity=ledgerMeasure(base,rows,unknown),groupsNow=groups(rows),top=groupsNow.slice(0,5).map(g=>({...g,other:false})),tail=groupsNow.slice(5);
 if(tail.length)top.push({label:'Outras despesas',total:tail.reduce((n,g)=>n+g.total,0),rows:tail.flatMap(g=>g.rows),other:true});
 const paidRows=rows.filter(t=>settlement(t,today)==='confirmed'),pendingRows=rows.filter(t=>settlement(t,today)==='pending'),otherRows=rows.filter(t=>!['confirmed','pending'].includes(settlement(t,today))),financialRows=rows.filter(t=>['interest','fine','charge'].includes(financialKind(t,cfg))),financialUnknown=rows.filter(t=>!['financial','nonfinancial'].includes(classification(t,cfg).financial)),largest=rows.length?rows.reduce((a,b)=>amount(a)>=amount(b)?a:b):null;
 const from=f.auto?.from&&f.auto.from>f.from?f.auto.from:f.from,selectedTo=f.auto?.to&&f.auto.to<f.to?f.auto.to:f.to,to=f.basis!=='previsto'&&f.basis!=='fluxo'&&selectedTo>today?today:selectedTo;
 let comparison=null;
 if(valid(from)&&valid(to)&&from<=to&&(window.PFMonthSelection?.contiguous(f)??true)&&(!Array.isArray(f.months)||f.months.length)){
  const fullMonth=from===monthStart(from)&&to===monthEnd(from),priorFrom=fullMonth?shiftMonths(from,-1):add(from,-(diff(from,to)+1)),priorTo=add(from,-1),auto={...(f.auto||{})};delete auto.from;delete auto.to;
  const priorSelection=economySelection(base,{...f,from:priorFrom,to:priorTo,months:null,auto},today),priorRows=priorSelection.rows,priorGroups=groups(priorRows),names=[...new Set([...groupsNow,...priorGroups].map(g=>g.label))],comparable=identity.confirmed&&ledgerMeasure(base,priorRows,priorSelection.unknown).confirmed;
  comparison={from:priorFrom,to:priorTo,currentFrom:from,currentTo:to,partial:to!==selectedTo||from!==monthStart(from)||to!==monthEnd(to),method:fullMonth?'Mês anterior completo':'Intervalo anterior de igual duração',confirmed:comparable,rows:names.map(label=>{const current=groupsNow.find(g=>g.label===label)?.total||0,previous=priorGroups.find(g=>g.label===label)?.total||0,difference=current-previous;return {label,current,previous,difference,percent:previous>0?difference/previous*100:null};}).sort((a,b)=>b.current-a.current||a.label.localeCompare(b.label,'pt-BR'))};
 }
 const fixedRows=rows.filter(t=>expenseProfile(t).behavior==='fixed'),variableRows=rows.filter(t=>expenseProfile(t).behavior==='variable'),unclassifiedRows=rows.filter(t=>expenseProfile(t).behavior==='unknown'),subscriptionRows=rows.filter(t=>expenseProfile(t).subscription==='yes'),subscriptionUnknown=rows.filter(t=>expenseProfile(t).subscription==='unknown'),classifiedCount=fixedRows.length+variableRows.length,behaviorComplete=!unclassifiedRows.length&&!unknown.length&&identity.confirmed,subscriptionComplete=!subscriptionUnknown.length&&!unknown.length&&identity.confirmed;
 const fixed=!hasRows||classifiedCount?sum(fixedRows):null,variable=!hasRows||classifiedCount?sum(variableRows):null,subscriptions=!hasRows||rows.some(t=>expenseProfile(t).subscription!=='unknown')?sum(subscriptionRows):null;
 const excluded=t=>{const c=classification(t,cfg);return c.essential==='essential'||c.financial==='financial'},eligible=variableRows.filter(t=>{const c=classification(t,cfg);return c.essential==='nonessential'&&c.financial==='nonfinancial'}),eligibilityUnknown=rows.filter(t=>!excluded(t)&&expenseProfile(t).behavior!=='fixed'&&!(expenseProfile(t).behavior==='variable'&&classification(t,cfg).essential==='nonessential'&&classification(t,cfg).financial==='nonfinancial')),eligibleTotal=sum(eligible),eligibleBase=identity.confirmed&&!rows.some(t=>expenseProfile(t).invalid)&&!eligibilityUnknown.length&&eligibleTotal>=0?eligibleTotal:null,simulation=economyReduction(eligibleBase,percent),suggestions=[];
 const fullClosedMonth=valid(from)&&valid(selectedTo)&&from===monthStart(from)&&selectedTo===monthEnd(from)&&selectedTo<today&&(!Array.isArray(f.months)||f.months.length===1&&f.months[0]===from.slice(0,7)),projection=fullClosedMonth&&rows.length&&simulation.saving!==null&&Number.isSafeInteger(simulation.saving*12)?{monthly:simulation.saving,annual:simulation.saving*12,method:'Hipótese sobre os lançamentos filtrados de um mês completo encerrado; anual = mensal × 12, sem garantia de repetição.'}:null;
 if(sum(financialRows)>0)suggestions.push({value:sum(financialRows),reason:'Juros, multas ou encargos explicitamente classificados no recorte.',action:'Confira a origem e as condições antes de renegociar.'});
 if(sum(subscriptionRows)>0)suggestions.push({value:sum(subscriptionRows),reason:'Assinaturas ou serviços recorrentes marcados no lançamento.',action:'Revise condições e uso, preservando itens essenciais. Não há corte automático.'});
 if(comparison?.confirmed){const increase=comparison.rows.find(g=>g.difference>0);if(increase)suggestions.push({value:increase.difference,rubric:increase.label,reason:'Aumento em relação ao intervalo anterior equivalente.',action:'Confira os lançamentos e preserve as despesas essenciais.'});const decrease=comparison.rows.find(g=>g.difference<0);if(decrease)suggestions.push({value:-decrease.difference,rubric:decrease.label,reason:'Redução em relação ao intervalo anterior equivalente.',action:'Confira se houve mudança de datas ou pagamentos antes de considerar economia recorrente.'});}
 return {rows,unknown,total,identity,paid:sum(paidRows),pending:sum(pendingRows),other:sum(otherRows),fixed,variable,subscriptions,unclassified:sum(unclassifiedRows),unclassifiedCount:unclassifiedRows.length+unknown.length,behaviorComplete,subscriptionComplete,subscriptionUnknownCount:subscriptionUnknown.length+unknown.length,eligible,eligibilityUnknown,projection,financial:sum(financialRows),financialComplete:!financialUnknown.length&&identity.confirmed,largest,leading:groupsNow[0]||null,top,comparison,simulation,suggestions:suggestions.slice(0,3),empty:!hasRows};
}

// Uma nova faixa substitui apenas o recorte temporal anterior.
function reportScope(ctx,opt){
 const same=opt.from===ctx.filter.from&&opt.to===ctx.filter.to;
 const auto={...(ctx.filter.auto||{})};
 if(!same){delete auto.from;delete auto.to;}
 const f={...ctx.filter,auto,from:opt.from,to:opt.to,months:same?ctx.filter.months:null};
 if(auto.from&&auto.from>f.from)f.from=auto.from;
 if(auto.to&&auto.to<f.to)f.to=auto.to;
 return f;
}
function effectivePayment(t,today){
 if(!valid(t.dataPg)||t.dataPg>today)return false;
 const status=fold(t.status||'');
 if(!status)return paid(t);
 return paid({status:t.status});
}
function chartWindows(from,to,today,actual){
 const ref=to||from||today,start=monthStart(ref),end=monthEnd(ref);
 const first=from&&from>=start?from:start,last=to||end;
 const cutoff=actual&&last>today?today:last;
 if(cutoff<first)return null;
 const priorEnd=add(start,-1),priorStart=monthStart(priorEnd);
 const full=first===start&&cutoff===end;
 return {from:first,to:cutoff,priorFrom:first===start?priorStart:shiftMonths(first,-1),
  priorTo:full?priorEnd:shiftMonths(cutoff,-1),multi:!!from&&from<start};
}
window.PFAnalysisMath={budgetDraft,applyBudgetBatch,effectivePayment,chartWindows,reportScope,accumulationScenarioSource,accumulationTarget,accumulationReserve,accumulationData,diagnosisGuidance,diagnosisData,spendingGuidance,spendingBudget,budgetEditorContext,spendingData,validateExpenseRules,expenseSuggestion,validateExpenseProfile,expenseProfile,economy,economyReduction,validateIndividual,goalStatus,savingAfter,incomeSource,groupsBy,ledgerMeasure,financialKind,integratedLedger,searchFields,searchMatches,settlement,basisDate,excludesTransfer,classification,essentialStats,reserveState,reserveSelection,consultation,contractNotice,methodology,recordIdentity,identityTotals,identityNotice,hasKnownAmount,isActiveRecord,isFutureSettlement,forecastReference,cashForecast,expensePatterns,valid,date,iso,add,diff,shiftMonths,monthStart,monthEnd,fold,amount,sum,paid,day,person,rubric,account,transfer,scoped,scopedDebts,debtSummary,settings,defaultPlan,validatePlan,accepts,matches,chosen,totals,previousRange,bucketBounds,cashFlow,groups,amortize,futureValue,model};
})();

})();
