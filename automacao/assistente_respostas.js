/* IA-06.4: presentation of approved local totals; no network, ledger or account writes. */
(function(root){'use strict';
 const tr=s=>root.PFI18n?.translate?.(s)||s,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pct=n=>n==null?'N/D':n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%';
 const reports=new Set();
 function model(core,reference){
  const period=root.PFAssistantQueries?.referencePeriod(reference.question,reference.month)||reference.month;
  const summary=reference.summary||core.summarize(reference.rows,period),bounds=core.periodBounds(period),c=summary.atual;
  const categories=summary.categorias.filter(g=>g.atual>0).slice(0,5).map(g=>({name:g.nome,value:g.atual,share:c.despesas>0?g.atual/c.despesas*100:null}));
  const notices=[];
  if(!c.quantidade)notices.push('Dados insuficientes: nenhum lançamento válido neste recorte. Ausência de registros não comprova ausência de renda ou gastos.');
  else if(summary.saldoPrevisto<0)notices.push('As despesas previstas superam as receitas previstas. Confira pendências e datas antes de ajustar o orçamento.');
  else notices.push('O saldo previsto não comprova dinheiro disponível. Confira recebimentos e pagamentos antes de decidir.');
  if(c.pendente>0)notices.push('Há despesas em aberto neste período. Confira os lançamentos antes de assumir novos compromissos.');
  if(c.receitas>c.recebido)notices.push('Parte da receita prevista ainda não foi recebida. Confira os recebíveis.');
  if(c.receitas<=0)notices.push('Comprometimento não calculado: não há receitas previstas positivas no recorte.');
  return {period:bounds.start.split('-').reverse().join('/')+' – '+bounds.end.split('-').reverse().join('/'),income:c.receitas,expense:c.despesas,balance:summary.saldoPrevisto,received:c.recebido,paid:c.pago,commitment:c.receitas>0?c.despesas/c.receitas*100:null,categories,notices,quantity:c.quantidade};
 }
 const basis='Indicadores calculados pelo aplicativo por vencimento, incluindo recebidos/pagos e pendências. Receitas previstas = recebidas + a receber. Saldo previsto = receitas − despesas; exclui investimentos e saldo inicial e não representa saldo bancário. Filtros: período do assistente e base disponível para a conta; filtros de outras páginas não são herdados.';
 function plain(record,core){
  const m=record.model,answer=record.by==='Gemini'?record.answer:tr(record.answer),money=n=>m.quantity?core.money(n):'N/D';
  return [tr(record.by==='Gemini'?'Interpretação Gemini':'Análise financeira local'),tr('Período')+': '+m.period,tr('Pergunta')+': '+record.question,tr('Receitas previstas')+': '+money(m.income),tr('Despesas previstas')+': '+money(m.expense),tr('Saldo previsto')+': '+money(m.balance),tr('Comprometimento da renda')+': '+tr(pct(m.commitment)),tr(basis),...m.notices.map(tr),...m.categories.map(g=>g.name+': '+core.money(g.value)+' · '+pct(g.share)),answer].join('\n');
 }
 function printable(record,core){
  const m=record.model,line=(k,v,translate=true)=>'<tr><th>'+esc(translate?tr(k):k)+'</th><td>'+esc(v)+'</td></tr>',money=n=>m.quantity?core.money(n):'N/D';
  return '<!doctype html><html lang="'+esc(root.PFI18n?.getLanguage?.()||'pt-BR')+'"><head><meta charset="utf-8"><title>'+esc(tr('Análise do assistente financeiro'))+'</title><style>@page{size:A4;margin:15mm}body{font:12px Arial;color:#17212b;background:#fff;line-height:1.5}h1{font-size:22px}h2{font-size:16px;color:#155e75}table{border-collapse:collapse;width:100%;margin:12px 0}th,td{padding:8px;text-align:left;border-bottom:1px solid #cbd5e1}th{color:#155e75}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}section{break-inside:auto}tr{break-inside:avoid}.note{font-size:11px;color:#475569}button{padding:10px}@media print{button{display:none}}</style></head><body><h1>'+esc(tr(record.by==='Gemini'?'Interpretação Gemini':'Análise financeira local'))+'</h1><p>'+esc(tr('Período'))+': '+esc(m.period)+'</p><p>'+esc(tr('Pergunta'))+': '+esc(record.question)+'</p><table>'+line('Receitas previstas',money(m.income))+line('Despesas previstas',money(m.expense))+line('Saldo previsto',money(m.balance))+line('Receitas recebidas',money(m.received))+line('Despesas pagas',money(m.paid))+line('Comprometimento da renda',tr(pct(m.commitment)))+'</table><p class="note">'+esc(tr(basis))+'</p><h2>'+esc(tr('O que merece atenção'))+'</h2><ul>'+m.notices.map(n=>'<li>'+esc(tr(n))+'</li>').join('')+'</ul><h2>'+esc(tr('Despesas por rubrica — até cinco maiores'))+'</h2><table>'+m.categories.map(g=>line(g.name,core.money(g.value)+' · '+pct(g.share),false)).join('')+'</table><h2>'+esc(tr('Resposta'))+'</h2><pre>'+esc(record.by==='Gemini'?record.answer:tr(record.answer))+'</pre><p class="note">'+esc(tr('Somente leitura. Confira os registros antes de decidir.'))+'</p></body></html>';
 }
 function attach(article,{text,by,reference,core},allowed){
  const doc=root.document,make=(tag,content,cls)=>{const n=doc.createElement(tag);if(content!=null)n.textContent=content;if(cls)n.className=cls;return n;};
  const m=model(core,reference),record={model:m,answer:text,by,question:String(reference.question||'')};
  const header=make('header',null,'ia-answer-heading');header.append(make('h3',by==='Gemini'?'Interpretação Gemini':'Análise financeira local'),make('p',m.period));article.append(header);
  const cards=make('div',null,'ia-answer-kpis');
  for(const [label,value,kind]of [['Receitas previstas',m.income,'income'],['Despesas previstas',m.expense,'expense'],['Saldo previsto',m.balance,m.balance<0?'expense':'income']]){const card=make('div',null,'ia-answer-kpi');card.dataset.kind=m.quantity?kind:'unknown';card.append(make('span',label),make('strong',m.quantity?core.money(value):'N/D'));cards.append(card);}article.append(cards);
  article.append(make('p','Comprometimento da renda: '+pct(m.commitment),'ia-answer-commitment'),make('p',basis,'ia-answer-basis'));
  const attention=make('section',null,'ia-answer-attention');attention.append(make('h4','O que merece atenção'));const notices=make('ul');m.notices.forEach(n=>notices.append(make('li',n)));attention.append(notices);article.append(attention);
  if(m.categories.length){const chart=make('figure',null,'ia-answer-categories');chart.append(make('figcaption','Despesas por rubrica — até cinco maiores'));const list=make('ul');for(const g of m.categories){const item=make('li'),label=make('span',g.name);label.setAttribute('data-pf-i18n-skip','');item.append(label,make('b',core.money(g.value)+' · '+pct(g.share)));const bar=make('span',null,'ia-answer-bar');bar.setAttribute('aria-hidden','true');bar.style.setProperty('--ia-share',Math.max(0,Math.min(100,g.share||0))+'%');item.append(bar);list.append(item);}chart.append(list);article.append(chart);}
  if(by==='Gemini')article.append(make('p','Os indicadores acima são cálculos locais. O texto abaixo é uma interpretação da IA e pode conter erros; confira os valores.','ia-answer-basis'));
  article.append(make('div',text,'ia-answer-text'));
  const actions=make('div',null,'ia-answer-actions'),status=make('p',null,'ia-answer-action-status');status.setAttribute('role','status');
  const copy=make('button','Copiar resposta'),print=make('button','Exportar PDF / Imprimir');copy.type=print.type='button';actions.append(copy,print);article.append(actions,status);
  copy.onclick=async()=>{if(!allowed())return;const value=plain(record,core);try{if(!root.navigator?.clipboard?.writeText)throw Error('clipboard');await root.navigator.clipboard.writeText(value);if(allowed())status.textContent=tr('Resposta copiada.');}catch{if(!allowed())return;let field=article.querySelector('.ia-answer-copy');if(!field){field=make('textarea',null,'ia-answer-copy');field.readOnly=true;field.setAttribute('aria-label',tr('Texto para copiar manualmente'));article.append(field);}field.value=value;field.focus();field.select?.();status.textContent=tr('Não foi possível copiar automaticamente. Selecione o texto abaixo e copie.');}};
  print.onclick=()=>{if(!allowed())return;const child=root.open('','_blank');if(!child){status.textContent=tr('Permita a janela de impressão para continuar.');return;}try{child.document.open();child.document.write(printable(record,core));child.document.close();if(!allowed()){child.close();return;}reports.add(child);child.focus();child.print();status.textContent=tr('Para PDF, escolha “Salvar como PDF” no diálogo de impressão.');}catch{try{child.close();}catch{}reports.delete(child);status.textContent=tr('Não foi possível abrir a impressão. Tente novamente.');}};
  return record;
 }
 function closeReports(){for(const child of reports){try{child.close();}catch{}}reports.clear();}
 const api={model,plain,printable,attach,closeReports};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PFAssistantResponses=api;
})(typeof window==='undefined'?globalThis:window);
