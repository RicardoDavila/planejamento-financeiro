/* Etapa39: cálculos puros compartilhados; sem interface ou persistência. */
(function(){
/* Complementos da Etapa 02. Somente leitura; cenários ficam na sessão. */
(()=>{'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>v==null?'Não informado':(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),pct=v=>v==null?'N/D':v.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
const valid=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!isNaN(Date.parse(s+'T12:00:00Z'))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s;
const settled=t=>window.PFAnalysisMath.paid(t),cents=t=>Math.round(Number(t.valor||0)*100);
function analyze(m,f,today){
 const scope=m.scope||m.active,candidates=scope.filter(t=>{const dates=[t.vencimento,t.dataPg].filter(valid);return !dates.length||dates.some(d=>d>=f.from&&d<=f.to&&(window.PFMonthSelection?.contains(f,d)??true))});
 const sum=a=>a.reduce((v,t)=>v+cents(t),0),overdue=m.pending.filter(t=>t.vencimento<today),dueToday=m.pending.filter(t=>t.vencimento===today),future=m.pending.filter(t=>t.vencimento>today);
 const ids=new Map();scope.forEach(t=>{if(t.id!=null&&String(t.id).trim()){const id=String(t.id);ids.set(id,(ids.get(id)||0)+1)}});
 const missingPayment=candidates.filter(t=>settled(t)&&!valid(t.dataPg)),conflicts=candidates.filter(t=>settled(t)&&['Vencido','Não Recebido','Não recebido','A Vencer','A vencer','Pendente','A receber'].includes(t.status)),invalidDates=candidates.filter(t=>(t.dataPg&&!valid(t.dataPg))||(t.vencimento&&!valid(t.vencimento))),missingDates=candidates.filter(t=>!valid(t.vencimento)&&!valid(t.dataPg)),missingIds=candidates.filter(t=>t.id==null||String(t.id).trim()==='');
 const duplicateIds=m.scopeIdentity?m.scopeIdentity.conflicts.length:[...ids].filter(([id,n])=>n>1).length;
 const transferCandidates=m.active.filter(t=>/transfer[eê]ncia (?:interna|entre contas)/i.test([t.natureza,t.descricao,t.categoria].join(' ')));
 const people=['PF','PJ','Não classificado'].map(person=>{const rows=m.expense.filter(t=>(['PF','PJ'].includes(t.tipoPessoa)?t.tipoPessoa:'Não classificado')===person);return{person,rows,total:sum(rows)}});
 const unclassified=m.composition.find(g=>g.label==='Não classificado')?.value||0;
 const knownStatuses=['Pago','Recebido','Paga','Recebida','Liquidado','feito','Vencido','Não Recebido','Não recebido','A Vencer','A vencer','Pendente','A receber'];
 const unknownStatuses=candidates.filter(t=>!knownStatuses.includes(t.status));
 return{invalidAmounts:m.invalidAmounts||[],overdue,dueToday,future,overdueTotal:sum(overdue),dueTodayTotal:sum(dueToday),futureTotal:sum(future),overdueRatio:m.pendingTotal?sum(overdue)/m.pendingTotal*100:null,people,missingPayment,conflicts,invalidDates,missingDates,missingIds,duplicateIds,transferCandidates,unknownStatuses,unclassified,inProgress:f.to>=today,scopeCount:scope.length};
}
function futureValue(monthlyCents,months,ratePercent){const result=window.PFAnalysisMath?.futureValue(0,monthlyCents,months,ratePercent);return result?{future:result.value,deposits:result.deposits,interest:result.interest}:null;}
const defaults=()=>({quick:[null,null,null],contribution:null,term:24,rate:.88});
function readScenario(form){
 const numeric=(name,blank=false)=>{const raw=form.get(name);return blank&&(raw==null||String(raw).trim()==='')?null:Number(raw)};
 const contribution=numeric('contribution',true),term=numeric('term'),rate=numeric('rate');
 if(contribution!==null&&(!Number.isFinite(contribution)||contribution<0||!Number.isSafeInteger(Math.round(contribution*100))))return null;
 if(!Number.isInteger(term)||term<1||term>600||!Number.isFinite(rate)||rate<0||rate>10)return null;
 const state={contribution:contribution===null?null:Math.round(contribution*100),term,rate};if(state.contribution!==null&&!futureValue(state.contribution,term,rate))return null;return state;
}
const card=(label,value,description,color='cyan')=>'<article class="pdp-card pdp-kpi" tabindex="0" role="button" data-pdp-metric="'+esc(label)+'"><div class="pdp-label">'+esc(label)+'</div><div class="pdp-value '+color+'">'+esc(value)+'</div><p class="pdp-note">'+esc(description)+'</p></article>';
function methodology(f,info){return window.PFAnalysisMath.methodology(f,info)}
function receivables(m,a){
 const groups=[['Vencidos',a.overdueTotal,'red'],['Vencem hoje',a.dueTodayTotal,'yellow'],['A vencer',a.futureTotal,'cyan']];
 const rows=[...m.pending].sort((a,b)=>a.vencimento.localeCompare(b.vencimento));
 return '<details class="pdp-card pdpx-section" open><summary>Contas a receber · composição e lançamentos</summary><div class="pdp-grid3">'+groups.map(([l,v,c])=>card(l,money(v),'Valores previstos, ainda não recebidos',c)).join('')+'</div><p class="pdp-note">'+pct(a.overdueRatio)+' dos recebíveis em aberto estão vencidos. Total previsto no recorte: '+money(m.pendingTotal)+'. Esses valores não são renda já recebida.</p><div class="pdp-tablewrap"><table><thead><tr><th>Vencimento</th><th>Fonte / descrição</th><th>Pessoa</th><th>Situação pela data</th><th>Status cadastrado</th><th>Valor</th></tr></thead><tbody>'+rows.map(t=>'<tr><td>'+esc(t.vencimento)+'</td><td>'+esc(t.cliente||t.fonteReceita||t.descricao||t.categoria||'Sem identificação')+'</td><td>'+esc(t.tipoPessoa||'Não classificado')+'</td><td>'+esc(a.overdue.includes(t)?'Vencido':a.dueToday.includes(t)?'Vence hoje':'A vencer')+'</td><td>'+esc(t.status||'Sem status')+'</td><td>'+money(cents(t))+'</td></tr>').join('')+'</tbody></table>'+(rows.length?'':'<p class="pdp-note">Nenhum recebível em aberto nos filtros atuais.</p>')+'</div><p class="pdp-note">Próxima conferência: registrar a data efetiva do recebimento e revisar o status após conciliação. Este bloco é somente leitura.</p></details>';
}
function audit(m,a){
 const checks=[['Valores ausentes ou inválidos excluídos',(a.invalidAmounts||[]).length,'Base ativa carregada, antes dos filtros.'],['Sem data efetiva de pagamento',a.missingPayment.length,'O cálculo atual usa o vencimento quando a data do pagamento está ausente.'],['Pagamento e status a conferir',a.conflicts.length,'Identifica datas de pagamento com status ainda pendente.'],['Datas inválidas / sem datas válidas',a.invalidDates.length+' / '+a.missingDates.length,'Registros sem data válida não podem ser atribuídos com segurança ao período.'],['Identificadores repetidos / ausentes',a.duplicateIds+' / '+a.missingIds.length,'Repetições são conferidas no cadastro filtrado; IDs ausentes, nos registros do recorte ou sem data.'],['Status fora do padrão lido',a.unknownStatuses.length,'Revisar nomenclaturas antes de consolidar o realizado.'],['Possíveis transferências internas',a.transferCandidates.length,'Identificadas pelo texto. Conferir antes de tratar como receita ou despesa de consumo.']];
 return '<details class="pdp-card pdpx-section"><summary>Conferência de PF/PJ e qualidade dos dados</summary><div class="pdp-grid3">'+a.people.map(g=>card('Despesas pagas · '+g.person,money(g.total),g.rows.length+' lançamento(s), conforme o campo de pessoa no cadastro')).join('')+'</div><p class="pdp-note">PF/PJ não é inferido como natureza tributária. Despesas sem classificação de consumo reconhecida: '+money(a.unclassified)+'. Revisar rubricas antes de usar gastos essenciais como orçamento consolidado.</p><div class="pdpx-audit">'+checks.map(([title,count,desc])=>'<article><div class="pdp-label">'+esc(title)+'</div><strong>'+esc(count)+'</strong><p class="pdp-note">'+esc(desc)+'</p></article>').join('')+'</div><p class="pdp-note">A conferência não corrige nem exclui registros. A ausência de sinalizações não equivale a uma auditoria completa.</p></details>';
}
function quickTotal(state){return state.quick.every(v=>v===null)?null:state.quick.reduce((a,v)=>a+(v||0),0)}
function planner(){return '<section class="pdp-card pdpx-section"><h3>Simulador de Investimentos</h3><p class="pdp-note">Economias, aportes mensais e prioridades em um único simulador.</p><button type="button" data-pdp-investments>📈 Abrir Simulador de Investimentos</button></section>';}
function priorities(m,a,reserve){
 const items=[];if(a.overdueTotal)items.push(['Conciliar recebíveis vencidos',money(a.overdueTotal)+' em aberto: confirmar recebimentos e suas datas efetivas.']);if(a.missingPayment.length||a.conflicts.length||a.invalidDates.length)items.push(['Revisar datas e status',a.missingPayment.length+' realizados sem data válida de pagamento e '+a.conflicts.length+' situações de pagamento/status a conferir.']);if(a.unclassified||a.transferCandidates.length)items.push(['Validar PF/PJ e classificação','Conferir itens não classificados e possíveis transferências antes de adotar totais como orçamento essencial.']);if(reserve===null)items.push(['Informar a reserva disponível','Confira Objetivos e reserva de emergência em Meu Planejamento Financeiro.']);items.push(['Detalhar dívidas antes de estimar economia','Parcelas pagas não comprovam juros. Saldo devedor, credor, taxa e prazo precisam ser informados para comparar renegociações.']);
 return '<details class="pdp-card pdpx-section" open><summary>Prioridades e plano de conferência</summary><ol class="pdpx-plan">'+items.map(([title,text])=>'<li><strong>'+esc(title)+'</strong><p class="pdp-note">'+esc(text)+'</p></li>').join('')+'</ol><p class="pdp-note">Renda fixa mensal: não identificada de forma verificável neste cadastro. Investimentos registrados não demonstram o patrimônio total fora do sistema.</p></details>';
}
window.PFPersonalReview={analyze,futureValue,defaults,readScenario,methodology,receivables,audit,planner,priorities,quickTotal};
})();

})();