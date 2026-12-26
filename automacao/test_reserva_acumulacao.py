from pathlib import Path
import unittest,subprocess
class ReserveAccumulationTests(unittest.TestCase):
 def test_consolidado_e_casos_limite(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_interface_e_atualizacao(self):
  r=subprocess.run(['node',str(Path(__file__).with_name('test_reserva_acumulacao_ui.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
