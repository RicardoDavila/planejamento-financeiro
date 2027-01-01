/* Fluxo explícito: salvar original pelo editor existente e revisar futuras repetições. */
(()=>{'use strict';if(window.PFMonthlyRepeatUI)return;
const tr=text=>window.PFI18n?.translate?.(text)||text,P=window.PFMonthlyPreview,$=id=>document.getElementById(id),copy=v=>JSON.parse(JSON.stringify(v));if(!P)return;
let dialog,session,snapshot=null,saving=false,applying=false,epoch=0,operation=null,returnFocus=null;
const owner=()=>window.PFPersonalAnalysis?.authenticatedOwner?.()||null,store=()=>localStorage;
function permitted(){if(typeof protecaoAutenticada==='undefined'||!protecaoAutenticada||!owner())throw Error('Entre na mesma conta antes de repetir lançamentos.');window.pfdAssert?.();}
function stamp(){return {raw:store().getItem(CHAVE_BANCO_MESTRE),token:store().getItem('pf_alteracao_token')};}
function error(text){if(dialog)dialog.querySelector('[data-repeat-error]').textContent=text;else alert(text);}
function current(){try{const now=stamp();return snapshot&&dialog?.open&&owner()===snapshot.owner&&now.raw===snapshot.raw&&now.token===snapshot.token}catch{return false}}
function changed(){
 return owner()!==snapshot?.owner?'A conta mudou. Reabra o formulário na conta correta.':'O banco mudou. Atualize a prévia e confira as repetições.';
}
function updatePreview(){
 permitted();
 if(!session||!snapshot||!dialog.open||applying)return;
 if(owner()!==snapshot.owner)throw Error(changed());
 const next=stamp(),rows=JSON.parse(next.raw||'null');
 if(!Array.isArray(rows)||window.PFAuditProtection?.janelaBloqueada?.()||JSON.stringify(transacoes)!==next.raw)
  throw Error('Outra janela alterou o banco. Recarregue o aplicativo antes de continuar.');
 const original=snapshot.original,matches=rows.filter(t=>String(t.id)===String(original.id));
 if(matches.length!==1||JSON.stringify(matches[0])!==JSON.stringify(original))
  throw Error('O lançamento original mudou. Reabra o formulário e confira os dados.');
 const previous=session.state(),fresh=P.create(original,rows);
 fresh.enable(true);
 const state=fresh.prepare(previous.months,previous.rows);
 const conflicts=state.rows.filter(r=>r.conflicts.length).length;
 epoch++;
 snapshot={...snapshot,...next};
 session=fresh;
 paint();
 error((conflicts?'Há possíveis duplicações. As linhas em conflito foram desmarcadas. ':'')+'Prévia atualizada. Confira as datas, os valores e a seleção antes de confirmar.');
}
function cancel(){if(applying)return;epoch++;snapshot=null;session=null;operation=null;dialog?.close();returnFocus?.focus();}
function paint(){const state=session.state(),host=dialog.querySelector('[data-repeat-host]');host.innerHTML=P.preview(state,typeof formatarMoeda==='function'?cents=>formatarMoeda(cents/100):undefined);host.querySelector('[data-repeat-cancel]')?.remove();host.querySelectorAll('input').forEach(input=>input.disabled=applying);dialog.querySelector('[data-repeat-close]').disabled=applying;dialog.querySelector('[data-repeat-confirm]').disabled=applying||!current()||!state.count;dialog.querySelector('[data-repeat-backup]').hidden=!operation;
 const refresh=dialog.querySelector('[data-repeat-refresh]');
 refresh.hidden=!!operation;
 refresh.disabled=applying||owner()!==snapshot?.owner;
 if(!current())error(changed());}
function ensure(){if(dialog)return;dialog=document.createElement('dialog');dialog.id='pfRepeatDialog';dialog.setAttribute('aria-labelledby','pfRepeatTitle');dialog.innerHTML='<h2 id="pfRepeatTitle" tabindex="-1">Repetições mensais</h2><p>O lançamento original já foi salvo. Cancelar mantém o original e não cria repetições.</p><div data-repeat-host></div><p data-repeat-error role="status" aria-live="polite"></p><div><button type="button" data-repeat-refresh>Atualizar prévia</button><button type="button" data-repeat-confirm>Confirmar geração</button><button type="button" data-repeat-backup hidden>Baixar backup da geração</button><button type="button" data-repeat-close>Cancelar</button></div>';document.body.append(dialog);
 dialog.addEventListener('cancel',e=>{e.preventDefault();cancel()});dialog.addEventListener('close',()=>{if(!applying){epoch++;snapshot=null;session=null}});
 dialog.addEventListener('change',e=>{if(!session||applying)return;const t=e.target;try{if(owner()!==snapshot.owner)throw Error(changed());if(t.hasAttribute('data-repeat-select'))session.edit(Number(t.dataset.repeatSelect),{selected:t.checked});else if(t.hasAttribute('data-repeat-description'))session.edit(Number(t.dataset.repeatDescription),{description:t.value});else if(t.hasAttribute('data-repeat-value')){if(!t.value.trim()||!t.validity.valid)throw Error('Informe um valor válido.');session.edit(Number(t.dataset.repeatValue),{cents:Math.round(Number(t.value)*100)})}else return;error('');paint()}catch(e){error(e.message);paint()}});
 dialog.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-repeat-close'))return cancel();
 if(b.hasAttribute('data-repeat-refresh')){
  try{updatePreview()}catch(e){error(e.message)}
  return;
 }
 if(b.hasAttribute('data-repeat-backup')){try{permitted();const value=await window.PFAuditProtection.backupCorrection();if(value.operation.kind!=='repeat'||value.operation.id!==operation)throw Error('O backup da última operação mudou. Consulte a auditoria.');const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='backup_recorrencia_'+value.operation.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch(e){error(e.message)}return;}if(!b.hasAttribute('data-repeat-confirm')||applying||!session)return;
  try{permitted();if(!current())throw Error(changed());if(!window.PFAuditProtection?.commitCorrection)throw Error('Geração protegida indisponível. Atualize o aplicativo.');if(navigator.onLine===false)throw Error('Sem conexão. O original está salvo; as repetições não foram geradas.');const state=session.state();if(!state.count)throw Error('Selecione as repetições.');if(!confirm(tr('Gerar {quantidade} lançamento(s) futuros? O original já está salvo.').replace('{quantidade}',String(state.count))))return;if(!current())throw Error(changed());const ticket=epoch;applying=true;paint();const result=await window.PFAuditProtection.commitCorrection({owner:snapshot.owner,raw:snapshot.raw,token:snapshot.token,request:{kind:'repeat',id:snapshot.original.id,original:copy(snapshot.original),months:state.months,selections:state.rows.filter(r=>r.selected).map(({offset,cents,description})=>({offset,cents,description}))},isCurrent:()=>ticket===epoch&&current()});if(!result.confirmed)throw Error('A geração não foi confirmada.');if(ticket!==epoch||owner()!==snapshot?.owner)return;window.PFAuditProtection?.clearSaveFailure?.();operation=result.operationId;session=null;dialog.querySelector('[data-repeat-refresh]').hidden=true;dialog.querySelector('p').textContent='As repetições selecionadas foram criadas neste dispositivo.';dialog.querySelector('[data-repeat-host]').querySelectorAll('input').forEach(input=>input.disabled=true);dialog.querySelector('[data-repeat-confirm]').hidden=true;dialog.querySelector('[data-repeat-backup]').hidden=false;dialog.querySelector('[data-repeat-close]').textContent='Fechar';error(result.created+' '+tr('repetição(ões) criada(s) neste dispositivo.')+' '+tr(result.syncScheduled?'Sincronização pelo fluxo existente; confira a confirmação da nuvem.':'Sincronização pendente.'));window.PFPersonalDashboard?.refresh?.();window.PFPersonalAnalysis?.refresh?.();
  }catch(e){error(e.name==='QuotaExceededError'?'Espaço local insuficiente para confirmar as repetições. Preserve os dados e não cadastre o original novamente.':e.message)}finally{applying=false;dialog.querySelector('[data-repeat-close]').disabled=false;if(session)paint();}
 });
}
function open(original,months,options={}){permitted();ensure();snapshot={owner:owner(),...stamp(),original:copy(original)};const rows=JSON.parse(snapshot.raw||'null');if(!Array.isArray(rows))throw Error('Banco completo indisponível.');session=P.create(original,rows);session.enable(true);session.prepare(months);if(options.onlyOffset)for(const row of session.state().rows)if(row.offset!==options.onlyOffset)session.edit(row.offset,{selected:false});epoch++;operation=null;dialog.querySelector('p').textContent='O lançamento original já foi salvo. Cancelar mantém o original e não cria repetições.';dialog.querySelector('[data-repeat-confirm]').hidden=false;dialog.querySelector('[data-repeat-close]').textContent='Cancelar';error('');dialog.showModal();paint();$('pfRepeatTitle').focus();}
const foldEntry=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');
function monthMatches(rows,quick=false){
 const get=(main,short)=>$(quick?'v43'+short:main)?.value;
 const due=get('vencimento','Data'),name=foldEntry(get('descricao','Descricao')),amount=Number(get('valor','Valor'));
 const person=quick?'':$('desktop-edit-person')?.value;
 if(!name||!due||!Number.isFinite(amount))return [];
 return rows.filter(t=>t&&String(t.vencimento).slice(0,7)===due.slice(0,7)&&
  foldEntry(t.tipo)===foldEntry(get('tipo','Tipo'))&&foldEntry(t.descricao)===name&&
  Math.round(Number(t.valor)*100)===Math.round(amount*100)&&
  foldEntry(t.categoria)===foldEntry(get('categoria','Categoria')||'GERAL')&&
  foldEntry(t.subItem)===foldEntry(get('subItem','SubItem')||'Geral')&&
  (!person||!t.tipoPessoa||t.tipoPessoa===person));
}
const days=matches=>matches.map(t=>t.vencimento.split('-').reverse().join('/')).join(', ');
function checkSingle(event,quick){
 const edit=quick?'':$('editId')?.value;
 const matches=monthMatches(transacoes,quick).filter(t=>String(t.id)!==edit);
 if(!matches.length)return;
 if(!confirm('Possível duplicidade. Já existe lançamento semelhante com o mesmo valor em '+days(matches)+'. Confirma que é outra movimentação? Cancele para conferir.')){
  event.preventDefault();event.stopImmediatePropagation();
 }
}
function install(){const form=$('formLancamento');if(!form||!$('vencimento'))return;let check=$('desktop-edit-recurring');if(check){const label=check.closest('label');for(const node of label.childNodes)if(node.nodeType===3)node.textContent=' Repetir este lançamento todos os meses';}else{const label=document.createElement('label');label.innerHTML='<input id="pfRepeatEnabled" type="checkbox"> Repetir este lançamento todos os meses';const save=form.querySelector('[type="submit"]');if(save?.parentElement&&save.parentElement!==form)save.parentElement.before(label);else if(save)save.before(label);else form.append(label);check=$('pfRepeatEnabled');}
 const options=document.createElement('div');options.id='pfRepeatOptions';options.hidden=true;options.innerHTML='<label>Quantos meses adicionais?<select data-repeat-duration>'+[3,6,11,12,24].map(n=>'<option value="'+n+'"'+(n===12?' selected':'')+'>'+n+' meses</option>').join('')+'<option value="custom">Personalizar período</option></select></label><label data-repeat-custom-label hidden>Meses adicionais<input type="number" data-repeat-custom min="1" max="1200" step="1" value="12"></label><p>Repetições após o original. De janeiro até dezembro, escolha 11 meses. Cancelar a prévia não cria cópias.</p>';check.closest('label').after(options);const save=form.querySelector('[type="submit"]'),caption=save?.textContent;
 const reuse=document.createElement('button');
 reuse.type='button';reuse.className=save?.className||'';
 reuse.onclick=()=>{if(saving||!check.checked||!$('editId')?.value)return;reuse.type='submit';try{form.requestSubmit(reuse)}finally{reuse.type='button'}};
 reuse.id='pfRepeatSaved';reuse.textContent='Repetir o original salvo sem alterar';
 options.append?.(reuse);
 const refresh=()=>{reuse.hidden=!$('editId')?.value||!check.checked;options.hidden=!check.checked;const duration=options.querySelector('[data-repeat-duration]'),custom=options.querySelector('[data-repeat-custom]');duration.disabled=!check.checked;custom.disabled=!check.checked||duration.value!=='custom';if(duration.value!=='custom')custom.value=duration.value;options.querySelector('[data-repeat-custom-label]').hidden=duration.value!=='custom';if(save)save.textContent=check.checked?'Salvar original e revisar repetições':caption;};check.addEventListener('change',refresh);options.querySelector('[data-repeat-duration]').addEventListener('change',refresh);form.addEventListener('reset',()=>queueMicrotask(refresh));new MutationObserver(refresh).observe($('modal'),{attributes:true,attributeFilter:['class']});refresh();
 $('formLancamentoRapidoV43')?.addEventListener('submit',event=>checkSingle(event,true),true);
 form.addEventListener('submit',async event=>{if(!check.checked)return checkSingle(event,false);event.preventDefault();event.stopImmediatePropagation();if(saving)return;saving=true;if(save)save.disabled=true;try{permitted();const select=options.querySelector('[data-repeat-duration]'),months=P.duration(select.value==='custom'?options.querySelector('[data-repeat-custom]').value:select.value);if(!form.checkValidity()){form.reportValidity();return;}const who=owner();if(typeof window.ehAdministrador!=='function'||await window.ehAdministrador()!==true)throw Error('A geração de repetições exige perfil de Administrador. Desmarque a repetição para salvar normalmente.');permitted();if(owner()!==who)throw Error('A conta mudou. Reabra o formulário.');const before=new Set(transacoes.map(r=>String(r.id))),edit=$('editId').value;
 const initial=stamp(),tokenBefore=initial.token;
 if(edit&&event.submitter===reuse){
  const rows=JSON.parse(initial.raw||'[]'),found=rows.filter(t=>String(t.id)===edit);
  if(found.length!==1||window.PFAuditProtection?.janelaBloqueada?.()||JSON.stringify(transacoes)!==initial.raw)
   throw Error('O registro mudou. Confira a versão salva antes de repetir.');
  returnFocus=reuse;open(found[0],months);
  dialog.querySelector('p').textContent='Prévia do registro salvo. Alterações do formulário não entram nesta repetição.';
  return;
 }
 if(edit&&monthMatches(transacoes).some(t=>String(t.id)!==edit)){
  throw Error('Há outro lançamento semelhante neste mês. Confira os dois no painel antes de salvar e repetir.');
 }
 if(!edit&&$('descricao')?.value.trim()){
  const stored=JSON.parse(initial.raw||'[]');
  const matches=monthMatches(stored);
  if(matches.length){
   if(matches.length!==1||window.PFAuditProtection?.janelaBloqueada?.()||JSON.stringify(transacoes)!==initial.raw)
    throw Error('Já existe um original semelhante no dispositivo. Confira o painel antes de repetir. Nenhuma cópia criada.');
   if(!confirm('Já existe lançamento semelhante em '+days(matches)+'. Usar essa data e esse registro para repetir, sem gravar o formulário? Cancele para conferir ou editar o vencimento no painel.'))return;
   if(owner()!==who||stamp().raw!==initial.raw||stamp().token!==initial.token)throw Error(changed());
   returnFocus=save;open(matches[0],months);return;
  }
 }

 try{await window.salvarLancamento(event)}catch(e){throw Error('Falha ao salvar o original. '+e.message)}
 permitted();if(owner()!==who)throw Error('A conta mudou. Confira o original antes de continuar.');const saved=stamp();
 if(!saved.token||saved.token===tokenBefore)throw Error('O salvamento do original não foi confirmado. Confira o formulário.');
 const candidates=edit?transacoes.filter(r=>String(r.id)===edit):transacoes.filter(r=>!before.has(String(r.id)));if(candidates.length!==1)throw Error('O original não foi confirmado. Confira o formulário.');const original=candidates[0],persisted=JSON.parse(saved.raw||'null');if(!Array.isArray(persisted)||JSON.stringify(persisted.find(r=>String(r.id)===String(original.id)))!==JSON.stringify(original))throw Error('O salvamento do original não foi confirmado.');returnFocus=save;open(original,months);}catch(e){alert(e.message)}finally{saving=false;if(save)save.disabled=false;}},true);
 window.addEventListener('storage',()=>{if(session&&snapshot&&!current()){error(changed());dialog.querySelector('[data-repeat-confirm]').disabled=true;}});const privacy=()=>{if(snapshot&&(!owner()||owner()!==snapshot.owner)){epoch++;snapshot=null;session=null;operation=null;dialog.querySelector('[data-repeat-host]').replaceChildren();dialog.close();}};window.addEventListener('pagehide',privacy);new MutationObserver(privacy).observe(document.body,{attributes:true,attributeFilter:['class']});window.PFMonthlyRepeatUI={open,cancel,editing:()=>saving||!!dialog?.open||(!$('modal').hidden&&!$('modal').classList.contains('hidden')&&!!form.getClientRects().length)};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
