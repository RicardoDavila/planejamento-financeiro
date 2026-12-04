/* Reserva informada: preferência da conta, nunca um lançamento ou saldo. */
(()=>{'use strict';
const key='pf_reserva_emergencia_v1';
function storage(){return typeof pfdLocal!=='undefined'?pfdLocal:localStorage;}
function owner(){try{return String(typeof pfIdContaSync==='function'?pfIdContaSync()||'local':window.parent?.pfdUser?.id||(typeof obterSessaoNuvemManual==='function'?obterSessaoNuvemManual()?.user?.id:'')||'local');}catch{return 'local';}}
function normalize(value){
 if(value==null)return null;
 if(typeof value!=='object'||(value.reserve!==null&&(!Number.isSafeInteger(value.reserve)||value.reserve<0))||!Number.isInteger(value.months)||value.months<1||value.months>36)throw Error('Informe uma reserva válida e uma meta de 1 a 36 meses.');
 return {reserve:value.reserve,months:value.months};
}
function read(){try{return normalize(JSON.parse(storage().getItem(key+'_'+owner())||'null'));}catch{return null;}}
function receive(payload){if(!Object.prototype.hasOwnProperty.call(payload,'reserva_emergencia'))return;const value=normalize(payload.reserva_emergencia);storage().setItem(key+'_'+owner(),JSON.stringify(value));}
function save(reserve,months){
 if(typeof protecaoAutenticada==='undefined'||protecaoAutenticada!==true)throw Error('Entre no aplicativo para salvar a reserva.');
 if(window.pfdAssert)window.pfdAssert();
 if(typeof pfRecebendoDadosNuvem!=='undefined'&&pfRecebendoDadosNuvem)throw Error('Aguarde o recebimento da nuvem antes de salvar.');
 const value=reserve==null?null:normalize({reserve,months});
 // Meta também é preservada quando o campo de valor está vazio.
 const record=value||{reserve:null,months};
 if(!Number.isInteger(months)||months<1||months>36)throw Error('Informe uma meta de 1 a 36 meses.');
 const s=storage();s.setItem(key+'_'+owner(),JSON.stringify(record));
 s.setItem(CHAVE_ULTIMA_ALTERACAO_LOCAL,new Date().toISOString());s.setItem('pf_alteracao_token',crypto.randomUUID());
 agendarSincronizacaoNuvem();return record;
}
// Extensões fora das regiões protegidas de autenticação e sincronização.
if(typeof coletarPacoteNuvem==='function'){
 const collect=coletarPacoteNuvem;
 coletarPacoteNuvem=function(){return {...collect(),reserva_emergencia:read()};};
}
if(typeof aplicarPacoteNuvem==='function'){
 const apply=aplicarPacoteNuvem;
 aplicarPacoteNuvem=function(payload){
  if(payload&&Object.prototype.hasOwnProperty.call(payload,'reserva_emergencia'))normalize(payload.reserva_emergencia);
  apply(payload);receive(payload);
 };
}
window.PFEmergencyReserve={read,receive,save,normalize,owner};
})();
