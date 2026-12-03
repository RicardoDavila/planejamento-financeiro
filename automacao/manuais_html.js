/* Manuais privados: credenciais ficam no aplicativo; documentos isolados. */
const pfHtmlManuals=__MANIFEST__;
const pfLegacyManuals=window.pfOpenManuals,pfLegacySearch=window.pfPesquisarManuais;
const pfManualT=s=>window.PFI18n?.translate(s)||s;
let pfHtmlViewer=null;
function pfHtmlClose(){const viewer=pfHtmlViewer;pfHtmlViewer=null;if(viewer)viewer.close();}
const pfHtmlLegacyShow=show,pfHtmlLegacyClose=window.pfCloseHelpModal;
show=function(...args){pfHtmlClose();return pfHtmlLegacyShow(...args);};
window.pfCloseHelpModal=function(){pfPesquisaExecucao++;pfHtmlClose();return pfHtmlLegacyClose();};
async function pfHtmlAuth(){
 if(!inicializarSupabaseCliente()||!supabaseCliente)throw Error(pfManualT('O serviço de autenticação não está disponível.'));
 const session=await obterSessaoNuvem();
 if(!session?.access_token||!session?.user?.id)throw Error(pfManualT('Entre na conta de sincronização do Supabase antes de abrir os manuais.'));
 const headers=await obterHeadersRestNuvem(session);
 const response=await fetch(SUPABASE_URL+'/auth/v1/user',{headers,cache:'no-store'});
 if(!response.ok)throw Error(pfManualT('A sessão não foi validada pelo Supabase. Entre novamente em Nuvem.'));
 const user=await response.json();
 if(user.id!==session.user.id)throw Error(pfManualT('A conta da sessão não corresponde à conta validada. Entre novamente.'));
 return {session,headers,user};
}
function pfManualButton(label,action){const b=document.createElement('button');b.type='button';b.className='botao-acao';b.textContent=pfManualT(label);b.onclick=action;return b;}
async function pfHtmlAdmin(auth){
 if(!['ricardodavila08@gmail.com','brunomorseg@gmail.com'].includes(String(auth.user.email||'').toLowerCase()))return false;
 const response=await fetch(SUPABASE_URL+'/rest/v1/manuais_administradores?select=user_id&user_id=eq.'+encodeURIComponent(auth.user.id)+'&limit=1',{headers:auth.headers,cache:'no-store'});
 if(!response.ok)throw Error(pfManualT('Não foi possível verificar a autorização administrativa.'));
 const rows=await response.json();return Array.isArray(rows)&&rows.some(row=>row.user_id===auth.user.id);
}
async function pfHtmlAsset(item,auth,index=false,signal){
 if(!pfHtmlManuals.includes(item))throw Error(pfManualT('Documento não reconhecido.'));
 if(item.admin&&!(await pfHtmlAdmin(auth)))throw Error(pfManualT('Acesso restrito: esta conta não está autorizada como administradora.'));
 const file=index?item.index:item.file;
 const response=await fetch(SUPABASE_URL+'/storage/v1/object/authenticated/'+encodeURIComponent(MANUAIS_BUCKET)+'/'+encodeURIComponent(file),{headers:auth.headers,cache:'no-store',signal});
 if(!response.ok)throw Error(pfManualT('O servidor não autorizou o documento ou ele ainda não está disponível.')+' ('+response.status+')');
 const bytes=await response.arrayBuffer();
 if(bytes.byteLength>(index?1024*1024:12*1024*1024))throw Error(pfManualT('O documento recebido excede o tamanho permitido.'));
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
 if(hash!==(index?item.indexSha:item.sha))throw Error(pfManualT('O arquivo recebido não corresponde à versão aprovada.'));
 const current=await obterSessaoNuvem();
 if(current?.user?.id!==auth.user.id||!current?.access_token)throw Error(pfManualT('A conta mudou. Abra o manual novamente.'));
 return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
}
function pfManualLifecycle(body){
 let closed=false,busy=false,timer=null;const urls=[],controller=new AbortController();
 const state={controller,get closed(){return closed;},url(blob){const u=URL.createObjectURL(blob);urls.push(u);return u;},close(){if(closed)return;closed=true;controller.abort();clearInterval(timer);urls.forEach(u=>URL.revokeObjectURL(u));body.replaceChildren();},watch(id){clearInterval(timer);timer=setInterval(async()=>{if(busy||closed)return;busy=true;try{const s=await obterSessaoNuvem();if(s?.user?.id!==id||!s?.access_token)state.close();}catch(_){state.close();}finally{busy=false;}},2000);}};
 pfHtmlViewer=state;return state;
}
window.pfOpenManuals=function(){
 pfPesquisaExecucao++;
 show('Manuais e documentação','');closeMenu();
 const body=document.getElementById('pfHelpModalBody'),intro=document.createElement('p'),list=document.createElement('div');list.className='pf-html-manual-menu';
 intro.textContent=pfManualT('Manuais HTML V5.1.3. O acesso é verificado pelo servidor.');
 pfHtmlManuals.forEach((item,i)=>list.append(pfManualButton(item.label,()=>pfAbrirManualHtml(i))));
 const legacy=pfManualButton('Consultar PDFs anteriores',()=>pfLegacyManuals());
 body.append(intro,list,legacy);
};
async function pfAbrirManualHtml(index,route=''){
 const item=pfHtmlManuals[index];if(!item)return;
 pfPesquisaExecucao++;show(item.label,'');closeMenu();
 const body=document.getElementById('pfHelpModalBody'),status=document.createElement('p');status.setAttribute('role','status');status.textContent=pfManualT('Verificando autorização e carregando manual…');body.append(status);
 const state=pfManualLifecycle(body);
 try{
  const auth=await pfHtmlAuth();if(state.closed)return;state.watch(auth.user.id);
  const html=await pfHtmlAsset(item,auth,false,state.controller.signal);if(state.closed)return;
  const parsed=new DOMParser().parseFromString(html,'text/html');
  parsed.querySelectorAll('meta[http-equiv],base').forEach(el=>el.remove());
  const csp=parsed.createElement('meta');csp.httpEquiv='Content-Security-Policy';csp.content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";parsed.head.prepend(csp);
  const navigation=parsed.createElement('script');
  let initial='';
  if(item.guide&&/^p-(?:[1-9]|1[0-3])$/.test(route))initial='show('+String(Number(route.slice(2))-1)+');';
  else if(!item.guide&&/^cap-\d+(?:-\d+)?$/.test(route))initial='location.hash='+JSON.stringify('#'+route)+';';
  navigation.textContent="document.addEventListener('click',function(e){const a=e.target.closest('a[href]');if(a&&/^#[a-zA-Z0-9_-]+$/.test(a.getAttribute('href'))){e.preventDefault();location.hash=a.getAttribute('href');}});"+initial;
  parsed.body.append(navigation);
  const frame=document.createElement('iframe');frame.className='pf-html-manual-frame';frame.title=pfManualT(item.label)+' V5.1.3';frame.setAttribute('sandbox','allow-scripts allow-modals');frame.referrerPolicy='no-referrer';frame.srcdoc='<!doctype html>'+parsed.documentElement.outerHTML;
  const download=document.createElement('a');download.className='botao-acao';download.textContent=pfManualT('Baixar HTML para consulta offline');download.href=state.url(new Blob([html],{type:'text/html'}));download.download=item.file;
  const controls=document.createElement('div');controls.className='pf-html-manual-controls';controls.append(pfManualButton('Voltar aos manuais',()=>window.pfOpenManuals()),download);
  status.textContent=pfManualT('Documento autorizado. Consulta offline disponível pelo botão Baixar HTML.');body.append(controls,frame);frame.focus();
 }catch(error){if(!state.closed)status.textContent=error.message||pfManualT('Não foi possível abrir o manual.');}
}
window.pfPesquisarManuais=function(){
 pfPesquisaExecucao++;show('Pesquisar dúvidas nos manuais','');closeMenu();
 const body=document.getElementById('pfHelpModalBody'),intro=document.createElement('p'),form=document.createElement('form'),label=document.createElement('label'),input=document.createElement('input'),status=document.createElement('p'),out=document.createElement('div');
 intro.textContent=pfManualT('Pesquise nos manuais HTML V5.1.3 disponíveis para sua conta. Confira a orientação no documento antes de aplicá-la.');
 input.id='pfHtmlManualQuestion';input.type='search';input.maxLength=250;input.required=true;input.className='pf-html-manual-query';input.placeholder=pfManualT('Ex.: Como restaurar um backup?');label.htmlFor=input.id;label.textContent=pfManualT('Qual é sua dúvida?');
 const submit=pfManualButton('Pesquisar',null);submit.type='submit';status.setAttribute('role','status');out.className='pf-html-manual-results';form.append(label,input,submit);
 const state=pfManualLifecycle(body);body.append(intro,form,status,out,pfManualButton('Pesquisar nos PDFs anteriores',()=>pfLegacySearch()));
 form.onsubmit=async e=>{
  e.preventDefault();const run=++pfPesquisaExecucao,terms=termosPesquisa(input.value);out.replaceChildren();
  if(!terms.length){status.textContent=pfManualT('Digite uma dúvida com palavras relacionadas ao aplicativo.');return;}
  submit.disabled=true;status.textContent=pfManualT('Verificando o acesso e pesquisando os documentos autorizados…');
  try{
   const auth=await pfHtmlAuth(),admin=await pfHtmlAdmin(auth),hits=[];if(state.closed)return;state.watch(auth.user.id);
   for(let i=0;i<pfHtmlManuals.length;i++){
    const item=pfHtmlManuals[i];if(item.admin&&!admin)continue;
    const data=JSON.parse(await pfHtmlAsset(item,auth,true,state.controller.signal));
    if(state.closed||run!==pfPesquisaExecucao)return;
    if(data.version!=='V5.1.3'||data.manual!==item.file||!Array.isArray(data.records))throw Error(pfManualT('O índice de pesquisa não corresponde ao manual aprovado.'));
    for(const rec of data.records){
     if(typeof rec.text!=='string'||typeof rec.title!=='string'||!/^((cap-\d+(-\d+)?)|(p-\d+))$/.test(rec.route))continue;
     for(let at=0;at<rec.text.length;at+=850){const text=rec.text.slice(at,at+1000),score=pontuarTrecho(text,terms);if(score)hits.push({i,route:rec.route,title:rec.title,text,score,ocr:rec.ocr===true});}
    }
   }
   const fresh=await pfHtmlAuth();if(fresh.user.id!==auth.user.id||await pfHtmlAdmin(fresh)!==admin)throw Error(pfManualT('A conta ou o perfil mudou. Faça uma nova pesquisa.'));
   if(state.closed||run!==pfPesquisaExecucao)return;
   const best=hits.sort((a,b)=>b.score-a.score).filter((r,i,a)=>a.findIndex(x=>x.i===r.i&&x.route===r.route)===i).slice(0,5);
   status.textContent=pfManualT(best.length?'Trechos encontrados. Confira o contexto no manual antes de seguir a orientação.':'Não encontrei uma orientação relacionada nos manuais disponíveis. Tente outras palavras.');
   for(const hit of best){const card=document.createElement('article'),title=document.createElement('strong'),text=document.createElement('p');title.textContent=pfManualT(pfHtmlManuals[hit.i].label)+' — '+hit.title;text.textContent=hit.text;card.append(title,text);
    if(hit.ocr){const note=document.createElement('p');note.textContent=pfManualT('Texto reconhecido da imagem; confira os detalhes na página original.');card.append(note);}
    card.append(pfManualButton('Abrir no manual',()=>pfAbrirManualHtml(hit.i,hit.route)));out.append(card);
   }
  }catch(error){if(!state.closed&&run===pfPesquisaExecucao){out.replaceChildren();status.textContent=error.message||pfManualT('Não foi possível pesquisar os manuais. Tente novamente.');}}finally{submit.disabled=false;}
 };
 input.focus();
};
