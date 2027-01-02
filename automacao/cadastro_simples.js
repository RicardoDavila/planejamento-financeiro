/* O cadastro grava apenas pelo editor original. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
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

function install(){
 const form=$('formLancamento'),modal=$('modal');
 if(!form||!modal||window.PFEntryGuard)return;
 form.addEventListener('submit',e=>checkSingle(e,false),true);
 $('formLancamentoRapidoV43')?.addEventListener('submit',e=>checkSingle(e,true),true);
 window.PFEntryGuard={editing:()=>!modal.hidden&&!modal.classList.contains('hidden')&&!!form.getClientRects().length||!!$('modalLancamentoRapidoV43')?.classList.contains('aberto')};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
