/* Etapa41: independent due-date/settlement report; no persistence, network or ledger mutation. */
(()=>{'use strict';const C=window.PFAnalysisMath;if(!C)return;
const title='Resumo Financeiro por Período';
const labels={plannedIncome:'Receitas Previstas',received:'Receitas Recebidas',receivable:'Receitas a Receber',plannedExpense:'Despesas Previstas',paidExpense:'Despesas Pagas',payable:'Despesas a Pagar',plannedInvestment:'Investimentos previstos',paidInvestment:'Investimentos realizados',plannedBalance:'Saldo Previsto',actualBalance:'Saldo Realizado'};
function range(preset,today){if(!C.valid(today))throw Error('Data de referência inválida.');if(preset==='today')return {from:today,to:today,granularity:'daily'};if(preset==='week'){const [from,to]=C.bucketBounds(today,'weekly');return {from,to,granularity:'daily'};}if(preset==='year')return {from:today.slice(0,4)+'-01-01',to:today.slice(0,4)+'-12-31',granularity:'monthly'};return {from:C.monthStart(today),to:C.monthEnd(today),granularity:'weekly'};}
function priorRange(from,to){if(from.slice(8)==='01'&&to===C.monthEnd(to)){const count=(Number(to.slice(0,4))-Number(from.slice(0,4)))*12+Number(to.slice(5,7))-Number(from.slice(5,7))+1;return {from:C.shiftMonths(from,-count),to:C.add(from,-1)};}return C.previousRange(from,to,to,'previsto');}
const scope=C.reportScope;
function validate(ctx,opt){if(!ctx||!C.valid(ctx.today)||!C.valid(opt.from)||!C.valid(opt.to)||opt.from>opt.to||C.diff(opt.from,opt.to)>3660)throw Error('Informe um período válido de até dez anos.');if(!['daily','weekly','monthly','annual'].includes(opt.granularity)||!['all','paid','pending','overdue'].includes(opt.status)||!['','Receita','Despesa','Investimentos'].includes(opt.type)||!Array.isArray(opt.accounts))throw Error('Confira os filtros do resumo por período.');}
function statusOK(t,status,today){return status==='all'||status==='paid'&&C.paid(t)||status==='pending'&&!C.paid(t)||status==='overdue'&&!C.paid(t)&&C.valid(t.vencimento)&&t.vencimento<today;}
const active=C.isActiveRecord;
function metrics(planned,real){const p=C.totals(planned),r=C.totals(real),out={plannedIncome:p.income,received:r.income,receivable:C.sum(planned.filter(t=>t.tipo==='Receita'&&!C.paid(t))),plannedExpense:p.expense,paidExpense:r.expense,payable:C.sum(planned.filter(t=>t.tipo==='Despesa'&&!C.paid(t))),plannedInvestment:p.investment,paidInvestment:r.investment,plannedBalance:p.income-p.expense,actualBalance:r.income-r.expense};if(Object.values(out).some(n=>!Number.isSafeInteger(n)))throw Error('Valores fora do limite seguro do relatório.');return out;}
function metricIdentities(base,planned,real){const type=(rows,name)=>rows.filter(t=>t.tipo===name),open=name=>planned.filter(t=>t.tipo===name&&!C.paid(t)),consumption=rows=>rows.filter(t=>['Receita','Despesa'].includes(t.tipo)),id=rows=>C.recordIdentity(base,rows);return {plannedIncome:id(type(planned,'Receita')),received:id(type(real,'Receita')),receivable:id(open('Receita')),plannedExpense:id(type(planned,'Despesa')),paidExpense:id(type(real,'Despesa')),payable:id(open('Despesa')),plannedInvestment:id(type(planned,'Investimentos')),paidInvestment:id(type(real,'Investimentos')),plannedBalance:id(consumption(planned)),actualBalance:id(consumption(real))};}
function select(ctx,opt,f,actualTo=ctx.today){const invalid=[],rows=[];for(const t of ctx.rows){if(!active(t))continue;if(!C.hasKnownAmount(t)){invalid.push(t);continue;}if(!C.accepts(t,f)||opt.accounts.length&&!opt.accounts.includes(C.account(t))||opt.type&&t.tipo!==opt.type||!statusOK(t,opt.status,ctx.today)||f.overdue&&!statusOK(t,'overdue',ctx.today))continue;const a=f.auto||{};if(a.rubric&&C.rubric(t)!==a.rubric||a.type&&t.tipo!==a.type||a.types&&!a.types.includes(t.tipo))continue;rows.push(t);}
const inside=d=>C.valid(d)&&d>=f.from&&d<=f.to&&(window.PFMonthSelection?.contains(f,d)??true),planned=rows.filter(t=>inside(t.vencimento)),real=rows.filter(t=>inside(t.dataPg)&&t.dataPg<=actualTo&&(opt.compare?C.effectivePayment(t,actualTo):C.paid(t)));
const missing=planned.filter(t=>C.paid(t)&&!C.valid(t.dataPg)),future=rows.filter(t=>C.paid(t)&&C.valid(t.dataPg)&&(inside(t.dataPg)||inside(t.vencimento))&&t.dataPg>ctx.today);return {sourceRows:ctx.rows,contracts:C.consultation(ctx.rows,f,ctx.plan||C.defaultPlan(),ctx.today,ctx.legacyReserve),identities:metricIdentities(ctx.rows,planned,real),identity:C.recordIdentity(ctx.rows,rows.filter(t=>planned.includes(t)||real.includes(t))),rows,planned,real,invalid,missing,future,metrics:metrics(planned,real)};}
function buckets(selected,f,kind){const out=[];for(let from=f.from;from<=f.to;){const boundary=C.bucketBounds(from,kind)[1],to=boundary<f.to?boundary:f.to;if(window.PFMonthSelection?.intersects(f,from,to)??true){const planned=selected.planned.filter(t=>t.vencimento>=from&&t.vencimento<=to),real=selected.real.filter(t=>t.dataPg>=from&&t.dataPg<=to);out.push({from,to,metrics:metrics(planned,real),identities:metricIdentities(selected.sourceRows||selected.rows,planned,real)});}from=C.add(to,1);}return out;}
function data(ctx,opt){validate(ctx,opt);const f=scope(ctx,opt);if(f.from>f.to)throw Error('O autofiltro não pertence ao período selecionado.');const current=select(ctx,opt,f),series=buckets(current,f,opt.granularity),actualTo=ctx.today<f.to?ctx.today:f.to;let comparison=null;if(opt.compare){let prior=priorRange(f.from,f.to);
 if(f.from.endsWith('-01')&&f.to===ctx.today&&f.from.slice(0,7)===f.to.slice(0,7)&&f.to!==C.monthEnd(f.to)){
  const w=C.chartWindows(f.from,f.to,ctx.today,true);
  prior={from:w.priorFrom,to:w.priorTo};
 }
 const auto={...f.auto};delete auto.from;delete auto.to;const pf={...f,...prior,auto,months:null};const mapped=window.PFMonthSelection?.prior(f,prior);if(mapped)Object.assign(pf,mapped);const cutoff=f.to<=ctx.today?pf.to:actualTo<f.from?(ctx.today<pf.to?ctx.today:pf.to):C.add(pf.from,Math.min(C.diff(f.from,actualTo),C.diff(pf.from,pf.to))),previous=select(ctx,opt,pf,cutoff);comparison={range:{from:pf.from,to:pf.to},actualTo:cutoff,metrics:previous.metrics,rows:Object.keys(labels).map(key=>{const difference=current.metrics[key]-previous.metrics[key];if(!Number.isSafeInteger(difference))throw Error('Valores fora do limite seguro do relatório.');return {key,currentConfirmed:current.identities[key].confirmed,previousConfirmed:previous.identities[key].confirmed,confirmed:current.identities[key].confirmed&&previous.identities[key].confirmed,current:current.metrics[key],previous:previous.metrics[key],difference,percent:previous.metrics[key]===0||actualTo<f.from&&['received','paidExpense','paidInvestment','actualBalance'].includes(key)?null:(current.metrics[key]-previous.metrics[key])/previous.metrics[key]*100};})};}
return {f,...current,series,comparison,actualTo,zone:ctx.timeZone||(typeof Intl!=='undefined'?Intl.DateTimeFormat().resolvedOptions().timeZone:'Fuso do dispositivo')};}
function configure(form,ctx){const preset=form.elements.preset;preset.innerHTML=[['today','Diário'],['week','Semanal'],['month','Mensal'],['year','Anual'],['custom','Personalizado']].map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('');preset.value='month';const g=form.elements.granularity;g.innerHTML=[['daily','Diário'],['weekly','Semanal'],['monthly','Mensal'],['annual','Anual']].map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('');g.closest('label').firstChild.textContent='Agrupamento';form.elements.status.querySelector('[value="paid"]').textContent='Pago / Recebido';const comments=form.elements.comments?.closest('label');if(comments){form.elements.comments.disabled=true;comments.remove();}const label=document.createElement('label');label.className='pfr-check';label.innerHTML='<input type="checkbox" name="compare"> Comparar com período anterior';form.elements.graphs.closest('label').after(label);setRange(form,ctx);}
function setRange(form,ctx){const v=form.elements.preset.value;if(v==='custom')return;const p=range(v,ctx.today);for(const k of ['from','to','granularity'])form.elements[k].value=p[k];}
function change(event,ctx){const f=event.target.form;if(f?.elements.kind?.value!=='period')return false;if(event.target.name==='preset')setRange(f,ctx);else if(['from','to'].includes(event.target.name))f.elements.preset.value='custom';return true;}
function render(ctx,opt,U){const qualify=(value,state)=>state&&!state.confirmed?'Não confirmado · '+value:value;const {esc,money,dt,table,analysisTable,chart,cashPlot}=U,x=data(ctx,opt),percent=v=>v===null?'N/A':v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%',sect=(name,body)=>'<section class="pfr-period-section"><h2>'+name+'</h2>'+body+'</section>',names={daily:'Diário',weekly:'Semanal',monthly:'Mensal',annual:'Anual'},m=x.metrics;
let h='<div class="pfr-period"><header><p>Planejamento Financeiro Pessoal</p><h1>'+title+'</h1><p>'+dt(x.f.from)+' a '+dt(x.f.to)+' · Emitido em '+esc(new Date().toLocaleString('pt-BR'))+'</p></header>'+(window.PFMonthSelection?.note(x.f)||'');
h+=C.contractNotice(x.contracts)+C.identityNotice(x.identity);h+='<p><strong>Fonte:</strong> '+esc(ctx.source)+'<br><strong>Contas:</strong> '+esc(opt.accounts.join(', ')||ctx.filter.account||'Todas disponíveis')+'<br><strong>Filtros herdados:</strong> '+esc([ctx.filter.person||'Todas as pessoas',ctx.filter.account||'Todas as contas',ctx.filter.type,ctx.filter.rubric,ctx.filter.subItem,ctx.filter.search?('Busca: '+ctx.filter.search):'',ctx.filter.status,x.f.auto?.rubric,x.f.excludeTransfers?'Transferências internas excluídas':''].filter(Boolean).join(' · '))+'<br><strong>Movimentação:</strong> <span>'+esc(opt.type||'Todas')+'</span> · <strong>Situação:</strong> '+esc({all:'Todas',paid:'Pago / Recebido',pending:'Pendente',overdue:'Vencido'}[opt.status])+'<br><strong>Agrupamento:</strong> '+esc(names[opt.granularity])+'</p>';
h+='<p><span>Opções selecionadas</span>: '+[['Incluir gráficos',opt.graphs],['Incluir lançamentos detalhados',opt.details],['Comparar com período anterior',opt.compare]].map(([k,v])=>'<span>'+k+'</span>: <span>'+(v?'Sim':'Não')+'</span>').join(' · ')+'</p>';
h+=sect('Indicadores por vencimento e realização','<div class="pfr-kpis">'+Object.entries(labels).map(([key,label])=>'<div class="pfr-kpi '+(/Income|received|receivable/.test(key)?'pfr-income':/Expense|payable/.test(key)?'pfr-expense':/Investment/.test(key)?'pfr-investment':m[key]>0?'pfr-positive-result':m[key]<0?'pfr-negative-result':'')+'"><span>'+label+'</span><strong>'+qualify(money(m[key]),x.identities[key])+'</strong></div>').join('')+'</div><p>Previsão: vencimento dentro do período, incluindo itens já liquidados. Pendências: somente itens desse conjunto que continuam em aberto, sem subtrair totais de datas diferentes.</p><p>Realizado: data de pagamento ou recebimento válida dentro do período e até a referência local. Liquidações sem data efetiva não são presumidas pela data de vencimento.</p><p>Saldo Previsto = receitas previstas − despesas previstas. Saldo Realizado = receitas recebidas − despesas pagas. Investimentos separados, sem duplicação como despesa. Estes resultados não representam saldo bancário disponível.</p>');
const cols=['plannedIncome','received','plannedExpense','paidExpense','plannedInvestment','paidInvestment','plannedBalance','actualBalance'],headers=['Intervalo',...cols.map(k=>labels[k])],annual=opt.preset==='year'||x.f.from.endsWith('-01-01')&&x.f.to===x.f.from.slice(0,4)+'-12-31',tableSeries=annual?buckets(x,x.f,'monthly'):x.series,rows=tableSeries.map(b=>[b.from===b.to?dt(b.from):dt(b.from)+' a '+dt(b.to),...cols.map(k=>qualify(money(b.metrics[k]),b.identities[k]))]);rows.push(['Total do período',...cols.map(k=>qualify(money(m[k]),x.identities[k]))]);
if(annual)rows.push(['Média mensal',...cols.map(k=>tableSeries.length?qualify(money(Math.round(m[k]/tableSeries.length)),x.identities[k]):'N/A')]);
h+=sect('Evolução agrupada do período',table(headers,rows)+'<p>Intervalos sem registros têm zero movimento cadastrado; isso não confirma completude da base. Semanas começam na segunda-feira e terminam no domingo; bordas são limitadas ao período.</p>');
if(x.comparison)h+=sect('Comparação com período anterior equivalente','<p><span>Período anterior</span>: '+dt(x.comparison.range.from)+' a '+dt(x.comparison.range.to)+'. <span>Realizado atual até</span>: '+(x.actualTo<x.f.from?'N/A':dt(x.actualTo))+'. <span>Realizado anterior até</span>: '+(x.comparison.actualTo<x.comparison.range.from?'N/A':dt(x.comparison.actualTo))+'.</p><p>Na comparação, o realizado exige data efetiva e exclui status incompatíveis. Previsões e períodos encerrados comparam janelas completas; realizados do período em andamento comparam os dias transcorridos, limitados ao período anterior. Realizado de período ainda não iniciado não gera percentual. Pendências refletem a situação atual dos registros, não uma fotografia histórica.</p>'+table(['Indicador','Período atual','Período anterior','Diferença em reais','Variação percentual'],x.comparison.rows.map(r=>[labels[r.key],qualify(money(r.current),{confirmed:r.currentConfirmed}),qualify(money(r.previous),{confirmed:r.previousConfirmed}),qualify(money(r.difference),{confirmed:r.confirmed}),qualify(percent(r.percent),{confirmed:r.confirmed})]))+'<p>Variação = ((atual − anterior) ÷ anterior) × 100. Base anterior zero: N/A. Percentuais com duas casas decimais.</p>');
if(opt.graphs){const line=(key,label,color,cumulative=false)=>{let acc=0;return {label,color,values:x.series.map(b=>({date:b.from,value:cumulative?(()=>{acc+=b.metrics[key];if(!Number.isSafeInteger(acc))throw Error('Valores fora do limite seguro do relatório.');return acc;})():b.metrics[key]}))};};h+=sect('Gráficos do resumo por período',cashPlot('Evolução de receitas e despesas realizadas',[line('received','Receitas Recebidas','#087443'),line('paidExpense','Despesas Pagas','#b4233a')],true)+cashPlot('Previsto versus realizado',[line('plannedIncome','Receitas Previstas','#0891b2'),line('received','Receitas Recebidas','#087443'),line('plannedExpense','Despesas Previstas','#a16207'),line('paidExpense','Despesas Pagas','#b4233a')],true)+chart('Despesas realizadas por rubrica',C.groups(x.real.filter(t=>t.tipo==='Despesa')).map(g=>[g.label,g.total]),false).replace(/<text x="0"/g,'<text data-pf-i18n-skip x="0"')+cashPlot('Evolução dos resultados acumulados',[line('plannedBalance','Saldo Previsto','#0891b2',true),line('actualBalance','Saldo Realizado','#7c3aed',true)],true)+'<p>Resultados acumulados começam em zero no recorte; não são saldos bancários. Todos os gráficos usam as mesmas bases de data dos indicadores.</p>');}
if(opt.details){const detailed=x.rows.filter(t=>x.planned.includes(t)||x.real.includes(t)).sort((a,b)=>(C.valid(a.vencimento)?a.vencimento:a.dataPg).localeCompare(C.valid(b.vencimento)?b.vencimento:b.dataPg));h+=sect('Lançamentos incluídos no resumo',analysisTable(['ID','Vencimento','Pagamento / recebimento','Tipo','Rubrica','Subitem','Descrição','Valor','Situação','Conta / carteira','Base incluída'],detailed.map(t=>[String(t.id??'Não informado'),dt(t.vencimento),dt(t.dataPg),t.tipo,C.rubric(t),t.subItem||t.subitem||'—',t.descricao||'Sem descrição',money(C.amount(t)),C.paid(t)?t.tipo==='Receita'?'Recebido':'Pago':t.vencimento<ctx.today?'Vencido':'Pendente',C.account(t),x.planned.includes(t)&&x.real.includes(t)?'Previsão e realização':x.planned.includes(t)?'Somente previsão':'Somente realização']),[4,5,6,9])+'<p>Cada registro aparece uma vez no detalhamento; pode integrar as duas visões com datas distintas, sem somar previsão e realização entre si.</p>');}
h+=sect('Critérios e conferência',table(['Verificação','Quantidade'],[['Valores ausentes ou inválidos excluídos',x.invalid.length],['Liquidados por status sem data efetiva, no previsto',x.missing.length],['Liquidações datadas no futuro, fora do realizado',x.future.length]])+'<p><span>Data local de referência</span>: '+dt(ctx.today)+' · <span>Fuso horário do dispositivo</span>: '+esc(x.zone)+'. <span>Vencido significa pendente com vencimento anterior à data local de referência; vencimento igual a hoje não é vencido. Datas sem hora são tratadas como dias de calendário.</span></p><p>Registros cancelados ou excluídos não integram os totais. Nenhum lançamento foi alterado ou reclassificado. Valores negativos mantêm o sinal dos ajustes cadastrados. Investimentos permanecem em indicadores próprios.</p>');return h+'<footer>'+title+'</footer></div>';}
// Rev6 07.1–2. Recorte gerencial independente dos filtros de conteúdo da página.
function statementRange(kind,year,part){
 const months={quarter:3,semester:6,annual:12}[kind];
 if(![3,6,12].includes(months)||!/^\d{4}$/.test(String(year))||!Number.isInteger(+part)||part<1||part>12/months)throw Error('Confira o ano e o período.');
 const first=(part-1)*months+1,date=n=>year+'-'+String(n).padStart(2,'0')+'-01';
 const from=date(first),to=C.monthEnd(date(first+months-1));
 if(!C.valid(from)||!C.valid(to))throw Error('Ano inválido.');
 return {from,to};
}
function statement(ctx,opt){
 const {from,to}=statementRange(opt.span,opt.year,opt.part);
 return statementInterval(ctx,opt.person,from,to,true);
}
function statementInterval(ctx,person,from,to,carry){
 const today=ctx.today;
 if(!C.valid(today)||!['Todas','PF','PJ'].includes(person))throw Error('Confira a data e o tipo de pessoa.');
 const cut=to<today?to:today,scope={account:'Todas',person},plan=ctx.plan||C.defaultPlan();
 const inside=d=>C.valid(d)&&d>=from&&d<=to;
 const actual=[],pending=[],issues=[],internal=[],capital=[],unlinked=[];
 const byPerson=t=>person==='Todas'||C.person(t)===person;
 const rows=ctx.rows.filter(t=>C.isActiveRecord(t)&&byPerson(t));
 const ids=new Map();
 for(const t of rows){const id=String(t.id??'').trim();ids.set(id,(ids.get(id)||0)+1);}
 for(const t of rows){
  const due=inside(t.vencimento),dated=C.valid(t.dataPg),paid=inside(t.dataPg)&&t.dataPg<=cut;
  if(!due&&!paid){if(!C.valid(t.vencimento)&&!dated)issues.push(t);continue;}
  const id=String(t.id??'').trim();
  if(!id||ids.get(id)!==1||!C.hasKnownAmount(t)||!Number.isSafeInteger(C.amount(t))||!['Receita','Despesa','Investimentos'].includes(t.tipo)){issues.push(t);continue;}
  if((t.dataPg&&!dated)||(!dated&&C.paid(t))||(dated&&(!C.effectivePayment(t,t.dataPg)||!C.fold(t.status)))){issues.push(t);continue;}
  if(!C.valid(t.vencimento))issues.push(t);
  if(dated&&!paid&&t.dataPg<=cut)continue;
  const open=due&&(!dated||t.dataPg>cut);
  if(!paid&&!open)continue;
  if(!dated&&!['pendente','nao recebido','nao recebida','a vencer','vencido','vencida','a receber','a pagar','a fazer','em aberto'].includes(C.fold(t.status))){issues.push(t);continue;}
  if(C.transfer(t)){internal.push(t);continue;}
  const nature=C.fold(t.natureza);
  if(t.tipo==='Investimentos'||['aplicacao','resgate','retirada de socio'].includes(nature)){capital.push(t);continue;}
  if(/transferencia|retirada|resgate|aplicacao/.test(C.fold(t.categoria)))unlinked.push(t);
  if(paid)actual.push(t);else pending.push(t);
 }
 const total=(list,type)=>C.sum(list.filter(t=>t.tipo===type));
 const received=total(actual,'Receita'),spent=total(actual,'Despesa'),receivable=total(pending,'Receita'),payable=total(pending,'Despesa');
 const result=received-spent,projected=result+receivable-payable;
 const settled=capital.filter(t=>inside(t.dataPg)&&t.dataPg<=cut);
 const redeemed=C.sum(settled.filter(t=>C.fold(t.natureza)==='resgate')),applied=C.sum(settled.filter(t=>!['resgate','retirada de socio'].includes(C.fold(t.natureza)))),withdrawn=C.sum(settled.filter(t=>C.fold(t.natureza)==='retirada de socio'));
 const coverage=C.settings(plan,scope).coveredMonths||[];
 const months=[];for(let d=from;d<=to;d=C.add(C.monthEnd(d),1))months.push(d.slice(0,7));
 const covered=months.every(m=>coverage.includes(m)),partial=today<to;
 const anchor=C.scoped(plan.openings||[],scope).filter(o=>C.valid(o.date)&&o.date<=from&&o.date<=today).sort((a,b)=>b.date.localeCompare(a.date))[0];
 const prior=carry&&anchor&&anchor.date<from&&from<=today?statementInterval(ctx,person,anchor.date,C.add(from,-1),false):null;
 const opening=prior?prior.closing:anchor?.date===from?anchor.balance:null;
 const transported=!!prior;
 const complete=covered&&!partial&&!issues.length&&!unlinked.length&&!internal.length;
 const closing=opening!==null?opening+result+redeemed-applied-withdrawn:null;
 const confirmed=closing!==null&&complete&&(!prior||prior.confirmed);
 if(![received,spent,receivable,payable,result,projected,applied,redeemed,withdrawn,opening,closing].every(n=>n===null||Number.isSafeInteger(n)))throw Error('Valores fora do intervalo permitido.');
 return {from,to,cut,person,received,spent,receivable,payable,result,projected,rate:received?100*result/received:null,opening,closing,confirmed,transported,actual,pending,capital,applied,redeemed,withdrawn,internal,issues,unlinked,partial,covered,months};
}
// 07.3 — todas as seções partem dos mesmos conjuntos validados no corte.
function statementDetails(ctx,opt,x){
 const scope={person:x.person,account:'Todas'},plan=ctx.plan||C.defaultPlan();
 const covered=new Set(C.settings(plan,scope).coveredMonths||[]);
 const total=(rows,type)=>C.sum(rows.filter(t=>t.tipo===type));
 const actualSet=new Set(x.actual),lines=x.actual.concat(x.pending);
 const monthRows=new Map(x.months.map(m=>[m,[]]));
 for(const t of x.actual)monthRows.get(t.dataPg.slice(0,7)).push(t);
 let running=0,balance=x.opening;
 const months=x.months.map(key=>{
  const rows=monthRows.get(key),received=total(rows,'Receita'),spent=total(rows,'Despesa'),result=received-spent;
  running+=result;
  const future=key>x.cut.slice(0,7),known=!future&&(rows.length>0||covered.has(key));
  const opening=future?null:balance;
  const capital=x.capital.filter(t=>C.valid(t.dataPg)&&t.dataPg<=x.cut&&t.dataPg.slice(0,7)===key)
   .reduce((sum,t)=>sum+(C.fold(t.natureza)==='resgate'?1:-1)*C.amount(t),0);
  balance=opening===null?null:opening+result+capital;
  if(balance!==null&&!Number.isSafeInteger(balance))throw Error('Valores fora do intervalo permitido.');
  return {key,received,spent,result,running,known,future,rows,opening,closing:balance,capital};
 });
 const groups=type=>{
  const grouped=new Map();
  for(const t of lines){
   if(t.tipo!==type)continue;
   const labels=[C.rubric(t),t.subItem||'Sem subitem',t.descricao||'Sem descrição'];
   const key=JSON.stringify(labels);
   if(!grouped.has(key))grouped.set(key,{labels,paid:0,open:0,rows:[]});
   const group=grouped.get(key);
   group[actualSet.has(t)?'paid':'open']+=C.amount(t);
   group.rows.push(t);
  }
  return [...grouped.values()].sort((a,b)=>(b.paid+b.open)-(a.paid+a.open));
 };
 const expenses=lines.filter(t=>t.tipo==='Despesa').map(t=>({t,p:C.expenseProfile(t)}));
 const dimensions=[['Fixas',(_,p)=>p.behavior==='fixed'],['Variáveis',(_,p)=>p.behavior==='variable'],
  ['Não classificadas',(_,p)=>p.behavior==='unknown'],['Recorrentes',t=>t.recorrente===true],
  ['Eventuais',(_,p)=>p.frequency==='eventual'],['Assinaturas',(_,p)=>p.subscription==='yes'],
  ['Temporárias',(_,p)=>p.frequency==='temporary']].map(([name,matches])=>{
   const rows=expenses.filter(({t,p})=>matches(t,p)).map(({t})=>t);
   return {name,count:rows.length,amount:C.sum(rows)};
  });
 const prior=[];
 if(x.cut>=x.from){
  const size=x.months.length;
  for(const offset of new Set([size,12])){
   const start=C.shiftMonths(x.from,-offset);
   const other={...opt,year:start.slice(0,4),part:Math.floor((Number(start.slice(5,7))-1)/size)+1};
   const end=statementRange(other.span,other.year,other.part).to;
   const until=x.partial?C.shiftMonths(x.cut,-offset):end;
   const prev=statement({...ctx,today:until},other);
   const available=!!(prev.actual.length||prev.covered)&&!!(x.actual.length||x.covered)&&!prev.issues.length&&!x.issues.length;
   const delta=available?x.result-prev.result:null;
   prior.push({prev,delta,percent:available&&prev.result>0?delta/prev.result*100:null});
  }
 }
 const goals=C.scoped(plan.goals||[],scope).filter(g=>g.date<=x.cut);
 const earnings=x.actual.filter(t=>t.tipo==='Receita'&&['rendimento','rendimento de investimento','rendimentos'].includes(C.fold(t.natureza)));
 const due=[...x.pending].sort((a,b)=>a.vencimento.localeCompare(b.vencimento));
 const best=months.filter(m=>m.known).sort((a,b)=>b.result-a.result)[0];
 return {months,income:groups('Receita'),expenses:groups('Despesa'),dimensions,due,goals,earnings,prior,best};
}
window.PFPeriodReport={statementDetails,statementRange,statement,title,labels,range,priorRange,scope,statusOK,metrics,select,buckets,data,configure,setRange,change,render};
})();
