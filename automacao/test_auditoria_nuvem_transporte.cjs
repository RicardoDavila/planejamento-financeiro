const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),source=fs.readFileSync(__dirname+'/auditoria_nuvem.js','utf8');
function fixture(){const state={who:'A',error:false,offline:false,http:200,rows:[{payload:{transacoes:[]},updated_at:'2026-12-12T00:00:00Z'}],calls:[],afterFetch:null},env={window:null,REST_SYNC_URL:'https://example.invalid/rest/v1/finance',SUPABASE_PUBLISHABLE_KEY:'PUBLIC-FICTITIOUS',localStorage:{setItem(){throw Error('Forbidden')}},fetch:async(url,options)=>{state.calls.push({url,options});if(state.offline)throw Error('SECRET');state.afterFetch?.();return {ok:state.http===200,json:async()=>state.rows}}};env.window=env;env.pfdClient={auth:{getSession:async()=>({error:state.error,data:{session:state.who?{user:{id:state.who},access_token:'FICTITIOUS-TOKEN'}:null}})}};vm.createContext(env);vm.runInContext(source,env);return {state,api:env.PFAuditCloud};}
(async()=>{
 const f=fixture(),r=await f.api.read('A');assert.equal(r.payload.transacoes.length,0);assert.equal(f.state.calls.length,1);assert.equal(f.state.calls[0].options.method,'GET');assert(f.state.calls[0].url.includes('user_id=eq.A'));assert.equal(f.state.calls[0].options.cache,'no-store');assert.equal(f.state.calls[0].options.headers.Authorization,'Bearer FICTITIOUS-TOKEN');
 for(const flag of ['offline','error']){const f=fixture();f.state[flag]=true;await assert.rejects(()=>f.api.read('A'),e=>!e.message.includes('SECRET'));}
 {const f=fixture();f.state.http=403;await assert.rejects(()=>f.api.read('A'),/Nenhuma divergência/)}
 {const f=fixture();f.state.who='B';await assert.rejects(()=>f.api.read('A'),/mesma conta/);assert.equal(f.state.calls.length,0)}
 {const f=fixture();f.state.afterFetch=()=>f.state.who='B';await assert.rejects(()=>f.api.read('A'),/mesma conta/)}
 {const f=fixture();f.state.rows=[];assert.equal(await f.api.read('A'),null);f.state.rows={};await assert.rejects(()=>f.api.read('A'),/inválida/)}
 assert(!/setItem|removeItem|aplicarPacote|salvarPacote|coletarPacote|obterSessaoAutenticada/.test(source));
 console.log('PASS cloud GET transport: explicit same account before/after, no financial apply/ack, missing copy/offline/HTTP/shape, sanitized errors; HTTP/auth simulated.');
})().catch(e=>{console.error(e);process.exitCode=1});
