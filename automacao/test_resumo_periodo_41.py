import pathlib,subprocess,unittest
class ResumoPeriodo41Tests(unittest.TestCase):
 def test_bases_periodos_filtros_e_exportacao(self):
  subprocess.run(['node',str(pathlib.Path(__file__).with_suffix('.cjs'))],check=True)

 def test_fluxo_real_modulos_embutidos(self):
  subprocess.run(['node',str(pathlib.Path(__file__).with_name('test_resumo_periodo_ui_41.cjs'))],check=True)
