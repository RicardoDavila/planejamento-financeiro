from pathlib import Path
import subprocess
import unittest


class EmailRecuperacaoTests(unittest.TestCase):
    def test_email_recuperacao(self):
        subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], check=True)
