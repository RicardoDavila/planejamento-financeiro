const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),theme=require('./paleta_projeto.js');const text=fs.readFileSync(__dirname+'/paleta_projeto.js','utf8');const code=text.slice(text.indexOf('function buttons(){'),text.indexOf('function statuses(){'));let online=true,dark=true,disabled=false;const seen={};const button={id:'pf-cloud-status',get disabled(){return disabled},textContent:'Nuvem Online',classList:{contains:c=>c==='pf-cloud-online'&&online},matches:()=>false,closest:()=>null,getAttribute:()=>null,dataset:{},querySelectorAll:()=>[]};const context={document:{body:{classList:{contains:()=>dark}},querySelectorAll:()=>[button],querySelector:()=>null},set:(n,k,v)=>seen[k]=v,mark:(n,k,v)=>n.dataset[k]=v,isActive:()=>false,fold:s=>String(s).toLowerCase(),actionKind:theme.actionKind,lightScheme:theme.lightScheme,styles:theme.styles,activeStyles:theme.activeStyles,border:(n,k)=>seen['border-color']=k};vm.createContext(context);const draw=()=>{for(const k of Object.keys(seen))delete seen[k];vm.runInContext(code+';buttons()',context);return {...seen}};
let s=draw();assert(s.color.includes('#00FF87'));assert(s['border-color'].includes('#00FF87'));assert(s['box-shadow'].includes('rgba(0,255,135,.4)'));assert.equal(button.dataset.pf16Action,'cloudOnline');online=false;for(const status of ['Local','Conectar','Sincronizando…','Falha na sincronização']){button.textContent='Nuvem '+status;s=draw();assert(!s.color.includes('#00FF87'));assert.equal(button.dataset.pf16Action,'neutral')}online=true;disabled=true;assert(!draw().color.includes('#00FF87'));disabled=false;dark=false;assert(draw().color.includes('#15803D'));console.log('Nuvem: neon somente Online ativo; falha, pendente, desconectado e desativado sem neon; claro legível.');

button.id='confirmar';button.textContent='Confirmar';disabled=false;
for(dark of [true,false]){
 const confirm=draw();assert.equal(confirm.color,'#ffffff');assert.equal(confirm['background-color'],'#172b40');
}

button.closest=selector=>selector.includes('#pfUpdateNotice');
for(const label of ['Fechar','Agora não','Atualizar agora']){
 button.textContent=label;
 for(dark of [true,false]){const style=draw();assert.equal(style.color,'#ffffff');assert.equal(style['background-color'],'#172b40');}
}

{
 const td={querySelectorAll:()=>[]},th={};
 const area={querySelector:()=>true,querySelectorAll:q=>q.startsWith('.pfr-statement th')?[th]:[td]};
 const part=text.slice(text.indexOf('function statementContrast()'),text.indexOf('function refresh(){if(running'));
 vm.runInNewContext(part+';statementContrast()', {document:{querySelector:()=>area},set:(n,k,v)=>n[k]=v});
 assert.equal(td.color,'#172b40');assert.equal(td['background-color'],'#ffffff');
 assert.equal(th.color,'#ffffff');assert.equal(th['background-color'],'#172b40');
}
