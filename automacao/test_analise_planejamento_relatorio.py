import unittest,subprocess,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class StrategicReportTests(unittest.TestCase):
 def test_diagnostico_hierarquia_comparacao_orcamento_objetivos_e_simulacao(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_rotulos_e_notas_traduzidos_sem_persistencia(self):
  js=(ROOT/'automacao/relatorios_pessoais.js').read_text('utf8');catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for title in ['Relatório Analítico — Análise e Planejamento Financeiro','Diagnóstico e saúde financeira','Evolução histórica comparável','Premissas da análise — somente neste relatório']:
   self.assertIn(json.dumps(title,ensure_ascii=False),catalogue)
  for notes in json.loads((ROOT/'automacao/notas_versao.json').read_text('utf8')).values():
   for note in notes:self.assertIn(json.dumps(note,ensure_ascii=False),catalogue)
  for token in ['localStorage','indexedDB','fetch(','supabase','salvarLancamento','salvarLocalStorage']:self.assertNotIn(token,js)
