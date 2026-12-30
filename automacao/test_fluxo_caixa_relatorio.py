import unittest,subprocess,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class CashReportTests(unittest.TestCase):
 def test_16h_consistencia_entre_superficies(self):
  subprocess.run(['node',str(ROOT/'automacao/test_fluxo_16h.cjs')],check=True)
 def test_cenarios_datas_saldos_contas_e_imutabilidade(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_rotulos_notas_e_ausencia_de_persistencia(self):
  js=(ROOT/'automacao/relatorios_pessoais.js').read_text('utf8');catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for key in ['Relatório de Fluxo de Caixa — Realizado e Projetado','Recebíveis considerados na projeção','Data prevista opcional','Fluxo projetado por datas válidas','Alertas de caixa']:
   self.assertIn(json.dumps(key,ensure_ascii=False),catalogue)
  for notes in json.loads((ROOT/'automacao/notas_versao.json').read_text('utf8')).values():
   for note in notes:self.assertIn(json.dumps(note,ensure_ascii=False),catalogue)
  for token in ['localStorage','indexedDB','fetch(','supabase','salvarLancamento','salvarLocalStorage']:self.assertNotIn(token,js)
