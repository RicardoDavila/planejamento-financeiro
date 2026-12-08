"""Contrato focado do D-02, integrado à descoberta futura de testes."""
from pathlib import Path
import subprocess
import unittest


class ViradaDiaRecebimentosTests(unittest.TestCase):
    def test_virada_do_dia_sem_novos_timers_ou_escritas(self):
        result = subprocess.run(
            ['node', str(Path(__file__).with_suffix('.cjs'))],
            capture_output=True, text=True, encoding='utf-8',
            timeout=30,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('PASS D-02:', result.stdout)


if __name__ == '__main__':
    unittest.main()
