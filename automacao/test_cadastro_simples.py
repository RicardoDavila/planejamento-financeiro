from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class CadastroSimples(unittest.TestCase):
    def test_canais_sem_repeticao_ou_classificacao_avancada(self):
        guard = (ROOT / 'automacao/cadastro_simples.js').read_text(encoding='utf8')
        for page in ['index.html', 'distribuicao/app.html', 'teste-gemini/app.html']:
            html = (ROOT / page).read_text(encoding='utf8')
            with self.subTest(page=page):
                self.assertEqual(html.count(guard), 1)
                self.assertIn('pf-entry-classifier-ui', html)
                self.assertIn('Possível duplicidade', html)
                for marker in ['desktop-edit-recurring', 'pfIndividual-entry',
                               'id="pf-classification-cloud-ui"', 'recurringCandidates',
                               'saveEntryClassification', 'data-pdp-open="7"']:
                    self.assertNotIn(marker, html, marker)
