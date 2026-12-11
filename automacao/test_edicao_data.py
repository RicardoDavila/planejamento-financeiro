from pathlib import Path
import re
import subprocess
import unittest
from aplicar_edicao_data import aplicar_edicao_data
from aplicar_dashboard import aplicar_botoes
from aplicar_voltar_topo import aplicar_voltar_topo


class EdicaoDataTests(unittest.TestCase):
    def test_salvamento_canonico_conflitos_e_recuperacao(self):
        result = subprocess.run(['node', str(Path(__file__).with_suffix('.cjs'))], capture_output=True, text=True, encoding='utf-8', timeout=60)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_integracao_estavel_original_e_sem_storage_pessoal_no_iframe(self):
        project=Path(__file__).resolve().parents[1]
        for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
            before=(project/name).read_text(encoding='utf-8-sig')
            after=aplicar_edicao_data(before)
            self.assertEqual(aplicar_edicao_data(after),after)
            self.assertIn('data-pf-pay-cell=',after)
            cell=re.search(r'<td class="p-2.5" data-pf-pay-cell="[^"]*">([\s\S]*?)</td>',after)[1]
            self.assertIn('<input type="date"',cell)
            self.assertNotIn('<button',cell)
            self.assertNotIn('Editar data',cell)
            self.assertNotIn("'dataPg', this.value)",after)
            self.assertIn('function atualizarCampoInline(',after)
            self.assertIn('function editarLancamento(',after)
            self.assertEqual(aplicar_voltar_topo(after),after)
            self.assertEqual(aplicar_botoes(after),after)
            if name!='index.html':
                block=after.split('<script id="pf-quick-date-script">')[1].split('</script>')[0]
                self.assertNotIn('localStorage',block)
                self.assertIn('pfdLocal',block)
