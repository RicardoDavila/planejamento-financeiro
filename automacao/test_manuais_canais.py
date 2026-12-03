from pathlib import Path
import unittest,tempfile,subprocess,json,re
import gerar
ROOT=Path(__file__).resolve().parents[1]
class ManuaisCanaisTests(unittest.TestCase):
 def test_executa_leitor_e_busca_nos_tres_htmls_gerados(self):
  with tempfile.TemporaryDirectory() as temp:
   target=Path(temp)/'site';gerar.build(target,'V5.1.56')
   scripts=[]
   for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
    html=(target/name).read_text(encoding='utf-8')
    for helper in ['inicializarSupabaseCliente','obterSessaoNuvem','obterHeadersRestNuvem']:
     self.assertRegex(html,r'function\s+'+helper+r'\s*\(',name+' precisa do helper compartilhado '+helper)
    scripts.append({'name':name,'script':re.search(r'<script id="pf-help-menu-logic">([\s\S]*?)</script>',html)[1]})
   code=r'''
const vm=require('vm'),fs=require('fs'),assert=require('assert/strict'),{webcrypto,createHash}=require('crypto');
const scripts=JSON.parse(fs.readFileSync(0,'utf8'));
function node(tagName='div'){return {tagName,attrs:{},isConnected:true,innerHTML:'',textContent:'',value:'backup',style:{},hidden:false,disabled:false,children:[],classList:{add(){},remove(){},toggle(){}},append(...x){this.children.push(...x)},prepend(){},replaceChildren(){this.children=[]},setAttribute(k,v){this.attrs[k]=v},focus(){},contains(){return false},querySelector(){return node()}};}
(async()=>{for(const entry of scripts){
 const nodes=new Map(),calls=[];let stopped=0,deny=false;
 const html='<html><head></head><body>fixture backup</body></html>';const bytes=s=>{const b=Buffer.from(s);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength);};const digest=s=>createHash('sha256').update(s).digest('hex');
 const manifest=JSON.parse(entry.script.match(/const pfHtmlManuals=([\s\S]*?);\n/)[1]);
 const indexes={};for(const item of manifest){const text=JSON.stringify({version:"V5.1.3",manual:item.file,records:[{route:"cap-1",title:"Backup",text:"Como restaurar um backup com segurança.",ocr:false}]});indexes[item.index]=text;item.sha=digest(html);item.indexSha=digest(text);}
 entry.script=entry.script.replace(/const pfHtmlManuals=[\s\S]*?;\n/,"const pfHtmlManuals="+JSON.stringify(manifest)+";\n");
 const get=id=>{if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);};
 const context={window:{location:{origin:'http://localhost',pathname:'/test/index.html'},addEventListener(){},removeEventListener(){}},document:{getElementById:get,createElement:tag=>node(tag),querySelector:()=>node(),addEventListener(){}},
 SUPABASE_URL:'https://example.invalid',supabaseCliente:{},inicializarSupabaseCliente:()=>true,
 obterSessaoNuvem:async()=>({user:{id:'owner'},access_token:'TEST_ONLY'}),obterHeadersRestNuvem:async()=>({Authorization:'Bearer TEST_ONLY'}),
 fetch:async(url,options)=>{calls.push(url);if(url.endsWith('/auth/v1/user'))return {ok:true,json:async()=>({id:'owner',email:'common@example.invalid'})};if(deny)return {ok:false,status:403};const file=decodeURIComponent(url.split('/').pop());return {ok:true,arrayBuffer:async()=>bytes(indexes[file]||html)};},
 crypto:webcrypto,TextDecoder,Blob,DOMParser:class{parseFromString(){return {head:node(),body:node(),querySelectorAll:()=>[],createElement:tag=>node(tag),documentElement:{outerHTML:html}};}},
 setTimeout(){},setInterval(){return 1},clearInterval(){stopped++},AbortController,URL,console};
 context.window.parent=context.window;context.window.document=context.document;
 vm.createContext(context);vm.runInContext(entry.script,context,{timeout:2000});
 context.window.pfOpenManuals();
 const body=get('pfHelpModalBody');
 const buttons=body.children.flatMap(x=>x.children||[]);const user=buttons.find(x=>x.textContent==='Manual do Usuário');assert.ok(user,entry.name+' menu');
 await user.onclick();assert.ok(calls.some(x=>x.includes('/storage/v1/object/authenticated/')),entry.name+' requested manual');
 const frame=body.children.find(x=>x.tagName==='iframe');assert.ok(frame&&frame.srcdoc,entry.name+' rendered verified manual');assert.equal(frame.attrs.sandbox,'allow-scripts allow-modals');
 context.window.pfCloseHelpModal();assert.ok(stopped>0,entry.name+' cleaned viewer');
 context.window.pfPesquisarManuais();const form=body.children.find(x=>typeof x.onsubmit==='function');assert.ok(form,entry.name+' search');
 await form.onsubmit({preventDefault(){}});
 assert.ok(calls.some(x=>x.endsWith('_busca.json')),entry.name+' requested index');
 assert.ok(body.children.some(x=>x.children.some(y=>y.tagName==='article')),entry.name+' rendered authorized search result');
 deny=true;await user.onclick();assert.ok(body.children.some(x=>/403/.test(x.textContent)),entry.name+' handled server refusal');
 assert.equal('pfLeitorManual' in context,false,entry.name+' no undeclared global viewer');
 console.log('PASS actual help script: '+entry.name+' auth, download, search, cleanup, no legacy helper dependency');
}})().catch(e=>{console.error(e);process.exit(1)});
'''
   result=subprocess.run(['node','-e',code],input=json.dumps(scripts),text=True,capture_output=True,encoding='utf-8')
   self.assertEqual(result.returncode,0,result.stdout+result.stderr)
if __name__=='__main__':unittest.main()
