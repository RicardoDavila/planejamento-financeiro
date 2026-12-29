from pathlib import Path
import subprocess,unittest

class FluxoAdaptavelTests(unittest.TestCase):
 def test_cards_grafico_periodos_lacunas_e_ausencias(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
