from pathlib import Path
import subprocess,unittest
class AutomaticBudgetTests(unittest.TestCase):
 def test_referencia_filtros_e_persistencia(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_editor_confirmacao_cancelamento_conflito_e_dados(self):
  r=subprocess.run(['node',str(Path(__file__).with_name('test_orcamento_automatico_ui.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
