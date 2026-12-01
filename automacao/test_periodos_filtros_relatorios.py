import unittest,subprocess
from pathlib import Path
class ReportPeriodsAndFiltersTests(unittest.TestCase):
 def test_matriz_independente_periodos_filtros_saldos_comparacoes(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_presets_virada_ano_e_bissexto(self):
  subprocess.run(['node',str(Path(__file__).with_name('test_presets_relatorios.cjs'))],check=True)
