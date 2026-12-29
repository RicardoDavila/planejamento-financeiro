from pathlib import Path
import subprocess,unittest

class SaldoConsultaTests(unittest.TestCase):
 def test_consulta_editor_padrao_e_preservacao_pc_celular(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
