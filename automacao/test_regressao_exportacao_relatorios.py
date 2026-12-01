import unittest,subprocess
from pathlib import Path
class FinalReportExportTests(unittest.TestCase):
 def test_tres_versoes_duas_origens_tres_modelos_e_troca_de_dono(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
