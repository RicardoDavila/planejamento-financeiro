from pathlib import Path
import subprocess
import unittest


class Quadro02BTests(unittest.TestCase):
    def test_nove_grupos_e_fontes_existentes(self):
        result = subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], capture_output=True, text=True, encoding='utf-8', timeout=60)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
