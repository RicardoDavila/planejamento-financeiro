from pathlib import Path
import subprocess
import unittest


class RecuperacaoLocalTests(unittest.TestCase):
    def test_recuperacao_local(self):
        subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], check=True)
