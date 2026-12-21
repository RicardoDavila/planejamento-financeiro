from pathlib import Path
import subprocess,unittest
ROOT=Path(__file__).resolve().parents[1]
class ExpenseSuggestionTests(unittest.TestCase):
 def node(self,name):
  r=subprocess.run(['node',str(ROOT/'automacao'/name)],capture_output=True,text=True,encoding='utf-8',timeout=90)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_regras_backup_armazenamento_e_sincronizacao(self):self.node('test_sugestoes_despesas_core.cjs')
 def test_sugestoes_e_prioridade_manual_no_formulario(self):self.node('test_sugestoes_despesas_form.cjs')
