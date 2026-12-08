"""Contrato focado do D-01, integrado à descoberta futura de testes."""
from pathlib import Path
import subprocess
import unittest


class RecebimentosReferenciaTests(unittest.TestCase):
    def test_contrato_entre_dashboard_e_graficos(self):
        result = subprocess.run(
            ['node', str(Path(__file__).with_suffix('.cjs'))],
            capture_output=True, text=True, encoding='utf-8',
            timeout=30,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('PASS D-01:', result.stdout)


if __name__ == '__main__':
    unittest.main()
