from pathlib import Path
import subprocess, unittest
class RetiradaTextosTests(unittest.TestCase):
 def test_apresentacao_sem_bloco_repetido(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
  self.assertIn('PASS retirada:',r.stdout)
