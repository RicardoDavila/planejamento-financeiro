// Exercita os componentes reais dos aplicativos, sem carregar contas ou persistência.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'..');
function element(){
 const classes=new Set();
 return {children:[],classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k)},
  setAttribute(k,v){this[k]=v},appendChild(el){this.children.push(el)},focus(){this.focused=true},
  set innerHTML(value){this.children=[];this.content=value},get innerHTML(){return this.content}};
}
for(const name of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(root,name),'utf8');
 const els={},events={};
 for(const id of ['modalCalendarioFinanceiro','cal45Titulo','cal45Grid','cal45Detail','modalCalculadora','calcDisplay','calculadoraTeclado']){
  assert.equal(html.split('id="'+id+'"').length,2,name+' '+id);
  els[id]=element();
 }
 const document={getElementById:id=>els[id],createElement:element,addEventListener:(key,fn)=>events[key]=fn};
 const transacoes=Object.freeze(['Receita','Despesa','Investimentos'].map((tipo,i)=>Object.freeze({
  tipo,descricao:'Exemplo '+i,vencimento:'2026-12-15',dataPg:'2026-11-01',valor:[100,20,5][i],status:i===1?'Vencido':''
 })));
 class Clock extends Date{constructor(...args){super(...(args.length?args:[2026,11,15,12]))}}
 const ctx=vm.createContext({document,Date:Clock,transacoes,formatarMoeda:n=>'R$ '+n.toFixed(2),setTimeout:fn=>fn()});
 ctx.window=ctx;
 const start=html.indexOf('let calendarioV45Data'),end=html.indexOf('function abrirLancamentoRapido',start);
 const calc=html.indexOf('window.abrirCalculadora = function'),wrapper=html.lastIndexOf('(function()',calc),finish=html.indexOf('})();',calc);
 assert(start>=0&&end>start&&wrapper>0&&finish>calc);
 vm.runInContext(html.slice(start,end)+html.slice(wrapper,finish+5),ctx);
 ctx.abrirCalendarioFinanceiro();
 assert.equal(els.modalCalendarioFinanceiro['aria-hidden'],'false');
 assert.equal(els.cal45Grid.children.length,42);
 const day=els.cal45Grid.children.find(el=>el.className.includes('today'));
 assert(day.innerHTML.includes('3 • R$ 125.00'));
 for(const k of ['rec','des','inv','atras'])assert(day.innerHTML.includes('cal45-dot '+k));
 els.cal45Grid.children[0].onclick();assert(!els.cal45Detail.innerHTML.includes('Exemplo'));
 day.onclick();for(const t of transacoes)assert(els.cal45Detail.innerHTML.includes(t.descricao));
 ctx.calendarioV45Mes(1);assert.equal(els.cal45Titulo.textContent,'Janeiro 2027');
 ctx.calendarioV45Mes(-1);assert.equal(els.cal45Titulo.textContent,'Dezembro 2026');
 for(const [year,month,delta,days] of [[2026,0,1,28],[2024,2,-1,29]]){
  vm.runInContext('calendarioV45Data=new Date('+year+','+month+',31,12)',ctx);
  ctx.calendarioV45Mes(delta);
  assert.equal(els.cal45Titulo.textContent,'Fevereiro '+year);
  assert.equal(els.cal45Grid.children.filter(el=>!el.className.includes(' out')).length,days);
 }
 ctx.fecharCalendarioFinanceiro();assert.equal(els.modalCalendarioFinanceiro['aria-hidden'],'true');
 ctx.abrirCalculadora();assert(els.calcDisplay.focused);
 for(const key of ['1','2','+','3','Enter','Escape'])events.keydown({key,preventDefault(){}});
 assert.equal(els.calcDisplay.value,'15');assert(els.modalCalculadora.classList.contains('hidden'));
 events.keydown({key:'2',preventDefault(){assert.fail('teclado capturado após fechar')}});
 console.log('PASS',name,'calendário por vencimento, detalhes, virada do ano, calculadora e teclado');
}
