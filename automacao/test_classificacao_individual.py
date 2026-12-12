from pathlib import Path
import subprocess, unittest, re

class ClassificacaoIndividualTests(unittest.TestCase):
 def run_node(self, name):
  result=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(result.returncode,0,result.stdout+result.stderr)
 def test_salvamento_original_rascunho_falhas_e_recorrencia(self):self.run_node('test_classificacao_individual.cjs')
 def test_precedencia_consumidores_e_transporte(self):self.run_node('test_classificacao_individual_consumidores.cjs')
 def test_modulo_canonico_nos_tres_canais(self):
  root=Path(__file__).resolve().parents[1]
  source=(root/'automacao/classificacao_individual.js').read_text(encoding='utf-8-sig')
  self.assertNotRegex(source,r'setInterval|setTimeout|indexedDB|fetch\(')
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   html=(root/app).read_text(encoding='utf-8-sig')
   blocks=re.findall(r'<script id="pf-individual-criteria-script">([\s\S]*?)</script>',html)
   self.assertEqual(len(blocks),1)
   expected=source if app=='index.html' else source.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
   self.assertEqual(blocks[0].strip(),expected.strip())
