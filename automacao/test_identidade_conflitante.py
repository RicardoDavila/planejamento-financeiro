"""Política de identidade conflitante aprovada, sem alterar registros financeiros."""
from pathlib import Path
import subprocess
import unittest


class IdentidadeConflitanteTests(unittest.TestCase):
    def test_nao_escolher_versao_de_id_repetido(self):
        result = subprocess.run(
            ['node', str(Path(__file__).with_suffix('.cjs'))],
            capture_output=True, text=True, encoding='utf-8', timeout=45,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('PASS D-06:', result.stdout)


if __name__ == '__main__':
    unittest.main()
