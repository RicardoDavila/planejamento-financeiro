from pathlib import Path
import subprocess,unittest
class Classificacao14CTests(unittest.TestCase):
 def test_gravacao_no_lancamento_e_preservacao_das_configuracoes(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
  self.assertIn('PASS 14-C API:',r.stdout)
