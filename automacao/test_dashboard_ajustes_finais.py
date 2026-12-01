from pathlib import Path
import subprocess,unittest
class DashboardFinalAdjustmentsTests(unittest.TestCase):
 def test_alertas_rankings_cores_saldos_e_preservacao(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
