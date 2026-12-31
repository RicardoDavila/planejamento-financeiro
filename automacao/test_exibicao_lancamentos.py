from pathlib import Path
import subprocess
import unittest


class ExibicaoLancamentosTests(unittest.TestCase):
    def test_exibicao_lancamentos(self):
        subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], check=True)
