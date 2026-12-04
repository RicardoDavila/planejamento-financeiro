import subprocess,unittest
from pathlib import Path
class ComparisonReadingTests(unittest.TestCase):
 def test_comportamento_e_preservacao(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
