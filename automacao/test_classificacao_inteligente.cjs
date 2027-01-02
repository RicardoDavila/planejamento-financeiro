const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const code=fs.readFileSync(path.join(__dirname,'classificacao_inteligente_core.js'),'utf8'),ctx=vm.createContext({window:{}});vm.runInContext(code,ctx);const C=ctx.window.PFEntryClassifier;
let n=0,id=0;const row=(descricao,categoria='ALIMENTAÇÃO',subItem='Mercado',extra={})=>({id:++id,tipo:'Despesa',descricao,categoria,subItem,...extra});
const options={type:'Despesa',categories:['ALIMENTAÇÃO','SAÚDE','MORADIA','TRABALHO','RESERVA'],subItems:['','Mercado','Plano','Aluguel','Salário','Aporte']};
const suggest=(rows,description,extra={})=>C.suggest(rows,{...options,description,...extra});const test=(name,fn)=>{fn();n++;console.log('OK IA-04:',name);};
test('acentos, caixa, espaços e pontuação: coincidência exata e origem',()=>{
 const rows=[row('Água Icaraí!','MORADIA','Aluguel'),row('agua icarai','MORADIA','Aluguel')],before=JSON.stringify(rows),r=suggest(rows,' AGUA  ICARAI ');assert.equal(r.mode,'exact');assert.equal(r.suggestions[0].category,'MORADIA');assert.equal(r.suggestions[0].count,2);assert.equal(r.suggestions[0].sources[0].description,'Água Icaraí!');assert.equal(JSON.stringify(rows),before);
});
test('descrições semelhantes com números de mês distintos, sem inventar categorias',()=>{
 const r=suggest([row('Plano Saúde Alfa 10/2026','SAÚDE','Plano')],'Plano saude Alfa 11/2026');assert.equal(r.mode,'similar');assert.equal(r.suggestions[0].category,'SAÚDE');assert.equal(suggest([row('Plano celular')],'Plano Saúde').suggestions.length,0);
});
test('termos insuficientes, descrição desconhecida e tamanho limite',()=>{
 for(const text of ['','12/2026','pagamento de','ab','Sem descrição','x'.repeat(501)])assert.equal(suggest([row('Mercado')],text).mode,'short');
 assert.equal(suggest([row('Mercado')],'Viagem inédita').suggestions.length,0);assert.equal(suggest([row('Mercado')],'Internet residencial').mode,'none');
});
test('descrição exata tem prioridade sobre similar, sem maioria silenciosa',()=>{
 const rows=[row('Plano saude','SAÚDE','Plano'),row('Plano saude familiar','ALIMENTAÇÃO','Mercado'),row('Plano saude','ALIMENTAÇÃO','Mercado')],r=suggest(rows,'plano saúde');assert.equal(r.mode,'exact');assert.equal(r.matchedCount,2);assert.equal(r.ambiguous,true);assert.equal(r.suggestions.length,2);
});
test('tipo de lançamento isola receitas, despesas e investimentos',()=>{
 const rows=[row('Recebimento empresa','TRABALHO','Salário',{tipo:'Receita'}),row('Recebimento empresa','ALIMENTAÇÃO','Mercado'),row('Aporte reserva','RESERVA','Aporte',{tipo:'Investimentos'})];assert.equal(suggest(rows,'Recebimento empresa',{type:'Receita'}).suggestions[0].category,'TRABALHO');assert.equal(suggest(rows,'Aporte reserva',{type:'Investimentos'}).suggestions[0].category,'RESERVA');assert.equal(suggest(rows,'Aporte reserva').suggestions.length,0);
});
test('registro editado, cancelados, genéricos e descrições ausentes não viram evidência',()=>{
 const edited=row('Aluguel casa','MORADIA','Aluguel'),rows=[edited,row('Aluguel casa','MORADIA','Aluguel',{cancelado:true}),row('Aluguel casa','GERAL',''),row('', 'MORADIA','Aluguel')];assert.equal(suggest(rows,'Aluguel casa',{editId:String(edited.id)}).suggestions.length,0);
});
test('somente referências existentes e mapeamento normalizado não ambíguo',()=>{
 const rows=[row('Plano saúde','saude','plano')];assert.equal(suggest(rows,'Plano saúde').suggestions[0].category,'SAÚDE');assert.equal(suggest(rows,'Plano saúde',{categories:['saúde','saude']}).suggestions.length,1); // exact value saude is available.
 const ambiguous=suggest([row('Plano saúde','SÁUDE','Plano')],'Plano saúde',{categories:['saúde','saude']});assert.equal(ambiguous.suggestions.length,0);assert.equal(ambiguous.unavailableCount,1);
 assert.equal(suggest(rows,'Plano saúde',{categories:[]}).unavailableCount,1);assert.equal(suggest(rows,'Plano saúde',{subItems:['Aluguel']}).unavailableCount,1);
});
test('pares observados, até três alternativas e três descrições de origem',()=>{
 const rows=[row('Mercado bairro','ALIMENTAÇÃO','Mercado'),row('Mercado bairro','SAÚDE','Plano'),row('Mercado bairro','MORADIA','Aluguel'),row('Mercado bairro','RESERVA','Aporte')],r=suggest(rows,'Mercado bairro');assert.equal(r.pairCount,4);assert.equal(r.omittedPairs,1);assert.equal(r.suggestions.length,3);assert.equal(r.ambiguous,true);
 const repeated=[row('Luz casa 01','MORADIA','Aluguel'),row('Luz casa 02','MORADIA','Aluguel'),row('Luz casa 03','MORADIA','Aluguel'),row('Luz casa 04','MORADIA','Aluguel')];assert.equal(suggest(repeated,'Luz casa 05').suggestions[0].sources.length,3);
});
test('evidência sem valores, observações ou mutações, inclusive entrada congelada',()=>{
 const r=Object.freeze(row('Mercado bairro','ALIMENTAÇÃO','Mercado',{valor:9999,observacao:'Privado'})),rows=Object.freeze([r]);const out=suggest(rows,'Mercado bairro');assert.ok(!JSON.stringify(out).includes('Privado'));assert.ok(!JSON.stringify(out).includes('9999'));assert.equal(rows[0],r);
});
console.log(n+' cenários do classificador aprovados');

{
 const old=['IPTU Escritório Pai','Parcelamento IPTU Escritório Pai 1','Parcelamento IPTU Escritório Pai 2','Condomínio Escritório Pai','Condomínio do Escritório','IPTU do Escritório','Luz Escritório'];
 const base=old.map((name,i)=>row(name,i<4?'DESPESAS FAMÍLIA PAI':'EMPRESA',i===6?'Luz':i===3||i===4?'Condomínio':'IPTU',{vencimento:'2026-12-31',dataPg:'2027-01-06'}));
 const untouched=row('Luz Escritório Pai','DESPESAS FAMÍLIA PAI','Luz',{vencimento:'2026-11-01'});
 base.push(untouched);
 const due='2027-01-01',type='Despesa',snapshot=JSON.stringify(base);
 assert(C.officeEnabled(base));
 assert.equal(C.officeHistory(base,'2026-12-31',type,''),base);
 assert.equal(C.officeHistory(base,due,type,'1'),base);
 assert.equal(C.officeHistory(base,due,type,'').length,1);
 assert.equal(C.officeHistory(base,due,type,'')[0],untouched);
 for(const description of ['IPTU Escritório','Parcelamento IPTU Escritório I','Parcelamento IPTU Escritório II','Condomínio Escritório']){
  assert.equal(C.officeRule(description,due,type,'').category,'EMPRESA');
  assert.equal(C.officeRule(description,'2026-12-31',type,''),null);
  assert.equal(C.officeRule(description,due,'Receita',''),null);
 }
 const params={description:'iptu',type,due,editId:''};
 assert.equal(C.officeOptions(base,params).suggestions.length,3);
 assert.deepEqual(C.officeOptions(base,params),C.officeOptions(base,params));
 const installment=row('Parcelamento IPTU Escritório II','EMPRESA','IPTU',{vencimento:'2027-03-01'});
 assert.equal(C.officeReview([...base,installment],due,'IPTU Escritório',type,'')[0],installment);
 assert.equal(JSON.stringify(base),snapshot);
}
