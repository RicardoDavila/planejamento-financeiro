// Exercita os componentes reais dos aplicativos, sem carregar contas ou persistência.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'..');
function element(){
 const classes=new Set();
 return {children:[],classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k)},
  setAttribute(k,v){this[k]=v},appendChild(el){this.children.push(el)},focus(){this.focused=true},
  set innerHTML(value){this.children=[];this.content=value},get innerHTML(){return this.content}};
}
(async()=>{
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
 const escapeSource=html.match(/function escaparHtml\(valor\) \{[\s\S]*?\r?\n        \}/);
 assert(escapeSource && escapeSource.index<start);
 vm.runInContext(escapeSource[0],ctx);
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
 // Executa o módulo embutido sobre as mesmas funções usadas acima.
 const moduleText=html.match(/<script id="pf-quick-tools-script">([\s\S]*?)<\/script>/)[1];
 const normalize=t=>t.replace(/\r\n/g,'\n');
 assert.equal(normalize(moduleText),normalize(fs.readFileSync(path.join(__dirname,'ferramentas_auxiliares.js'),'utf8')));
 // E08.04: contrato das duas paletas e da impressão, inclusive nas versões geradas.
 const styles=Array.from(html.matchAll(/<style id="pf-quick-tools-style">([\s\S]*?)<\/style>/g));
 assert.equal(styles.length,1,name);
 const css=normalize(styles[0][1]);
 assert.equal(css,normalize(fs.readFileSync(path.join(__dirname,'ferramentas_auxiliares.css'),'utf8')));
 assert(css.includes('body.dark-mode'));assert(css.includes('var(--dash-card,'));
 const print=css.match(/@media print\s*\{([^{}]+)\{display:none!important\}/);
 assert(print,name+' sem isolamento da impressão');
 for(const id of ['pfQuickTools','pfCopyResult','pfCopyStatus','modalCalculadora','modalCalendarioFinanceiro']){
  assert(print[1].split(',').some(selector=>selector.trim().endsWith('#'+id)),name+' '+id);
 }
 const listener={},controls={};
 function node(){
  return Object.assign(element(),{dataset:{},style:{removeProperty(){}},isConnected:true,append(...nodes){this.children.push(...nodes)},
   after(...nodes){for(const n of nodes)controls[n.id]=n},getClientRects:()=>[{}],contains:()=>false,
   addEventListener(key,fn){this[key]=fn},replaceChildren(){this.children=[]},querySelector:()=>null});
 }
 Object.assign(els.calcDisplay,{after:node().after,select(){this.selected=true}});
 Object.assign(els.modalCalculadora,{addEventListener:node().addEventListener});
 els.modalCalendarioFinanceiro.querySelector=()=>null;
 els.cal45Detail.replaceChildren=els.cal45Grid.replaceChildren=node().replaceChildren;
 els.painelGerencial=node();
 const handle=node();handle.setPointerCapture=id=>{handle.capture=id};
 const calcHandle=node();
 els.tituloCalculadora={parentElement:{parentElement:calcHandle}};
 for(const panel of [els.modalCalculadora,els.modalCalendarioFinanceiro]){
  Object.assign(panel,{dataset:{},style:{removeProperty(k){delete this[k]}},getAttribute(k){return this[k]},
   getBoundingClientRect:()=>({left:12,top:12,width:480,height:520}),
   contains(n){return n===this||this===els.modalCalculadora&&n===els.calcDisplay},
   addEventListener:node().addEventListener,querySelector:()=>handle});
 }
 const body=node();body.dataset.pfDashView='entries';
 Object.assign(document,{documentElement:{clientWidth:1100},body,createElement:node,addEventListener:(key,fn)=>listener[key]=fn});
 let refresh,copied;
 Object.assign(ctx,{matchMedia:()=>({matches:true}),innerHeight:700,protecaoAutenticada:false,addEventListener(){},MutationObserver:class{constructor(fn){refresh=fn}observe(){}},
  navigator:{clipboard:{writeText:async value=>{copied=value}}}});
 vm.runInContext(moduleText,ctx);
 const dock=body.children[0],[calendarKey,calculatorKey]=dock.children;
 dock.style={removeProperty(k){delete this[k]}};
 assert(dock.hidden);ctx.protecaoAutenticada=true;refresh();assert(!dock.hidden);
 els.painelGerencial.classList.add('pf-painel-oculto');refresh();calendarKey.onclick();
 assert(calendarKey.hidden);assert.equal(els.modalCalendarioFinanceiro['aria-hidden'],'true');
 els.painelGerencial.classList.remove('pf-painel-oculto');refresh();calendarKey.onclick();
 assert.equal(els.modalCalendarioFinanceiro['aria-hidden'],'false');
 listener.keydown({key:'Escape',target:els.modalCalendarioFinanceiro,preventDefault(){},stopImmediatePropagation(){}});refresh();assert(!dock.hidden);
 const input=node();input.value='rascunho';document.activeElement=input;
 calculatorKey.pointerdown();calculatorKey.onclick();
 for(const key of ['7','+','2','Enter'])events.keydown({key,preventDefault(){}});
 events.keydown({key:'c',ctrlKey:true});
 events.keydown({key:'5',target:input,preventDefault(){assert.fail('atalho no formulário')}});
 calendarKey.onclick();assert(!dock.hidden);assert.equal(els.modalCalendarioFinanceiro['aria-hidden'],'false');
 assert(!els.modalCalculadora.classList.contains('hidden'));
 handle.pointerdown({button:0,pointerId:8,clientX:30,clientY:30,target:{closest:()=>null},preventDefault(){}});
 handle.pointermove({pointerId:8,clientX:3000,clientY:-10});
 assert.equal(els.modalCalendarioFinanceiro.style.left,'612px');
 assert.equal(els.modalCalendarioFinanceiro.style.top,'8px');
 handle.lostpointercapture();
 const modalCal=els.modalCalendarioFinanceiro;
 modalCal.keydown({key:'ArrowRight',altKey:true,preventDefault(){}});
 assert.equal(modalCal.style.left,'32px');
 modalCal.keydown({key:'ArrowDown',altKey:true,preventDefault(){}});
 assert.equal(modalCal.style.top,'32px');
 const inputKey={target:input,key:'Enter',preventDefault(){assert.fail('Enter do formulário interceptado')}};
 events.keydown(inputKey);
 calculatorKey.onclick();assert.equal(els.calcDisplay.value,'9');
 els.modalCalendarioFinanceiro.pointerdown();
 listener.keydown({key:'Escape',target:els.modalCalendarioFinanceiro,preventDefault(){},stopImmediatePropagation(){}});
 refresh();assert.equal(els.modalCalendarioFinanceiro['aria-hidden'],'true');
 assert(!els.modalCalculadora.classList.contains('hidden'));
 await controls.pfCopyResult.onclick();assert.equal(copied,'9');assert.equal(controls.pfCopyStatus.textContent,'Resultado copiado');
 ctx.navigator.clipboard.writeText=async()=>{throw Error('bloqueado')};
 await controls.pfCopyResult.onclick();assert(els.calcDisplay.selected);assert.match(controls.pfCopyStatus.textContent,/selecionado/);
 document.activeElement=els.calcDisplay;ctx.fecharCalculadora();refresh();assert(input.focused);assert.equal(input.value,'rascunho');
 ctx.matchMedia=()=>({matches:false});
 let frame;ctx.requestAnimationFrame=fn=>{frame=fn;return 1};
 ctx.getComputedStyle=()=>({bottom:'82px'});
 dock.getBoundingClientRect=()=>({left:340,width:44,height:96});
 const foot={getBoundingClientRect:()=>({top:550})};
 document.elementsFromPoint=(x,y)=>y>=550?[{closest:()=>foot}]:[];
 refresh();frame();assert.equal(dock.style.translate,'0px -76px');
 const amount={matches:()=>true,textContent:'R$ 312,00',closest:()=>null};
 document.createRange=()=>({selectNodeContents(){},getClientRects:()=>[{left:284,right:355,top:530,bottom:544}]});
 document.elementsFromPoint=(x,y)=>y>=550?[{closest:()=>foot}]:x>284?[amount]:[];
 refresh();frame();assert.equal(dock.style.translate,'-106px -76px');
 calculatorKey.pointerdown({pointerType:'touch'});calculatorKey.onclick();assert(dock.hidden);
 for(const [calc,value] of [['digit','8'],['op','*'],['digit','5'],['equals','']]){
  const target={closest:selector=>selector==='[data-calc]'?{dataset:{calc,value}}:null};
  events.click({target,pointerType:'touch'});
 }
 assert.equal(els.calcDisplay.value,'40');
 listener.keydown({key:'Escape',target:els.calcDisplay,preventDefault(){},stopImmediatePropagation(){}});
 refresh();assert(!dock.hidden);assert(els.modalCalculadora.classList.contains('hidden'));
 calendarKey.pointerdown({pointerType:'touch'});calendarKey.onclick();
 assert(dock.hidden);assert.equal(modalCal['aria-modal'],'true');
 els.cal45Grid.children.find(el=>el.className.includes('today')).onclick();
 assert(els.cal45Detail.innerHTML.includes('Exemplo 0'));
 ctx.fecharCalendarioFinanceiro();refresh();assert(!dock.hidden);
 body.dataset.pfDashView='help';refresh();assert(dock.hidden);
 console.log('PASS',name,'calendário por vencimento, detalhes, calculadora, teclado, toque simulado, temas e CSS de impressão');
}
})().catch(error=>{console.error(error);process.exitCode=1});
