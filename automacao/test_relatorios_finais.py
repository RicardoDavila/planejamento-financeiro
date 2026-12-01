from pathlib import Path
import subprocess,unittest
class FinalReportTests(unittest.TestCase):
 def test_previsto_historico_simulacao_e_duplicidades(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
