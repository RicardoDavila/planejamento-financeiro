from pathlib import Path
import subprocess
import unittest


class Quadro02CTests(unittest.TestCase):
    def test_consulta_detalhamento_impressao_e_isolamento(self):
        result = subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], capture_output=True, text=True, encoding='utf-8', timeout=60)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
