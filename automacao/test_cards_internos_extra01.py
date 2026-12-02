from pathlib import Path
import subprocess,unittest
class InnerPlanningCardsTests(unittest.TestCase):
 def test_tres_grupos_em_desktop_e_shell_movel(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
