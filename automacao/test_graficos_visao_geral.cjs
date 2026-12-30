const assert=require('assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const code=fs.readFileSync(path.join(__dirname,'graficos_visao_geral.js'),'utf8'),ctx=vm.createContext({window:{},console});vm.runInContext(fs.readFileSync(path.join(__dirname,'analise_financeira_core.js'),'utf8'),ctx);vm.runInContext(code,ctx);const M=ctx.window.PFGraphicsMath;
const f={year:2026,from:'2026-01-01',to:'2026-12-31',person:'Todas',basis:'realizado',dateMode:'efetiva',auto:{}};
let id=0;const row=(date,value,category='MORADIA',other={})=>({id:++id,vencimento:date,dataPg:date,tipo:'Despesa',valor:value,categoria:category,subItem:'Aluguel',descricao:'Aluguel',status:'Pago',tipoPessoa:'PF',...other});
const data=[row('2026-01-02',100),row('2026-02-02',150),row('2026-01-03',200,'SAÚDE',{descricao:'Saúde',subItem:'Plano'}),row('2026-02-03',100,'SAÚDE',{descricao:'Saúde',subItem:'Plano'}),row('2026-01-04',1000,'EMPRESA',{tipo:'Receita',descricao:'Cliente',status:'Recebido'}),row('2026-02-04',1000,'EMPRESA',{tipo:'Receita',descricao:'Cliente',status:'Recebido'}),row('2026-02-05',30,'EMPRESA',{dataPg:'',status:'Pendente',descricao:'Pendente',tipoPessoa:'PJ'}),row('2026-01-06',5,'EXTRA',{descricao:'Uma vez'}),row('2026-01-06',7,'EXTRA',{descricao:'Uma vez'})];
const original=JSON.stringify(data),m=M.model(data,f,'2026-11-13');assert.equal(m.total,56200);assert.equal(m.monthly.length,12);assert.equal(m.monthly[0].expenses,31200);assert.equal(m.monthly[1].expenses,25000);assert.equal(m.meanMonths,2);assert.equal(m.growth[0].label,'MORADIA');assert.equal(m.growth[0].change,50);assert.equal(m.decrease[0].label,'EXTRA');assert.equal(m.monthly[0].categories.find(c=>c.label==='MORADIA').percent,10);assert.equal(m.monthly[11].categories[0].percent,null);assert.equal(m.commitments.length,2);assert.equal(m.recurringTotal,25000);assert(!m.commitments.some(c=>c.label==='Uma vez'));
const jan=M.model(data,{...f,from:'2026-01-01',to:'2026-01-31'},'2026-11-13');assert.equal(jan.weekly.reduce((n,w)=>n+w.days,0),31);assert.equal(jan.growth.length,0);assert.equal(jan.decrease.length,0);assert.equal(jan.monthly[11].expenses,0);
const cross=M.model(data,{...f,auto:{rubric:'MORADIA'}},'2026-11-13');assert.equal(cross.total,25000);assert.equal(cross.categories.length,1);assert.equal(cross.monthly[0].categories[0].percent,10); // renda de referência conservada
const point=M.model(data,{...f,auto:{rubric:'MORADIA',month:'2026-02'}},'2026-11-13');assert.equal(point.total,15000);assert.equal(point.active.length,1);assert.equal(point.monthly[1].categories[0].percent,15);
assert.equal(M.model(data,{...f,auto:{weekday:0}},'2026-11-13').expenses.length,1);
assert.equal(M.model(data,{...f,auto:{commitments:[m.commitments[0].key]}},'2026-11-13').categories.length,1);
assert.equal(M.model(data,{...f,basis:'previsto',person:'PJ',status:'Pendente',type:'Despesa',search:'pendente',rubric:'EMPRESA',subItem:'Aluguel',min:30,max:30},'2026-11-13').total,3000);
assert.equal(M.model(data,{...f,person:'PJ'},'2026-11-13').total,0);
assert.equal(M.model([row('2026-11-09',50)],f,'2026-11-13').monthly[10].expenses,5000);
const shifted=row('2026-01-01',10,'MORADIA',{dataPg:'2026-11-01'});assert.equal(M.model([shifted],f,'2026-11-13').monthly[10].expenses,1000);assert.equal(M.model([shifted],{...f,dateMode:'vencimento'},'2026-11-13').monthly[0].expenses,1000);
assert.equal(M.model([row('2026-02-30',10)],f,'2026-11-13').invalidDates,1);assert.equal(M.model([row('2026-01-01',NaN)],f,'2026-11-13').total,0);
assert.throws(()=>M.model([],{...f,from:'2026-02-30'},'2026-11-13'));assert.throws(()=>M.model([],{...f,to:'2027-01-01'},'2026-11-13'));
assert.equal(M.model([],{...f,from:'2026-12-01',to:'2026-12-31'},'2026-11-13').weekly.reduce((n,w)=>n+w.days,0),0);
assert.equal(M.model([],{...f,year:2024,from:'2024-02-01',to:'2024-02-29'},'2026-11-13').weekly.reduce((n,w)=>n+w.days,0),29);
assert.equal(M.model([row('2026-11-20',20)],f,'2026-11-13').weekly.reduce((n,w)=>n+w.total,0),0);
assert.equal(M.model([row('2026-11-20',20)],{...f,basis:'previsto'},'2026-11-13').weekly.reduce((n,w)=>n+w.total,0),2000);
assert.equal(m.referenceRevenue,200000);assert.equal(cross.referenceRevenue,200000);
assert.equal(JSON.stringify(data),original);console.log('PASS Visão Geral: centavos, 12 meses, janeiro/novembro, DT PG/vencimento, filtros combinados, autofiltros, percentuais N/D, ranking, semana sem futuro realizado, recorrência e imutabilidade.');


const autumn=[row('2026-08-02',80),row('2026-09-02',100),row('2026-10-02',0),row('2026-11-02',90),row('2026-12-02',120),row('2026-09-03',500,'SALÁRIO',{tipo:'Receita',status:'Recebido'})];
const trend=(records,opts={})=>M.model(records,{...f,from:'2026-09-01',...opts},'2026-12-15').categoryEvolution[0].values;
const [sep,oct,nov,dec]=trend(autumn);
assert.equal(sep.share,20);assert.equal(sep.change,25);assert.equal(oct.amount,0);assert.equal(oct.change,-100);
assert.equal(nov.change,null);assert.equal(dec.share,null);assert.equal(dec.amount,12000);assert.ok(dec.partial);
const gap=trend(autumn.filter(t=>t.valor!==0));assert.equal(gap[1].amount,null);assert.equal(gap[2].previous,null);
assert.equal(trend([row('2025-12-01',40),row('2026-01-02',60)],{from:f.from})[0].change,50);
ctx.window.PFMonthSelection={count:()=>3,contains:(_,key)=>!key.startsWith('2026-10')};
const skipped=trend(autumn);assert.ok(skipped[1].breakBefore);assert.equal(skipped[1].previous,0);

// E07.04: o retorno mantém o destino e as marcas continuam visíveis sem fundos.
for(const [view,expected] of [['overview','[data-go-overview]'],['evolutions','[data-go-legacy]']]){
 const state={view,detailSection:'weekly',back:{},render(){assert.equal(state.view,'hub')},
  root:{querySelector(selector){return {focus(){state.focus=selector}}}}};
 vm.runInNewContext(code.slice(code.indexOf('back.onclick='),code.indexOf("document.addEventListener('click'",code.indexOf('back.onclick=')))+'back.onclick()',state);
 assert.equal(state.focus,expected);assert.equal(state.detailSection,'');
}
const marks=[{style:{backgroundColor:'rgb(0, 215, 232)'}},{style:{background:'#F277CD'}}];
vm.runInNewContext(code.slice(code.indexOf("copy.querySelectorAll('.pfgo-legend"),code.indexOf("copy.querySelectorAll('button')")),{copy:{querySelectorAll(selector){
 for(const name of ['pfgo-legend','pfge-legend','pfgo-comparison-legend'])assert(selector.includes('.'+name+' i'));
 return marks;
}}});
assert.deepEqual(marks.map(m=>m.style.borderColor),['rgb(0, 215, 232)','#F277CD']);
