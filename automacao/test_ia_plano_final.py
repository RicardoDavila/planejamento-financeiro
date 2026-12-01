from pathlib import Path
import subprocess,unittest
class FinalIntelligencePlanTests(unittest.TestCase):
 def test_economia_metas_e_orcamento_conjunto(self):
  subprocess.run(['node',str(Path(__file__).with_name('test_ia_metas_final.cjs'))],check=True)
 def test_todas_consultas_locais_em_contextos_e_variantes(self):
  subprocess.run(['node',str(Path(__file__).with_name('test_ia_assistente_final.cjs'))],check=True)
