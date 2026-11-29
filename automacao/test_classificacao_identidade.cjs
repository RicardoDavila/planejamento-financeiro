const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),code=fs.readFileSync(path.join(__dirname,'analise_financeira.js'),'utf8');
const pick=name=>code.match(new RegExp('function '+name+'\\([^)]*\\)\\{[^\\n]+'))[0];
let account='a',hidden=false,locked=false,assertionError=false;
const body={classList:{contains:()=>locked}},panel={classList:{contains:()=>hidden}};
const env=vm.createContext({window:{pfdAssert(){if(assertionError)throw Error('blocked');return account;}},protecaoAutenticada:true,document:{body},mobile:()=>false,$:()=>panel});
vm.runInContext(pick('allowed')+'\n'+pick('revealed')+'\n'+pick('client')+'\n'+pick('owner'),env);
const method=code.match(/sessionOwner:(\(\)=>revealed\(\)\?owner\(\):null),reportContext/)[1];vm.runInContext('window.api={sessionOwner:'+method+'};',env);
assert.equal(env.window.api.sessionOwner(),'a');hidden=true;assert.equal(env.window.api.sessionOwner(),null);hidden=false;locked=true;assert.equal(env.window.api.sessionOwner(),null);locked=false;account='b';assert.equal(env.window.api.sessionOwner(),'b');assertionError=true;assert.equal(env.window.api.sessionOwner(),null);
console.log('PASS IA-04: accessor canônico não expõe identidade quando bloqueado/oculto e acompanha a conta atual.');
