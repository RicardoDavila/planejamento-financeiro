const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),crypto=require('node:crypto');
const root=process.argv[2]||path.resolve(__dirname,'..');
function extract(source,name){const start=source.indexOf('        function '+name+'(');assert(start>=0,name);const end=/^        \}\r?$/m.exec(source.slice(start));assert(end,name);return source.slice(start,start+end.index+end[0].length);}
function environment(relative){
 const source=fs.readFileSync(path.join(root,relative),'utf8');
 const map=new Map(),alerts=[];
 const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v))};
 const context=vm.createContext({console,crypto,window:{pfdAssert:()=>{}},localStorage:storage,pfdLocal:storage,alert:m=>alerts.push(m),obterDataLocalISO:()=> '2026-11-07',getChaveStorageAtual:()=> 'mensal',agendarSincronizacaoNuvem:()=>{},popularSelectsDinamicos:()=>{},renderTable:()=>{},obterLixeira:()=>[],obterHistorico:()=>[],XLSX:{utils:{sheet_to_json:rows=>rows}}});
 const names=['importFromExcel','gerarIdTexto','pfLerCatalogoReferencias','pfGuardarCatalogoReferencias','obterTabelasReferencia','pfLerLinhasExcel','corrigirOrtografiaLancamento','corrigirSubItemLancamento','corrigirRubricaLancamento','corrigirCamposLancamento','normalizarTransacoes','atualizarStatusDespesasAutomaticamente','validarBackup','executarRestauracaoBackup','salvarLocalStorage','getRubricasCadastradas','getSubItensCadastrados','montarBackupCompleto','coletarPacoteNuvem','aplicarPacoteNuvem'];
 vm.runInContext(`let transacoes=[];let DATA_ABERTURA_PROJETO='2026-01-01';const CHAVE_DATA_ABERTURA='abertura',CHAVE_BANCO_MESTRE='mestre',CHAVE_ULTIMA_ALTERACAO_LOCAL='alteracao',CHAVE_LIXEIRA='lixeira',CHAVE_HISTORICO='historico';${names.map(n=>extract(source,n)).join('\n')}`,context);
 return {context,map,alerts,run:code=>JSON.parse(JSON.stringify(vm.runInContext(code,context)))};
}
const schema=[['tipos','idTipo','tipo','ID_Tipo','Tipo'],['rubricas','idRubrica','categoria','ID_Rubrica','Rubrica'],['subItens','idSubItem','subItem','ID_SubItem','SubItem'],['descricoes','idDescricao','descricao','ID_Descricao','Descricao'],['status','idStatus','status','ID_Status','Status']];
function check(data){for(const [key,id,name,idcol,namecol] of schema){const table=data.tabelas[key],map=new Map(table.map(r=>[r[idcol],r[namecol]]));assert.equal(map.size,table.length);for(const t of data.transacoes)assert.equal(map.get(t[id]),t[name]);}}
for(const relative of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const a=environment(relative);
 const excel=environment(relative),ctx=excel.context;
 const original={id:70,valor:25,categoria:'Investimento',subItem:'Supermercado',descricao:'Internete',tipo:'Despesa'};
 ctx.original=original;
 excel.run('transacoes=normalizarTransacoes([original])');
 const before=excel.run('transacoes');
 for(const key of ['categoria','subItem','descricao'])assert.equal(before[0][key],original[key]);
 let backups=0,saves=0;
 ctx.baixarBackupJSON=()=>backups++;ctx.salvarLocalStorage=()=>saves++;
 ctx.console={error(){}};
 ctx.FileReader=class{readAsArrayBuffer(){this.onload({target:{result:new ArrayBuffer(0)}})}};
 const load=rows=>{
  ctx.XLSX.read=()=>({SheetNames:['Lancamentos_DB'],Sheets:{Lancamentos_DB:rows}});
  ctx.importFromExcel({target:{files:[{}],value:'arquivo'}});
 };
 for(const row of [{ID_Item:70,Valor:''},{ID_Item:71,Valor:'incorreto'},{ID_Item:0,Valor:1}]){
  load([{ID_Item:72,Valor:4},row]);assert.deepEqual(excel.run('transacoes'),before);
 }
 assert.equal(backups,0);assert.equal(saves,0);
 load([{ID_Item:71,Valor:0},{ID_Item:72,Valor:' '},{ID_Item:73,Valor:'12,34',Rubrica:'Educação'}]);
 assert.equal(backups,1);assert.equal(saves,1);
 assert.deepEqual(excel.run('transacoes.map(t=>t.valor)'),[25,0,null,12.34]);
 assert.equal(excel.run('transacoes[3].categoria'),'Educação');
 assert.equal(excel.run('transacoes[0].subItem'),'Supermercado');
 assert(extract(fs.readFileSync(path.join(root,relative),'utf8'),'exportToExcel').includes("Valor: t.valor ?? ''"));
 const fixture={sistema:'Planejamento Financeiro',transacoes:[{id:1234567890123,tipo:'Receita',categoria:'EMPRESA',subItem:'Receita',descricao:'Cadastro de teste',valor:12.34,vencimento:'2026-12-20',dataPg:'',status:'Não Recebido',observacao:'Observação preservada',tipoPessoa:'PJ',tipoPessoaManual:true,recorrente:true}],tabelas:{rubricas:[{ID_Rubrica:'RUB-999',Rubrica:'Cadastro sem movimento'}]},rubricas_ocultas:['EMPRESA'],subitens_ocultos:[],rubricas_extras:[],subitens_extras:[]};
 a.context.input=fixture;vm.runInContext('executarRestauracaoBackup(input)',a.context);
 assert(a.alerts.at(-1).includes('Banco restaurado com sucesso'));
 const normalized=a.run('transacoes');
 for(const [key,val] of Object.entries(fixture.transacoes[0]))assert.deepEqual(normalized[0][key],val);
 const saved=a.run('montarBackupCompleto()');check(saved);
 assert(saved.tabelas.rubricas.some(r=>r.Rubrica==='EMPRESA'));
 assert(saved.tabelas.rubricas.some(r=>r.Rubrica==='Cadastro sem movimento'));
 assert.deepEqual(a.run('normalizarTransacoes(transacoes)'),normalized);
 // Muitos nomes, inclusive caixa distinta, não podem compartilhar um ID.
 a.context.labels=Array.from({length:2000},(_,i)=>'Cadastro de teste '+i).concat(['Gás','GÁS','𐀀']);
 const ids=a.run("labels.map(s=>gerarIdTexto('DSC',s))");assert.equal(new Set(ids).size,ids.length);
 const payload=a.run('coletarPacoteNuvem()');assert.equal(payload.versao_referencias,3);
 const b=environment(relative);b.context.payload=payload;vm.runInContext('aplicarPacoteNuvem(payload)',b.context);
 const restored=b.run('montarBackupCompleto()');check(restored);
 assert.deepEqual(restored.transacoes,normalized);
 assert(restored.tabelas.rubricas.some(r=>r.Rubrica==='Cadastro sem movimento'));
 assert.deepEqual(restored.rubricas_ocultas,['EMPRESA']);
 const legacy={...payload};delete legacy.tabelas_referencia;delete legacy.versao_referencias;
 b.context.payload=legacy;vm.runInContext('aplicarPacoteNuvem(payload)',b.context);assert.deepEqual(b.run('transacoes'),normalized);
 const wb={Sheets:{Lancamentos_DB:[{ID_Item:1,ID_Tipo:'TIP-937',ID_Descricao:'DSC-1'}],Tabela_Tipos:[{ID_Tipo:'TIP-937',Tipo:'Receita'}],Tabela_Descricoes:[{ID_Descricao:'DSC-1',Descricao:'Nome de teste'}]}};
 b.context.wb=wb;assert.equal(b.run("pfLerLinhasExcel(wb,'Lancamentos_DB')")[0].Descricao,'Nome de teste');
 wb.Sheets.Lancamentos_DB.push({...wb.Sheets.Lancamentos_DB[0]});assert.throws(()=>b.run("pfLerLinhasExcel(wb,'Lancamentos_DB')"),/duplicado/);
 wb.Sheets.Lancamentos_DB.pop();wb.Sheets.Tabela_Descricoes.push({ID_Descricao:'DSC-1',Descricao:'Outro nome'});assert.throws(()=>b.run("pfLerLinhasExcel(wb,'Lancamentos_DB')"),/ambígua/);
 console.log('PASS: '+relative+' referências, backup, pacote de sincronização e rejeição de ambiguidades.');
}

for(const relative of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const {context:c,run,alerts}=environment(relative);
 vm.runInContext(extract(fs.readFileSync(path.join(root,relative),'utf8'),'exportToExcel'),c);
 let rows;
 Object.assign(c.XLSX.utils,{book_new:()=>({}),json_to_sheet:x=>x,book_append_sheet:(wb,s,n)=>{if(n==='Lancamentos_DB')rows=s}});
 c.XLSX.writeFile=()=>{};
 c.XLSX.read=()=>({SheetNames:['Lancamentos_DB'],Sheets:{Lancamentos_DB:rows}});
 c.FileReader=class{readAsArrayBuffer(){this.onload({target:{result:new ArrayBuffer(0)}})}};
 c.baixarBackupJSON=c.salvarLocalStorage=()=>{};
 c.seed=['conta','contaBancaria','bankAccount'].map((key,i)=>({id:i+1,tipo:'Despesa',valor:10.25,categoria:'Casa',subItem:'Água',descricao:'Exemplo',tipoPessoa:i?'PJ':'PF',[key]:i===1?{nome:'Banco B'}:'Banco A'}));
 run('transacoes=normalizarTransacoes(seed);exportToExcel();true');
 const load=()=>{run('importFromExcel({target:{files:[{}]}});true');assert.match(alerts.at(-1),/concluída/)};
 run('transacoes=[]');load();
 const read=()=>run('transacoes.map(t=>[t.id,t.conta,t.tipoPessoa,t.valor])');
 const expected=[[1,'Banco A','PF',10.25],[2,'Banco B','PJ',10.25],[3,'Banco A','PJ',10.25]];
 assert.deepEqual(read(),expected);
 rows[0].Conta='Outra';rows[0].TipoPessoa='PJ';load();assert.deepEqual(read(),expected);
 for(const row of rows){delete row.Conta;delete row.TipoPessoa}
 load();assert.deepEqual(read(),expected);
}

for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 for(const failure of ['mestre','mensal','alteracao','pf_alteracao_token','render','sync','none']){
  const {context:c,run,map,alerts}=environment(file);
  run("transacoes=normalizarTransacoes([{id:10,tipo:'Despesa',categoria:'Casa',valor:15.25}])");
  const before=run('transacoes');
  for(const key of ['mestre','mensal'])map.set(key,JSON.stringify(before));
  const initial=[...map];
  let sync=0;
  c.agendarSincronizacaoNuvem=()=>{sync++;if(failure==='sync')throw Error('sync')};
  c.baixarBackupJSON=()=>{};
  c.renderTable=()=>{if(failure==='render')throw Error('render')};
  c.localStorage.removeItem=key=>{map.delete(key)};
  c.localStorage.setItem=(key,value)=>{if(key===failure)throw Error('quota');map.set(key,String(value))};
  c.FileReader=class{readAsArrayBuffer(){this.onload({target:{result:new ArrayBuffer(0)}})}};
  c.XLSX.read=()=>({SheetNames:['Lancamentos_DB'],Sheets:{Lancamentos_DB:[{ID_Item:10,Valor:22.75},{ID_Item:11,Valor:90}]}});
  c.importFromExcel({target:{files:[{}],value:'teste'}});
  if(['render','sync','none'].includes(failure)){
   assert.equal(sync,1);assert.deepEqual(run('transacoes.map(t=>t.valor)'),[22.75,90]);
   for(const key of ['mestre','mensal'])assert.deepEqual(JSON.parse(map.get(key)),run('transacoes'));
   assert.match(alerts.at(-1),failure==='sync'?/sincronização/:failure==='render'?/gravada.*recarregue/i:/concluída/);
  }else{
   assert.deepEqual([...map],initial);assert.equal(sync,0);
   assert.deepEqual(run('transacoes'),before,file+' '+failure);
   assert.doesNotMatch(alerts.at(-1),/concluída/i);
  }
 }
 console.log('PASS Excel',file);
}
