const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx=vm.createContext({window:{}});
for(const f of ['analise_financeira_core.js','graficos_visao_geral.js','graficos_comparativos.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx);
const G=ctx.window.PFGraphicsComparison,M=ctx.window.PFGraphicsMath;
const row=(id,tipo,valor,date,extra={})=>({id,tipo,valor,vencimento:date,dataPg:date,status:tipo==='Receita'?'Recebido':'Pago',categoria:'Casa',subItem:'Principal',tipoPessoa:'PF',descricao:'Registro '+id,...extra});
const rows=[row(1,'Receita',1000.11,'2025-12-10'),row(2,'Despesa',300.05,'2025-12-10'),row(3,'Receita',1200.22,'2026-01-10'),row(4,'Despesa',400.10,'2026-01-10'),row(5,'Despesa',-20,'2026-01-11'),row(6,'Despesa',50,'2026-01-20',{dataPg:'',status:'Pendente'}),row(7,'Receita',25,'2025-12-20',{dataPg:'2026-01-20'}),row(8,'Investimentos',500,'2026-01-15'),row(9,'Despesa',200,'2026-01-12',{tipoPessoa:'PJ',categoria:'Empresa'})];
const filter={year:2026,from:'2026-01-10',to:'2026-01-15',person:'Todas',type:'',rubric:'',subItem:'',status:'',search:'',min:null,max:null,basis:'realizado',dateMode:'efetiva',auto:{month:'2026-01'}};
const original=JSON.stringify([rows,filter]);
const make=(f=filter,month='2026-01',today='2026-01-15')=>G.model(rows,f,month,today,M);
let m=make();assert.equal(m.periods[0].key,'2025-12');assert.equal(m.periods[0].income,100011);assert.equal(m.periods[1].income,120022);assert.equal(m.periods[1].expense,58010);assert.equal(m.expenses.difference,28005);assert(m.inProgress);assert.equal(m.periods[1].incomeRows.length,1);assert.equal(m.periods[1].expenseRows.length,3);
assert.equal(make({...filter,person:'PF'}).periods[1].expense,38010);
assert.equal(make({...filter,type:'Despesa'}).periods[1].income,0);
assert.equal(make({...filter,rubric:'Casa',subItem:'Principal',status:'Pago',search:'Registro 4',min:400,max:401}).periods[1].expense,40010);
assert.equal(make({...filter,auto:{month:'2026-01',rubric:'Empresa'}}).periods[1].expense,20000);
assert.equal(make({...filter,basis:'previsto'}).periods[1].expense,63010);
assert.equal(make({...filter,dateMode:'vencimento'}).periods[0].income,100011);
assert.equal(make({...filter,dateMode:'vencimento'}).periods[1].income,120022);
assert.equal(G.bounds('2024-02').to,'2024-02-29');assert.equal(G.bounds('2025-02').to,'2025-02-28');assert.throws(()=>G.bounds('2026-13'));
assert.equal(G.change(0,10).percent,null);assert.equal(G.change(-10,10).percent,null);assert.equal(G.change(100,150).percent,50);assert.equal(G.change(100,0).percent,-100);
assert(make(filter,'2026-02').future);assert.equal(make(filter,'2026-03').periods[1].incomeRows.length,0);
assert.throws(()=>G.model(Array.from({length:3},(_,i)=>row(i,'Receita',45035996273704.95,'2026-01-01')),filter,'2026-01','2026-01-15',M));
let captured=[],plotModes=[],hits=[];const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const u={esc,money:String,pct:v=>v==null?'N/D':String(v),types:{comparison:'padrao'},controls:()=>'<button data-go-print="comparison">PDF</button>',plot(series,id,percent,type){plotModes.push(type);for(const s of series)for(const v of s.values)hits.push(v.auto);return '<svg></svg>';},bars(items){hits.push(...items.map(v=>v.auto));return '<div>Barras</div>';},hit(auto){hits.push(auto);return ' data-pick="1"';},table(list){captured=list;return '<table>'+list.map(t=>esc(t.descricao)).join('')+'</table>';}};
for(const mode of ['expenses','income','balance'])for(const type of ['padrao','barras','colunas','linhas','areas','rosca']){u.types.comparison=type;const html=G.render(rows,filter,{mode,month:'2026-01'},'2026-01-15',u);assert(html.includes('data-go-section="comparison"'));assert(html.includes('data-go-print="comparison"'));assert(html.includes('jan/2026'));assert(html.includes('dez/2025'));assert(html.includes('N/D')||html.includes('Variação (%)'));assert(!html.includes('role="alert"'));}
assert(plotModes.includes('linhas'));assert(plotModes.includes('areas'));assert(hits.some(p=>p.month==='2025-12'));assert(hits.some(p=>p.comparisonType==='Receita'));
G.render(rows,filter,{mode:'balance',month:'2026-01',details:true,pick:{month:'2026-01',comparisonType:'Despesa'}},'2026-01-15',u);assert.equal(captured.reduce((s,r)=>s+Math.round(r.valor*100),0),58010);assert(captured.every(r=>r.tipo==='Despesa'));
u.types.comparison='rosca';const negative=G.render([row(1,'Despesa',-20,'2026-01-01')],filter,{mode:'expenses',month:'2026-01'},'2026-01-15',u);assert(negative.includes('Rosca indisponível'));
assert(G.render([],filter,{mode:'balance',month:'2026-01'},'2026-01-15',u).includes('Sem lançamentos'));
assert(G.render(rows,filter,{mode:'income',month:'<img>'},'2026-01-15',u).includes('&lt;img&gt;'));assert(!G.render(rows,filter,{mode:'income',month:'<img>'},'2026-01-15',u).includes('<img>'));
assert.equal(JSON.stringify([rows,filter]),original);
console.log('PASS: comparação em centavos, dezembro/janeiro, ano bissexto, filtros preservados, bases/data, seis tipos, detalhes conciliados, negativos/zero/vazios, escape e banco intacto.');

// D-01: a receita de 25 só é realizada ao atingir dataPg, inclusive agrupada por vencimento.
assert(!make().periods[1].incomeRows.some(t=>t.id===7));
assert.equal(make(filter,'2026-01','2026-01-20').periods[1].income,122522);

// Rev6 08.1: a explicação recebe somente as linhas do recorte do gráfico.
{
 const A=require('./assistente_consultas.js'),explain=A.chartExplanation;
 const t=(categoria,valor,tipo='Despesa')=>({categoria,valor,tipo,descricao:'descrição particular',id:'não mostrar'});
 const ref={before:10000,after:30000,kind:'expenses',actual:true,until:'10/03/2026',partial:true,
  previous:[t('Transporte',60),t('Casa',40)],current:[t('Transporte',180),t('Casa',120)]};
 const original=JSON.stringify(ref),message=explain(ref).replace(/\s/g,' ');
 assert.match(message,/10\/03\/2026.*despesas pagas subiram R\$ 200,00/);
 assert.match(message,/Transporte.*R\$ 120,00/);assert.match(message,/parcial/);
 assert(!/particular|não mostrar/.test(message));assert.equal(JSON.stringify(ref),original);
 assert.match(explain({...ref,current:[]}),/Não há base/);
 assert.match(explain({...ref,current:[],previous:[]}),/Não há lançamentos/);
 assert.match(explain({...ref,confirmed:false}),/não estão confirmados/);
 assert.match(explain({...ref,after:31000}),/Falta detalhamento/);
 assert.match(explain({...ref,current:[t('Transporte',160),t('Casa',140)]}),/empate/);
 assert.match(explain({...ref,current:ref.previous,after:10000}),/não mudaram/);
 assert.match(explain({...ref,previous:ref.current,current:ref.previous,before:30000,after:10000}),/caíram/);
 assert.match(explain({...ref,kind:'balance',before:10000,after:5000,previous:[t('Salário',100,'Receita')],current:[t('Salário',100,'Receita'),t('Casa',50)]}),/caiu.*Casa/);
 ctx.window.PFAssistantQueries=A;
 const testRows=[row(9001,'Despesa',60,'2025-12-10',{categoria:'<Transporte>'}),row(9002,'Despesa',180,'2026-01-10',{categoria:'<Transporte>'})];
 const output=G.render(testRows,{...filter,basis:'realizado',person:'Todas',account:'Todas',auto:{}},{mode:'expenses',month:'2026-01'},'2026-01-15',u);
 assert(output.includes('Entender este gráfico'));assert(!output.includes('<Transporte>'));assert(output.includes('&lt;Transporte&gt;'));
}
