from pathlib import Path
import subprocess, unittest
class CashFinalAdjustmentsTests(unittest.TestCase):
 def test_projecao_datada_cenarios_graficos_e_contas(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
