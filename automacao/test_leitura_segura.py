import subprocess
import unittest
from pathlib import Path


class LeituraSegura(unittest.TestCase):
    def test_tres_canais(self):
        subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], check=True)
