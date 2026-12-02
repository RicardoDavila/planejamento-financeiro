import pathlib,re,subprocess,unittest
from aplicar_voltar_topo import aplicar_voltar_topo
ROOT=pathlib.Path(__file__).resolve().parents[1]
class VoltarTopoTests(unittest.TestCase):
 def test_comportamento(self):subprocess.run(['node',str(pathlib.Path(__file__).with_suffix('.cjs'))],check=True)
 def test_integracao_unica_e_idempotente(self):
  for n in ['index.html','graficos.html','distribuicao/app.html','distribuicao/index.html','distribuicao/graficos.html','teste-gemini/app.html','teste-gemini/index.html','teste-gemini/graficos.html']:
   s=(ROOT/n).read_text(encoding='utf8');self.assertEqual(s.count('<script id="pf-back-top-script">'),1,n);self.assertEqual(aplicar_voltar_topo(s),s,n)
  css=(ROOT/'automacao/voltar_topo.css').read_text(encoding='utf8');self.assertIn('@media print',css);self.assertIn('width:36px',css);self.assertIn('border-radius:50%',css);self.assertIn('box-shadow:none',css)
