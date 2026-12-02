import pathlib,subprocess,unittest
class IndicesOficiaisTests(unittest.TestCase):
 def test_referencias_publicas_e_ajustes_manuais(self):
  subprocess.run(['node',str(pathlib.Path(__file__).with_suffix('.cjs'))],check=True)
