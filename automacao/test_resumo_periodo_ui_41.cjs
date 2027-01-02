const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict');
(async()=>{
for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html'])for(const mobile of [false,true]){
const html=fs.readFileSync(path.resolve(process.argv[2]||path.join(__dirname,'..'),file),'utf8'),handlers={},printed=[],status={textContent:''},preview={innerHTML:''};let owner='A',panel;
const theme=html.match(/<script id="pf-project-theme-script">([\s\S]*?)<\/script>/)[1];
const applyStyle=vm.runInNewContext('('+theme.slice(theme.indexOf('function set('),theme.indexOf('const ink=')).trim()+')',{touched:new Map()});
for(const area of ['.pfr-document header:has(~ .pfr-statement-totals)','.pfr-statement-totals','.pfr-statement','.pfr-closing-proof','.pfr-cautions','.pfr-critical','.pa-card']){
 let writes=0;
 const node={closest:selector=>selector.split(',').includes(area),style:{getPropertyValue:()=>'',setProperty:()=>writes++}};
 applyStyle(node,'color','var(--pf16-ink)');
 assert.equal(writes,area==='.pa-card'?1:0,area);
}
const wrapper=()=>({firstChild:{textContent:''},after(){},remove(){}}),elements={};
for(const k of ['kind','preset','from','to','granularity','status','graphs','details','comments','compare'])elements[k]={name:k,value:k==='kind'?'period':'',closest:()=>wrapper(),querySelector:()=>({textContent:''})};
const form={id:'pfr-form',elements,values:{kind:'period',preset:'month',from:'2026-11-01',to:'2026-11-30',granularity:'weekly',status:'all',type:'',graphs:'on',details:'on',compare:'on'}};
const doc={body:{classList:{contains:()=>mobile}},addEventListener:(k,v)=>handlers[k]=v,getElementById:k=>k==='pfr-status'?status:k==='pfr-preview'?preview:null,createElement:tag=>tag==='label'?{innerHTML:'',className:''}:{innerHTML:'',isConnected:true,closest:()=>null,querySelector:()=>form,remove(){this.isConnected=false;}}};
const env={window:{},document:doc,setInterval(){},Date,Intl,console,FormData:class{constructor(f){this.v=f.values;}*[Symbol.iterator](){yield*Object.entries(this.v);}getAll(k){return k==='accounts'?[]:[];}has(k){return Object.hasOwn(this.v,k);}}};vm.createContext(env);
for(const id of ['pf-analysis-core-script','pf-period-report-script','pf-personal-reports-script']){const code=html.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)</script>'));assert(code,file+' '+id);vm.runInContext(code[1].replace('function statementReport(ctx,opt,lists={}){','window.renderPreview=statementPreview;window.renderStatement=statementReport;function statementReport(ctx,opt,lists={}){'),env);}
const C=env.window.PFAnalysisMath,ctx={page:mobile?'analysis':'dashboard',owner:'A',today:'2026-11-30',filter:{from:'2026-11-01',to:'2026-11-30',person:'Todas',account:'Todas',auto:{}},source:'Fixture',plan:C.defaultPlan(),rows:[{id:1,tipo:'Receita',valor:100,vencimento:'2026-11-05',dataPg:'2026-10-30',status:'Recebido',categoria:'Nome do usuário',conta:'A',tipoPessoa:'PF'}]};
env.window.PFPersonalDashboard={reportContext:()=>({...ctx,page:'dashboard',owner})};env.window.PFPersonalAnalysis={reportContext:()=>({...ctx,page:'analysis',owner})};env.window.open=()=>({closed:false,document:{open(){},write:s=>printed.push(s),close(){}},focus(){},print(){},close(){this.closed=true;}});
const origin=mobile?'analysis':'dashboard',opener={dataset:{pfReports:origin},closest:()=>({after:p=>panel=p})};await handlers.click({target:{closest:s=>s==='[data-pf-reports]'?opener:null}});assert(panel.innerHTML.indexOf('data-pfr-kind="period"')>panel.innerHTML.indexOf('data-pfr-kind="cash"'));assert(panel.innerHTML.indexOf('data-pfr-kind="period"')<panel.innerHTML.indexOf('data-pfr-close'));
await handlers.click({target:{closest:s=>s==='button'?{dataset:{pfrKind:'period'},hasAttribute:()=>false}:null}});assert.equal(elements.preset.value,'month');assert.equal(elements.from.value,'2026-11-01');assert.equal(elements.to.value,'2026-11-30');assert.equal(elements.granularity.value,'weekly');
elements.preset.value='week';handlers.change({target:{name:'preset',form}});assert.equal(elements.from.value,'2026-11-30');assert.equal(elements.to.value,'2026-12-06');elements.from.value='2026-11-03';handlers.change({target:{name:'from',form}});assert.equal(elements.preset.value,'custom');
await handlers.submit({target:form,preventDefault(){}});assert(status.textContent.startsWith('Prévia gerada'));assert(preview.innerHTML.includes('100,00'));assert(preview.innerHTML.includes('pfr-kind-period'));
const print={target:{closest:s=>s==='button'?{dataset:{},hasAttribute:k=>k==='data-pfr-print'}:null}};await handlers.click(print);assert.equal(printed.length,1);assert(printed[0].includes('Resumo Financeiro por Período'));const body=printed[0].split('<body>')[1].split('</body>')[0];assert.equal(body,preview.innerHTML.split('<article class="pfr-document">')[1].split('</article>')[0]);assert(!/<input|<button|<select|<script/.test(body));
handlers.input({target:{form,name:'from'}});assert.equal(preview.innerHTML,'');await handlers.submit({target:form,preventDefault(){}});// Rev6 07.1–2: mesmo painel, mesma autorização e impressão.
assert(html.includes('data-pf-statement="1"'));
elements.kind.value='statement';elements.span={value:'quarter'};elements.part={};
await handlers.click({target:{closest:s=>s==='button'?{dataset:{pfrKind:'statement'},hasAttribute:()=>false}:null}});
assert(panel.innerHTML.includes('Balancete Semestral'));assert.equal(elements.part.value,'4');
const P=env.window.PFPeriodReport;
assert.equal(P.statementRange('quarter',2024,1).to,'2024-03-31');
assert.equal(P.statementRange('semester',2026,2).from,'2026-07-01');
assert.equal(P.statementRange('annual',2026,1).to,'2026-12-31');
assert.throws(()=>P.statementRange('semester',2026,3));
const opt={kind:'statement',span:'quarter',year:'2026',part:'1',person:'PF'};
const row=(id,tipo,valor,dataPg='',extra={})=>({id,tipo,valor,vencimento:'2026-03-31',dataPg,tipoPessoa:'PF',status:dataPg?(tipo==='Receita'?'Recebido':'Pago'):'Pendente',...extra});
const rows=[row(1,'Receita',100000,'2026-01-01',{vencimento:'2025-12-30'}),row(2,'Despesa',75000,'2026-03-31'),row(3,'Receita',20000,'2026-04-01'),row(4,'Despesa',5000),row(5,'Receita',10,'2026-01-12',{tipoPessoa:'PJ'})];
const snapshot=JSON.stringify(rows),run=(r,o={})=>P.statement({...ctx,rows:r},{...opt,...o});
const x=run(rows);assert.deepEqual([x.received,x.spent,x.receivable,x.payable,x.result,x.rate,x.projected],[10000000,7500000,2000000,500000,2500000,25,4000000]);
assert.equal(run(rows,{person:'PJ'}).result,1000);assert.equal(run(rows,{person:'Todas'}).result,2501000);
assert.equal(run(rows,{part:'2'}).received,2000000);
assert.equal(run([rows[1]]).rate,null);assert.equal(run([rows[1]]).result,-7500000);
assert.equal(run([]).closing,null);assert.equal(run([rows[0],rows[0]]).issues.length,2);
assert.equal(run([row(6,'Despesa',12,'',{status:'Pago'})]).issues.length,1);
assert.equal(run([row(7,'Despesa',11,'2026-02-01',{status:'Pendente'})]).issues.length,1);
assert.equal(run([row(8,'Despesa',8,'2026-02-01',{categoria:'Transferência'})]).spent,800);
assert.equal(run([row(9,'Despesa',8,'2026-02-01',{transferenciaInterna:true})]).spent,0);
assert.equal(run(rows,{part:'4'}).partial,true);
const plan=C.defaultPlan();plan.openings=[{account:'Todas',person:'PF',date:'2026-01-01',balance:10000}];
plan.settings=[{account:'Todas',person:'PF',coveredMonths:['2026-01','2026-02','2026-03']}];
const balance=P.statement({...ctx,plan,rows:[...rows,row(10,'Investimentos',20,'2026-01-02'),row(11,'Receita',10,'2026-01-04',{natureza:'Resgate'})]},opt);
{
 const carryPlan=C.defaultPlan();
 carryPlan.openings=[{account:'Todas',person:'PF',date:'2026-01-01',balance:100000}];
 const sample={...ctx,today:'2027-01-01',plan:carryPlan,rows:[
  row(201,'Receita',100,'2026-01-25'),row(202,'Despesa',30,'2026-02-19'),
  row(203,'Investimentos',20,'2026-12-31'),row(204,'Receita',10,'2026-12-15',{natureza:'Resgate'}),
  row(205,'Despesa',99),row(206,'Receita',777,'2026-01-05',{tipoPessoa:'PJ'}),
  row(207,'Despesa',2,'2027-01-01',{vencimento:'2027-01-01'})]};
 const annual={...opt,span:'annual',part:'1',year:'2026',person:'PF'};
 const demo={...sample,rows:[row(301,'Receita',1716835.35,'2026-01-05'),row(302,'Despesa',1352277.23,'2026-10-01',{categoria:'RETIRADA',subItem:'Pro Labore'}),row(303,'Receita',88539.40),row(304,'Investimentos',2000,'2026-12-01')]};
 const proof=env.window.renderStatement(demo,annual);
 const batch={...demo,rows:[
  row(401,'Despesa',33715.14,'2026-10-10',{descricao:'Outubro'}),
  row(402,'Receita',50000,'2026-11-01'),
  ...[1,2,3].map(id=>row(410+id,'Receita',10,'',{cliente:'Cliente '+id})),
  row(420,'Despesa',20,'',{descricao:'Conta <xyz>'})]};
 const lists={},docAnnual=env.window.renderStatement(batch,annual,lists);
 const screen=env.window.renderPreview(docAnnual,lists);
 assert(screen.includes('3 recebimentos vencidos')&&screen.includes('1 pagamento vencido'));
 assert(screen.includes('Ver ID')&&screen.includes('ID 401'));
 assert(!docAnnual.includes('<details')&&!docAnnual.includes('tabindex='));
 assert(lists.Receita.includes('Cliente 1')&&!lists.Receita.includes('Conta'));
 assert(lists.Despesa.includes('Conta &lt;xyz&gt;')&&!lists.Despesa.includes('Cliente 1'));
 const bars=[...docAnnual.matchAll(/<rect x="[^"]+" y="([^"]+)" width="[^"]+" height="([^"]+)" fill="[^"]+"><title>([^<]+)/g)];
 assert.equal(bars.length,2);assert.equal(Number(bars[0][1]),120);assert(bars[0][3].includes('33.715,14'));
 assert.equal(Number(bars[1][1])+Number(bars[1][2]),120);
 const flow=docAnnual.split('class="pfr-month-flow"')[1].split('</div>')[0];
 assert.equal((flow.match(/<table>/g)||[]).length,1);assert.equal((flow.match(/<tr>/g)||[]).length,14);
 assert(flow.includes('16.284,86')&&flow.includes('17.284,86'));
 const totals=proof.split('pfr-statement-totals')[1].split('<details')[0];
 for(const amount of ['1.716.835,35','1.352.277,23','364.558,12','21,23%','88.539,40','363.558,12','1.000,00','2.000,00'])assert(totals.includes(amount),amount);
 for(const [income,expense,label,rate] of [[0,12,'Faltou','Não aplicável'],[10,10,'Equilíbrio','0%'],[50,30,'Sobrou','40%']]){
  const data={...demo,rows:[row(310,'Despesa',expense,'2026-05-01')]};
  if(income)data.rows.push(row(311,'Receita',income,'2026-05-02'));
  const head=env.window.renderStatement(data,annual).split('pfr-statement-totals')[1].split('<details')[0];
  assert(head.includes(label)&&head.includes(rate),head);
 }
 const y=P.statement(sample,annual),m=P.statementDetails(sample,annual,y).months;
 assert.equal(m[0].opening,100000);assert.equal(m[0].closing,110000);assert.equal(m[1].closing,107000);
 for(let i=1;i<12;i++)assert.equal(m[i].opening,m[i-1].closing);
 assert.equal(m[11].closing,106000);assert.equal(y.closing,106000);assert.equal(y.confirmed,false);
 const next=P.statement(sample,{...annual,year:'2027'});
 assert.equal(next.opening,y.closing);assert.equal(next.closing,105800);
 assert.equal(P.statement(sample,{...annual,person:'PJ',year:'2027'}).opening,null);
 assert.equal(P.statement(sample,{...annual,span:'quarter',part:'2'}).opening,107000);
 assert.equal(carryPlan.openings.length,1);
}
assert.equal(balance.closing,2509000);assert.equal(balance.result,2500000);
assert.equal(JSON.stringify(rows),snapshot);
const detail=P.statementDetails({...ctx,rows},opt,x);
assert.equal(detail.months.length,3);
assert.equal(detail.months[1].known,false);
assert.equal(detail.months.at(-1).running,x.result);
assert.equal(detail.due.length,2);
assert.equal(detail.best.key,'2026-01');
assert.equal(detail.prior[0].delta,null);
for(const [span,n] of [['semester',6],['annual',12]]){
 const options={...opt,span},snapshot={...ctx,rows};
 const v=P.statementDetails(snapshot,options,P.statement(snapshot,options));
 assert.equal(v.months.length,n);assert.equal(v.months.at(-1).running,P.statement(snapshot,options).result);
 if(span==='annual'){assert.equal(v.prior.length,1);assert.equal(v.prior[0].prev.cut,'2025-11-30');}
}
const comparisonRows=[...rows,row(60,'Receita',50000,'2025-01-05',{vencimento:'2025-01-05'}),row(61,'Despesa',30000,'2025-03-05',{vencimento:'2025-03-05'})];
const comparison=P.statementDetails({...ctx,rows:comparisonRows},opt,run(comparisonRows)).prior[1];
assert.equal(comparison.delta,500000);assert.equal(comparison.percent,25);
const tagged=rows.map(t=>t.id===2?{...t,categoria:'Casa',subItem:'Internet',descricao:'Mensal <exemplo> & teste',recorrente:true,classificacaoDespesa:{version:1,behavior:'fixed',frequency:'monthly',subscription:'yes'}}:t);
const taggedSnapshot=JSON.stringify(tagged);
const split=P.statementDetails({...ctx,rows:tagged},opt,run(tagged));
assert.equal(split.dimensions.length,0);
assert.equal(split.expenses.reduce((v,g)=>v+g.paid+g.open,0),x.spent+x.payable);
ctx.rows=tagged;form.values=opt;
await handlers.submit({target:form,preventDefault(){}});
assert(preview.innerHTML.includes('25.000,00')&&preview.innerHTML.includes('40.000,00'),status.textContent);
assert(preview.innerHTML.includes('data-pfr-excel'));
const excelButton={dataset:{},hasAttribute:k=>k==='data-pfr-excel'};
const excelEvent={target:{closest:s=>s==='button'?excelButton:null}};
await handlers.click(excelEvent);assert.match(status.textContent,/Excel indisponível/);assert.equal(excelButton.disabled,false);
const cell=vm.runInContext('('+html.slice(html.indexOf('function statementCell('),html.indexOf('function statementWorkbook('))+')',env);
assert.equal(cell('R$ 25.000,00','Valor').v,25000);assert.equal(cell('-R$ 5,50','Pago').v,-5.5);
assert.equal(cell('25,00%','Variação').v,0.25);assert.equal(cell('=1+2','Origem'),'=1+2');
assert.equal(cell('R$ 2,00','ID'),'R$ 2,00');assert.equal(cell('Sem dados','Recebido'),'Sem dados');
assert.equal((preview.innerHTML.match(/<details class="pfr-statement">/g)||[]).length,8);
const cautions=preview.innerHTML.match(/<details class="pfr-cautions"><summary>([0-9]+) [^<]+<\/summary>(.*?)<\/details>/);
assert(cautions);assert.equal(Number(cautions[1]),(cautions[2].match(/<li>/g)||[]).length);
assert(preview.innerHTML.includes('class="pfr-critical" role="alert"'));
assert.equal((preview.innerHTML.match(/class="pfr-summary-block"/g)||[]).length,4);
assert(preview.innerHTML.includes('Mensal &lt;exemplo&gt; &amp; teste'));
assert(preview.innerHTML.includes('Sem dados'));assert(preview.innerHTML.includes('Origem'));
await handlers.click(print);assert.equal(printed.length,2);assert(!/<input|<button|<select|<details|<summary|<exemplo>/.test(printed[1]));
assert.equal((printed[1].match(/<section class="pfr-statement">/g)||[]).length,8);
assert(printed[1].includes(cautions[2]));assert.equal((printed[1].match(/class="pfr-summary-block"/g)||[]).length,4);assert(printed[1].includes('pfr-statement-totals'));assert(printed[1].includes('Conclusão financeira'));assert.equal(JSON.stringify(tagged),taggedSnapshot);
elements.span.value='semester';handlers.change({target:{form,name:'span'}});assert.equal(elements.part.value,'2');assert.equal(preview.innerHTML,'');
await handlers.submit({target:form,preventDefault(){}});
owner='B';await handlers.click(print);assert.equal(panel.isConnected,false);
owner='A';await handlers.click({target:{closest:s=>s==='[data-pf-reports]'?opener:null}});
await handlers.click({target:{closest:s=>s==='button'?{dataset:{pfrKind:'statement'},hasAttribute:()=>false}:null}});
await handlers.submit({target:form,preventDefault(){}});
assert(panel.isConnected&&preview.innerHTML.includes('data-pfr-excel'));
owner='B';let downloads=0;env.window.XLSX={utils:{},writeFile(){downloads++}};await handlers.click(excelEvent);assert.equal(downloads,0);assert.equal(printed.length,2);assert.equal(panel.isConnected,false);
}
console.log('PASS41 UI: new option after cash, before close; monthly default; Monday/Sunday; explicit custom dates; six embedded desktop/mobile routes; preview/print equality; no interactive markup; stale options invalidate; foreign owner blocks export.');
})().catch(e=>{console.error(e);process.exitCode=1;});
