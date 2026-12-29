from pathlib import Path
import subprocess,unittest

class GlossarioReceitasTests(unittest.TestCase):
 def test_traducao_compartilhada_e_canais(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
