/* IA-06.3: local queries reuse the assistant's approved period and totals. No network/storage. */
(function(root){'use strict';
// Keep canonical response text for the existing language observer, including later language changes.
const tr=s=>s;
const text=(s,args={})=>tr(s).replace(/\{(\w+)\}/g,(_,key)=>String(args[key]??''));
const local=[
 ['▤','Resumo do período','Receitas, despesas e saldo por vencimento.','Faça um resumo do período'],
 ['↓','Consultar gastos','Despesas previstas, pagas e em aberto.','Quanto gastei?'],
 ['⇄','Comparar períodos','Compare despesas com o período anterior.','Compare com o mês anterior'],
 ['↑','Consultar receitas','Receitas previstas, recebidas e a receber.','Quais são as receitas do período?'],
 ['▦','Ver categorias','Maiores rubricas de despesas do período.','Quais são as maiores categorias?'],
 ['◷','Valores a pagar','Despesas ainda em aberto no período.','Quanto falta pagar?'],
 ['◴','Valores a receber','Receitas ainda não recebidas no período.','Tenho receitas a receber?'],
 ['≋','Possíveis duplicidades','Confira sem alterar registros automaticamente.','Há lançamentos duplicados?'],
 ['=','Saldo previsto','Diferença entre receitas e despesas previstas.','Qual é o saldo previsto?'],
 ['↧','Maiores despesas','Até cinco lançamentos de maior valor.','Quais são as cinco maiores despesas?'],
 ['↕','Variações por rubrica','Compare receitas e despesas separadamente.','Mostre as variações por rubrica'],
 ['−','Meses com saldo negativo','Meses com registros; sem presumir dados ausentes.','Quais meses tiveram saldo negativo?'],
 ['▥','Evolução anual','Receitas, despesas e saldo mês a mês.','Mostre a evolução anual'],
 ['%','Simular economia','Cenário de redução de despesas, sem rendimento.','Simule uma redução de 10% nas despesas do período']
];
const online=[
 ['◈','Diagnóstico financeiro','Interprete os totais autorizados do período.','Faça um diagnóstico financeiro usando apenas os totais e categorias do resumo autorizado. Declare dados insuficientes e não invente valores.'],
 ['↓','Analisar comportamento de gastos','Avalie despesas e comparação disponível.','Analise o comportamento dos gastos com base apenas nos totais e categorias atuais e anteriores do resumo autorizado. Não presuma recorrências sem histórico.'],
 ['↑','Avaliar comprometimento da renda','Relacione despesas e receitas previstas.','Avalie o comprometimento da renda com base nas receitas e despesas previstas do resumo autorizado. Se a receita for zero, declare que o percentual não pode ser calculado.'],
 ['⇄','Explicar variações financeiras','Explique diferenças sem inventar causas.','Explique as variações financeiras entre os períodos do resumo autorizado. Diferencie números observados de possíveis causas, sem afirmar causas não comprovadas.'],
 ['%','Oportunidades de economia','Sugestões fundamentadas nos totais disponíveis.','Identifique oportunidades de economia nos totais e categorias do resumo autorizado. Não presuma que todos os gastos possam ser cortados; explique limitações.'],
 ['◷','Avaliar compromissos financeiros','Considere apenas pendências do resumo.','Avalie os compromissos financeiros considerando apenas despesas pendentes e vencimentos do resumo autorizado. Não invente dívidas, taxas ou parcelas.'],
 ['≋','Identificar padrões de despesas','Informe as limitações do histórico agregado.','Identifique padrões nas despesas agregadas do resumo autorizado. Apenas dois períodos e categorias estão disponíveis: declare que isso não comprova sazonalidade, recorrência ou duplicidade de lançamentos.'],
 ['↗','Interpretar projeções financeiras','Diferencie previsão cadastrada de garantia.','Interprete o saldo previsto do resumo autorizado. Diferencie valores cadastrados de resultados garantidos. Não invente saldo bancário, rentabilidade ou projeções futuras sem dados.']
];
function cards(mode,range){return (mode==='gemini'?online:local).map(([icon,label,description,question])=>({icon,label,description,question:range&&question==='Compare com o mês anterior'?'Compare com o período anterior':question}));}
// Os totais e as linhas vêm do gráfico já filtrado. Não refazer a consulta por vencimento.
function chartExplanation({before,after,previous=[],current=[],kind,actual=false,until='',partial=false,future=false,confirmed=true}){
 const money=n=>(Math.abs(n)/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 const balance=kind==='balance',income=kind==='income';
 const name=balance?(actual?'O resultado realizado':'O saldo previsto'):income?(actual?'As receitas recebidas':'As receitas previstas'):(actual?'As despesas pagas':'As despesas por vencimento');
 const change=after-before;
 if(!confirmed||![before,after,change].every(Number.isSafeInteger))return 'Os totais não estão confirmados. Confira os valores e os identificadores dos lançamentos antes de comparar.';
 if(!previous.length&&!current.length)return 'Não há lançamentos detalhados para esta comparação. Confira o período e os filtros selecionados.';
 const prefix=future?'Na previsão, ':until?'Até '+until+', ':'';
 const subject=prefix?name[0].toLowerCase()+name.slice(1):name;
 const verb=balance?(change>0?'subiu':'caiu'):(change>0?'subiram':'caíram');
 const first=prefix+subject+(change?' '+verb+' '+money(change):balance?' não mudou':' não mudaram')+' em relação ao período anterior.';
 const check=future?'Confira os vencimentos antes de contar com esses valores.':partial?'Confira as datas antes de comparar meses inteiros, pois o recorte é parcial.':actual?'Confira as datas de pagamento e recebimento antes de avaliar o mês inteiro.':'Confira os vencimentos e os filtros antes de interpretar a diferença.';
 if(!previous.length||!current.length)return 'Um dos períodos não tem lançamentos visíveis. Não há base para confirmar a variação. '+check;
 const deltas=new Map();
 let complete=true;
 function group(rows,sign){
  let total=0;
  for(const t of rows){
   const raw=t?.valor,label=String(t?.categoria??'').trim(),amount=Math.round(Number(raw)*100)*(balance&&t?.tipo==='Despesa'?-1:1);
   if(!label||raw==null||String(raw).trim()===''||!Number.isSafeInteger(amount)||!['Receita','Despesa'].includes(t.tipo)){complete=false;continue;}
   total+=amount;
   deltas.set(label,(deltas.get(label)||0)+sign*amount);
   if(!Number.isSafeInteger(total)||!Number.isSafeInteger(deltas.get(label)))complete=false;
  }
  return total;
 }
 const prev=group(previous,-1),now=group(current,1);
 let second='Falta detalhamento para identificar a principal rubrica.';
 if(complete&&prev===before&&now===after){
  const ranked=[...deltas].filter(([,v])=>v&&(!change||Math.sign(v)===Math.sign(change))).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
  if(!change)second=ranked.length?'As mudanças entre as rubricas se compensaram.':'Os totais por rubrica também ficaram iguais.';
  else if(ranked.length>1&&ranked[0][1]===ranked[1][1])second='Houve empate entre as rubricas que mais contribuíram.';
  else if(ranked.length){
   const [label,n]=ranked[0];
   second='A maior contribuição para '+(change>0?'a alta':'a queda')+' veio de “'+label+'”, com '+money(n)+'.';
  }
 }
 return first+' '+second+' '+check;
}
function showChartExplanation(panel,options){
 if(!panel||typeof document==='undefined'||!panel.appendChild)return;
 document.getElementById('pf-month-explanation')?.remove();
 if(!options)return;
 const box=document.createElement('details'),title=document.createElement('summary'),body=document.createElement('p');
 box.id='pf-month-explanation';box.className='mt-3 text-sm';title.className='cursor-pointer font-semibold';
 title.textContent='Entender este gráfico';body.className='mt-2';body.textContent=chartExplanation(options);
 box.append(title,body);panel.appendChild(box);
}
function install(core){
 if(!core||core.pfQuickQueries)return;core.pfQuickQueries=true;
 const original=core.answer.bind(core),norm=core.norm,fmt=core.money;
 const date=v=>String(v||'').slice(0,10),amount=r=>Math.round(Number(r.valor)*100);
 const valid=r=>r&&['receita','despesa'].includes(norm(r.tipo))&&Number.isFinite(Number(r.valor))&&Number(r.valor)>=0&&/^\d{4}-\d{2}-\d{2}$/.test(date(r.vencimento));
 const scoped=(rows,b)=>rows.filter(r=>valid(r)&&date(r.vencimento)>=b.start&&date(r.vencimento)<=b.end);
 const label=b=>b.start.split('-').reverse().join('/')+' – '+b.end.split('-').reverse().join('/');
 const basis=()=>tr('Base: receitas e despesas cadastradas por vencimento, incluindo pendências. Não é saldo bancário; investimentos não entram nesta diferença. Filtros: período do assistente e base disponível para a conta; filtros de outras páginas não são herdados.');
 const empty=()=>tr('Dados insuficientes: nenhum lançamento válido neste recorte. Ausência de registros não comprova ausência de renda ou gastos.');
 const percent=value=>value.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%';
 const annualQuestion=q=>/(?:evolucao.*anual|evolucion.*anual|annual.*evolution|yearly.*trend|meses.*(?:negativ|deficit)|months.*(?:negative|deficit))/.test(q);
 const changesQuestion=q=>/(?:variac|variacion|variation|change).*(?:rubrica|categor)|(?:rubrica|categor).*(?:variac|variacion|variation|change)/.test(q);
 const largestQuestion=q=>/(?:maior|largest|biggest|mayor).*(?:despesa|expense|gasto)|(?:despesa|expense|gasto).*(?:maior|largest|biggest|mayor)/.test(q);
 const savingsQuestion=q=>/(?:simul|cenari|scenario).*(?:econom|reduc|saving|cut)|(?:econom|reduc|saving).*(?:simul|cenari|scenario)/.test(q);
 const recognizes=q=>{const n=norm(q);return annualQuestion(n)||changesQuestion(n)||largestQuestion(n)||savingsQuestion(n);};
 const canonical=q=>norm(root.PFI18n?.question?.(q)||q);
 function referencePeriod(question,period){
  if(!annualQuestion(canonical(question))||typeof period!=='string')return period;
  const year=core.periodBounds(period).start.slice(0,4);return {start:year+'-01-01',end:year+'-12-31'};
 }
 function series(rows,period,now){
  const b=core.periodBounds(period),start=typeof period==='string'?b.start.slice(0,4)+'-01-01':b.start,end=typeof period==='string'?b.start.slice(0,4)+'-12-31':b.end;
  const length=(Number(end.slice(0,4))-Number(start.slice(0,4)))*12+Number(end.slice(5,7))-Number(start.slice(5,7))+1;
  if(length>120)throw Error(tr('Para a evolução mensal, escolha um intervalo de até dez anos.'));
  const points=[];let month=start.slice(0,7);
  for(let i=0;i<length;i++){
   const m=core.periodBounds(month),a=m.start<start?start:m.start,z=m.end>end?end:m.end,s=core.summarize(rows,{start:a,end:z},now);
   points.push({month,start:a,end:z,summary:s});
   const y=Number(month.slice(0,4)),n=Number(month.slice(5,7));month=n===12?(y+1)+'-01':y+'-'+String(n+1).padStart(2,'0');
  }
  return {start,end,points};
 }
 function answer(question,rows,period,now=new Date()){
  const q=norm(root.PFI18n?.question?.(question)||question),b=core.periodBounds(period),s=core.summarize(rows,period,now),selected=scoped(rows,b),head=text('Período analisado: {periodo}.',{periodo:label(b)});
  if(annualQuestion(q)){
   let annual;try{annual=series(rows,period,now);}catch(error){return error.message;}
   const negative=/negativ|deficit/.test(q),observed=annual.points.filter(p=>p.summary.atual.quantidade>0),chosen=negative?observed.filter(p=>p.summary.saldoPrevisto<0):annual.points;
   const title=text(negative?'Meses com saldo previsto negativo: {periodo}.':'Evolução mensal dos valores previstos: {periodo}.',{periodo:label(annual)});
   const lines=chosen.map(p=>p.summary.atual.quantidade?text('{mes}: receitas {receitas}; despesas {despesas}; saldo previsto {saldo}.',{mes:p.month,receitas:fmt(p.summary.atual.receitas),despesas:fmt(p.summary.atual.despesas),saldo:fmt(p.summary.saldoPrevisto)}):text('{mes}: sem registros; saldo não determinado.',{mes:p.month}));
   return [title,observed.length?(lines.join('\n')||tr('Nenhum mês com registros apresentou saldo previsto negativo.')):empty(),tr('No modo mensal, esta análise cobre o ano da referência selecionada. No intervalo personalizado, usa apenas suas datas, inclusive meses parciais. Meses sem registros não são tratados como saldo zero. Valores futuros são apenas previsões cadastradas.'),basis()].join('\n');
  }
  if(changesQuestion(q)){
   const names=[...new Set(rows.filter(r=>valid(r)&&(date(r.vencimento)>=b.start&&date(r.vencimento)<=b.end||date(r.vencimento)>=b.previousStart&&date(r.vencimento)<=b.previousEnd)).map(r=>String(r.categoria||'Sem categoria')))];
   const sections=[];
   for(const type of ['receita','despesa']){
    const groups=names.map(name=>{const v=core.summarize(rows.filter(r=>valid(r)&&norm(r.tipo)===type&&String(r.categoria||'Sem categoria')===name),period,now),key=type==='receita'?'receitas':'despesas';return {name,current:v.atual[key],previous:v.anterior[key],count:v.atual.quantidade+v.anterior.quantidade};}).filter(g=>g.count).sort((a,z)=>Math.abs(z.current-z.previous)-Math.abs(a.current-a.previous)||a.name.localeCompare(z.name));
    sections.push(tr(type==='receita'?'Rubricas de receitas':'Rubricas de despesas'),...groups.slice(0,10).map(g=>text('{rubrica}: atual {atual}; anterior {anterior}; diferença {diferenca}; variação {percentual}.',{rubrica:g.name,atual:fmt(g.current),anterior:fmt(g.previous),diferenca:fmt(g.current-g.previous),percentual:g.previous?percent((g.current-g.previous)/g.previous*100):tr('N/D — base anterior zero')})));
    if(!groups.length)sections.push(tr('Sem registros deste tipo nos dois períodos.'));
    if(groups.length>10)sections.push(tr('Mostradas as dez maiores variações absolutas de cada tipo.'));
   }
   return [head,text('Comparação anterior: {periodo}.',{periodo:label({start:b.previousStart,end:b.previousEnd})}),...sections,basis()].join('\n');
  }
  if(largestQuestion(q)){
   const expenses=selected.filter(r=>norm(r.tipo)==='despesa').sort((a,z)=>amount(z)-amount(a)||date(a.vencimento).localeCompare(date(z.vencimento)));
   return [head,tr('Maiores despesas previstas — até cinco lançamentos:'),...expenses.slice(0,5).map((r,i)=>text('{numero}. {descricao} · {rubrica} · {data} · {valor}',{numero:i+1,descricao:String(r.descricao||r.subItem||tr('Sem descrição')),rubrica:String(r.categoria||tr('Sem categoria')),data:date(r.vencimento).split('-').reverse().join('/'),valor:fmt(amount(r))})),expenses.length?text('Total de despesas do período: {valor}.',{valor:fmt(s.atual.despesas)}):tr('Nenhuma despesa válida neste recorte.'),basis()].join('\n');
  }
  if(savingsQuestion(q)){
   const match=q.match(/(-?\d+(?:[.,]\d+)?)\s*(?:%|por cento|percent(?:age)?|por ciento)/),rate=match?Number(match[1].replace(',','.')):10;
   if(rate<0||rate>100||!Number.isFinite(rate))return tr('Informe uma redução entre 0% e 100% das despesas do período.');
   if(!s.atual.quantidade)return [head,empty(),basis()].join('\n');
   const saving=Math.round(s.atual.despesas*rate/100),expense=s.atual.despesas-saving;
   return [head,text('Cenário hipotético: redução de {taxa} nas despesas do período.',{taxa:percent(rate)}),text('Despesas de referência: {despesas}; economia hipotética: {economia}; novas despesas: {novas}; novo saldo previsto: {saldo}.',{despesas:fmt(s.atual.despesas),economia:fmt(saving),novas:fmt(expense),saldo:fmt(s.atual.receitas-expense)}),tr('Receitas mantidas. Sem rendimento, inflação ou repetição automática nos próximos meses. A viabilidade do corte não foi avaliada; nenhum lançamento foi alterado.'),basis()].join('\n');
  }
  return original(question,rows,period,now);
 }
 core.answer=answer;
 root.PFAssistantQueries={cards,series,answer,referencePeriod,recognizes,chartExplanation,showChartExplanation};
}
if(typeof document!=='undefined'&&document.addEventListener){
 const clear=event=>{
  if(event.type==='pagehide'||event.target?.id?.startsWith('grafico')||event.target?.closest?.('[data-pf-person], [data-pf-quick], #filtrosGraficos'))document.getElementById('pf-month-explanation')?.remove();
 };
 document.addEventListener('input',clear,true);
 document.addEventListener('change',clear,true);
 root.addEventListener?.('pagehide',clear);
}
const api={cards,install,chartExplanation,showChartExplanation};if(typeof module!=='undefined'&&module.exports)module.exports=api;
else {root.PFAssistantQueries=api;install(root.PFAssistenteCore);}
})(typeof window==='undefined'?globalThis:window);
