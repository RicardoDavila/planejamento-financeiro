import pathlib,subprocess,unittest
from aplicar_dashboard import aplicar_dashboard
ROOT=pathlib.Path(__file__).resolve().parents[1]
class MultipleMonthTests(unittest.TestCase):
 def test_modelos_e_filtros(self):subprocess.run(['node',str(pathlib.Path(__file__).with_suffix('.cjs'))],check=True)
 def test_instalacao_idempotente(self):
  for n in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(ROOT/n).read_text(encoding='utf8');self.assertEqual(aplicar_dashboard(s),s,n)
