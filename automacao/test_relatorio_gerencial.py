import subprocess,unittest,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class ManagerialReportTests(unittest.TestCase):
 def test_totais_previsto_realizado_ranking_filtros_ausencia_e_preservacao(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_rotulos_e_notas_traduzidos(self):
  catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for label in ['Relatório Gerencial — Dashboard Pessoal','Resumo gerencial do período','Execução e poupança','Cinco maiores rubricas de despesas','Alertas prioritários']:
   self.assertIn(json.dumps(label,ensure_ascii=False),catalogue)
  for notes in json.loads((ROOT/'automacao/notas_versao.json').read_text('utf8')).values():
   for note in notes:self.assertIn(json.dumps(note,ensure_ascii=False),catalogue)
