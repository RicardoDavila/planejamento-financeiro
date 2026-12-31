const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
(async()=>{
for(const file of ['index.html','distribuicao/app.html','teste-gemini/app.html']){
 const html=fs.readFileSync(path.join(process.argv[2]||path.join(__dirname,'..'),file),'utf8').replaceAll('\r','');
 const secret='dado-ficticio-privado';
 const fn=html.match(/function resumirErroSupabase\(e\) \{[\s\S]*?\n        \}/)[0];
 const summarize=vm.runInNewContext('('+fn+')');
 for(const status of [401,403,429,500]){
  const message=summarize({message:secret,details:secret,code:secret,hint:secret,status});
  assert(message.length>15&&!message.includes(secret));
 }
 assert.match(summarize({message:'Failed to fetch '+secret}),/internet/);
 assert(!html.includes("console.error('Sessão Supabase sem access_token:', sessao)"));
 assert(!html.includes('Promise rejeitada:\', event.reason'));
 assert.match(summarize({message:'Conflito de sincronização: '+secret}),/duas cópias/);
 assert(!html.includes("throw new Error('Supabase REST '"));
 const importFn=html.match(/function importFromExcel\(event\) \{[\s\S]*?\n        \}/)[0];
 const messages=[];
 const read=vm.runInNewContext('('+importFn+')',{alert:m=>messages.push(m),XLSX:{read:()=>{throw Error(secret)}},
 FileReader:class{readAsArrayBuffer(){this.onload({target:{result:new ArrayBuffer(0)}})}}});
 read({target:{files:[{}]}});assert.equal(messages.length,1);assert(!messages[0].includes(secret));
 const marker="else if(b.hasAttribute('data-pfr-print')){";
 const start=html.indexOf(marker);assert(start>=0);
 const body=html.slice(start+marker.length,html.indexOf('\nfunction periodInvalidate',start)).trim();
 assert(body.endsWith('}});'));
 const status={},content='<p>Resumo de teste</p>';
 let printed=0,closed=0,writing=true;
 const popup={document:{open(){},write(s){if(writing)throw Error(secret);assert(s.includes(content))},close(){}},focus(){},print(){printed++},close(){closed++}};
 const env={valid:async()=>true,child:null,report:content,printStyles:()=>'',esc:String,document:{getElementById:id=>id==='pfr-status'?status:null},window:{open:()=>popup}};
 const action=vm.runInNewContext('(async()=>{'+body.slice(0,-4)+'})',env);
 await action();assert.equal(closed,1);assert.equal(printed,0);assert.equal(env.report,content);
 assert.match(status.textContent,/tente novamente/);assert(!status.textContent.includes(secret));
 writing=false;await action();assert.equal(printed,1);
 env.window.open=()=>null;await action();assert.match(status.textContent,/Permita/);
 console.log('PASS 05.2',file);
}
})().catch(e=>{console.error(e);process.exitCode=1});