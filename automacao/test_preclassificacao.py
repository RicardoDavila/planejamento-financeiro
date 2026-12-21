from pathlib import Path
import subprocess,unittest,re
ROOT=Path(__file__).resolve().parents[1]
class PreclassificationTests(unittest.TestCase):
 def node(self,name):
  r=subprocess.run(['node',str(ROOT/'automacao'/name)],capture_output=True,text=True,encoding='utf-8',timeout=90)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_plano_diario_falhas_e_recuperacao(self):self.node('test_preclassificacao.cjs')
 def test_frequencia_e_limpeza_manual(self):self.node('test_frequencia_despesa.cjs')
 def test_importador_existente_e_base_divergente(self):self.node('test_preclassificacao_importador.cjs')
 def test_fontes_embutidos_sem_dados_pessoais(self):
  source=(ROOT/'automacao/preclassificacao.js').read_text(encoding='utf-8')
  self.assertNotRegex(source,r'179019349|Cartão PF Porto|setInterval|fetch\(')
  for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   blocks=re.findall('<script id="pf-preclassification-script">([\s\S]*?)</script>',(ROOT/name).read_text(encoding='utf-8'))
   expected=source if name=='index.html'else source.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
   self.assertEqual(blocks,[expected])
