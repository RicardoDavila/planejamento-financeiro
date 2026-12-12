/* Consulta financeira explícita: GET apenas. Nunca aplica pacote nem confirma sincronização. */
(()=>{'use strict';
window.PFAuditCloud={async read(who){
 const client=window.pfdClient||(typeof supabaseCliente!=='undefined'?supabaseCliente:null);
 if(!client?.auth?.getSession||typeof REST_SYNC_URL!=='string'||typeof SUPABASE_PUBLISHABLE_KEY!=='string')throw Error('Consulta da nuvem indisponível. Entre na conta da nuvem.');
 const session=async()=>{let result;try{result=await client.auth.getSession()}catch{throw Error('Não foi possível confirmar a sessão da nuvem.');}if(result?.error||result?.data?.session?.user?.id!==who||!result.data.session.access_token)throw Error('Confirme a mesma conta na nuvem antes de comparar.');return result.data.session;};
 const s=await session();let response;
 try{response=await fetch(REST_SYNC_URL+'?select=payload,updated_at&user_id=eq.'+encodeURIComponent(who)+'&limit=1',{method:'GET',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+s.access_token},cache:'no-store'});}catch{throw Error('Nuvem indisponível. A falha de conexão não foi tratada como divergência.');}
 if(!response.ok)throw Error('Não foi possível consultar a nuvem. Nenhuma divergência foi calculada.');
 let rows;try{rows=await response.json()}catch{throw Error('Resposta da nuvem inválida. Nenhuma divergência foi calculada.');}
 await session();if(!Array.isArray(rows)||rows.length>1)throw Error('Resposta da nuvem inválida.');
 return rows.length?rows[0]:null;
}};
})();
