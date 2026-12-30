import subprocess
import unittest
from pathlib import Path


class FerramentasAuxiliaresTests(unittest.TestCase):
    def test_componentes_nos_tres_aplicativos(self):
        subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], check=True)
