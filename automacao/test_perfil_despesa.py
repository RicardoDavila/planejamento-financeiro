from pathlib import Path
import subprocess,unittest,re
ROOT=Path(__file__).resolve().parents[1]
class ExpenseProfileTests(unittest.TestCase):
 def node(self,name):
  r=subprocess.run(['node',str(ROOT/'automacao'/name)],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_formularios_gravacao_backup_transporte_e_falhas(self):self.node('test_perfil_despesa.cjs')
 def test_economia_recorrencia_e_consumidores(self):self.node('test_perfil_economia.cjs')
 def test_fontes_canonicos_e_sem_nova_persistencia(self):
  source=(ROOT/'automacao/classificacao_individual.js').read_text(encoding='utf-8')
  self.assertNotRegex(source,r'setInterval|setTimeout|indexedDB|fetch\(')
  for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   blocks=re.findall('<script id="pf-individual-criteria-script">([\s\S]*?)</script>',(ROOT/name).read_text(encoding='utf-8'))
   expected=source if name=='index.html'else source.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
   self.assertEqual(blocks,[expected])
