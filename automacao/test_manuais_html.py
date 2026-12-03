from pathlib import Path
import unittest,subprocess
from aplicar_manuais_html import aplicar_manuais_html,retirar_manuais_html
ROOT=Path(__file__).resolve().parents[1]
class ManuaisHtmlTests(unittest.TestCase):
 def test_aplicacao_idempotente_e_pdf_preservado(self):
  source=(ROOT/'index.html').read_text(encoding='utf-8')
  clean=retirar_manuais_html(source);result=aplicar_manuais_html(clean)
  self.assertEqual(result,aplicar_manuais_html(result))
  self.assertEqual(clean,retirar_manuais_html(result))
  for name in ['pfPedidoArquivoManual','pfMostrarPdfCelular','carregarLeitor','Manual_do_Usuario_V4.10.10.pdf']:
   self.assertIn(name,result)
 def test_falha_fechada_integridade_e_conta(self):
  code=r'''
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),{webcrypto}=require('crypto');
const data=Buffer.from('<html>fixture</html>'),hash=require('crypto').createHash('sha256').update(data).digest('hex');
const manifest=[{file:'user.html',label:'User',admin:false,sha:hash,index:'user.json',indexSha:hash},{file:'admin.html',label:'Admin',admin:true,sha:hash,index:'admin.json',indexSha:hash}];
async function run({admin=false,ok=true,corrupt=false,changed=false}={}){
 let calls=0;const c={window:{pfOpenManuals(){},pfPesquisarManuais(){},pfCloseHelpModal(){}},show(){},MANUAIS_BUCKET:'private',SUPABASE_URL:'https://example.invalid',crypto:webcrypto,TextDecoder,
 pfAdministradorManuais:async()=>true,obterSessaoNuvem:async()=>({user:{id:changed?'other':'owner'},access_token:'TEST'}),
 fetch:async()=>{calls++;const b=corrupt?Buffer.from('wrong'):data;return {ok,status:403,json:async()=>[{user_id:'owner'}],arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};},args:null};
 vm.createContext(c);vm.runInContext(fs.readFileSync('automacao/manuais_html.js','utf8').replace('__MANIFEST__',JSON.stringify(manifest)),c);
 c.args={user:{id:'owner',email:admin?'ricardodavila08@gmail.com':'common@example.invalid'},headers:{Authorization:'Bearer TEST'}};
 c.item=admin?1:0;
 return {c,get calls(){return calls},request:(i=c.item)=>vm.runInContext('pfHtmlAsset(pfHtmlManuals['+i+'],args)',c)};
}
(async()=>{
 let x=await run();assert.equal(await x.request(),data.toString());
 x=await run({ok:false});await assert.rejects(x.request(),/403/);
 x=await run({corrupt:true});await assert.rejects(x.request(),/versão aprovada/);
 x=await run({changed:true});await assert.rejects(x.request(),/conta mudou/);
 x=await run();await assert.rejects(x.request(1),/restrito/);assert.equal(x.calls,0);
 x=await run({admin:true});assert.equal(await x.request(),data.toString());
 await assert.rejects(vm.runInContext('pfHtmlAsset({file:"other"},args)',x.c),/não reconhecido/);
 console.log('PASS manual security gates');
})().catch(e=>{console.error(e);process.exit(1)});
'''
  result=subprocess.run(['node','-e',code],cwd=ROOT,text=True,capture_output=True,encoding='utf-8')
  self.assertEqual(result.returncode,0,result.stdout+result.stderr)
if __name__=='__main__':unittest.main()
