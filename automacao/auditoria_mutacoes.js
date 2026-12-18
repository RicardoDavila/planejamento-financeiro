/* Planos puros: nenhum armazenamento, rede ou alteração dos objetos de entrada. */
(()=>{'use strict';if(window.PFAuditMutation)return;
const clone=v=>JSON.parse(JSON.stringify(v)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const key=t=>t&&['string','number'].includes(typeof t.id)&&!(typeof t.id==='number'&&!Number.isSafeInteger(t.id))?String(t.id).trim():'';
function list(raw,label){let v;try{v=JSON.parse(raw)}catch{throw Error(label+' ilegível; dados preservados.');}if(!Array.isArray(v))throw Error(label+' inválido.');return v;}
function trash(raw){const rows=raw===null?[]:list(raw,'Lixeira');if(rows.some(x=>!x||typeof x!=='object'||Array.isArray(x)||!x.item||typeof x.item!=='object'||Array.isArray(x.item)||!key(x.item)))throw Error('Lixeira contém registros inválidos; nenhuma exclusão foi aplicada.');return rows;}
function undo(rows,request,j){
 if(!j||j.state!=='committed'||j.kind==='undo'||j.id!==request.operationId)throw Error('A última operação não está disponível para desfazer.');
 const master=j.keys?.find(k=>k.endsWith('planejamento_financeiro_banco_mestre_v1'));if(!master)throw Error('Cópia anterior sem banco mestre.');
 const before=list(j.before[master],'Cópia anterior'),after=list(j.after[master],'Cópia posterior');if(!same(rows,after))throw Error('O banco foi alterado após a operação. Desfazer bloqueado.');
 const ids=new Set(),maps=[before,after].map(records=>{const m=new Map();for(const t of records){const id=key(t);if(!id||m.has(id))throw Error('ID inválido na cópia de recuperação.');m.set(id,t);ids.add(id);}return m;});
 const changed=[...ids].filter(id=>!same(maps[0].get(id)||null,maps[1].get(id)||null));if(changed.length!==1)throw Error('Desfazer exige exatamente um lançamento alterado.');const id=changed[0];
 if(request.id!==undefined&&String(request.id).trim()!==id)throw Error('ID não corresponde à operação.');
 if(!same(before.filter(t=>key(t)!==id),after.filter(t=>key(t)!==id)))throw Error('Outros registros não correspondem à cópia.');
 return {kind:'undo',id,before:clone(maps[1].get(id)||null),after:clone(maps[0].get(id)||null),rows:clone(before),changed:true,undoneOf:j.id};
}
function build(rows,request,context={}){
 if(!Array.isArray(rows)||!request||typeof request!=='object')throw Error('Operação inválida.');
 if(request.kind==='repeat'){if(!window.PFMonthlyRecurrence)throw Error('Recorrência indisponível; nenhum lote foi gravado.');return window.PFMonthlyRecurrence.build(rows,request,context);}
 if(request.kind==='edit')return {...window.PFReadAudit.buildCorrection(rows,request,context.derive,context.normalizeText),kind:'edit'};
 if(request.kind==='undo')return undo(rows,request,context.previous);
 if(!['delete','restore'].includes(request.kind)||request.patch&&Object.keys(request.patch).length)throw Error('Operação não permitida.');
 if(request.kind==='restore'){
  const entries=trash(context.trashRaw),index=request.trashIndex,entry=Number.isInteger(index)&&entries[index];
  if(!entry||!request.operationId||entry.auditoriaOperacao!==request.operationId)throw Error('A lixeira mudou. Reabra a conferência antes de recuperar.');
  const id=key(entry.item);if(!id||rows.some(t=>key(t)===id))throw Error('Não foi possível recuperar: o ID já existe ou é inválido.');
  if(entry.item.user_id&&String(entry.item.user_id)!==context.owner)throw Error('Registro pertence a outra conta.');
  const next=clone(rows),position=Number.isInteger(entry.auditoriaPosicao)?Math.min(Math.max(entry.auditoriaPosicao,0),next.length):next.length;next.splice(position,0,clone(entry.item));entries.splice(index,1);
  return {kind:'restore',id,before:null,after:clone(entry.item),rows:next,trash:entries,changed:true};
 }
 const id=String(request.id??'').trim(),matches=rows.map((t,i)=>({t,i})).filter(x=>key(x.t)===id);if(!id||matches.length!==1)throw Error('ID ausente ou repetido. Exclusão recusada.');
 trash(context.trashRaw);return {kind:'delete',id,before:clone(matches[0].t),after:null,position:matches[0].i,rows:clone(rows.filter((_,i)=>i!==matches[0].i)),changed:true};
}
window.PFAuditMutation={build,undo,trash};
})();
