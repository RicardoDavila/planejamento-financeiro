"""Contrato de registros ativos nos seletores financeiros, com massas fictícias."""
from pathlib import Path
import subprocess
import unittest


class RegistrosAtivosTests(unittest.TestCase):
    def test_cancelados_nao_integram_indicadores(self):
        result = subprocess.run(
            ['node', str(Path(__file__).with_suffix('.cjs'))],
            capture_output=True, text=True, encoding='utf-8', timeout=30,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('PASS D-04:', result.stdout)


if __name__ == '__main__':
    unittest.main()
