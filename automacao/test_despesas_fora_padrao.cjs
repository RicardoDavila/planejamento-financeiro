const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ctx=vm.createContext({window:{},console});
vm.runInContext(fs.readFileSync(path.join(__dirname,'analise_financeira_core.js'),'utf8'),ctx);
const C=ctx.window.PFAnalysisMath,plain=o=>JSON.parse(JSON.stringify(o));
let id=0,checks=0;
const row=(date,value,extra={})=>({id:++id,tipo:'Despesa',categoria:'Casa',subItem:'Energia',descricao:'Luz',conta:'A',tipoPessoa:'PF',vencimento:date,dataPg:date,status:'Pago',valor:value,...extra});
const prior=values=>values.map((v,i)=>row('2026-'+String(i+1).padStart(2,'0')+'-05',v));
function detect(scope,extra={}){return C.expensePatterns({scope,rows:scope.filter(t=>C.day(t)>='2026-07-01'&&C.day(t)<='2026-07-31'),from:'2026-07-01',to:'2026-07-31',today:'2026-08-01',...extra});}
function test(name,fn){fn();checks++;console.log('OK',name);}
test('baseline estável, MAD zero, diferença e percentual simultâneos',()=>{
 const rows=[...prior([100,100,100,100,100,100]),row('2026-07-05',300)],snapshot=JSON.stringify(rows),d=detect(rows);
 assert.equal(d.monthly.length,1);assert.equal(d.individual.length,1);assert.equal(d.monthly[0].median,10000);assert.equal(d.monthly[0].mad,0);assert.equal(d.monthly[0].percent,200);assert.equal(d.monthly[0].confidence,'moderate');assert.equal(d.monthly[0].recurrence,'observed');assert.equal(JSON.stringify(rows),snapshot);
 assert.equal(detect(rows,{parameters:{minDifference:20001}}).monthly.length,0);assert.equal(detect(rows,{parameters:{minPercent:201}}).monthly.length,0);
});
test('mediana, média, MAD e limiar robusto calculados independentemente',()=>{
 const rows=[...prior([80,90,100,110,120,130]),row('2026-07-05',300)],d=detect(rows),a=d.monthly[0];
 assert.equal(a.median,10500);assert.equal(a.mean,10500);assert.equal(a.mad,1500);assert.ok(Math.abs(a.score-.67448975*19500/1500)<1e-10);assert.equal(detect(rows,{parameters:{zLimit:10}}).monthly.length,0);
});
test('meses ausentes não viram zero; amostra mínima e intervalo anterior',()=>{
 const rows=[row('2026-01-05',100),row('2026-04-05',100),row('2026-07-05',400),row('2026-08-05',9000)],d=detect(rows);
 assert.equal(d.monthly.length,0);assert.equal(d.insufficient[0].months,2);assert.equal(d.insufficientItems,1);
 assert.equal(detect([...rows,row('2026-05-05',100)]).monthly[0].months,3);
});
test('mediana zero sem divisão por zero e sem variação inventada',()=>{
 const d=detect([...prior([0,0,0]),row('2026-07-05',100)]);assert.equal(d.monthly[0].percent,null);assert.equal(d.monthly[0].score,null);assert.ok(!/NaN|Infinity/.test(JSON.stringify(d)));
});
test('valores ausentes, negativos, futuros e datas inválidas excluídos somente do detector',()=>{
 const rows=[...prior([100,100,100]),row('2026-07-05',null),row('2026-07-05',''),row('2026-07-05',-20),row('2026-07-30',300),row('2026-02-30',300)],snapshot=JSON.stringify(rows);
 const d=detect(rows,{rows:rows.slice(3),today:'2026-07-20'});assert.equal(d.currentCount,0);assert.equal(d.excluded.invalid,3);assert.equal(d.excluded.negative,1);assert.equal(d.excluded.future,1);assert.equal(JSON.stringify(rows),snapshot);
});
test('recorte parcial não extrapola, previsão declarada e só pagos no histórico',()=>{
 const rows=[...prior([100,100,100,100,100,100]),row('2026-07-10',300,{dataPg:'',status:'Pendente'})];
 assert.equal(detect(rows,{rows:[rows.at(-1)]}).monthly.length,0);
 const d=detect(rows,{rows:[rows.at(-1)],effective:t=>C.paid(t)?C.day(t):t.vencimento,includePending:true,today:'2026-07-15'});assert.equal(d.basis,'forecast');assert.equal(d.monthly[0].value,30000);assert.equal(d.monthly[0].confidence,'low');assert.equal(d.monthly[0].partial,true);
});
test('recorrência explícita, observada e limites de critérios',()=>{
 const d=detect([...prior([100,100,100]),row('2026-07-05',300,{recorrente:true})]);assert.equal(d.monthly[0].recurrence,'observed');
 for(const parameters of [{minMonths:2},{minMonths:3.5},{zLimit:0},{minPercent:-1},{duplicateDays:15},{minDifference:NaN}])assert.throws(()=>detect([],{parameters}));
 assert.throws(()=>detect([],{from:'bad'}));
});
test('sazonalidade exige mesmo mês dos dois anos anteriores e mês completo',()=>{
 const rows=[...prior([100,100,100,100,100,100]),row('2024-07-05',300),row('2025-07-05',300),row('2026-07-05',300)];
 const d=detect(rows);assert.equal(d.monthly.length,0);assert.equal(d.individual.length,0);assert.ok(d.seasonal.length>=1);
 assert.equal(detect(rows.filter(t=>t.vencimento!=='2024-07-05')).monthly.length,1);
 assert.equal(detect(rows,{from:'2026-07-02'}).monthly.length,1);
});
test('duplicidade normalizada, janela ajustável e isolamento conta/pessoa/subitem',()=>{
 const a=row('2026-07-01',123,{descricao:' ÁGUA   Casa '}),b=row('2026-06-30',123,{descricao:'agua casa'}),rows=[a,b,row('2026-07-01',123,{descricao:'agua casa',conta:'B'}),row('2026-07-01',123,{descricao:'agua casa',tipoPessoa:'PJ'}),row('2026-07-01',123,{descricao:'agua casa',subItem:'Outra'})];
 assert.equal(detect(rows).duplicates.length,1);assert.equal(detect(rows,{parameters:{duplicateDays:0}}).duplicates.length,0);assert.equal(detect(rows).duplicates[0].days,1);
 assert.equal(detect([row('2026-07-01',0),row('2026-07-01',0)]).duplicates.length,0);
});
test('limite de pares evita explosão combinatória; entrada congelada não é modificada',()=>{
 const rows=Array.from({length:40},()=>Object.freeze(row('2026-07-01',100)));Object.freeze(rows);const d=detect(rows);assert.equal(d.duplicates.length,100);assert.equal(d.limited,true);
});
test('cada página fornece seus próprios critérios de pagamento e data',()=>{
 const rows=[...prior([100,100,100]),row('2026-07-05',300,{dataPg:'',status:'Pagamento'})];
 assert.equal(detect(rows,{isPaid:()=>false}).currentCount,0);assert.equal(detect(rows).currentCount,1);
 const moved=row('2026-06-30',300,{dataPg:'2026-07-05'});assert.equal(detect([...prior([100,100,100]),moved]).monthly[0].value,30000);
 assert.equal(detect([...prior([100,100,100]),moved],{effective:t=>t.vencimento}).monthly.length,0);
});
test('escopo filtrado é autoritativo, sem acesso a dados fora dele',()=>{
 const rows=[...prior([100,100,100]),row('2026-07-05',300)],outside=row('2026-07-05',9999,{categoria:'Outra'});
 const d=detect(rows,{rows:[rows.at(-1),outside]});assert.equal(d.currentCount,1);assert.equal(d.monthly.length,1);assert.equal(d.monthly[0].rubric,'Casa');
});
vm.runInContext(fs.readFileSync(path.join(__dirname,'despesas_fora_padrao.js'),'utf8'),ctx);
test('apresentação escapa dados e falha isolada não impede o restante da página',()=>{
 const rows=[...prior([100,100,100]),row('2026-07-05',300,{categoria:'<img src=x onerror=alert(1)>',descricao:'<script>x</script>'})];
 const html=ctx.window.PFExpenseReview.render({page:'analysis',owner:'a',scope:rows,rows:[rows.at(-1)],from:'2026-07-01',to:'2026-07-31',today:'2026-08-01',isPaid:C.paid,effective:C.day});assert.ok(html.includes('&lt;img'));assert.ok(!html.includes('<img'));assert.ok(html.includes('data-pf-i18n-skip'));
 const error=ctx.window.PFExpenseReview.render({page:'analysis',owner:'a',scope:[],rows:[],from:'bad',to:'bad',today:'bad'});assert.ok(error.includes('demais indicadores'));
});
console.log(checks+' cenários IA-02 aprovados');
