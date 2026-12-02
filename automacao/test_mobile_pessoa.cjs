const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
for(const name of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(__dirname,'..',name),'utf8'),block=id=>html.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)</script>'))[1],layout=block('pf-mobile-approved-layout');
 assert.equal((layout.match(/personSelect.id='desktop-person'/g)||[]).length,1);assert(layout.includes("stateIds=['desktop-person'"));assert(layout.includes("['filtroRubrica','desktop-person'].includes(id)?'Todas'"));
 let selected,renders=0;const events={};class Node{constructor(){this.children=[];this.value='Todas';}append(...x){this.children.push(...x);this.options=this.children;}addEventListener(k,f){events[k]=f;}closest(){return {before(){}};}}
 const c={document:{createElement:()=>new Node(),getElementById:()=>selected},el:()=>new Node(),limit:99};c.window=c;c.renderTable=()=>renders++;vm.createContext(c);if(html.includes('id="pf-person-scope-v68"'))vm.runInContext(block('pf-person-scope-v68'),c);vm.runInContext(fs.readFileSync(path.join(__dirname,'mobile_pessoa.js'),'utf8')+';globalThis.select=personSelect;',c);selected=c.select;
 assert.deepEqual(Array.from(selected.options,o=>o.textContent),['Todas','PF','PJ','Não classificado']);
 const rows=[{tipoPessoa:'PF',valor:100,date:'12'},{tipoPessoa:'PJ',valor:200,date:'12'},{valor:50,date:'12'},{tipoPessoa:'PF',valor:300,date:'11'}],old=JSON.stringify(rows);
 for(const [v,sum] of [['Todas',650],['PF',400],['PJ',200],[c.PFPersonScope.kind({}),50]]){selected.value=v;events.change();assert.equal(c.PFPersonScope.apply(rows).reduce((a,r)=>a+r.valor,0),sum);}
 selected.value='PF';assert.equal(c.PFPersonScope.apply(rows).filter(r=>r.date==='12').reduce((a,r)=>a+r.valor,0),100);selected.value='Todas';assert.equal(c.PFPersonScope.apply(rows).length,4);assert.equal(JSON.stringify(rows),old);assert.equal(renders,4);assert.equal(c.limit,30);console.log('PASS mobile person scope, combined period and immutable records: '+name);
}
