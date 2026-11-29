import unittest,subprocess,re,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class AutomaticReportCommentsTests(unittest.TestCase):
 def test_consistencia_filtros_comparacoes_e_dados_ausentes(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_opcao_previa_pdf_impressao_e_troca_de_dono(self):
  subprocess.run(['node',str(ROOT/'automacao/test_comentarios_exportacao.cjs')],check=True)
 def test_modulo_traduzido_sincronizado_sem_persistencia(self):
  js=(ROOT/'automacao/relatorios_pessoais.js').read_text('utf8');catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   self.assertEqual(re.findall(r'<script id="pf-personal-reports-script">([\s\S]*?)</script>',(ROOT/app).read_text('utf8')),[js])
  section=js[js.index('function automaticSection'):js.index('function renderDocument')]
  for phrase in re.findall(r"L\('([^']+)'\)",section):self.assertTrue(json.dumps(phrase,ensure_ascii=False) in catalogue,phrase)
  for token in ['localStorage','indexedDB','fetch(','supabase','salvarLancamento','salvarLocalStorage']:self.assertNotIn(token,js)
  for notes in json.loads((ROOT/'automacao/notas_versao.json').read_text('utf8')).values():
   for note in notes:self.assertIn(json.dumps(note,ensure_ascii=False),catalogue)

 def test_rotulos_dinamicos_da_comparacao_traduzidos(self):
  catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for pair in [('Receitas realizadas','Realized income'),('Atual','Current'),('Anterior','Previous')]:
   self.assertTrue(json.dumps(list(pair),ensure_ascii=False)[:-1] in catalogue,pair[0])
