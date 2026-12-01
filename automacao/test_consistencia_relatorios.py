import subprocess, unittest
from pathlib import Path
class ReportConsistencyTests(unittest.TestCase):
 def test_tres_origens_datas_saldos_filtros_transferencias_e_ausencias(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
