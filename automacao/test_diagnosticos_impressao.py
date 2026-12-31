from pathlib import Path
import subprocess
import unittest


class DiagnosticosImpressaoTests(unittest.TestCase):
    def test_diagnosticos_impressao(self):
        subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], check=True)
