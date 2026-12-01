import unittest,subprocess
from pathlib import Path
class ReportPresentationTests(unittest.TestCase):
 def test_papel_tabelas_cores_paginacao_preservacao_financeira(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
