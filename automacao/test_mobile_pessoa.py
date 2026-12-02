import pathlib,subprocess,unittest
from aplicar_mobile_pessoa import aplicar_mobile_pessoa
ROOT=pathlib.Path(__file__).resolve().parents[1]
class MobilePessoaTests(unittest.TestCase):
 def test_filtro_pessoa_mobile(self):
  subprocess.run(['node',str(pathlib.Path(__file__).with_suffix('.cjs'))],check=True)
 def test_instalador_idempotente(self):
  for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(ROOT/name).read_text(encoding='utf8');self.assertEqual(aplicar_mobile_pessoa(s),s)
