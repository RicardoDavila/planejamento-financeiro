"""Regressão focada de data inválida em receitas, sem banco ou rede real."""
from pathlib import Path
import subprocess
import unittest


class RecebimentosDataInvalidaTests(unittest.TestCase):
    def test_data_invalida_nao_comprova_recebimento(self):
        result = subprocess.run(
            ['node', str(Path(__file__).with_suffix('.cjs'))],
            capture_output=True, text=True, encoding='utf-8', timeout=30,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('PASS D-03:', result.stdout)


if __name__ == '__main__':
    unittest.main()
