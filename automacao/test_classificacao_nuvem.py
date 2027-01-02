from pathlib import Path
import subprocess, unittest
class ClassificacaoNuvemTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_ciclo_pc_celular_conflitos_e_falhas(self):self.run_node('test_classificacao_nuvem.cjs')
 def test_transporte_condicional_e_preservacao_financeira(self):self.run_node('test_classificacao_nuvem_transporte.cjs')
 def test_store_transacional_cas_e_quota(self):self.run_node('test_classificacao_nuvem_store.cjs')

 def test_modulos_e_storage_dos_tres_canais(self):
  import re
  project=Path(__file__).resolve().parents[1]
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   html=(project/app).read_text(encoding='utf-8-sig')
   for name,ident in [('classificacao_nuvem_core.js','pf-classification-cloud-core')]:
    found=re.findall(r'<script id="'+ident+'">([\s\S]*?)</script>',html)
    self.assertEqual(len(found),1)
    expected=(project/'automacao'/name).read_text(encoding='utf-8-sig')
    if app!='index.html':expected=expected.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
    self.assertEqual(found[0].strip(),expected.strip())
   self.assertNotIn('data-classification-sync',html)
   self.assertNotIn('id="pf-classification-cloud-ui"',html)
