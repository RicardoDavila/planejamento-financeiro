from pathlib import Path
import subprocess, unittest, re
from aplicar_classificacao_despesas import aplicar_classificacao_despesas
from aplicar_dashboard import aplicar_dashboard
class ClassificacaoDespesasTests(unittest.TestCase):
 def test_formularios_fonte_oficial_e_isolamento(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_integracao_estavel_e_modulo_unico(self):
  project=Path(__file__).resolve().parents[1]
  for n in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   original=(project/n).read_text(encoding='utf-8-sig');s=aplicar_classificacao_despesas(original)
   self.assertEqual(aplicar_classificacao_despesas(s),s)
   self.assertEqual(aplicar_dashboard(s),s)
   self.assertEqual(s.count('<script id="pf-expense-criteria-script">'),1)
   code=re.search(r'<script id="pf-expense-criteria-script">([\s\S]*?)</script>',s)[1]
   self.assertEqual(code.strip(),(project/'automacao/classificacao_despesas_formulario.js').read_text(encoding='utf-8-sig').strip())
