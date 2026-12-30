const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(__dirname+'/'+name+'.js','utf8');
const env=vm.createContext({window:{},console});
for(const file of ['meses_multiplos','analise_financeira_core','dashboard_revisao','dashboard_pessoal','graficos_percentuais'])vm.runInContext(read(file),env);
env.document={addEventListener(){}};
env.setInterval=()=>{};
vm.runInContext(read('relatorios_pessoais'),env);
const {PFAnalysisMath:C,PFPersonalMath:D,PFPersonalReports:R}=env.window;
const today='2026-12-30',plan=C.defaultPlan();
plan.openings=[{id:'abertura',date:'2026-12-01',balance:250000,account:'Todas',person:'Todas'}];
const rows=[
 [2,'Receita',5800],[3,'Despesa',1300],[6,'Despesa',238],[8,'Investimentos',500],
 [10,'Despesa',168],[12,'Receita',960],[14,'Despesa',220],[17,'Despesa',320],
 [19,'Receita',430,true],[21,'Despesa',175],[23,'Investimentos',250],[26,'Despesa',190],
 [29,'Receita',350],[30,'Despesa',135,true],[31,'Despesa',230,true]
].map(([day,tipo,valor,open],i)=>{
 const date='2026-12-'+String(day).padStart(2,'0');
 return {id:i+1,tipo,valor,vencimento:date,dataPg:open?'':date,status:open?'Pendente':tipo==='Receita'?'Recebido':'Pago',tipoPessoa:'PF',conta:'Conta exemplo',categoria:tipo,descricao:'Exemplo '+(i+1)};
});
const original=JSON.stringify({rows,plan});
const source=read('analise_financeira');
Object.assign(env,{C,plan,colors:['#00D7E8'],mobile:()=>false,today:()=>today,cash:v=>(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),esc:String,fmtDate:String,head:()=>'',hit:()=>'',flowType:'linhas',forecastView:()=>'',detail:()=>''});
for(const name of ['plot','cashDisplay','cashOpeningRecord','cashCards','cashSection']){
 const start=source.indexOf('function '+name+'(');
 assert(start>=0);
 vm.runInContext(source.slice(start,source.indexOf('\nfunction ',start+1)).replace(/\nlet flowType=[\s\S]*$/,''),env);
}
for(const granularity of ['daily','weekly','monthly']){
 const f=env.filter={from:'2026-12-01',to:'2026-12-31',person:'Todas',account:'Todas',type:'',basis:'realizado',dateMode:'efetiva',auto:{},excludeTransfers:true,granularity};
 const model=C.model(rows,f,plan,today),dash=D.model(rows,f,today);
 const expected=[711000,261100,75000,374900];
 assert.deepEqual([dash.r,dash.d,dash.inv,dash.result],expected);
 const keys=['income','expense','investment','result'];
 assert.deepEqual(keys.map(k=>model.current[k]),expected);
 const flow=env.cashDisplay(model).flow.filter(g=>g.observed);
 assert.deepEqual(keys.map(k=>flow.reduce((n,g)=>n+g[k],0)),expected);
 assert.equal(flow.at(-1).cash,624900);
 const points=[];
 const draw=env.plot;
 env.plot=(series,...args)=>{points.push(...series);return draw(series,...args)};
 const html=env.cashSection(model);env.plot=draw;
 assert.deepEqual(points.slice(0,2).map(s=>s.values.reduce((n,p)=>n+(p.value??0),0)),[711000,336100]);
 const table=html.split('<tbody>')[1].split('</tbody>')[0];
 const lines=table.split('<tr>').slice(1);
 assert.equal(lines.length,flow.length);
 lines.forEach((line,i)=>{
  const g=flow[i];
  assert.deepEqual([...line.matchAll(/<td>(.*?)<\/td>/g)].map(m=>m[1]),[g.cash-g.result,g.income,g.expense,g.investment,g.result,g.cash].map(env.cash));
 });
 for(const value of [250000,711000,336100,374900,624900])assert(html.split('<table>')[0].includes(env.cash(value)));
 for(const page of ['dashboard','analysis']){
  const ctx={page,owner:'demo',today,rows,filter:f,plan,source:'Dados fictícios',date:C.day,isPaid:C.paid,calculate:(r,filter,p)=>C.model(r,filter,p,today)};
  const opt={kind:'cash',from:f.from,to:f.to,accounts:[],type:'',status:'all',graphs:true,details:true,comments:false,granularity};
  const q=R.cashSnapshot(ctx,opt),v=C.totals(q.real);
  assert.deepEqual(keys.map(k=>v[k]),expected);
  assert.equal(q.m.opening+v.result,624900);
  const paper=R.renderDocument(ctx,opt);
  for(const value of [...expected,624900])assert(paper.includes(env.cash(value).slice(3)),value);
  if(process.argv[2]&&page==='analysis'&&granularity==='weekly')fs.writeFileSync(process.argv[2],'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>'+R.printStyles()+'</style><body>'+paper+'</body></html>',{flag:'wx'});
 }
}
assert.equal(JSON.stringify({rows,plan}),original);
console.log('PASS 16-H: Dashboard, análise, gráfico, tabela e relatório nos três agrupamentos.');
vm.runInContext(read('previsao_financeira'),env);
for(const width of [390,1160]){
 env.window.innerWidth=width;
 const preview=env.window.PFCashForecast.render({page:'analysis',owner:'demo',signature:'16h',anchor:today,today,scope:rows,canBalance:true,opening:624900,isPaid:C.paid,effective:C.day});
 assert(preview.includes(width===390?'viewBox="0 0 312 220"':'viewBox="-60 0 1160 300"'));
 assert(preview.includes('class="pf-forecast-table" tabindex="0" role="region"'));
 assert(preview.includes('data-forecast-days="90"'));
}
