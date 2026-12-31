const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(process.argv[2]||path.join(__dirname,'..'),file),'utf8').replaceAll('\r','');
 const esc=html.match(/function escaparHtml\(valor\) \{[\s\S]*?\n        \}/)[0];
 const value='Ação "A" & <item> '+String.fromCharCode(39)+'B',encoded='Ação &quot;A&quot; &amp; &lt;item&gt; &#39;B';
 const t={id:17,descricao:value,categoria:value,observacao:value,subItem:value,tipo:value,status:value,vencimento:'2026-11-01',valor:30};
 const e=vm.createContext({t,filtradas:[t],tbody:{innerHTML:''},formatarMoeda:String,moeda:String,classe:'ok',prev:[t],formatarDataAlerta:()=>value});
 vm.runInContext(esc+html.match(/function escaparHtmlMobile\(valor\) \{[\s\S]*?\n        \}/)[0],e);
 const start=html.lastIndexOf('filtradas.forEach(t => {',html.indexOf('const badgeTipo = t.tipo'));
 const table=html.slice(start,html.indexOf('renderCartoesLancamentosMobile(filtradas);',start));
 const original=JSON.stringify(t);
 vm.runInContext(table,e);
 const row=e.tbody.innerHTML;
 assert.equal(row.split(encoded).length-1,5);
 assert(row.includes('editarLancamento(17)')&&row.includes('excluirLancamento(17)'));
 assert.equal(JSON.stringify(t),original);
 const alerts=html.slice(html.indexOf('function montarLinhasAlerta(')).split('\n        }')[0]+'\n        }';
 const results=[vm.runInContext(alerts+'; montarLinhasAlerta([t],"blue")',e),
 vm.runInContext(html.split("getElementById('tabelaPrevisao30').innerHTML=")[1].split('\n')[0],e),
 vm.runInContext(html.split('return `<div class="cal45-item">')[1].split('\n')[0].replace(/^/,'`'),e)];
 for(const [i,result] of results.entries()){
  assert(!result.includes('<item>'));assert.equal(result.split(encoded).length-1,[2,2,5][i]);
 }
 t.id=value;e.tbody.innerHTML='';vm.runInContext(table,e);
 assert(!e.tbody.innerHTML.includes('<item>'));
 const decode=s=>s.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
 for(const action of ['editarLancamento','excluirLancamento']){
  const handler=e.tbody.innerHTML.split('onclick="'+action+'(')[1].split('"')[0];
  assert.equal(JSON.parse(decode(handler.slice(0,-1))),value);
 }
 console.log('PASS exibição',file);
}