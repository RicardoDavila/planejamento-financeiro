const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx=vm.createContext({window:{},console});vm.runInContext(fs.readFileSync(path.join(__dirname,'analise_financeira_core.js'),'utf8'),ctx);
const C=ctx.window.PFAnalysisMath;let id=0,count=0;
const row=(type,value,due,extra={})=>({id:++id,tipo:type,valor:value,vencimento:due,dataPg:due,status:'Pago',categoria:type==='Receita'?'Trabalho':type==='Despesa'?'Casa':'Reserva',subItem:'Mensal',descricao:type==='Receita'?'Salário':type==='Despesa'?'Aluguel':'Aporte',conta:'A',tipoPessoa:'PF',...extra});
const pending=(type,value,due,extra={})=>row(type,value,due,{status:'Pendente',dataPg:'',...extra});
const history=()=>Array.from({length:6},(_,i)=>String(i+5).padStart(2,'0')).flatMap(m=>[row('Receita',1000,'2026-'+m+'-05'),row('Despesa',100,'2026-'+m+'-05'),row('Investimentos',50,'2026-'+m+'-05')]);
const run=(scope,extra={})=>C.cashForecast({scope,anchor:'2026-11-29',today:'2026-11-29',...extra});
const test=(name,fn)=>{fn();count++;console.log('OK IA-03:',name);};
test('30/60/90: composição independente, aportes e prioridade do cadastro',()=>{
 const rows=[...history(),pending('Receita',1000,'2026-12-05'),pending('Despesa',100,'2026-12-05'),pending('Investimentos',50,'2026-12-05')],snap=JSON.stringify(rows);
 const d=run(rows,{includeEstimates:true,opening:50000});assert.equal(d.replaced.length,3);assert.equal(d.estimates.length,6);
 for(const [h,expected]of d.horizons.map((h,i)=>[h,(i+1)*85000])){assert.equal(h.combined.result,expected);assert.equal(h.cash,50000+expected);assert.equal(h.registered.result,85000);assert.equal(h.estimated.result,expected-85000);}
 assert.equal(d.horizons[2].combined.income,300000);assert.equal(d.horizons[2].combined.expense,30000);assert.equal(d.horizons[2].combined.investment,15000);assert.equal(d.flow.at(-1).cumulative,255000);assert.equal(d.flow.at(-1).cash,305000);assert.equal(JSON.stringify(rows),snap);
});
test('estimativas opcionais, ausência de abertura e zero explícito',()=>{
 const rows=history(),off=run(rows),on=run(rows,{includeEstimates:true,opening:0});assert.equal(off.estimates.length,0);assert.equal(off.horizons[0].cash,null);assert.equal(on.horizons[0].cash,85000);assert.equal(off.patterns.length,3);
});
test('pagamento antecipado não é contado novamente no vencimento',()=>{
 const rows=[...history().filter(t=>t.tipo==='Despesa'),row('Despesa',100,'2026-12-05',{dataPg:'2026-11-25'})],d=run(rows,{includeEstimates:true});assert.equal(d.registered.length,0);assert.equal(d.horizons[0].combined.expense,0);assert.equal(d.replaced[0].settledBefore,true);assert.equal(d.horizons[2].combined.expense,20000);
});
test('pagamento atrasado mantém data efetiva e não substitui conta de outro mês',()=>{
 const rows=[...history().filter(t=>t.tipo==='Despesa'),row('Despesa',100,'2026-11-05',{dataPg:'2026-12-10'})],d=run(rows,{includeEstimates:true});assert.equal(d.registered[0].date,'2026-12-10');assert.equal(d.estimates[0].date,'2026-12-05');assert.equal(d.horizons[0].combined.expense,20000);
});
test('pendências até hoje permanecem sem data futura inventada',()=>{
 const rows=[pending('Receita',700,'2026-11-10'),pending('Despesa',200,'2026-11-29'),pending('Receita',300,'2026-11-30')],d=run(rows);assert.equal(d.overdue.length,2);assert.equal(d.horizons[0].combined.income,30000);assert.equal(d.horizons[0].combined.expense,0);assert.equal(d.from,'2026-11-30');
});
test('datas-limite: dia30 incluído, dia31 fora de30, dia90 incluído,91 fora',()=>{
 const rows=[pending('Receita',30,C.add('2026-11-29',30)),pending('Receita',31,C.add('2026-11-29',31)),pending('Receita',90,C.add('2026-11-29',90)),pending('Receita',91,C.add('2026-11-29',91))],d=run(rows);assert.equal(d.horizons[0].combined.income,3000);assert.equal(d.horizons[1].combined.income,6100);assert.equal(d.horizons[2].combined.income,15100);assert.equal(d.to,'2027-02-27');
});
test('sem dados, poucos meses, lacunas, zero, periodicidade e amostra variável',()=>{
 assert.equal(run([],{includeEstimates:true}).patterns.length,0);
 const sample=history().filter(t=>t.tipo==='Despesa');assert.equal(run(sample.slice(0,2),{includeEstimates:true}).excluded[0].reason,'short');
 assert.equal(run(sample.filter(t=>t.dataPg.slice(5,7)!=='09'),{includeEstimates:true}).excluded[0].reason,'gaps');
 assert.equal(run(sample.filter(t=>t.dataPg.slice(5,7)!=='10'),{includeEstimates:true}).excluded[0].reason,'stale');
 assert.equal(run([...sample,row('Despesa',100,'2026-10-06')],{includeEstimates:true}).excluded[0].reason,'frequency');
 assert.equal(run(sample.map((t,i)=>({...t,dataPg:t.dataPg.slice(0,8)+(i%2?'25':'05')})),{includeEstimates:true}).excluded[0].reason,'variable');
 assert.equal(run(sample.map(t=>({...t,valor:0})),{includeEstimates:true}).patterns.length,0);
});
test('ambiguidade omite estimativa sem remover cadastros nem escolher equivalência',()=>{
 const sample=history().filter(t=>t.tipo==='Despesa');
 for(const rows of [[...sample,pending('Despesa',100,'2026-12-05'),pending('Despesa',100,'2026-12-05')],[...sample,pending('Despesa',250,'2026-12-05')],[...sample,pending('Despesa',100,'2026-12-05',{descricao:'Outro aluguel'})]]){
  const d=run(rows,{includeEstimates:true});assert.equal(d.ambiguous.length,1);assert.equal(d.estimates.filter(t=>t.date.startsWith('2026-12')).length,0);assert.equal(d.registered.length,rows.length-sample.length);
 }
});
test('conta/pessoa/subitem/tipo isolam correspondências; descrições normalizadas',()=>{
 const sample=history().filter(t=>t.tipo==='Despesa');
 const d=run([...sample,pending('Despesa',100,'2026-12-05',{conta:'B'})],{includeEstimates:true});assert.equal(d.replaced.length,0);assert.equal(d.ambiguous.length,0);assert.equal(d.horizons[0].combined.expense,20000);
 const accents=run([...sample,pending('Despesa',100,'2026-12-05',{descricao:' ALÚGUEL  '})],{includeEstimates:true});assert.equal(accents.replaced.length,1);
});
test('meses curtos, virada de ano, ano bissexto e referência histórica',()=>{
 const sample=Array.from({length:6},(_,i)=>{const month='2026-'+String(i+5).padStart(2,'0');return row('Despesa',100,month+'-'+Math.min(30,Number(C.monthEnd(month+'-01').slice(8))));}),d=run(sample,{includeEstimates:true});assert.equal(d.estimates.find(r=>r.date.startsWith('2027-02'))?.date,undefined); // day28 is after the90-day boundary (Feb27).
 const leap=run([row('Despesa',100,'2023-09-30'),row('Despesa',100,'2023-10-30'),row('Despesa',100,'2023-11-30')],{anchor:'2023-12-01',today:'2023-12-01',includeEstimates:true});assert.ok(leap.estimates.some(r=>r.date==='2024-02-29'));
 const past=run(history(),{anchor:'2026-10-31',today:'2026-11-29',includeEstimates:true});assert.equal(past.historyTo,'2026-10-31');assert.equal(past.patterns[0].months,6);
});
test('negativos cadastrados são ajustes; ausências, inválidos e cancelados não viram zero',()=>{
 const rows=[pending('Despesa',-10,'2026-12-05'),pending('Receita',0,'2026-12-06'),pending('Receita',null,'2026-12-07'),pending('Despesa',10,'bad'),pending('Despesa',100,'2026-12-05',{cancelado:true})],d=run(rows);assert.equal(d.horizons[0].combined.result,1000);assert.equal(d.invalidCount,2);assert.equal(d.cancelledCount,1);assert.equal(d.negativeCount,1);
});
test('regras de data/pagamento do chamador e entrada congelada são preservadas',()=>{
 const a=Object.freeze(row('Despesa',100,'2026-12-05',{dataPg:'2026-11-25'})),scope=Object.freeze([a]);assert.equal(run(scope).registered.length,0);assert.equal(run(scope,{isPaid:()=>false}).registered.length,1);assert.equal(run(scope,{effective:t=>t.vencimento}).registered.length,1);
 assert.throws(()=>run([],{anchor:'2027-01-01'}));assert.throws(()=>run([],{opening:NaN}));
});
vm.runInContext(fs.readFileSync(path.join(__dirname,'previsao_financeira.js'),'utf8'),ctx);
test('apresentação escapa dados, separa orçamento parcial e isola falhas',()=>{
 const rows=[pending('Receita',200,'2026-12-05',{descricao:'<img src=x onerror=alert(1)>'})],ui=ctx.window.PFCashForecast;
 const args={page:'analysis',owner:'a',signature:'s',scope:rows,anchor:'2026-11-29',today:'2026-11-29',isPaid:C.paid,effective:C.day,canBalance:false,opening:10000};
 const html=ui.render(args);assert.ok(html.includes('&lt;img'));assert.ok(!html.includes('<img'));assert.ok(html.includes('filtros parciais'));assert.ok(html.includes('Não utilizado'));assert.ok(ui.render({...args,anchor:'bad'}).includes('demais indicadores'));
});
test('saldo do planejamento transportado pela matemática existente, com aportes e escopo',()=>{
 const plan=C.defaultPlan();plan.openings=[{id:'o',account:'Todas',person:'Todas',date:'2026-11-01',balance:100000}];
 const rows=[row('Receita',500,'2026-11-02'),row('Despesa',200,'2026-11-03'),row('Investimentos',100,'2026-11-03'),pending('Receita',100,'2026-12-05')];
 const f={from:'2026-11-29',to:'2026-11-29',account:'Todas',person:'Todas',basis:'realizado',excludeTransfers:false,auto:{}};
 const point=C.model(rows,f,plan,'2026-11-29'),opening=point.opening+point.current.result;assert.equal(opening,120000);assert.equal(run(rows,{opening}).horizons[0].cash,130000);
 assert.equal(C.model(rows,{...f,rubric:'Casa'},plan,'2026-11-29').opening,null);
});
test('cenário de sessão: aplicar, zero, reset, mudança de conta e de filtros',()=>{
 const events={},win={PFAnalysisMath:C,PFPersonalAnalysis:{refresh(){}}},doc={addEventListener(name,fn){events[name]=fn;}},FormData=class{constructor(form){this.fields=form.fields;}get(k){return this.fields[k]??null;}has(k){return Object.hasOwn(this.fields,k);}};
 const uiCtx=vm.createContext({window:win,document:doc,FormData,console});vm.runInContext(fs.readFileSync(path.join(__dirname,'previsao_financeira.js'),'utf8'),uiCtx);
 const ui=win.PFCashForecast,args={page:'analysis',owner:'a',signature:'scope1',scope:[],anchor:'2026-11-29',today:'2026-11-29',isPaid:C.paid,effective:C.day,canBalance:true,opening:null};
 ui.render(args);events.submit({target:{dataset:{cashForecastForm:'analysis'},fields:{mode:'manual',opening:'0',chart:'colunas',history:'on'}},preventDefault(){}});
 let html=ui.render(args);assert.ok(html.includes('Informado somente para esta simulação'));assert.ok(html.includes('colunas" selected'));assert.ok(html.includes('incluídas:</span> <span>Sim'));
 html=ui.render({...args,signature:'scope2'});assert.ok(html.includes('Não utilizado'));assert.ok(!html.includes('value="manual" selected'));
 events.submit({target:{dataset:{cashForecastForm:'analysis'},fields:{mode:'manual',opening:'1000',chart:'linhas'}},preventDefault(){}});html=ui.render({...args,signature:'scope2',owner:'b'});assert.ok(html.includes('Não utilizado'));assert.ok(!html.includes('value="1000"'));
 events.submit({target:{dataset:{cashForecastForm:'analysis'},fields:{mode:'manual',opening:'',chart:'linhas'}},preventDefault(){}});assert.ok(ui.render({...args,signature:'scope2',owner:'b'}).includes('Confira o saldo'));
 events.click({target:{closest(){return {dataset:{forecastReset:'analysis'}};}}});assert.ok(!ui.render({...args,signature:'scope2',owner:'b'}).includes('Confira o saldo e as opções do cenário.</p>'));
});
test('referência respeita o autofiltro de data e limita o futuro a hoje',()=>{
 assert.equal(C.forecastReference({to:'2026-12-31',auto:{to:'2026-10-31'}},'2026-11-29'),'2026-10-31');
 assert.equal(C.forecastReference({to:'2026-12-31'},'2026-11-29'),'2026-11-29');
 assert.equal(C.forecastReference({to:'2026-10-15'},'2026-11-29'),'2026-10-15');
 assert.throws(()=>C.forecastReference({to:'2026-12-31',auto:{to:'bad'}},'2026-11-29'));
});
test('troca de idioma atualiza somente os rótulos do SVG, sem recalcular o cenário',()=>{
 const handlers={},days={dataset:{forecastDays:'30'},textContent:'30 dias'},point={dataset:{forecastPoint:'0:0'},attrs:{'aria-label':'Entradas projetadas · 30 dias · R$ 100,00'},getAttribute(k){return this.attrs[k]},setAttribute(k,v){this.attrs[k]=v}},svg={setAttribute(){}},doc={addEventListener(){},querySelectorAll(s){return s.includes('forecast-days')?[days]:s.includes('forecast-point')?[point]:[svg]}};
 let lang='pt';const win={PFAnalysisMath:C,PFI18n:{translate(s){return lang==='en'?({'dias':'days','Entradas projetadas':'Projected inflows'})[s]||s:s;}},PFPersonalMath:{chart(){return '<svg aria-label="Gráfico financeiro interativo"><text x="1">30 dias</text><circle data-pdp-point="0:0" tabindex="0" role="button" aria-label="Entradas projetadas · 30 dias · R$ 100,00"/></svg>';}},addEventListener(name,fn){handlers[name]=fn;}};
 const sandbox=vm.createContext({window:win,document:doc,console});vm.runInContext(fs.readFileSync(path.join(__dirname,'previsao_financeira.js'),'utf8'),sandbox);
 const html=win.PFCashForecast.render({page:'analysis',owner:'a',signature:'s',scope:[],anchor:'2026-11-29',today:'2026-11-29',isPaid:C.paid,effective:C.day,canBalance:false});assert.ok(html.includes('data-forecast-days="30"'));assert.ok(html.includes('data-forecast-point="0:0"'));assert.ok(!html.includes('data-pdp-point='));
 lang='en';handlers['pf-language-change']();assert.equal(days.textContent,'30 days');assert.equal(point.attrs['aria-label'],'Projected inflows · 30 days · R$ 100,00');
});
test('16-G: prazos acumulados com abertura, risco e exclusão dos já realizados',()=>{
 const ui=ctx.window.PFCashForecast;
 const scope=[pending('Receita',300,'2027-01-10'),pending('Despesa',100,'2027-01-11'),pending('Investimentos',40,'2027-02-03'),pending('Despesa',400,'2027-03-10'),row('Receita',900,'2026-12-30')];
 const args={page:'analysis',owner:'demo',signature:'16g',anchor:'2026-12-30',today:'2026-12-30',scope,isPaid:C.paid,effective:C.day,canBalance:true,opening:10000};
 const html=ui.render(args);
 assert(html.includes('data-cash-forecast="analysis" open'));
 const cards=[...html.matchAll(/<article data-forecast-days="(\d+)">([\s\S]*?)<\/article>/g)];
 assert.deepEqual(cards.map(c=>c[1]),['30','60','90']);
 for(const [i,value] of ['300,00','260,00','-R$'].entries()){
  const card=cards[i][2];
  for(const t of ['Receitas a receber','Despesas a pagar','Aportes previstos','Movimento líquido projetado'])assert(card.includes(t));
  assert(card.split('Saldo final projetado')[1].includes(value));
  assert.equal(card.includes('Risco de saldo negativo'),i===2);
 }
 assert(cards[2][2].includes('140,00'));
 const unknown=ui.render({...args,opening:null,signature:'sem abertura'});
 assert.equal(unknown.split('Sem saldo inicial:').length,4);
 assert(!unknown.includes('Risco de saldo negativo'));
 assert(!ui.render({...args,page:'dashboard'}).includes('data-cash-forecast="dashboard" open'));
});
console.log(count+' cenários IA-03 aprovados');
