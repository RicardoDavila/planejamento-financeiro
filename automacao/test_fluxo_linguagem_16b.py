import subprocess,unittest
from pathlib import Path

class FluxoLinguagemTests(unittest.TestCase):
 def test_periodo_filtros_opcoes_e_consulta_sem_escrita(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
